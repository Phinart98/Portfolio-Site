// Things Philip has built in his own time, shown on /projects and as a strip
// on the home page. Each screenshot is taken from the live site in its light
// and dark theme, and the one matching the site's theme is shown.
// When a project moves to its own domain, change `url`: the address bar in
// its frame and the "Visit" link both read from it.
import type { ImageMetadata } from 'astro';
import galamseyLight from '../assets/img/projects/galamsey-light.png';
import galamseyDark from '../assets/img/projects/galamsey-dark.png';
import unshredLight from '../assets/img/projects/unshred-light.png';
import unshredDark from '../assets/img/projects/unshred-dark.png';
import chanceLight from '../assets/img/projects/chance-light.png';
import chanceDark from '../assets/img/projects/chance-dark.png';

export type Project = {
  name: string;
  url: string;
  source?: string;      // public repository, if there is one
  status: string;       // shown as plain text under the name
  summary: string;      // one line, used on the home page
  detail: string;       // a few sentences, used on /projects
  shots: { light: ImageMetadata; dark: ImageMetadata };
  alt: string;          // what the screenshot shows
};

export const PROJECTS: Project[] = [
  {
    name: 'Galamsey Tracker',
    url: 'https://galamseytracker.org',
    source: 'https://github.com/Phinart98/galamsey-tracker',
    status: 'Live',
    summary: "A weekly map of land cleared in Ghana's gold belt, with the mining licence on each patch.",
    detail: 'Every Monday it finds newly cleared land from free NASA and Copernicus satellite data, names it after the nearest town and checks the Minerals Commission register. Before and after pictures let anyone see the change for themselves.',
    shots: { light: galamseyLight, dark: galamseyDark },
    alt: 'The Galamsey Tracker home page, with before and after satellite pictures of cleared land near a town.',
  },
  {
    name: 'Unshred',
    url: 'https://unshred.phinart98.workers.dev',
    status: 'Preview',
    summary: 'A daily puzzle where a famous line goes through a shredder and you put it back together.',
    detail: 'Each day a line from classic literature is cut into pieces, and you swap them until it reads again, then learn who wrote it. All 365 quotes were checked against their Project Gutenberg texts, and there are no accounts or cookies.',
    shots: { light: unshredLight, dark: unshredDark },
    alt: "An Unshred puzzle part-way through, with shredded strips of a quote and the day's clue beside them.",
  },
  {
    name: 'Play with Chance',
    url: 'https://pwc-preview.pages.dev',
    status: 'Preview, launching January 2027',
    summary: 'Free browser games that teach probability by letting you guess first.',
    detail: 'You make a guess, then watch the maths play out, from the Monty Hall problem to the birthday paradox to how many shuffles it takes to mix a deck. It will be open source when it launches.',
    shots: { light: chanceLight, dark: chanceDark },
    alt: 'The Play with Chance home page, asking whether your gut is right about chance, beside small pictures of five games.',
  },
];

export const domainOf = (url: string) => new URL(url).host;
