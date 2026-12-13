// lib/content/types.ts: shapes for chapter notes and the question bank.
import type { Source } from "../types";

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "formula"; text: string; note?: string }
  | { kind: "example"; title: string; text: string; solution: string }
  | { kind: "tip"; text: string };

export type Note = {
  title: string;
  titleTag: string;
  metaDescription: string;
  intro: string;
  datePublished: string; // YYYY-MM-DD
  dateModified: string;
  body: Block[];
  sources: Source[];
};

export type Difficulty = "easy" | "medium" | "hard";

type QuestionBase = {
  id: string;                 // e.g. "qa-pct-001"
  difficulty: Difficulty;
  stem: string;
  solution: string;           // worked solution, **bold** and line breaks (\n) allowed
  /** Creation log: kept with every question as our record of originality. Not shown to users. */
  log: { written: string; by: string; reviewed?: string; basis: string };
};

export type McqQuestion = QuestionBase & { type: "mcq"; options: string[]; answer: number }; // answer = option index
export type TitaQuestion = QuestionBase & { type: "tita"; answer: number; unit?: string; plain?: boolean }; // plain: show the answer without digit grouping (e.g. a sentence order like 3142)    // typed numeric answer
export type Question = McqQuestion | TitaQuestion;

export type SetLevel = "easy" | "medium" | "hard" | "cat";

/** Every chapter has 7 practice sets of 10 questions, graded as agreed on 3 Dec 2026. */
export const SET_PLAN: { n: number; level: SetLevel; label: string; minutes: number; aim: string }[] = [
  { n: 1, level: "easy", label: "Easy", minutes: 15, aim: "Direct use of the concept and formulas" },
  { n: 2, level: "easy", label: "Easy", minutes: 15, aim: "Direct use of the concept and formulas" },
  { n: 3, level: "medium", label: "Medium", minutes: 20, aim: "Two-step problems and common traps" },
  { n: 4, level: "medium", label: "Medium", minutes: 20, aim: "Two-step problems and common traps" },
  { n: 5, level: "hard", label: "Hard", minutes: 25, aim: "The concept combined with other chapters, longer working" },
  { n: 6, level: "hard", label: "Hard", minutes: 25, aim: "The concept combined with other chapters, longer working" },
  { n: 7, level: "cat", label: "CAT level", minutes: 20, aim: "Mixed difficulty at CAT timing, about 2 minutes a question" },
];

/** Score (as a share of the maximum) at which the next set is suggested. */
export const NEXT_SET_AT = 0.7;

export type TestSet = { n: number; questions: Question[] };

export type ChapterContent = {
  section: string;  // SECTIONS slug
  chapter: string;  // chapter slug in that section
  note?: Note;
  sets?: TestSet[]; // only the sets written so far; the rest show as coming soon
};
