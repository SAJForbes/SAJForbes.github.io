@AGENTS.md
@README.md

## Project notes

- Static Astro site (no adapter, `output: 'static'`), served by Cloudflare Workers static assets
  from `dist/` (see `wrangler.jsonc`). Deployed by Workers Builds on push to `main`.
- Pages are static; `worker/index.ts` runs only for `/api/*` (contact form: Turnstile check, then
  Cloudflare Email Sending from `contact@forms.sajforbes.nz`). It has its own tsconfig and is
  excluded from Astro's. Regenerate its types with `npm run cf-typegen` after editing wrangler.jsonc.
- `sajforbes.nz` mail is Zoho (MX/SPF on the apex). Never enable Cloudflare Email Routing on the apex
  or add a DMARC record there without asking: it would break or change Zoho mail.
- Package manager is npm. Commit `package-lock.json`.
- Verify changes with `npm run build` (runs `astro check` first), then `npm run preview` to test
  under the Cloudflare runtime (redirects, headers, 404).
- Old Jekyll URLs are kept working through `public/_redirects`. When renaming or removing a post,
  add a redirect there.
- The project folder sits inside Dropbox. `node_modules`, `dist`, `.astro` and `.wrangler` are
  marked `com.dropbox.ignored`. If a build fails with EBUSY, Dropbox is syncing: pause sync or retry.
- Keep the user's post wording as written. Fix markup and links only, unless asked.
