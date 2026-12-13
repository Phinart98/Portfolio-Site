// The pill switchers: "What brings you here?" on the home page and the
// project picker on /projects. The home page opens with nothing chosen, so
// the visitor picks. /projects opens on its first project.
//
// Markup (see the two pages):
//   <section class="band" data-switcher="parts-id" [data-hash]>
//     <div class="choices" role="group">
//       <button data-show="work" aria-pressed="true" data-announce="Showing my work.">
//     <p aria-live="polite" class="sr-only-text"></p>
//   <div id="parts-id"> ... <section id="work" data-part="work" data-on> ...
//
// A default choice, if there is one, is marked in the HTML (aria-pressed="true"
// on its button, data-on on its part), so the first paint is already right.
// global.css hides parts without data-on only once the head script has set
// .js, so without JS every part shows and the buttons are hidden.
//
// On phones the buttons sit on one line that scrolls sideways. A round arrow
// at either edge shows while there are more buttons that way, and tapping it
// scrolls to them.
//
// Motion (two beats, see ~/.claude/guides/motion-and-animation.md):
//   1. the dark pill slides to the chosen button (250ms, CSS transition);
//   2. the old part fades out (150ms, ease-in), then the new one fades in and
//      rises 12px (260ms, ease-out). About 410ms in all.
// The very first choice has nothing to slide from or fade out: the pill
// appears on its button and the part rises in.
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
  let current = buttons.find((b) => b.getAttribute('aria-pressed') === 'true');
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
    const bh = band.offsetHeight;
    if (bh !== bandH) scope.style.setProperty('--band-h', `${(bandH = bh)}px`);
    if (!current) return;
    const { offsetWidth: w, offsetHeight: h, offsetLeft: x, offsetTop: y } = current;
    // Nothing to slide from until the mark has been shown once.
    const shown = group.classList.contains('has-mark');
    mark.classList.toggle('still', !slide || !shown || reduce.matches);
    mark.style.width = `${w}px`;
    mark.style.height = `${h}px`;
    mark.style.transform = `translate(${x}px, ${y}px)`;
    group.classList.add('has-mark');
  };

  // On phones the buttons scroll sideways: keep the chosen one in view.
  const reveal = (smooth: boolean) => {
    if (!current) return;
    const pad = 64; // clear of the arrow strips at the edges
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

  // The "more this way" arrows. They sit in a frame around the row, outside
  // the part that scrolls, so they stay at the edges. They only help with
  // pointing and tapping: the keyboard already scrolls each button into view
  // as it gets focus, so they are left out of the tab order and screen
  // readers, which read every button anyway.
  const frame = document.createElement('div');
  frame.className = 'choices-frame';
  group.before(frame);
  frame.append(group);
  const arrows = ([-1, 1] as const).map((dir) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `more ${dir < 0 ? 'more-start' : 'more-end'}`;
    b.tabIndex = -1;
    b.setAttribute('aria-hidden', 'true');
    b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="${dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
    b.addEventListener('click', () => group.scrollBy({
      left: dir * group.clientWidth * 0.7,
      behavior: reduce.matches ? 'auto' : 'smooth',
    }));
    frame.append(b);
    return b;
  });
  const edges = () => {
    const { scrollLeft: x, scrollWidth: sw, clientWidth: cw } = group;
    arrows[0].classList.toggle('on', x > 1);
    arrows[1].classList.toggle('on', x + cw < sw - 1);
  };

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

  let queued = false;
  group.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; edges(); });
  }, { passive: true });

  place(false);
  edges();
  // Tells the head script in Base.astro that this switcher started.
  band.dataset.ready = '';
  // Re-measure when the buttons change size: the font arriving, the window
  // resizing, or the buttons wrapping onto a second line.
  const ro = new ResizeObserver(() => { place(false); edges(); });
  ro.observe(group);
  buttons.forEach((b) => ro.observe(b));
}

document.querySelectorAll<HTMLElement>('[data-switcher]').forEach(initSwitcher);
