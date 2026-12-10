// lib/content/reviewed.ts: which chapter notes and practice sets Google may index.
// 10 Dec 2026: Bala approved all chapter notes and practice sets, including
// future sets and new chapters, so everything is indexable by default.
// To keep a page out of Google (e.g. while a fix is pending), add it to HOLD:
// key "<section>/<chapter>", with note: true and/or the set numbers.
export const HOLD: Record<string, { note?: boolean; sets?: number[] }> = {};

export const isNoteReviewed = (section: string, chapter: string) => !HOLD[`${section}/${chapter}`]?.note;
export const isSetReviewed = (section: string, chapter: string, n: number) =>
  !HOLD[`${section}/${chapter}`]?.sets?.includes(n);
export const anySetReviewed = (_section: string, _chapter: string) => true;

export const NOINDEX = { robots: { index: false, follow: true } } as const;
