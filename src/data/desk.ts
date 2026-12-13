// The choices under "What brings you here?" on the home page, in the order
// the buttons appear. The first is chosen when the page opens, and picking
// another shows only its section (src/scripts/switcher.ts).
//
// To add a choice (books I'm reading, podcasts, articles...), add an entry
// with its own `rows`. The three below get their rows from elsewhere
// (highlights.ts, the talks collection and projects.ts), filled in by
// src/pages/index.astro.
import type { Row } from './rows';
import { WORK_INTRO } from './highlights';
import { SITE } from './site';

export type DeskChoice = {
  id: string;            // the section's id, so /#talks opens with that choice made
  label: string;         // the button
  heading: string;       // the section heading
  intro?: string;        // a line under the heading; links as [text](url)
  outro?: string;        // a line after the rows
  announce: string;      // read out by screen readers when the choice is made
  rows?: Row[];
};

export const DESK: DeskChoice[] = [
  {
    id: 'work',
    label: 'Hiring, or working with me',
    heading: 'Work and open source',
    intro: WORK_INTRO,
    announce: 'Showing my work.',
  },
  {
    id: 'talks',
    label: 'Organising an event',
    heading: 'Talks',
    intro: "If you're organising an event, these are the talks I've given so far.",
    announce: 'Showing my talks.',
  },
  {
    id: 'projects',
    label: 'Curious about my projects',
    heading: 'Things I make in my own time',
    outro: 'There is more on each one on the [projects page](/projects).',
    announce: 'Showing my projects.',
  },
];

// One line per talk for the home page, keyed by its slug. A talk without one
// falls back to its description.
export const TALK_LINES: Record<string, string> = {
  'devcongress-january-2026': 'At a DevCongress meetup, practical tips for getting the most out of Claude Code, from planning first to understanding context windows.',
  'djangocon-africa-2025': 'At DjangoCon Africa, about accessibility work through Djangonaut Space: semantic HTML, screen reader testing and inclusive web apps.',
};

// The choices the site shows: projects drop out while they're switched off.
export const DESK_CHOICES = DESK.filter((c) => c.id !== 'projects' || SITE.SHOW_PROJECTS);
