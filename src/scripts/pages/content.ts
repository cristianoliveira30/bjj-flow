// Motion for the content pages. Markup opts in with data attributes:
//   [data-split]      hero title, lines rise from a mask
//   [data-hero-item]  hero pieces, staggered on load
//   [data-reveal]     fade-up when scrolled into view
//   [data-stagger]    its children fade-up one after another
//   [data-count]      number counts up from 0
//   [data-steps]      numbered sequence; [data-rail] fills with scroll
//   [data-wire]       transition connector: --p goes 0 -> 1, then the end node lands
//   [data-draw]       SVG strokes drawn on enter
// Everything is visible without JS. PageMotion.astro adds .motion-pending before paint (unless
// reduced motion), which hides these until this script sets their start state and takes over.
import { gsap, ScrollTrigger, SplitText, reducedMotion } from '../motion';

const root = document.documentElement;
const $$ = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = document) => [...scope.querySelectorAll<T>(sel)];

function heroIntro() {
  const items = $$('[data-hero-item]');
  const title = document.querySelector<HTMLElement>('[data-split]');
  gsap.set(items, { opacity: 0, y: 28 });
  if (title) gsap.set(title, { opacity: 0 });
  // Split only once the display font is in: line breaks depend on it.
  document.fonts.ready.then(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    if (title) {
      const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
      gsap.set(title, { opacity: 1 });
      tl.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.09 });
    }
    tl.to(items, { opacity: 1, y: 0, duration: 1, stagger: 0.07 }, title ? 0.25 : 0);
  });
}

function reveals() {
  const els = $$('[data-reveal]');
  gsap.set(els, { opacity: 0, y: 36 });
  ScrollTrigger.batch(els, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  for (const group of $$('[data-stagger]')) {
    const kids = [...group.children] as HTMLElement[];
    gsap.set(kids, { opacity: 0, y: 24 });
    ScrollTrigger.create({
      trigger: group,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: { each: 0.05, from: 'start' } }),
    });
  }
}

function counters() {
  for (const el of $$('[data-count]')) {
    const end = Number(el.dataset.count);
    if (!Number.isFinite(end) || end === 0) continue;
    const n = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 95%',
      once: true,
      onEnter: () =>
        gsap.to(n, { v: end, duration: Math.min(1.6, 0.6 + end * 0.02), ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(n.v))) }),
    });
  }
}

function steps() {
  for (const list of $$('[data-steps]')) {
    const items = $$('[data-step]', list);
    gsap.set(items, { opacity: 0, x: -24 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, x: 0, duration: 0.9, ease: 'expo.out', stagger: 0.12, overwrite: true }),
    });
    const rail = list.querySelector<HTMLElement>('[data-rail]');
    if (rail)
      gsap.fromTo(rail, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } });
  }
}

function wires() {
  for (const wire of $$('[data-wire]')) {
    const end = wire.parentElement?.querySelector<HTMLElement>('[data-wire-end]');
    gsap.set(wire, { '--p': 0 });
    if (end) gsap.set(end, { opacity: 0, scale: 0.85 });
    ScrollTrigger.create({
      trigger: wire,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(wire, { '--p': 1, duration: 0.9, ease: 'power2.inOut' });
        if (end) tl.to(end, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.15');
      },
    });
  }
}

function draws() {
  for (const svg of $$('[data-draw]')) {
    const paths = $$<SVGGeometryElement>('path, line, circle, rect, polyline', svg);
    gsap.set(paths, { drawSVG: '0%' });
    ScrollTrigger.create({
      trigger: svg,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(paths, { drawSVG: '100%', duration: 1.6, ease: 'power2.inOut', stagger: 0.05 }),
    });
  }
}

if (!reducedMotion) {
  heroIntro();
  reveals();
  counters();
  steps();
  wires();
  draws();
  // Fonts change layout: recompute trigger positions once they're in.
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
// Start states are now inline styles; drop the CSS gate (and its no-JS fallback timer).
root.classList.remove('motion-pending');
