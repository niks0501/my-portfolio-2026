export const HOME_TITLE =
  'Nikko — BSIT student seeking software development OJT';
export const HOME_DESCRIPTION =
  'Nikko is a fourth-year BSIT student seeking OJT in web or software development. Explore mobile apps and backend APIs built with Laravel, React Native and MySQL.';

export const EMAIL = 'nikkocausapin61@gmail.com';
export const SITE_URL = 'https://www.nikkocausapin.dev';
export const RESUME_PATH = '/resume.pdf';

export const SOCIAL_LINKS = {
  github: {
    label: 'GitHub',
    href: 'https://github.com/niks0501',
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nikko-causapin-2357b8414/',
  },
} as const;

export const AUTHOR = {
  name: 'Nikko',
  url: SITE_URL,
  image: `${SITE_URL}/images/portrait.webp`,
  sameAs: [SOCIAL_LINKS.github.href, SOCIAL_LINKS.linkedin.href],
} as const;
