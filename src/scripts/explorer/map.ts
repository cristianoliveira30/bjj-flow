// Flow Map: draw the lines in on scroll (column by column) and trace a node's paths on hover/focus.
import { gsap, reducedMotion, ScrollTrigger } from '../motion';

export function initMap(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>('[data-map]')!;
  const caption = root.querySelector<HTMLElement>('[data-map-caption]')!;
  const edges = [...svg.querySelectorAll<SVGPathElement>('.map-edge')];
  const nodes = [...svg.querySelectorAll<SVGAElement>('.map-node')];
  const nodeById = new Map(nodes.map((n) => [n.dataset.id!, n]));
  caption.hidden = false; // tracing needs JS, so does its hint

  // ---- tracing ----
  let active: string | null = null;
  const trace = (id: string | null) => {
    if (id === active) return;
    active = id;
    svg.classList.toggle('is-tracing', !!id);
    nodes.forEach((n) => n.classList.remove('is-on', 'is-focus'));
    for (const e of edges) {
      const on = !!id && (e.dataset.from === id || e.dataset.to === id);
      e.classList.toggle('is-on', on);
      if (on) [e.dataset.from, e.dataset.to].forEach((x) => nodeById.get(x!)?.classList.add('is-on'));
    }
    const node = id ? nodeById.get(id) : null;
    node?.classList.add('is-on', 'is-focus');
    caption.textContent = node?.getAttribute('aria-label') ?? caption.dataset.hint!;
  };
  for (const n of nodes) {
    n.addEventListener('pointerenter', () => trace(n.dataset.id!));
    n.addEventListener('focus', () => trace(n.dataset.id!));
    n.addEventListener('blur', () => trace(null));
  }
  svg.addEventListener('pointerleave', () => trace(document.activeElement instanceof SVGAElement ? (document.activeElement.dataset.id ?? null) : null));

  if (reducedMotion) return;

  // ---- draw-in, staggered by category column ----
  const draws = [...svg.querySelectorAll<SVGPathElement>('[data-col]:is(.map-edge, .map-draw)')];
  const cols = Math.max(...nodes.map((n) => +n.dataset.col!));
  const dots = svg.querySelectorAll('.map-node__dot, .map-node__ring');
  const labels = svg.querySelectorAll('.map-node text');
  gsap.set(draws, { drawSVG: '0%' });
  gsap.set(dots, { scale: 0, transformOrigin: '50% 50%' });
  gsap.set(labels, { autoAlpha: 0, x: -6 });
  gsap.set(svg.querySelectorAll('.map-tree, .map-guides'), { autoAlpha: 0 });

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.out' },
    // dasharray is DrawSVG's while drawing; hand it back to CSS so dashed lines keep their style
    onComplete: () => gsap.set(draws, { clearProps: 'strokeDasharray,strokeDashoffset' }),
  });
  tl.to(svg.querySelectorAll('.map-guides'), { autoAlpha: 1, duration: 0.6 }, 0);
  const add = (targets: Element[], vars: gsap.TweenVars, at: number) => targets.length && tl.to(targets, vars, at);
  for (let c = 0; c <= cols; c++) {
    const at = c * 0.16;
    const colNodes = nodes.filter((n) => +n.dataset.col! === c);
    add(colNodes.flatMap((n) => [...n.querySelectorAll('.map-node__dot, .map-node__ring')]), { scale: 1, duration: 0.5, stagger: 0.025, ease: 'back.out(2.5)' }, at);
    add(colNodes.flatMap((n) => [...n.querySelectorAll('text')]), { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.025 }, at + 0.05);
    add(draws.filter((d) => +d.dataset.col! === c), { drawSVG: '100%', duration: 1.1, stagger: 0.015, ease: 'power2.inOut' }, at + 0.15);
  }
  tl.to(svg.querySelectorAll('.map-tree'), { autoAlpha: 1, duration: 0.6 }, 0.4);

  ScrollTrigger.create({ trigger: svg, start: 'top 80%', once: true, onEnter: () => void tl.play() });
}
