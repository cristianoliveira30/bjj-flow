// Concept: a dot travels state -> transition -> end; beats light up in sync (wide screens),
// or the dot plays once on enter (narrow screens). Stats count up when they appear.
import { gsap, ScrollTrigger, reducedMotion } from '../motion';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin); // home only, so not in motion.ts

const root = document.querySelector<HTMLElement>('[data-concept]');
if (root && !reducedMotion) init(root);

function init(root: HTMLElement) {
  for (const el of root.querySelectorAll<HTMLElement>('[data-count]')) {
    const end = Number(el.textContent);
    const o = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 2, ease: 'expo.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } }),
    });
  }

  const dot = root.querySelector<SVGGElement>('[data-dot]')!;
  const path = root.querySelector<SVGPathElement>('#concept-motion')!;
  const [trace1, trace2] = root.querySelectorAll<SVGPathElement>('[data-trace]');
  const beats = [...root.querySelectorAll<HTMLElement>('[data-beat]')];
  const steps = [...root.querySelectorAll<SVGElement | HTMLElement>('[data-step]')];
  const diagram = root.querySelector<HTMLElement>('.diagram')!;

  // dot sits at the path's coordinates (it's drawn at 0,0 in the same SVG space)
  const leg = (tl: gsap.core.Timeline, start: number, end: number, trace: SVGPathElement, at: number | string, duration = 1) =>
    tl.to(dot, { motionPath: { path, start, end }, duration }, at)
      .fromTo(trace, { drawSVG: 0 }, { drawSVG: '100%', duration }, '<');

  const setStep = (n: number) => {
    for (const el of steps) el.classList.toggle('is-on', Number(el.dataset.step) <= n);
    beats.forEach((b, i) => b.classList.toggle('is-on', i + 1 === n));
  };

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    root.classList.add('is-synced');
    setStep(1);
    gsap.set(dot, { x: 70, y: 60, visibility: 'visible' });
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: beats[0], start: 'center center', endTrigger: beats[beats.length - 1], end: 'center center', scrub: 0.8 },
    });
    leg(tl, 0, 0.5, trace1, 0);
    leg(tl, 0.5, 1, trace2, 1);
    beats.forEach((b, i) =>
      ScrollTrigger.create({ trigger: b, start: 'top center', end: 'bottom center', onToggle: (self) => self.isActive && setStep(i + 1) }),
    );
    return () => root.classList.remove('is-synced');
  });

  mm.add('(max-width: 899.98px)', () => {
    gsap.set(dot, { x: 70, y: 60, visibility: 'visible' });
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
    leg(tl, 0, 0.5, trace1, 0.2, 1.3);
    leg(tl, 0.5, 1, trace2, '+=0.35', 1.3);
    tl.fromTo(root.querySelector('.diagram__end'), { scale: 1 }, { scale: 1.35, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' });
    ScrollTrigger.create({ trigger: diagram, start: 'top 70%', once: true, onEnter: () => { tl.play(); } });
  });
}
