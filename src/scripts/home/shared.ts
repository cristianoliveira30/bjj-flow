/** Height of the sticky site header; pinned sections start below it. */
export const headerOffset = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64;
