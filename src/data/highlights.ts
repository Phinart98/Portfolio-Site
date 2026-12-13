// "Hiring, or working with me" on the home page: work and open source,
// newest first. Links inside `text` are written as [text](url).
// Dates come from Philip's résumé. Certifications live on /certifications only.
import type { Row } from './rows';
import gsoc from '../assets/img/work/gsoc-results.png';
import pyopensci from '../assets/img/work/pyopensci-home.png';
import ticket from '../assets/img/work/django-ticket-36192.png';

export const WORK_INTRO = "Today I'm a software engineer at [PAiCore Technology](https://paicore.tech/), working on telecom systems.";

export const HIGHLIGHTS: Row[] = [
  {
    when: '2026',
    title: 'Google Summer of Code',
    href: '/blog/gsoc-with-data-for-the-common-good-the-final-report',
    text: 'With Data for the Common Good, I built a backend that lets patients bring their records from any hospital system that speaks SMART on FHIR into [childhood cancer research](https://commons.cri.uchicago.edu/pcdc/).',
    pic: { src: gsoc, alt: 'The results page of the GSoC project, listing records a patient chose to share.' },
  },
  {
    when: '2025 to 2026',
    title: 'Django contributor, Djangonaut Space',
    href: '/blog/the-djangonaut-space-program-a-recap',
    text: "Worked on accessibility in [Django](https://www.djangoproject.com/)'s admin through [Session 4](https://djangonaut.space/comms/2025/04/17/celebrating-session-4-achievements/) of the Djangonaut Space program. I started with [semantic HTML for its buttons](https://code.djangoproject.com/ticket/36192), and in July 2026 my fix for [icon colour contrast on Django's welcome page](https://github.com/django/django/pull/21221) was merged.",
    pic: { src: ticket, alt: 'Django ticket 36192, Use semantic HTML for buttons in Django Admin.' },
  },
  {
    when: '2025',
    title: 'pyOpenSci and Quansight',
    href: 'https://labs.quansight.org/blog/migrating-pyopensci-to-django',
    text: 'As an open source infrastructure intern at [Quansight](https://quansight.com/), I worked with the [pyOpenSci community](https://www.pyopensci.org/) to migrate their website from static site tools to Django with Wagtail CMS.',
    pic: { src: pyopensci, alt: 'The pyOpenSci home page.' },
  },
  {
    when: '2024',
    title: 'Equitech Scholar',
    href: 'https://www.equitechfutures.com/alumni',
    text: 'One of 18 scholars selected for the [Applied Data Institute](https://www.equitechfutures.com/programs/adi) at [Equitech Futures](https://www.equitechfutures.com/).',
  },
  {
    when: '2023 to 2024',
    title: 'Rigelis',
    href: 'https://www.rigelisinc.com/',
    text: 'My first full-time job building software. At this health-tech startup I helped build referral and pharmacy management systems, including Rigel OS, which more than 300 pharmacies now use. Before that I studied Computer Engineering at [Ashesi University](https://www.ashesi.edu.gh/).',
  },
];
