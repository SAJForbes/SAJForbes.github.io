import { type CollectionEntry, getCollection } from 'astro:content';

/** Published posts, newest first. Drafts only show up in `npm run dev`. */
export async function getPosts() {
	const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: CollectionEntry<'posts'>) {
	return `/posts/${post.id}/`;
}

export function slugify(text: string) {
	return text
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function tagUrl(tag: string) {
	return `/tags/${slugify(tag)}/`;
}

/** The post's description, or its first paragraph as plain text. */
export function postDescription(post: CollectionEntry<'posts'>, maxLength = 200) {
	if (post.data.description) return post.data.description;
	const firstParagraph =
		(post.body ?? '')
			.split(/\n\s*\n/)
			.map((p) => p.trim())
			.find((p) => p && !/^(#|```|!\[|<|\||-|\*|>)/.test(p)) ?? '';
	const text = firstParagraph
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[*_`]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (text.length <= maxLength) return text;
	return text.slice(0, text.lastIndexOf(' ', maxLength)) + '…';
}

export function readingTime(markdown = '', wordsPerMinute = 200) {
	const words = markdown.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / wordsPerMinute));
}
