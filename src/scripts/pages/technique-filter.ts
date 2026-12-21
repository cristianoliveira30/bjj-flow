// Client-side filtering for /tecnicas/. Without JS the form is hidden (CSS, .has-js) and every card is listed.
// Cards carry data-tipo, data-mods ("kimono sem-kimono"), data-faixa (belt index) and data-search
// (pt + en names, aliases and positions, already accent-free).
import { gsap, Flip, ScrollTrigger, reducedMotion } from '../motion';

const form = document.querySelector<HTMLFormElement>('[data-filters]');
if (form) {
  const items = [...document.querySelectorAll<HTMLElement>('[data-results] > li')];
  const input = form.querySelector<HTMLInputElement>('input[type="search"]')!;
  const count = form.querySelector<HTMLElement>('[data-f-count]')!;
  const reset = form.querySelector<HTMLButtonElement>('[data-f-reset]')!;
  const empty = document.querySelector<HTMLElement>('[data-f-empty]')!;
  const tipoBtns = [...form.querySelectorAll<HTMLButtonElement>('[data-f-tipo]')];
  const modBtns = [...form.querySelectorAll<HTMLButtonElement>('[data-f-mod]')];
  const faixaBtns = [...form.querySelectorAll<HTMLButtonElement>('[data-f-faixa]')];

  // Same rule as normalize() in components/content/helpers.ts.
  const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const pressed = (b: HTMLButtonElement) => b.getAttribute('aria-pressed') === 'true';
  const press = (b: HTMLButtonElement, on: boolean) => b.setAttribute('aria-pressed', String(on));

  let revealed = false;
  function apply() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    const tipos = tipoBtns.filter(pressed).map((b) => b.dataset.fTipo!);
    const mod = modBtns.find(pressed)?.dataset.fMod ?? '';
    const faixaBtn = faixaBtns.find(pressed);
    const faixa = faixaBtn ? Number(faixaBtn.dataset.fFaixa) : Infinity;

    const flip = reducedMotion ? null : Flip.getState(items);
    // Once the user filters, scroll reveals would fight Flip: show every card as-is.
    if (!revealed) { gsap.set(items, { opacity: 1, y: 0 }); revealed = true; }

    let shown = 0;
    for (const li of items) {
      const ok =
        (!tipos.length || tipos.includes(li.dataset.tipo!)) &&
        (!mod || li.dataset.mods!.split(' ').includes(mod)) &&
        Number(li.dataset.faixa) <= faixa &&
        words.every((w) => li.dataset.search!.includes(w));
      li.hidden = !ok;
      if (ok) shown++;
    }
    count.textContent = count.dataset.template!.replace('{n}', String(shown)).replace('{total}', String(items.length));
    empty.hidden = shown > 0;
    reset.hidden = !(words.length || tipos.length || mod || faixaBtn);

    if (flip)
      Flip.from(flip, {
        duration: 0.6,
        ease: 'expo.out',
        absolute: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out' }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3, ease: 'power2.in' }),
        onComplete: () => ScrollTrigger.refresh(),
      });
  }

  tipoBtns.forEach((b) => b.addEventListener('click', () => { press(b, !pressed(b)); apply(); }));
  // single-choice groups
  modBtns.forEach((b) => b.addEventListener('click', () => { modBtns.forEach((o) => press(o, o === b)); apply(); }));
  faixaBtns.forEach((b) =>
    b.addEventListener('click', () => {
      const on = !pressed(b);
      faixaBtns.forEach((o) => press(o, on && o === b));
      apply();
    }),
  );
  let timer = 0;
  input.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(apply, 120); });
  form.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
  form.addEventListener('reset', () => {
    // runs before the browser clears the input; let it finish first
    setTimeout(() => {
      tipoBtns.forEach((b) => press(b, false));
      faixaBtns.forEach((b) => press(b, false));
      modBtns.forEach((b) => press(b, !b.dataset.fMod));
      apply();
      input.focus();
    });
  });
}
