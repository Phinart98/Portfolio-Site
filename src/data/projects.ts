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
import oddQuasarLight from '../assets/img/projects/odd-quasar-light.png';
import oddQuasarDark from '../assets/img/projects/odd-quasar-dark.png';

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
    url: 'https://playunshred.com',
    status: 'Live',
    summary: 'A daily puzzle where a famous line goes through a shredder and you put it back together.',
    detail: 'Each day a line from classic literature is cut into pieces, and you swap them until it reads again, then learn who wrote it. All 365 quotes were checked against their Project Gutenberg texts, and there are no accounts or cookies.',
    shots: { light: unshredLight, dark: unshredDark },
    alt: "An Unshred puzzle part-way through, with shredded strips of a quote and the day's clue beside them.",
  },
  {
    name: 'Odd Quasar',
    url: 'https://oddquasar.com',
    status: 'Live',
    summary: 'A small universe to fly through, with one impossible thing to find at every star.',
    detail: 'You start at Earth and fly a small craft around the Solar System, then on to invented stars beyond it. Every world opens a page of real facts with the sources linked, and at each star there is one thing that could not exist.',
    // The site has one look: its sky is only pale beside a star, so the light picture is the Sun.
    shots: { light: oddQuasarLight, dark: oddQuasarDark },
    alt: 'Odd Quasar, with a small craft in front of a huge drawn world and a row of places to fly to along the bottom.',
  },
];

export const domainOf = (url: string) => new URL(url).host;
