// No imports: shared by build code and browser scripts.
/** Accent- and case-insensitive form used by the technique search (build index and browser query). */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
