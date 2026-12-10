// lib/content/reviewed.ts: what Bala has marked OK in the review docs.
// Until a chapter's note or a set is listed here, its page carries noindex and
// stays out of the sitemap. Key: "<section>/<chapter>". Add entries as reviews come in.
export const REVIEWED: Record<string, { note?: boolean; sets?: number[] }> = {
  // 10 Dec 2026: all practice sets written so far marked OK
  "qa/percentages": { sets: [1, 2, 3, 4, 5, 6, 7] },
  "qa/profit-loss-discount": { sets: [1, 2, 3, 4, 5, 6, 7] },
  "qa/interest": { sets: [1, 2, 3] },
};

export const isNoteReviewed = (section: string, chapter: string) => !!REVIEWED[`${section}/${chapter}`]?.note;
export const isSetReviewed = (section: string, chapter: string, n: number) =>
  !!REVIEWED[`${section}/${chapter}`]?.sets?.includes(n);
export const anySetReviewed = (section: string, chapter: string) => !!REVIEWED[`${section}/${chapter}`]?.sets?.length;

export const NOINDEX = { robots: { index: false, follow: true } } as const;
