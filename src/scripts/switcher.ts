// The pill switchers: "What brings you here?" on the home page and the
// project picker on /projects. One choice is always made.
//
// Markup (see the two pages):
//   <section class="band" data-switcher="parts-id" [data-hash]>
//     <div class="choices" role="group">
//       <button data-show="work" aria-pressed="true" data-announce="Showing my work.">
//     <p aria-live="polite" class="sr-only-text"></p>
//   <div id="parts-id"> ... <section id="work" data-part="work" data-on> ...
//
// The default choice is marked in the HTML (aria-pressed="true" on its button,
// data-on on its part), so the first paint is already right. global.css hides
// parts without data-on only once the head script has set .js, so without JS
// every part shows and the buttons are hidden.
//
// Motion (two beats, see ~/.claude/guides/motion-and-animation.md):
//   1. the dark pill slides to the chosen button (250ms, CSS transition);
//   2. the old part fades out (150ms, ease-in), then the new one fades in and
//      rises 12px (260ms, ease-out). About 410ms in all.
// Nothing moves on page load, and with reduced motion the change is instant.

const EASE_OUT = 'cubic-bezier(0.2, 0, 0, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

function initSwitcher(band: HTMLElement) {
  const group = band.querySelector<HTMLElement>('.choices');
  const scope = document.getElementById(band.dataset.switcher ?? '');
  if (!group || !scope) return;
  const buttons = [...group.querySelectorAll<HTMLButtonElement>('button[data-show]')];
  const parts = [...scope.querySelectorAll<HTMLElement>('[data-part]')];
  const live = band.querySelector<HTMLElement>('[aria-live]');
  const useHash = band.hasAttribute('data-hash');
  let current = buttons.find((b) => b.getAttribute('aria-pressed') === 'true') ?? buttons[0];
  let running: Animation[] = [];
  let turn = 0;

  // The sliding dark pill. It sits under the buttons and is decorative: the
  // pressed state is still aria-pressed, and the CSS fallback draws it until
  // this has been measured.
  const mark = document.createElement('span');
  mark.className = 'mark';
  mark.setAttribute('aria-hidden', 'true');
  group.prepend(mark);

  let bandH = 0;
  const place = (slide: boolean) => {
    // Read everything first, then write, so this costs one layout.
    const { offsetWidth: w, offsetHeight: h, offsetLeft: x, offsetTop: y } = current;
    const bh = band.offsetHeight;
    mark.classList.toggle('still', !slide || reduce.matches);
    mark.style.width = `${w}px`;
    mark.style.height = `${h}px`;
    mark.style.transform = `translate(${x}px, ${y}px)`;
    // The band's height too, so a part scrolled to sits just below it.
    if (bh !== bandH) scope.style.setProperty('--band-h', `${(bandH = bh)}px`);
  };

  // On phones the buttons scroll sideways: keep the chosen one in view.
  const reveal = (smooth: boolean) => {
    const pad = 20;
    const left = current.offsetLeft - pad;
    const right = current.offsetLeft + current.offsetWidth + pad;
    const behavior = smooth && !reduce.matches ? 'smooth' : 'auto';
    if (left < group.scrollLeft) group.scrollTo({ left, behavior });
    else if (right > group.scrollLeft + group.clientWidth) group.scrollTo({ left: right - group.clientWidth, behavior });
  };

  const choose = (btn: HTMLButtonElement, byClick: boolean) => {
    const id = btn.dataset.show ?? '';
    const next = parts.find((p) => p.dataset.part === id);
    if (!next) return;
    current = btn;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    place(byClick);
    reveal(byClick);

    // The last click wins: stop whatever the previous one started, keeping
    // each part where it is so nothing flashes back to full strength.
    const me = ++turn;
    const going = parts.filter((p) => p.hasAttribute('data-on') && p !== next);
    const from = new Map(going.map((p) => [p, getComputedStyle(p).opacity]));
    running.forEach((a) => a.cancel());
    running = [];

    const swap = () => {
      parts.forEach((p) => p.toggleAttribute('data-on', p === next));
      if (!byClick) return;
      if (live) live.textContent = btn.dataset.announce ?? '';
      if (useHash) history.replaceState(null, '', `#${id}`);
      // If the band is stuck to the top, start the reader at the new part
      // rather than partway down where the old one ended.
      const stuck = getComputedStyle(band).position === 'sticky' && band.getBoundingClientRect().top <= 0;
      if (stuck && next.getBoundingClientRect().top < bandH) next.scrollIntoView({ block: 'start' });
    };

    if (!byClick || reduce.matches) { swap(); return; }

    const fadeIn = () => {
      if (me !== turn) return;
      running.forEach((a) => a.cancel());
      swap();
      running = [next.animate(
        [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
        { duration: 260, easing: EASE_OUT },
      )];
    };
    running = going.map((p) => p.animate(
      [{ opacity: from.get(p) ?? '1' }, { opacity: 0 }],
      { duration: 150, easing: EASE_IN, fill: 'forwards' },
    ));
    if (!running.length) { fadeIn(); return; }
    // A cancelled fade (a newer click) rejects; that click takes over.
    Promise.all(running.map((a) => a.finished)).then(fadeIn, () => {});
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    if (b !== current) choose(b, true);
  }));

  // A link like /#talks opens with that choice made, without animating, and
  // so does changing the hash on the page (the back button, a typed address).
  const fromHash = () => {
    const btn = useHash ? buttons.find((b) => b.dataset.show === location.hash.slice(1)) : undefined;
    if (!btn || btn === current) return;
    choose(btn, false);
    // The part was hidden when the browser looked for the #id, so take the
    // reader there ourselves, as an anchor link would.
    parts.find((p) => p.dataset.part === btn.dataset.show)?.scrollIntoView({ block: 'start' });
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);

  place(false);
  group.classList.add('has-mark');
  // Re-measure when the buttons change size: the font arriving, the window
  // resizing, or the buttons wrapping onto a second line.
  const ro = new ResizeObserver(() => place(false));
  ro.observe(group);
  buttons.forEach((b) => ro.observe(b));
}

document.querySelectorAll<HTMLElement>('[data-switcher]').forEach(initSwitcher);
