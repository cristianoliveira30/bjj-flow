// Dominance ladder: on wide screens (motion allowed) the section pins and a marker climbs the rungs
// while the scoreboard accumulates. Elsewhere it stays a plain vertical list.
import { gsap, reducedMotion } from '../motion';
import { headerOffset } from './shared';

const root = document.querySelector<HTMLElement>('[data-ladder]');
if (root && !reducedMotion) init(root);

function init(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('.ladder__stage')!;
  const ladder = root.querySelector<HTMLElement>('.ladder__ladder')!;
  const rungs = [...root.querySelectorAll<HTMLElement>('[data-rung]')];
  const notes = [...root.querySelectorAll<HTMLElement>('[data-note]')];
  const scoreEl = root.querySelector<HTMLElement>('[data-score]')!;
  const live = root.querySelector<HTMLElement>('[data-live]')!;
  const n = rungs.length;
  const score = { v: 0 };
  let active = -1;

  const setActive = (i: number, announce = true) => {
    if (i === active) return;
    active = i;
    rungs.forEach((r, k) => {
      r.classList.toggle('is-active', k === i);
      r.classList.toggle('is-past', k < i);
    });
    notes.forEach((p, k) => p.classList.toggle('is-active', k === i));
    root.classList.toggle('is-over', rungs[i].hasAttribute('data-end'));
    gsap.to(score, {
      v: Number(rungs[i].dataset.total),
      duration: 0.7,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => { scoreEl.textContent = String(Math.round(score.v)); },
    });
    if (announce) live.textContent = rungs[i].dataset.liveText ?? '';
  };

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    root.classList.add('is-pinned');
    setActive(0, false);
    const tl = gsap.timeline({
      onUpdate: () => setActive(Math.round(tl.progress() * (n - 1))),
      scrollTrigger: {
        trigger: stage,
        start: () => `top top+=${headerOffset()}`,
        end: () => `+=${(n - 1) * 0.55 * innerHeight}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
    // one step per rung; the CSS turns --p into the marker/fill position
    for (let i = 1; i < n; i++) tl.to(ladder, { '--p': i / (n - 1), duration: 1, ease: 'power2.inOut' });

    return () => {
      root.classList.remove('is-pinned', 'is-over');
      for (const el of [...rungs, ...notes]) el.classList.remove('is-active', 'is-past');
      active = -1;
      live.textContent = '';
    };
  });
}
