// No imports: shared by the explorer (browser) and node --test (score.test.ts).
/** Points of the side being played now. Switching sides swaps the two scores, so each fighter keeps their own. */
export function sideScore(steps: { via: { pts: number } | null; switched?: boolean }[]): number {
  let [mine, theirs] = [0, 0];
  for (const s of steps) {
    if (s.switched) [mine, theirs] = [theirs, mine];
    mine += s.via?.pts ?? 0;
  }
  return mine;
}
