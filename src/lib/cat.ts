// lib/cat.ts: CAT exam facts, topic map and updates.
// Rule: every date or rule shown here comes from an official notice or is credited to its source.
import type { Source } from "./types";

export const CAT_CHECKED = "2026-12-16"; // date the facts below were last checked

export const OFFICIAL_SITE = "https://iimcat.ac.in";

export const CAT_SOURCES: Record<string, Source> = {
  official: { title: "Official CAT website, iimcat.ac.in", url: "https://iimcat.ac.in", note: "registration, admit card, response sheet, answer key and results" },
  bulletin: {
    title: "CAT 2026 Information Bulletin (IIMs, July 2026)",
    url: "https://www.careerpower.in/blog/wp-content/uploads/2026/07/27104751/CAT_2026_Information_Bulletin_26-07-26.pdf",
    note: "copy of the official bulletin; the original is on iimcat.ac.in",
  },
  extension: {
    title: "CAT 2026 registration last date extended to September 22 (Careers360, 15 Sep 2026)",
    url: "https://news.careers360.com/cat-2026-registration-last-date-extended-september-22-apply-iimcat-ac-in-mba-pg-management-admissions-iim-applications-deadline",
  },
  feeExtension: {
    title: "CAT 2026 fee payment date extended to September 24 (Careers360, 22 Sep 2026)",
    url: "https://www.careers360.com/mba/articles/cat-2026-fee-payment-last-date",
  },
  convener: {
    title: "CAT 2026 conducted by IIM Indore; convener Prof. Aditya Billore (MBA Universe)",
    url: "https://www.mbauniverse.com/articles/cat-2024",
  },
  pattern: {
    title: "CAT 2026 Slot 1 analysis: 68 questions, 24 VARC, 22 DILR, 22 QA (Cracku, 29 Nov 2026)",
    url: "https://cracku.in/cat-2025-slot-1-analysis",
  },
  sectionTime: {
    title: "CAT exam pattern: 120 minutes, 40 minutes per section (Careers360)",
    url: "https://bschool.careers360.com/articles/cat-exam-pattern",
  },
  order: {
    title: "CAT 2026 Slot 1: timing, section order VARC, DILR, QA, 40 minutes per section (Toprankers)",
    url: "https://www.toprankers.com/cat-2026-slot-1-analysis",
  },
  questionTypes: {
    title: "CAT exam pattern: multiple-choice and type-in-the-answer (TITA) questions (PW)",
    url: "https://www.pw.live/mba/exams/cat-exam-pattern",
  },
  answerKey2026: {
    title: "CAT 2026 answer key released, response sheet out; objections 8 to 10 December (CareerIndia, 3 Dec 2026)",
    url: "https://www.careerindia.com/news/cat-2026-answer-key-released-response-sheet-out-at-iimcat-ac-in-069585.html",
  },
  objectionsClosed: {
    title: "CAT 2026 objection window closed on 10 December; scrutiny of objections began 11 December (CareerIndia, 11 Dec 2026)",
    url: "https://www.careerindia.com/news/cat-2026-result-date-final-answer-key-scorecard-release-timeline-011-69983.html",
  },
  answerKey2025: {
    title: "CAT 2025 answer key released on 4 December 2025 (PW)",
    url: "https://www.pw.live/mba/exams/cat-answer-key-2025",
  },
};

export type FactRow = { item: string; detail: string; source: keyof typeof CAT_SOURCES };

/** CAT 2026 at a glance. */
export const CAT_2026_FACTS: FactRow[] = [
  { item: "Conducted by", detail: "IIM Indore (CAT convener: Prof. Aditya Billore)", source: "convener" },
  { item: "Test date", detail: "Sunday, 29 November 2026, in three sessions", source: "bulletin" },
  { item: "Mode", detail: "Computer-based test in about 170 cities", source: "bulletin" },
  { item: "Eligibility", detail: "Bachelor's degree with at least 50% marks or equivalent CGPA (45% for SC, ST and PwBD candidates)", source: "bulletin" },
  { item: "Application fee", detail: "₹2,700; ₹1,350 for SC, ST and PwBD candidates", source: "bulletin" },
  { item: "Result", detail: "Likely to be declared by the first week of January 2027 (as stated in the bulletin)", source: "bulletin" },
  { item: "Score validity", detail: "Valid only till 31 December 2027", source: "bulletin" },
  { item: "Help desk", detail: "1800 210 0175", source: "bulletin" },
];

export type Update = {
  date: string;       // YYYY-MM-DD
  title: string;
  detail: string;
  status: "done" | "next";
  source: keyof typeof CAT_SOURCES;
};

/** Newest first. Add one row whenever the official site posts a notice. */
export const CAT_2026_UPDATES: Update[] = [
  { date: "2026-12-15", title: "Final answer key and result awaited", detail: "IIM Indore has not yet announced the date of the final answer key or the result. The CAT 2026 bulletin says the result is likely by the first week of January 2027. Check iimcat.ac.in for the official notice.", status: "next", source: "bulletin" },
  { date: "2026-12-10", title: "Objection window closed", detail: "The window to raise objections to the provisional answer key ran from 12 noon on 8 December to 11:55 p.m. on 10 December 2026. Scrutiny of the objections began on 11 December.", status: "done", source: "objectionsClosed" },
  { date: "2026-12-03", title: "Provisional answer key and response sheets released", detail: "IIM Indore released the CAT 2026 provisional answer key and candidates' response sheets on 3 December 2026, inside each candidate's login on iimcat.ac.in.", status: "done", source: "answerKey2026" },
  { date: "2026-11-29", title: "CAT 2026 held", detail: "The test was held on Sunday, 29 November 2026, in three sessions.", status: "done", source: "bulletin" },
  { date: "2026-11-04", title: "Admit cards released", detail: "Admit cards could be downloaded from 4 November 2026 until 29 November 2026.", status: "done", source: "bulletin" },
  { date: "2026-09-24", title: "Fee payment window closed", detail: "IIM Indore extended the fee payment date to 24 September 2026 for candidates who registered by 22 September.", status: "done", source: "feeExtension" },
  { date: "2026-09-22", title: "Registration closed (extended)", detail: "Registration, first due to close on 15 September 2026, was extended to 5:00 p.m. on 22 September 2026.", status: "done", source: "extension" },
  { date: "2026-08-03", title: "Registration opened", detail: "Registration opened at 10:00 a.m. on 3 August 2026 on iimcat.ac.in.", status: "done", source: "bulletin" },
];

export type Chapter = { slug: string; name: string; covers: string };
export type Group = { name: string; chapters: Chapter[] };
export type Section = {
  slug: string;
  code: string;
  name: string;
  questions: number;
  minutes: number;
  blurb: string;
  groups: Group[];
};

/**
 * Our topic map. The IIMs do not publish a CAT syllabus, so this map is Pexeta Academy's own
 * grouping of the areas each section tests. Every chapter-wise test and note hangs off these slugs.
 */
export const SECTIONS: Section[] = [
  {
    slug: "varc",
    code: "VARC",
    name: "Verbal Ability and Reading Comprehension",
    questions: 24,
    minutes: 40,
    blurb: "Reading passages with questions, plus short verbal-ability questions on how sentences and paragraphs fit together.",
    groups: [
      {
        name: "Reading comprehension",
        chapters: [
          { slug: "reading-comprehension", name: "Reading comprehension", covers: "Main idea, inference, tone, author's view and detail questions on passages of a few hundred words" },
        ],
      },
      {
        name: "Verbal ability",
        chapters: [
          { slug: "para-summary", name: "Paragraph summary", covers: "Choosing the option that best captures a paragraph" },
          { slug: "para-jumbles", name: "Paragraph jumbles", covers: "Putting four or five sentences in a logical order (typed answer)" },
          { slug: "odd-sentence-out", name: "Odd sentence out", covers: "Finding the sentence that does not belong with the rest" },
          { slug: "sentence-placement", name: "Sentence placement and completion", covers: "Finding where a sentence fits, or which sentence completes a paragraph" },
        ],
      },
    ],
  },
  {
    slug: "dilr",
    code: "DILR",
    name: "Data Interpretation and Logical Reasoning",
    questions: 22,
    minutes: 40,
    blurb: "Sets of four to six questions built on one table, chart or puzzle. Choosing which sets to attempt matters as much as solving them.",
    groups: [
      {
        name: "Data interpretation",
        chapters: [
          { slug: "tables", name: "Tables", covers: "Reading and calculating from tabular data" },
          { slug: "bar-line-charts", name: "Bar and line charts", covers: "Growth, share and comparison questions from charts" },
          { slug: "pie-charts", name: "Pie charts", covers: "Percentage and angle-based data" },
          { slug: "caselets", name: "Caselets and mixed graphs", covers: "Data given in a paragraph or across two or more charts" },
        ],
      },
      {
        name: "Logical reasoning",
        chapters: [
          { slug: "arrangements", name: "Linear and circular arrangements", covers: "Seating, ordering and ranking puzzles" },
          { slug: "grouping-selection", name: "Grouping and selection", covers: "Forming teams or committees under conditions" },
          { slug: "scheduling", name: "Scheduling", covers: "Assigning people or tasks to days and time slots" },
          { slug: "games-tournaments", name: "Games and tournaments", covers: "Knock-out and round-robin results, points tables" },
          { slug: "venn-diagrams", name: "Venn diagrams and sets", covers: "Overlapping groups with two, three or four sets" },
          { slug: "routes-networks", name: "Routes and networks", covers: "Paths, flows and connections between points" },
          { slug: "quant-puzzles", name: "Number-based puzzles", covers: "Puzzles that need arithmetic, such as scores, votes or investments" },
        ],
      },
    ],
  },
  {
    slug: "qa",
    code: "QA",
    name: "Quantitative Ability",
    questions: 22,
    minutes: 40,
    blurb: "School-level mathematics applied quickly: arithmetic, algebra, geometry, numbers and counting.",
    groups: [
      {
        name: "Arithmetic",
        chapters: [
          { slug: "percentages", name: "Percentages", covers: "Percentage change, successive change and comparisons" },
          { slug: "profit-loss-discount", name: "Profit, loss and discount", covers: "Cost price, marked price and successive discounts" },
          { slug: "interest", name: "Simple and compound interest", covers: "Interest, instalments and growth over time" },
          { slug: "ratio-proportion", name: "Ratio, proportion and variation", covers: "Ratios, partnerships and direct and inverse variation" },
          { slug: "averages", name: "Averages", covers: "Simple and weighted averages" },
          { slug: "mixtures-alligations", name: "Mixtures and alligations", covers: "Mixing quantities at different prices or strengths" },
          { slug: "time-work", name: "Time and work", covers: "Work rates, pipes and cisterns" },
          { slug: "time-speed-distance", name: "Time, speed and distance", covers: "Trains, boats, races and relative speed" },
        ],
      },
      {
        name: "Algebra",
        chapters: [
          { slug: "linear-equations", name: "Linear equations", covers: "Equations in one, two or three variables" },
          { slug: "quadratic-equations", name: "Quadratic equations", covers: "Roots, their sum and product, and the nature of roots" },
          { slug: "inequalities-modulus", name: "Inequalities and modulus", covers: "Solving inequalities and absolute-value equations" },
          { slug: "functions-graphs", name: "Functions and graphs", covers: "Domain, range, composite functions and graph shapes" },
          { slug: "logarithms", name: "Logarithms and exponents", covers: "Laws of indices and logarithms" },
          { slug: "progressions", name: "Progressions and series", covers: "Arithmetic and geometric progressions and sums" },
        ],
      },
      {
        name: "Number system",
        chapters: [
          { slug: "number-properties", name: "Number properties", covers: "Factors, multiples, HCF, LCM and divisibility" },
          { slug: "remainders", name: "Remainders and unit digits", covers: "Remainder rules and last-digit patterns" },
        ],
      },
      {
        name: "Geometry and mensuration",
        chapters: [
          { slug: "triangles", name: "Lines, angles and triangles", covers: "Congruence, similarity and triangle properties" },
          { slug: "circles", name: "Circles", covers: "Chords, tangents and angle properties" },
          { slug: "polygons", name: "Quadrilaterals and polygons", covers: "Areas, angles and diagonals" },
          { slug: "mensuration", name: "Mensuration", covers: "Areas and volumes of solids" },
          { slug: "coordinate-geometry", name: "Coordinate geometry", covers: "Lines, distances and areas on the coordinate plane" },
        ],
      },
      {
        name: "Counting and probability",
        chapters: [
          { slug: "permutations-combinations", name: "Permutations and combinations", covers: "Arrangements, selections and distributions" },
          { slug: "probability", name: "Probability", covers: "Basic and conditional probability" },
          { slug: "set-theory", name: "Set theory", covers: "Unions, intersections and maximum-minimum questions" },
        ],
      },
    ],
  },
];

export function chapterCount(s: Section) {
  return s.groups.reduce((n, g) => n + g.chapters.length, 0);
}

export function fmtDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
