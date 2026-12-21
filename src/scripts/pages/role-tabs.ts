// Role tabs on a position page. Without JS every role panel is shown stacked; with JS they become
// ARIA tabs. The hash (#baixo, #cima…) selects a role, so StatePill links open the right side.
import { gsap, lenis, reducedMotion } from '../motion';

const list = document.querySelector<HTMLElement>('[data-tablist]');
if (list) {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);
  const section = list.closest('section')!;

  const select = (i: number, { focus = false, animate = true, updateHash = true } = {}) => {
    tabs.forEach((tab, j) => {
      const on = i === j;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (updateHash) history.replaceState(null, '', `#${panels[i].id}`);
    if (animate && !reducedMotion) {
      gsap.killTweensOf(panels[i].querySelectorAll('[data-move], .col-title, .group-title, .empty'));
      gsap.fromTo(
        panels[i].querySelectorAll('[data-move], .col-title, .group-title, .empty'),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.03, clearProps: 'transform' },
      );
    }
  };

  section.classList.add('is-tabbed'); // ends the CSS pre-hide; `hidden` takes over
  panels.forEach((panel, j) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[j].id);
  });

  const fromHash = () => panels.findIndex((panel) => `#${panel.id}` === location.hash);
  const initial = fromHash();
  select(Math.max(initial, 0), { animate: false, updateHash: false });
  // Arrived on a role link: bring the tabs into view (layout changed after hiding panels).
  if (initial >= 0) requestAnimationFrame(() => (lenis ? lenis.scrollTo(section, { immediate: true }) : section.scrollIntoView()));

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select((next + tabs.length) % tabs.length, { focus: true });
  });
  window.addEventListener('hashchange', () => {
    const i = fromHash();
    if (i >= 0) select(i, { updateHash: false });
  });
}
