/**
 * Site Configuration
 *
 * Central place for all site-wide configuration.
 * Update these values when setting up the site.
 */

/** Site metadata used for SEO, meta tags, and branding */
export const SITE = {
  /** Full site title for browser tabs and SEO */
  title: "Mario Aksiyote's Portfolio",

  /** Short title for mobile/compact displays */
  titleShort: 'Portfolio',

  /** Alternative title for SEO */
  titleAlt: "Mario's Portfolio",

  /** Default meta description */
  description: "A portfolio of Mario Aksiyote's best and most recent work.",

  /** Production URL (used for canonical links and sitemap) */
  url: 'https://marioaksiyote.com',

  /** Default Open Graph image path */
  ogImage: '/assets/images/manifest-image.png',

  /** Favicon path */
  favicon: '/assets/images/favicon.ico',

  /** Twitter handle (with @) */
  twitter: '@maksiyote',

  /** Author information */
  author: {
    name: 'Mario Aksiyote',
    email: 'maksiyote@gmail.com',
  },

  /** Theme color for browser chrome */
  themeColor: '#0051F2',

  /** Background colors for PWA manifest */
  backgroundColor: '#EFEFEF',
  darkBackgroundColor: '#0D0D0D',
} as const;

/** Navigation links shown in header and footer */
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
] as const;

/** Social media links */
export const SOCIAL_LINKS = {
  github: 'https://github.com/marioaks',
  linkedin: 'https://www.linkedin.com/in/marioaks/',
  twitter: 'https://twitter.com/maksiyote',
  instagram: 'https://www.instagram.com/maksiyote/',
} as const;

/** Type exports for use in components */
export type SiteConfig = typeof SITE;
export type NavLink = (typeof NAV_LINKS)[number];
