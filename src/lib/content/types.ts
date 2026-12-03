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
export type TitaQuestion = QuestionBase & { type: "tita"; answer: number; unit?: string };    // typed numeric answer
export type Question = McqQuestion | TitaQuestion;

export type ChapterContent = {
  section: string;  // SECTIONS slug
  chapter: string;  // chapter slug in that section
  note?: Note;
  test?: { minutes: number; questions: Question[] };
};
