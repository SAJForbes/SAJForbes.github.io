/**
 * Cloudflare Worker for sajforbes.nz.
 *
 * Every page is a static file in ./dist, served directly by Cloudflare. This script only runs
 * for /api/* (see run_worker_first in wrangler.jsonc). It handles the contact form:
 *   1. checks the Turnstile token (spam protection),
 *   2. validates the fields,
 *   3. emails the message to CONTACT_TO with Cloudflare Email Sending.
 */

const FROM = { email: 'contact@forms.sajforbes.nz', name: 'sajforbes.nz contact form' };
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const LIMITS = { name: 100, email: 254, message: 5000 };

export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === '/api/contact') {
			if (request.method !== 'POST') {
				return json({ ok: false, error: 'Method not allowed.' }, 405, { Allow: 'POST' });
			}
			return handleContact(request, env);
		}

		// Anything else under /api/ that isn't handled above: fall through to the static site (404 page).
		return env.ASSETS.fetch(request);
	},
} satisfies ExportedHandler<Env>;

async function handleContact(request: Request, env: Env): Promise<Response> {
	// Only accept submissions from our own pages.
	const origin = request.headers.get('Origin');
	if (origin && origin !== new URL(request.url).origin) {
		return json({ ok: false, error: 'Forbidden.' }, 403);
	}

	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return json({ ok: false, error: 'Invalid form submission.' }, 400);
	}

	const field = (key: string) => String(form.get(key) ?? '').trim();
	const name = field('name');
	const email = field('email');
	const message = field('message');
	const token = field('cf-turnstile-response');

	// 1. Spam protection.
	const ip = request.headers.get('CF-Connecting-IP') ?? undefined;
	if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip))) {
		return json({ ok: false, error: 'Please complete the "verify you are human" check and try again.' }, 400);
	}

	// 2. Validation (the browser checks these too; this is the check that matters).
	if (!name || !email || !message) {
		return json({ ok: false, error: 'Please fill in your name, email and message.' }, 400);
	}
	if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
		return json({ ok: false, error: 'One of the fields is too long.' }, 400);
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
	}

	// 3. Send. Reply-To is the visitor, so replying in your mail client goes straight to them.
	const safeName = name.replace(/[\r\n]+/g, ' ');
	try {
		await env.EMAIL.send({
			from: FROM,
			to: env.CONTACT_TO,
			replyTo: { email, name: safeName },
			subject: `sajforbes.nz contact form: ${safeName}`,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
		});
	} catch (error) {
		const code = error instanceof Error && 'code' in error ? error.code : undefined;
		console.error('Contact form email failed', code, error);
		return json({ ok: false, error: 'Sorry, your message could not be sent. Please try again later.' }, 502);
	}

	return json({ ok: true });
}

async function verifyTurnstile(token: string, secret: string, ip?: string): Promise<boolean> {
	const body = new FormData();
	body.append('secret', secret);
	body.append('response', token);
	if (ip) body.append('remoteip', ip);

	try {
		const response = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body });
		const result = (await response.json()) as { success: boolean; 'error-codes'?: string[] };
		if (!result.success) console.warn('Turnstile rejected token', result['error-codes']);
		return result.success;
	} catch (error) {
		console.error('Turnstile verification failed', error);
		return false;
	}
}

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
	return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}
