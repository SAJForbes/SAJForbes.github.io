// Site-wide settings. Import these wherever they're needed.

export const SITE_TITLE = 'sajforbes.nz';
export const SITE_TAGLINE = 'Exploring languages, data, and learning';
export const SITE_DESCRIPTION =
	'Simon Forbes on languages, data, and learning.';
export const SITE_LOCALE = 'en-GB';
// Dates are shown in this time zone (posts were dated in NZ time).
export const SITE_TIMEZONE = 'Pacific/Auckland';

// Google Analytics 4 measurement ID (only loaded on production builds).
export const GA_MEASUREMENT_ID = 'G-7QX2CQ6KL3';

export const AUTHOR = {
	name: 'Simon Forbes',
	location: 'United Kingdom',
};

export const NAV_LINKS = [
	{ href: '/', label: 'Home' },
	{ href: '/posts/', label: 'Posts' },
	{ href: '/about/', label: 'About' },
	{ href: '/contact/', label: 'Contact' },
	{ href: 'https://mondecast.com/language-guide/introduction/', label: 'Language Guide' },
];

export const SOCIAL_LINKS = [
	{ href: 'https://github.com/SAJForbes', label: 'GitHub', icon: 'github' },
	{ href: 'https://twitter.com/sajforbes', label: 'Twitter', icon: 'twitter' },
	{ href: 'https://instagram.com/sajforbes', label: 'Instagram', icon: 'instagram' },
] as const;
