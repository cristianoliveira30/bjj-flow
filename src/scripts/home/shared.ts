/** Pin scroll scenes only when they fit: on short screens (laptops ~657px tall) the pinned hero hides its CTA
 *  and the ladder overflows, so those get the unpinned layout. */
export const PIN_MQ = '(min-width: 900px) and (min-height: 760px)';
export const NO_PIN_MQ = '(max-width: 899.98px), (max-height: 759.98px)';

/** Height of the sticky site header; pinned sections start below it. */
export const headerOffset = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;

/** Resolves when the page stops working hard: everything loaded, fonts in, and frames coming in steadily.
 *  An intro that starts earlier competes with the other scripts and stutters. Never waits more than 3s. */
export function settled(): Promise<void> {
  const quiet = async () => {
    if (document.readyState !== 'complete') await new Promise((ok) => addEventListener('load', ok, { once: true }));
    await document.fonts.ready;
    await new Promise<void>((ok) => {
      let last = performance.now(), steady = 0;
      const frame = (now: number) => {
        steady = now - last < 40 ? steady + 1 : 0;
        last = now;
        if (steady >= 8) ok();
        else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  };
  return Promise.race([quiet(), new Promise<void>((ok) => { setTimeout(ok, 3000); })]);
}
