import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getPosts, postDescription, postUrl } from '../utils';

export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site!,
		items: posts.map((post) => ({
			title: post.data.title,
			description: postDescription(post),
			pubDate: post.data.date,
			categories: post.data.tags,
			link: postUrl(post),
		})),
		customData: '<language>en-gb</language>',
	});
}
