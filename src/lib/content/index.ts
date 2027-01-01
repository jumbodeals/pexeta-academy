// lib/content/index.ts: every chapter that has a note or a test. Add new chapters here.
import type { ChapterContent } from "./types";
import { qaPercentages } from "./qa-percentages";
import { qaProfitLossDiscount } from "./qa-profit-loss-discount";
import { qaInterest } from "./qa-interest";
import { varcParaJumbles } from "./varc-para-jumbles";
import { qaRatioProportion } from "./qa-ratio-proportion";
import { varcOddSentenceOut } from "./varc-odd-sentence-out";
import { qaAverages } from "./qa-averages";
import { dilrArrangements } from "./dilr-arrangements";
import { qaMixturesAlligations } from "./qa-mixtures-alligations";
import { varcParaSummary } from "./varc-para-summary";
import { dilrVennDiagrams } from "./dilr-venn-diagrams";
import { dilrTables } from "./dilr-tables";
import { dilrGroupingSelection } from "./dilr-grouping-selection";
import { qaTimeWork } from "./qa-time-work";
import { qaTimeSpeedDistance } from "./qa-time-speed-distance";
import { qaLinearEquations } from "./qa-linear-equations";
import { qaQuadraticEquations } from "./qa-quadratic-equations";
import { varcSentencePlacement } from "./varc-sentence-placement";
import { dilrScheduling } from "./dilr-scheduling";
import { dilrGamesTournaments } from "./dilr-games-tournaments";
import { varcReadingComprehension } from "./varc-reading-comprehension";
import { qaInequalitiesModulus } from "./qa-inequalities-modulus";
import { SECTIONS } from "../cat";

export const CONTENT: ChapterContent[] = [qaPercentages, qaProfitLossDiscount, qaInterest, qaRatioProportion, qaAverages, qaMixturesAlligations, qaTimeWork, qaTimeSpeedDistance, qaLinearEquations, qaQuadraticEquations, qaInequalitiesModulus, varcParaJumbles, varcOddSentenceOut, varcParaSummary, varcSentencePlacement, dilrArrangements, dilrVennDiagrams, dilrTables, dilrGroupingSelection, dilrScheduling, dilrGamesTournaments, varcReadingComprehension];

export function getContent(section: string, chapter: string) {
  return CONTENT.find((c) => c.section === section && c.chapter === chapter);
}

export function getChapterInfo(section: string, chapter: string) {
  const s = SECTIONS.find((x) => x.slug === section);
  if (!s) return undefined;
  for (const g of s.groups) {
    const c = g.chapters.find((x) => x.slug === chapter);
    if (c) return { section: s, group: g, chapter: c };
  }
  return undefined;
}

export function chapterUrl(section: string, chapter: string) {
  return `/cat/${section}/${chapter}`;
}

export function getSet(section: string, chapter: string, n: number) {
  return getContent(section, chapter)?.sets?.find((x) => x.n === n);
}

export function setUrl(section: string, chapter: string, n: number) {
  return `${chapterUrl(section, chapter)}/test/${n}`;
}
