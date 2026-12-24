// Flow Explorer: a tiny state machine player. Plain DOM; GSAP only decorates state changes.
import { Flip, gsap, lenis, reducedMotion, ScrollTrigger } from '../motion';
import { fill } from '../../i18n/explorer';
import { sideScore } from '../../lib/score';
import type { ClientExit, ClientGraph, ClientState, Mod } from '../../lib/client-graph';

interface Step { state: string | null; via: ClientExit | null; switched?: boolean }
type Kind = 'move' | 'switch' | 'jump';

const ENTITY: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ENTITY[c]);
const ARROW = '<svg class="ex-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const OUT = '<svg class="ex-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h8v8M13 3 3 13" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const PLAY = '<svg class="ex-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10l8-5z" fill="currentColor"/></svg>';
const SWAP = '<svg class="ex-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h11l-3-3M14 11H3l3 3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

export function initExplorer(root: HTMLElement) {
  const g: ClientGraph = JSON.parse(root.querySelector('[data-ex-graph]')!.textContent!);
  const t = g.t;
  const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel)!;
  const app = $<HTMLElement>('[data-ex-app]');
  const card = $<HTMLElement>('[data-ex-card]');
  const exitsEl = $<HTMLElement>('[data-ex-exits]');
  const trail = $<HTMLElement>('[data-ex-trail]');
  const trailList = trail.querySelector('ol')!;
  const dot = $<HTMLElement>('.ex-trail__dot');
  const live = $<HTMLElement>('[data-ex-live]');
  const startSel = $<HTMLSelectElement>('[data-ex-start]');
  const undoBtn = $<HTMLButtonElement>('[data-ex-undo]');
  const pointsEl = $<HTMLElement>('[data-ex-points]');
  const movesEl = $<HTMLElement>('[data-ex-moves]');
  const modeBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-mode]')];

  $<HTMLElement>('[data-ex-fallback]').hidden = true;
  app.hidden = false;

  let start = g.states[startSel.value] ? startSel.value : g.start;
  let mode: Mod = 'ambos';
  let steps: Step[] = [{ state: start, via: null }];
  let anim: gsap.core.Timeline | null = null;
  let shown = { points: 0, dom: 0 };

  const cur = () => steps[steps.length - 1];
  const score = () => sideScore(steps);
  const moves = () => steps.filter((s) => s.via).length;
  const stateText = (s: ClientState) => `${s.name} · ${s.roleLabel}`;
  const visible = (e: ClientExit) => mode === 'ambos' || e.mod === 'ambos' || e.mod === mode;
  const otherSides = (s: ClientState) => Object.values(g.states).filter((o) => o.pos === s.pos && o.id !== s.id);

  // ---------- templates ----------
  function cardHTML(step: Step) {
    if (step.state === null) {
      const via = step.via!;
      const from = g.states[steps[steps.length - 2].state!];
      return `
        <div class="ex-card__top"><p class="eyebrow">${esc(t['ex.endsFight'])}</p></div>
        <h3 class="ex-card__name ex-finale__title" id="ex-name" tabindex="-1" data-flip-id="ex-name">${esc(t['ex.finish'])}</h3>
        <p class="ex-finale__tech display">${esc(via.name)}</p>
        <p class="ex-finale__sub">${esc(via.sub ?? '')}</p>
        <p class="ex-finale__from">${esc(fill(t['ex.finishFrom'], { state: stateText(from) }))}</p>`;
    }
    const s = g.states[step.state];
    const others = otherSides(s);
    const controls = s.controls.length
      ? `<ul class="ex-chips">${s.controls.map((c) => `<li class="chip">${esc(c)}</li>`).join('')}</ul>`
      : `<p class="ex-none muted">${esc(t['ex.noControls'])}</p>`;
    return `
      <div class="ex-card__top">
        <p class="eyebrow">${esc(t['ex.youAre'])}</p>
        <p class="ex-card__cat">${esc(s.catLabel)}${s.mod === 'kimono' ? ` · ${esc(g.mods.kimono)}` : ''}</p>
      </div>
      <h3 class="ex-card__name" id="ex-name" tabindex="-1" data-flip-id="ex-name">${esc(s.name)}</h3>
      <p class="ex-role"><span class="ex-role__mark" aria-hidden="true"></span>${esc(s.roleLabel)}</p>
      <div class="ex-meter">
        <span class="ex-label" id="ex-dom">${esc(t['ex.dominance'])}</span>
        <span class="ex-meter__track" role="meter" aria-labelledby="ex-dom" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${s.dom}">
          <span class="ex-meter__fill"></span>
        </span>
        <span class="ex-meter__val" aria-hidden="true">${s.dom}<small>/10</small></span>
      </div>
      <div class="ex-controls"><p class="ex-label">${esc(t['ex.controls'])}</p>${controls}</div>
      <div class="ex-card__actions">
        ${others.map((o) => `<button type="button" class="btn ex-btn" data-switch="${esc(o.id)}" aria-label="${esc(fill(t['ex.otherSideTo'], { role: o.roleLabel }))}">${SWAP}${esc(t['ex.otherSide'])} <span class="muted">· ${esc(o.roleLabel)}</span></button>`).join('')}
        <a class="btn ex-btn" href="${esc(s.href)}">${esc(t['ex.positionPage'])}${OUT}</a>
      </div>`;
  }

  function exitHTML(e: ClientExit) {
    const to = e.to ? g.states[e.to] : null;
    const dest = to
      ? `<span data-flip-id="ex-name">${esc(to.name)}</span><span class="ex-exit__role"><span class="visually-hidden">, </span>${esc(to.roleLabel)}</span>`
      : `<span class="accent" data-flip-id="ex-name">${esc(t['map.finish'])}</span><span class="ex-exit__role"><span class="visually-hidden">, </span>${esc(e.sub ?? '')}</span>`;
    const tag = e.mod !== 'ambos' ? `<span class="ex-tag">${esc(g.mods[e.mod])}</span>` : '';
    const req = e.req.length ? `<span class="ex-exit__req"><span class="ex-label">${esc(t['ex.requires'])}</span> ${e.req.map(esc).join(' · ')}</span>` : '';
    const pts = e.to
      ? e.pts ? `<span class="ex-exit__pts" aria-hidden="true">${esc(fill(t['ex.pts'], { n: e.pts }))}</span><span class="visually-hidden">, ${esc(fill(t['ex.ptsLabel'], { n: e.pts }))}</span>` : ''
      : `<span class="ex-exit__end" aria-hidden="true"></span>`;
    return `
      <li class="ex-exit${e.to ? '' : ' ex-exit--sub'}">
        <button type="button" class="ex-exit__go" data-exit="${esc(e.id)}">
          <span class="ex-exit__name">${esc(e.name)}${tag}</span>
          <span class="ex-exit__dest">${ARROW}${dest}</span>
          ${req}
          ${pts}
        </button>
        ${e.vid ? `<a class="ex-exit__link ex-exit__vid" href="${esc(e.vid)}" aria-label="${esc(fill(t['ex.video'], { name: e.name }))}">${PLAY}</a>` : ''}
        <a class="ex-exit__link" href="${esc(e.href)}" aria-label="${esc(fill(t['ex.techniquePage'], { name: e.name }))}">${OUT}</a>
      </li>`;
  }

  function exitsHTML(step: Step) {
    if (step.state === null)
      return `
        <div class="ex-msg ex-msg--end">
          <p class="ex-msg__text">${esc(fill(t['ex.finishText'], { n: moves(), p: score() }))}</p>
          <button type="button" class="btn btn--primary" data-again>${esc(t['ex.again'])}${ARROW}</button>
        </div>`;
    const all = g.exits[step.state] ?? [];
    const list = all.filter(visible);
    const hidden = all.length - list.length;
    const hiddenNote = hidden
      ? `<p class="ex-hidden muted">${esc(fill(t['ex.hidden'], { n: hidden, mode: g.mods[mode] }))} <button type="button" class="ex-link" data-show-all>${esc(t['ex.showAll'])}</button></p>`
      : '';
    if (!list.length) {
      const others = otherSides(g.states[step.state]);
      return `
        <div class="ex-msg">
          <p class="ex-msg__title display">${esc(t['ex.deadEndTitle'])}</p>
          <p class="muted">${esc(t['ex.deadEndText'])}</p>
          ${hiddenNote}
          <div class="ex-card__actions">
            ${steps.length > 1 ? `<button type="button" class="btn ex-btn" data-undo>${esc(t['ex.undo'])}</button>` : ''}
            ${others.map((o) => `<button type="button" class="btn ex-btn" data-switch="${esc(o.id)}">${SWAP}${esc(fill(t['ex.otherSideTo'], { role: o.roleLabel }))}</button>`).join('')}
          </div>
        </div>`;
    }
    const groups = g.tipos
      .map((tp) => ({ ...tp, items: list.filter((e) => e.tipo === tp.id) }))
      .filter((gr) => gr.items.length);
    return `
      <div class="ex-exits__head">
        <h3 class="ex-label">${esc(t['ex.exits'])}</h3>
        <span class="ex-exits__count">${list.length}</span>
      </div>
      ${hiddenNote}
      ${groups
        .map(
          (gr) => `
        <section class="ex-group${gr.id === 'finalizacao' ? ' ex-group--sub' : ''}" aria-labelledby="ex-g-${gr.id}">
          <h4 class="ex-group__title" id="ex-g-${gr.id}">${esc(gr.label)} <span>${gr.items.length}</span></h4>
          <ul class="ex-list" role="list">${gr.items.map(exitHTML).join('')}</ul>
        </section>`,
        )
        .join('')}`;
  }

  function trailHTML() {
    return steps
      .map((s, i) => {
        const last = i === steps.length - 1;
        const via = s.via
          ? `<span class="ex-step__via">${esc(s.via.name)}${s.via.pts ? ` <b>+${s.via.pts}</b>` : ''}</span>`
          : s.switched ? `<span class="ex-step__via">${SWAP}</span>` : '';
        const name = s.state ? stateText(g.states[s.state]) : t['map.finish'];
        const label = i === 0 ? `<small>${esc(t['ex.trailStart'])}</small>` : '';
        const crumb = last
          ? `<span class="ex-step__state" aria-current="step">${label}${esc(name)}</span>`
          : `<button type="button" class="ex-step__state" data-goto="${i}" aria-label="${esc(fill(t['ex.goto'], { state: name }))}">${label}${esc(name)}</button>`;
        return `<li class="ex-step${s.state === null ? ' ex-step--sub' : ''}">${via}${crumb}</li>`;
      })
      .join('');
  }

  // ---------- render + motion ----------
  function render(kind: Kind, source?: Element | null) {
    anim?.progress(1).kill();
    const step = cur();
    const animate = !reducedMotion;
    const flipState = animate ? Flip.getState(source ? [card, source] : [card]) : null;
    const prevDot = dotTarget();

    card.innerHTML = cardHTML(step);
    card.classList.toggle('is-finale', step.state === null);
    exitsEl.innerHTML = exitsHTML(step);
    trailList.innerHTML = trailHTML();
    undoBtn.disabled = steps.length < 2;

    const dom = step.state ? g.states[step.state].dom : 10;
    const pts = score();
    const fillEl = card.querySelector<HTMLElement>('.ex-meter__fill');
    movesEl.textContent = String(moves());
    trail.scrollLeft = trail.scrollWidth;
    const nextDot = dotTarget();

    if (!animate) {
      fillEl?.style.setProperty('transform', `scaleX(${dom / 10})`);
      pointsEl.textContent = String(pts);
      placeDot(nextDot);
      shown = { points: pts, dom };
      return;
    }

    const heading = card.querySelector('[data-flip-id="ex-name"]');
    const tl = (anim = gsap.timeline({ defaults: { ease: 'power3.out' } }));
    tl.add(
      Flip.from(flipState!, {
        targets: kind === 'move' && source ? [card, heading] : [card],
        duration: 0.55,
        ease: 'expo.out',
        nested: true,
        scale: true,
        zIndex: 5,
      }),
      0,
    );
    const rest = [...card.children].filter((el) => !el.contains(heading));
    tl.from(rest, { autoAlpha: 0, y: 10, duration: 0.4, stagger: 0.04 }, kind === 'move' ? 0.12 : 0);
    if (kind !== 'move') tl.from(heading, { autoAlpha: 0, y: 14, duration: 0.4 }, 0);
    tl.from(exitsEl.querySelectorAll('.ex-exits__head, .ex-group, .ex-msg, .ex-hidden'), { autoAlpha: 0, y: 16, duration: 0.4, stagger: 0.05 }, 0.08);
    if (fillEl) tl.fromTo(fillEl, { scaleX: shown.dom / 10 }, { scaleX: dom / 10, duration: 0.7, ease: 'expo.out' }, 0.1);
    const counter = { v: shown.points };
    tl.to(counter, { v: pts, duration: 0.6, ease: 'power2.out', onUpdate: () => void (pointsEl.textContent = String(Math.round(counter.v))) }, 0.15);
    if (pts > shown.points) tl.fromTo(pointsEl, { scale: 1.35 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' }, 0.15);
    // the dot rides along the trail from the previous state to the new one
    if (prevDot && nextDot && kind === 'move') {
      placeDot(prevDot);
      const newStep = trailList.lastElementChild!;
      tl.from(newStep, { autoAlpha: 0, x: -12, duration: 0.35 }, 0.05);
      tl.to(dot, { x: nextDot.x, y: nextDot.y, duration: 0.55, ease: 'power2.inOut' }, 0);
    } else placeDot(nextDot);
    shown = { points: pts, dom };
  }

  function dotTarget() {
    const el = trailList.lastElementChild?.querySelector<HTMLElement>('.ex-step__state');
    if (!el) return null;
    const box = trail.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - box.left + trail.scrollLeft + 6, y: r.top - box.top + r.height / 2 };
  }
  function placeDot(p: { x: number; y: number } | null) {
    if (p) gsap.set(dot, { x: p.x, y: p.y, autoAlpha: 1 });
  }

  function announce(msg: string) {
    live.textContent = '';
    requestAnimationFrame(() => (live.textContent = msg));
  }

  function focusHeading() {
    const h = card.querySelector<HTMLElement>('#ex-name');
    h?.focus({ preventScroll: true });
    // On narrow screens the card sits above the exits: bring it back into view.
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
    // measure the stage, not the card: the card is mid-Flip (transformed) right now
    const stage = card.parentElement!;
    const top = stage.getBoundingClientRect().top;
    if (top < header || top > innerHeight * 0.6) {
      // absolute target from the real scroll position: Lenis' element offset goes stale while pinned sections resize
      const y = scrollY + top - header - 12;
      if (lenis) lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y });
    }
  }

  // ---------- actions ----------
  function move(id: string, source: Element | null) {
    const step = cur();
    const e = step.state ? g.exits[step.state]?.find((x) => x.id === id) : undefined;
    if (!e) return;
    steps.push({ state: e.to, via: e });
    render('move', source?.querySelector('[data-flip-id="ex-name"]'));
    focusHeading();
    announce(
      e.to
        ? fill(t['ex.announceMove'], { tech: e.name, state: stateText(g.states[e.to]), pts: e.pts, score: score() })
        : fill(t['ex.announceFinish'], { tech: e.name, sub: e.sub ?? '', score: score() }),
    );
  }

  function switchSide(id: string) {
    if (!g.states[id]) return;
    steps.push({ state: id, via: null, switched: true });
    render('switch');
    focusHeading();
    announce(fill(t['ex.announceSwitch'], { state: stateText(g.states[id]) }));
  }

  function jump(next: Step[], focus = true) {
    steps = next;
    render('jump');
    if (focus) focusHeading();
    const s = cur().state;
    announce(s ? fill(t['ex.announceStart'], { state: stateText(g.states[s]) }) : '');
  }

  const restart = (focus = true) => jump([{ state: start, via: null }], focus);

  root.addEventListener('click', (ev) => {
    const el = (ev.target as Element).closest<HTMLElement>('button');
    if (!el || !root.contains(el)) return;
    const d = el.dataset;
    if (d.exit) move(d.exit, el);
    else if (d.switch) switchSide(d.switch);
    else if (d.goto) jump(steps.slice(0, +d.goto + 1));
    else if (d.mode) setMode(d.mode as Mod);
    // the button is re-rendered away: move focus to the now-pressed mode button
    else if ('showAll' in d) { setMode('ambos'); modeBtns.find((b) => b.dataset.mode === 'ambos')?.focus(); }
    else if ('again' in d || 'exRestart' in d) restart();
    else if ('undo' in d || 'exUndo' in d) {
      // keep focus on the toolbar Back button while it stays usable
      if (steps.length > 1) jump(steps.slice(0, -1), !('exUndo' in d) || steps.length <= 2);
    }
  });

  function setMode(m: Mod) {
    mode = m;
    modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    exitsEl.innerHTML = exitsHTML(cur());
    if (!reducedMotion) gsap.from(exitsEl.children, { autoAlpha: 0, y: 8, duration: 0.3, stagger: 0.03, ease: 'power2.out' });
  }

  startSel.addEventListener('change', () => {
    start = startSel.value;
    restart(false); // never pull focus out of a select while the user is choosing
  });

  // Playing changes the section's height; triggers further down the page must re-measure.
  let refreshTimer = 0;
  new ResizeObserver(() => {
    if (!gsap.isTweening(dot)) placeDot(dotTarget()); // crumbs reflow on resize / font swap
    clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
  }).observe(app);

  render('jump');
}
