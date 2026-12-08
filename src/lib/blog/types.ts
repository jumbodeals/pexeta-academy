// lib/blog/types.ts: the Pexeta Academy blog (colleges, admissions, GD-WAT-PI, comparisons, CAT explainers).
// Same block model as the chapter notes, plus FAQs and a mandatory Sources list.
import type { Block } from "../content/types";
import type { Source } from "../types";

export type BlogCategorySlug = "colleges" | "admissions" | "gd-wat-pi" | "compare" | "cat-explained";

export type BlogCategory = {
  slug: BlogCategorySlug;
  name: string;
  intro: string; // shown on the category page
  covers: string[]; // what kind of posts go here
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "admissions",
    name: "Admissions & cut-offs",
    intro: "How each institute shortlists and selects after CAT: eligibility, cut-offs, application rating, weights in the final score, and the dates. Every figure comes from the institute's own admission policy, linked.",
    covers: ["Admission policy explainers, one institute at a time", "CAT cut-offs as published by the institute", "Shortlist and final-selection weights", "Admission calendars"],
  },
  {
    slug: "colleges",
    name: "College profiles",
    intro: "One page per business school: programmes, intake, fees and placements, taken from the school's official website, fee notice and placement report.",
    covers: ["Programme, batch size and campus", "Fees from the official fee notice", "Placement figures from the audited placement report", "Selection process at a glance"],
  },
  {
    slug: "gd-wat-pi",
    name: "GD, WAT & interview",
    intro: "What happens after the shortlist: which format each institute uses (group discussion, written ability test, analytical writing, personal interview), how it is weighted, and how to prepare.",
    covers: ["Format used by each institute, from its policy", "Weight of WAT, GD and PI in final selection", "Preparation guides"],
  },
  {
    slug: "compare",
    name: "Comparisons",
    intro: "Side-by-side comparisons of institutes and programmes on official numbers only: cut-offs, selection weights, fees and placements.",
    covers: ["Institute vs institute", "Programme vs programme (e.g. two-year PGP vs one-year PGPX)", "Older IIMs vs newer IIMs on published data"],
  },
  {
    slug: "cat-explained",
    name: "CAT explained",
    intro: "How CAT itself works: pattern, scoring and normalisation, percentiles, the answer key and the result, from the official CAT website and notices.",
    covers: ["Exam pattern and marking", "Scores, normalisation and percentiles", "Result and score-card explainers"],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  titleTag: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategorySlug;
  datePublished: string; // YYYY-MM-DD
  dateModified: string;
  readMinutes: number;
  keywords: string[];
  intro: string;
  body: Block[];
  faq?: { q: string; a: string }[];
  sources: Source[]; // required: every post lists the official documents it rests on
  /** Internal note on how each figure was checked. Never rendered. */
  verifyNote: string;
};
