export const HOME_TITLE = 'Nikko — Software engineering portfolio';
export const HOME_DESCRIPTION =
  'Nikko builds web and mobile apps, from interfaces to backend APIs. Explore his software projects, skills and certifications.';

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
