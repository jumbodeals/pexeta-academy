// lib/cat.ts: CAT exam facts, topic map and updates.
// Rule: every date or rule shown here comes from an official notice or is credited to its source.
import type { Source } from "./types";

export const CAT_CHECKED = "2026-12-25"; // date the facts below were last checked

export const OFFICIAL_SITE = "https://iimcat.ac.in";

export const CAT_SOURCES: Record<string, Source> = {
  official: { title: "Official CAT website, iimcat.ac.in", url: "https://iimcat.ac.in", note: "registration, admit card, response sheet, answer key and results" },
  bulletin: {
    title: "CAT 2026 Information Bulletin (IIMs, July 2026)",
    url: "https://iimcat.ac.in",
    note: "published on the official CAT website",
  },
  resultNews: {
    title: "Shiksha: CAT 2026 result out, 12 candidates score 100 percentile (23 Dec 2026)",
    url: "https://www.shiksha.com/news/mba-cat-2026-result-out-12-candidates-score-100-percentile-highest-from-state-blogId-249878",
    note: "reports IIM Indore's result declaration and media release",
  },
};

export type FactRow = { item: string; detail: string; source: keyof typeof CAT_SOURCES };

/** CAT 2026 at a glance. */
export const CAT_2026_FACTS: FactRow[] = [
  { item: "Conducted by", detail: "IIM Indore", source: "bulletin" },
  { item: "Test date", detail: "Sunday, 29 November 2026, in three sessions", source: "bulletin" },
  { item: "Mode", detail: "Computer-based test in about 170 cities", source: "bulletin" },
  { item: "Eligibility", detail: "Bachelor's degree with at least 50% marks or equivalent CGPA (45% for SC, ST and PwBD candidates)", source: "bulletin" },
  { item: "Application fee", detail: "₹2,700; ₹1,350 for SC, ST and PwBD candidates", source: "bulletin" },
  { item: "Result", detail: "Declared on 23 December 2026; scorecards are in each candidate's login on iimcat.ac.in", source: "resultNews" },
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
  { date: "2026-12-23", title: "Result declared", detail: "IIM Indore declared the CAT 2026 result on 23 December 2026, earlier than the bulletin's first-week-of-January timeline. Scorecards can be downloaded from the candidate login on iimcat.ac.in. As reported from IIM Indore's media release, 12 candidates scored 100 percentile and 24 scored 99.99 percentile. Individual IIMs now announce their own shortlists.", status: "done", source: "resultNews" },
  { date: "2026-12-17", title: "Final answer key released", detail: "IIM Indore issued a media release on the final answer key dated 17 December 2026, and the final answer key is available through the \"Candidate Response / Final Answer Key\" login on iimcat.ac.in.", status: "done", source: "official" },
  { date: "2026-12-10", title: "Objection window closed", detail: "The window to raise objections to the provisional answer key ran from 12 noon on 8 December to 11:55 p.m. on 10 December 2026. Scrutiny of the objections began on 11 December.", status: "done", source: "official" },
  { date: "2026-12-03", title: "Provisional answer key and response sheets released", detail: "IIM Indore released the CAT 2026 provisional answer key and candidates' response sheets on 3 December 2026, inside each candidate's login on iimcat.ac.in.", status: "done", source: "official" },
  { date: "2026-11-29", title: "CAT 2026 held", detail: "The test was held on Sunday, 29 November 2026, in three sessions.", status: "done", source: "bulletin" },
  { date: "2026-11-04", title: "Admit cards released", detail: "Admit cards could be downloaded from 4 November 2026 until 29 November 2026.", status: "done", source: "bulletin" },
  { date: "2026-09-24", title: "Fee payment window closed", detail: "IIM Indore extended the fee payment date to 24 September 2026 for candidates who registered by 22 September.", status: "done", source: "official" },
  { date: "2026-09-22", title: "Registration closed (extended)", detail: "Registration, first due to close on 15 September 2026, was extended to 5:00 p.m. on 22 September 2026.", status: "done", source: "official" },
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
