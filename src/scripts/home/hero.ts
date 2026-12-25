// Hero: the belt draws itself on load, then unties into the map as you scroll.
// Static markup is the finished map; here we rewind every line to its belt shape first.
import { gsap, lenis, SplitText, reducedMotion } from '../motion';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { headerOffset, NO_PIN_MQ, PIN_MQ, settled } from './shared';

gsap.registerPlugin(MorphSVGPlugin); // home only, so not in motion.ts

const root = document.querySelector<HTMLElement>('[data-hero]');
// home-anim gone = the 4s failsafe already showed the static map: don't rewind and replay it
if (root && !reducedMotion && document.documentElement.classList.contains('home-anim')) init(root);
document.documentElement.classList.add('home-ready');

function init(root: HTMLElement) {
  const q = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, root);
  const edges = q<SVGPathElement>('.hero__edge');
  const inkEdges = edges.filter((e) => !e.classList.contains('hero__edge--end'));
  const finish = root.querySelector<SVGPathElement>('.hero__finish')!;
  const nodes = q<HTMLElement>('.hero__node');
  const map = root.querySelector<HTMLElement>('.hero__map')!;
  const title = root.querySelector<HTMLElement>('.hero__title')!;

  // belt state: each line takes its belt piece; the final map shape is kept for the scroll morph
  for (const el of [...edges, finish]) {
    el.dataset.map = el.getAttribute('d')!;
    el.setAttribute('d', el.dataset.belt!);
  }
  gsap.set(inkEdges, { strokeOpacity: 1, strokeWidth: 2 });
  gsap.set(nodes, { autoAlpha: 0, scale: 0.7 });

  // ---- intro (on load) ----
  const split = SplitText.create(title, { type: 'words,chars' });
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  intro
    .from(split.chars, { yPercent: 115, duration: 1.2, stagger: 0.035 }, 0.1)
    .from(edges, { drawSVG: 0, duration: 2.6, ease: 'power3.inOut', stagger: 0.09 }, 0.3)
    .from('[data-belt-in]', { opacity: 0, duration: 1.4, ease: 'power2.out' }, 2.4)
    .from(finish, { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9 }, 3)
    .from(['.hero__eyebrow', '.hero__lead', '.hero__ctas', '.hero__caption'].map((s) => root.querySelector(s)), {
      autoAlpha: 0, y: 28, duration: 1.1, stagger: 0.09,
    }, 0.55)
    .from('[data-cue-in]', { autoAlpha: 0, y: -10, duration: 0.8 }, 3.4)
    // dashes were only for drawing; the morph changes path lengths
    .add(() => gsap.set(edges, { clearProps: 'strokeDasharray,strokeDashoffset' }));
  // everything is in its start state now: reveal (CSS hid it to avoid a flash)
  gsap.set(root.querySelectorAll('[data-intro]'), { visibility: 'visible' });
  // the veil (Hero.astro) covers the page until the browser can draw the intro without stuttering
  lenis?.stop();
  settled().then(() => {
    document.documentElement.classList.remove('home-wait');
    lenis?.start();
    intro.play();
  });

  // ---- scroll: the belt unties into the map ----
  const mm = gsap.matchMedia();
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  mm.add({ desktop: PIN_MQ, mobile: NO_PIN_MQ }, (ctx) => {
    const held = getComputedStyle(stage).position === 'sticky'; // phones: CSS holds the drawing on screen
    const desktop = !!ctx.conditions?.desktop;
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      scrollTrigger: desktop
        ? { trigger: root, start: () => `top top+=${headerOffset()}`, end: '+=170%', pin: true, scrub: 1, invalidateOnRefresh: true }
        : held
          ? { trigger: stage, start: () => `top top+=${parseFloat(getComputedStyle(stage).top)}`, end: () => `+=${innerHeight * 0.9}`, scrub: 0.5, invalidateOnRefresh: true }
          : { trigger: map, start: 'top 32%', end: 'bottom 30%', scrub: 1 },
    });
    tl.to('[data-cue-out]', { autoAlpha: 0, duration: 0.15, ease: 'none' }, 0)
      .to('[data-belt-out]', { opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.05);
    // untie order: the tails and the red bar slip first, then the knot, then the band opens
    const order = [...edges].sort((a, b) => Number(a.dataset.seq) - Number(b.dataset.seq));
    order.forEach((el, i) => tl.to(el, { morphSVG: el.dataset.map, duration: 0.42, ease: 'power3.inOut' }, 0.04 + i * 0.04));
    tl.to(inkEdges, { strokeOpacity: 0.5, strokeWidth: 1.5, duration: 0.4 }, 0.35)
      .to(finish, { morphSVG: finish.dataset.map, duration: 0.45 }, 0.4)
      .to(nodes, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.05, ease: 'expo.out' }, 0.6)
      .to({}, { duration: 0.15 }); // short hold on the finished map before unpinning
  });
}
