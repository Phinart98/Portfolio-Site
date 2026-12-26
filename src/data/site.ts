import { SHOW_PROJECTS } from './flags.mjs';

export const SITE = {
  name: 'Philip Narteh',
  title: 'Philip Narteh, software engineer',
  description:
    'Philip Narteh is a software engineer who works on telecom systems and contributes to open source, with a focus on software that is impactful, inclusive and accessible.',
  url: 'https://www.philipnarteh.me',
  email: 'hello@philipnarteh.me',
  gaId: 'G-BCZF1LTT3V',
  SHOW_PROJECTS,
};

export const NAV = [
  { href: '/blog', label: 'Writing' },
  ...(SITE.SHOW_PROJECTS ? [{ href: '/projects', label: 'Projects' }] : []),
  { href: '/talks', label: 'Talks' },
  { href: '/certifications', label: 'Certifications' },
];

export const SOCIALS = [
  { href: `mailto:${SITE.email}`, label: 'Email' },
  { href: 'https://github.com/Phinart98', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/philipnarteh/', label: 'LinkedIn' },
  { href: 'https://x.com/NiiOtuNarteh', label: 'X' },
  { href: 'https://www.credly.com/users/philip-narteh', label: 'Credly' },
];

