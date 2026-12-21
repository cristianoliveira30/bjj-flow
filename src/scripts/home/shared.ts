/** Pin scroll scenes only when they fit: on short screens (laptops ~657px tall) the pinned hero hides its CTA
 *  and the ladder overflows, so those get the unpinned layout. */
export const PIN_MQ = '(min-width: 900px) and (min-height: 760px)';
export const NO_PIN_MQ = '(max-width: 899.98px), (max-height: 759.98px)';

/** Height of the sticky site header; pinned sections start below it. */
export const headerOffset = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
