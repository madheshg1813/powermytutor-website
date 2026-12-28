/** Moves a row of cards (or tabs) along by itself on small screens, with dots and a pause button under it. */
interface Options {
  root: HTMLElement; // what has to be on screen, and what a touch pauses
  after: HTMLElement; // the dots go below this
  count: number;
  current: () => number;
  go: (i: number) => void;
  fits: () => boolean; // true when there is nothing to move
  label: string;
}

const EVERY = 3000;
const REST = 6000; // after a touch or swipe
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

export function autoplay({ root, after, count, current, go, fits, label }: Options) {
  const bar = document.createElement('button');
  bar.type = 'button';
  bar.className = 'auto-bar';
  bar.innerHTML = `${'<i></i>'.repeat(count)}<svg viewBox="0 0 12 12" aria-hidden="true"><path class="on" d="M3 2h2v8H3zM7 2h2v8H7z"/><path class="off" d="M3.5 1.8v8.4L10 6z"/></svg>`;
  after.after(bar);
  const dots = [...bar.querySelectorAll('i')];

  let stopped = false;
  let visible = false;
  let next = 0;
  const wait = (ms: number) => { next = Math.max(next, Date.now() + ms); };
  const paint = () => { const c = current(); dots.forEach((d, i) => d.classList.toggle('on', i === c)); };
  const set = (v: boolean) => {
    stopped = v;
    bar.classList.toggle('stopped', v);
    bar.setAttribute('aria-label', `${v ? 'Play' : 'Pause'} ${label}`);
  };
  const size = () => { bar.hidden = calm.matches || fits(); };

  bar.addEventListener('click', () => { set(!stopped); next = 0; });
  for (const e of ['pointerdown', 'touchmove', 'wheel', 'keydown']) root.addEventListener(e, () => wait(REST), { passive: true });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !visible) wait(EVERY);
    visible = e.isIntersecting;
    if (visible) size();
  }, { threshold: 0.5 }).observe(root);
  window.addEventListener('resize', size);
  calm.addEventListener('change', size);
  set(false);
  size();
  paint();

  setInterval(() => {
    if (stopped || !visible || bar.hidden || document.hidden || Date.now() < next || root.querySelector(':focus-visible') || root.matches(':focus-visible')) return;
    next = Date.now() + EVERY;
    go((current() + 1) % count);
  }, 250);
  return { paint, stop: () => set(true) };
}

/** Every sideways row of cards. Rows that are menus, or have their own controls, are marked data-still. */
export function autoplayRows() {
  document.querySelectorAll<HTMLElement>('.swipe:not([data-still])').forEach((row) => {
    const cards = [...row.children] as HTMLElement[];
    const pad = () => parseFloat(getComputedStyle(row).paddingLeft) || 0;
    const left = (i: number) => cards[i].offsetLeft - pad();
    const current = () => {
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4 && row.scrollLeft > 0) return cards.length - 1;
      return cards.reduce((best, _, i) => (Math.abs(left(i) - row.scrollLeft) < Math.abs(left(best) - row.scrollLeft) ? i : best), 0);
    };
    const { paint } = autoplay({
      root: row, after: row, count: cards.length, current, label: 'the cards',
      go: (i) => row.scrollTo({ left: left(i), behavior: 'smooth' }),
      fits: () => row.scrollWidth <= row.clientWidth + 4,
    });
    let frame = 0;
    row.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); }, { passive: true });
  });
}
