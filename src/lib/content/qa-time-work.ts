// QA › Arithmetic › Time and work. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-22", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaTimeWork: ChapterContent = {
  section: "qa",
  chapter: "time-work",
  note: {
    title: "Time and work for CAT: work rates, efficiency, pipes and cisterns with worked examples",
    titleTag: "Time and work for CAT: rates, efficiency, pipes and cisterns",
    metaDescription: "A short, original CAT note on time and work: work as rate × time, adding rates, the LCM method, man-days, efficiency ratios, wages, alternate days, and pipes and cisterns, with worked examples and practice sets.",
    intro: "Time and work questions are about rates. If you think of every worker, machine or pipe as doing a fixed fraction of the job each day or hour, almost every question becomes adding or subtracting those fractions. This note shows the two methods that cover most of the chapter, the fraction method and the LCM (total units) method, and how pipes and cisterns fit the same idea.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    body: [
      { kind: "h2", text: "Work = rate × time" },
      { kind: "formula", text: "If A finishes a job in a days, A's rate is 1/a of the job per day", note: "A in 12 days and B in 18 days: together 1/12 + 1/18 = 5/36 a day, so 36/5 = 7.2 days." },
      { kind: "p", text: "Rates add when people work together; times never add. Find each rate, combine them, then turn the total rate back into time." },
      { kind: "formula", text: "Together time = ab ÷ (a + b)", note: "Only for two people. For three or more, add the rates." },

      { kind: "h2", text: "The LCM (total units) method" },
      { kind: "p", text: "Take the job to be the LCM of the individual times. Each person's rate then becomes a whole number of units a day, which is faster than adding fractions." },
      {
        kind: "example",
        title: "Worked example",
        text: "A can finish a job in 20 days. A works for 5 days and leaves, and B finishes the rest in 9 days. How long would B take alone?",
        solution: "A does 5/20 = 1/4 of the job. The remaining 3/4 takes B 9 days.\nSo B takes 9 ÷ 3/4 = **12 days** alone.",
      },
      { kind: "tip", text: "With the LCM method, if A takes 12 days and B 18, call the job 36 units: A does 3 a day, B does 2, together 5, so 36/5 days." },

      { kind: "h2", text: "Man-days and man-hours" },
      { kind: "formula", text: "M₁ × D₁ × H₁ ÷ W₁ = M₂ × D₂ × H₂ ÷ W₂", note: "M workers, D days, H hours a day, W the amount of work. 15 workers × 12 days × 8 hours = 10 workers × D × 9 hours gives D = 16." },
      { kind: "p", text: "This assumes every worker works at the same rate. If men and women work at different rates, first convert everyone to one unit, for example women-equivalents." },

      { kind: "h2", text: "Efficiency" },
      { kind: "p", text: "If A is twice as efficient as B, A's rate is twice B's, and A takes half the time. Efficiency and time are inversely proportional." },
      {
        kind: "example",
        title: "Worked example",
        text: "A is twice as efficient as B. Together they finish a job in 14 days. How long would A take alone?",
        solution: "Rates are 2 : 1, so together they do 3 units a day. The job is 3 × 14 = 42 units.\nA alone: 42 ÷ 2 = **21 days**.",
      },

      { kind: "h2", text: "Wages" },
      { kind: "p", text: "When people are paid for a job they do together, the pay is split in the ratio of the work each did. If they work for the same number of days, that is the ratio of their rates." },

      { kind: "h2", text: "Pipes and cisterns" },
      { kind: "p", text: "A filling pipe is a worker with a positive rate; a pipe or leak that empties the tank has a negative rate. Add them with signs." },
      { kind: "formula", text: "Net rate = 1/(fill time) − 1/(empty time)", note: "Fills in 8 hours, empties in 12: 1/8 − 1/12 = 1/24, so 24 hours to fill." },
      { kind: "tip", text: "If a tank that should fill in 6 hours takes 8 because of a leak, the leak's rate is 1/6 − 1/8 = 1/24: it would empty a full tank in 24 hours." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Add rates, not times.",
          "For three or more people, use the LCM method.",
          "Convert people with different rates into one unit before using man-days.",
          "Emptying pipes and leaks have negative rates.",
          "Split wages by the work done, not by the time taken.",
        ],
      },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "qa-tw-001", type: "mcq", difficulty: "easy", log: LOG, stem: "A can finish a job in 12 days and B in 18 days. How many days will they take working together?", options: ["6", "7.2", "7.5", "15"], answer: 1, solution: "Rate = 1/12 + 1/18 = 5/36 a day.\nTime = 36/5 = **7.2 days**." },
        { id: "qa-tw-002", type: "tita", difficulty: "easy", log: LOG, stem: "A and B together finish a job in 10 days. A alone takes 15 days. How many days would B take alone?", answer: 30, unit: "days", solution: "B's rate = 1/10 − 1/15 = 1/30.\nB alone: **30 days**." },
        { id: "qa-tw-003", type: "tita", difficulty: "easy", log: LOG, stem: "6 workers finish a job in 20 days. How many days would 10 workers take, working at the same rate?", answer: 12, unit: "days", solution: "Work = 6 × 20 = 120 worker-days.\n120 ÷ 10 = **12 days**." },
        { id: "qa-tw-004", type: "tita", difficulty: "easy", log: LOG, stem: "Pipe A fills a tank in 8 hours. Pipe B empties the full tank in 12 hours. If both are opened on an empty tank, how many hours will it take to fill?", answer: 24, unit: "hours", solution: "Net rate = 1/8 − 1/12 = 1/24.\nTime = **24 hours**." },
        { id: "qa-tw-005", type: "tita", difficulty: "easy", log: LOG, stem: "A is twice as efficient as B. Working together, they finish a job in 14 days. How many days would A take alone?", answer: 21, unit: "days", solution: "Rates 2 : 1, together 3 units a day. Job = 42 units.\nA alone: 42 ÷ 2 = **21 days**." },
        { id: "qa-tw-006", type: "tita", difficulty: "easy", log: LOG, stem: "A can do a job in 20 days. A works for 5 days and then B finishes the rest in 9 days. How many days would B take to do the whole job alone?", answer: 12, unit: "days", solution: "A does 5/20 = 1/4. B does 3/4 in 9 days.\nB alone: 9 ÷ 3/4 = **12 days**." },
        { id: "qa-tw-007", type: "mcq", difficulty: "easy", log: LOG, stem: "15 workers, working 8 hours a day, finish a job in 12 days. How many days will 10 workers take if they work 9 hours a day?", options: ["14", "15", "16", "18"], answer: 2, solution: "Work = 15 × 8 × 12 = 1,440 worker-hours.\n1,440 ÷ (10 × 9) = **16 days**." },
        { id: "qa-tw-008", type: "mcq", difficulty: "easy", log: LOG, stem: "Pipe A fills a tank in 10 hours and pipe B in 15 hours. How long will both together take?", options: ["5 hours", "6 hours", "7.5 hours", "12.5 hours"], answer: 1, solution: "Rate = 1/10 + 1/15 = 1/6.\nTime = **6 hours**." },
        { id: "qa-tw-009", type: "mcq", difficulty: "easy", log: LOG, stem: "A, B and C can each do a job alone in 6, 12 and 24 days. How many days will they take working together?", options: ["24/7", "3", "4", "7/24"], answer: 0, solution: "Job = 24 units. Rates 4, 2 and 1 a day; together 7.\nTime = **24/7 days**." },
        { id: "qa-tw-010", type: "tita", difficulty: "easy", log: LOG, stem: "A can do a job in 10 days and B in 15 days. They do it together and are paid ₹4,500. How much should A get, in rupees?", answer: 2700, unit: "₹", solution: "They work the same number of days, so pay is split by rate: 1/10 : 1/15 = 3 : 2.\nA gets 3/5 × 4,500 = **₹2,700**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "qa-tw-011", type: "tita", difficulty: "easy", log: LOG, stem: "A can do a job in 16 days and B in 48 days. How many days will they take together?", answer: 12, unit: "days", solution: "Job = 48 units. Rates 3 and 1; together 4.\n48 ÷ 4 = **12 days**." },
        { id: "qa-tw-012", type: "tita", difficulty: "easy", log: LOG, stem: "12 workers can finish a job in 15 days. After 5 days, 3 more workers join. How many more days will it take to finish the job?", answer: 8, unit: "days", solution: "Job = 180 worker-days. After 5 days, 120 remain.\n15 workers: 120 ÷ 15 = **8 days**." },
        { id: "qa-tw-013", type: "tita", difficulty: "easy", log: LOG, stem: "A pipe fills a tank in 6 hours. Because of a leak, it takes 8 hours. How many hours would the leak take to empty the full tank?", answer: 24, unit: "hours", solution: "Leak's rate = 1/6 − 1/8 = 1/24.\nIt empties the tank in **24 hours**." },
        { id: "qa-tw-014", type: "mcq", difficulty: "easy", log: LOG, stem: "A does 1/3 of a job in 5 days, and B does 2/5 of it in 8 days. How many days will they take to do the whole job together?", options: ["60/7", "35/4", "9", "10"], answer: 0, solution: "A alone: 15 days. B alone: 20 days.\nTogether: 15 × 20 ÷ 35 = **60/7 days**." },
        { id: "qa-tw-015", type: "mcq", difficulty: "easy", log: LOG, stem: "A works twice as fast as B, and B three times as fast as C. C alone takes 36 days. How many days will all three take together?", options: ["3", "3.6", "4", "4.5"], answer: 1, solution: "Rates C : B : A = 1 : 3 : 6. Job = 36 units; together 10 a day.\nTime = **3.6 days**." },
        { id: "qa-tw-016", type: "tita", difficulty: "easy", log: LOG, stem: "A and B together take 12 days to do a job, B and C 15 days, and C and A 20 days. How many days will A, B and C take working together?", answer: 10, unit: "days", solution: "Job = 60 units. A + B = 5, B + C = 4, C + A = 3 a day.\n2(A + B + C) = 12, so A + B + C = 6 a day: 60 ÷ 6 = **10 days**." },
        { id: "qa-tw-017", type: "tita", difficulty: "easy", log: LOG, stem: "Using the previous question's data (A and B: 12 days, B and C: 15 days, C and A: 20 days), how many days would A take alone?", answer: 30, unit: "days", solution: "A + B + C = 6 units a day and B + C = 4, so A = 2.\nA alone: 60 ÷ 2 = **30 days**." },
        { id: "qa-tw-018", type: "tita", difficulty: "easy", log: LOG, stem: "A can do a job in 6 days and B in 12 days. They work on alternate days, starting with A. On which day (day 1, day 2, ...) is the job finished? Type the day number.", answer: 8, solution: "Job = 12 units. A does 2, B does 1: 3 units every 2 days.\n12 units take 4 pairs of days, so the job ends on **day 8**." },
        { id: "qa-tw-019", type: "mcq", difficulty: "easy", log: LOG, stem: "4 men or 6 women can do a job in 18 days. How many days will 3 men and 3 women take?", options: ["12", "14.4", "15", "16"], answer: 1, solution: "1 man = 1.5 women. 3 men + 3 women = 7.5 women.\nJob = 6 × 18 = 108 woman-days: 108 ÷ 7.5 = **14.4 days**." },
        { id: "qa-tw-020", type: "tita", difficulty: "easy", log: LOG, stem: "Pipe A fills a cistern in 20 minutes and pipe B in 30 minutes. Both are opened together, and B is closed after 6 minutes. How many minutes in all does it take to fill the cistern?", answer: 16, unit: "minutes", solution: "In 6 minutes both fill 6 × (1/20 + 1/30) = 1/2.\nA fills the other half in 10 minutes. Total = **16 minutes**." },
      ],
    },
  ],
};
