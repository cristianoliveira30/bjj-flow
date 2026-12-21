// Video timestamps as written in the YAML: "m:ss" or "h:mm:ss".
export const TIME_RE = /^(?:\d+:[0-5]\d|\d+:[0-5]\d:[0-5]\d)$/;

/** "1:23" -> 83, "1:02:03" -> 3723; NaN if malformed. */
export function parseTime(s: string): number {
  if (!TIME_RE.test(s)) return NaN;
  return s.split(':').reduce((acc, part) => acc * 60 + Number(part), 0);
}

/** 83 -> "1:23", 3723 -> "1:02:03". */
export function formatTime(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}
