// QA › Arithmetic › Percentages. Note and chapter test, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-03", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaPercentages: ChapterContent = {
  section: "qa",
  chapter: "percentages",
  note: {
    title: "Percentages for CAT: concepts, shortcuts and worked examples",
    titleTag: "Percentages for CAT: concepts, shortcuts and examples",
    metaDescription: "A short, original CAT note on percentages: fraction equivalents, percentage change, successive change, 'more than' versus 'less than', and percentage points, with worked examples and a 10-question test.",
    intro: "Percentages sit underneath most of CAT arithmetic: profit and discount, interest, mixtures and data interpretation all lean on them. This note covers the ideas you need and the shortcuts that save time, then hands you to a 10-question chapter test.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    body: [
      { kind: "h2", text: "What a percentage is" },
      { kind: "p", text: "A percentage is a fraction with 100 as the denominator. So 35% means 35/100, or 0.35. To find p% of a number, multiply the number by p/100." },
      { kind: "formula", text: "p% of N = N × p / 100", note: "Example: 18% of 450 = 450 × 18 / 100 = 81." },

      { kind: "h2", text: "Fraction equivalents worth memorising" },
      { kind: "p", text: "Most CAT percentage questions get faster when you switch between percentages and simple fractions. These come up again and again:" },
      {
        kind: "table",
        headers: ["Fraction", "Percentage", "Fraction", "Percentage"],
        rows: [
          ["1/2", "50%", "1/7", "14.29% (about)"],
          ["1/3", "33.33%", "1/8", "12.5%"],
          ["1/4", "25%", "1/9", "11.11%"],
          ["1/5", "20%", "1/11", "9.09%"],
          ["1/6", "16.67%", "1/12", "8.33%"],
        ],
      },
      { kind: "tip", text: "Multiples follow directly: 3/8 = 3 × 12.5% = 37.5%, and 5/6 = 5 × 16.67% = 83.33%." },

      { kind: "h2", text: "Percentage change" },
      { kind: "p", text: "Change is always measured against the starting value." },
      { kind: "formula", text: "% change = (new − old) / old × 100", note: "A rise from 80 to 92 is (12 / 80) × 100 = 15%." },
      { kind: "p", text: "A useful habit is to turn a change into a **multiplier**: a 15% rise multiplies by 1.15, and a 15% fall multiplies by 0.85. Multipliers make chains of changes easy." },

      { kind: "h2", text: "Successive changes" },
      { kind: "p", text: "When one change follows another, multiply the multipliers. Do not add the percentages." },
      { kind: "formula", text: "Net change for a% then b% = a + b + (a × b) / 100", note: "Use negative values for falls. A 20% rise followed by a 10% fall: 20 − 10 + (20 × −10) / 100 = 8%." },
      {
        kind: "example",
        title: "Worked example",
        text: "A share price rises 25% in one month and falls 20% the next. What is the overall change?",
        solution: "Multipliers: 1.25 × 0.80 = 1.00. The price is back where it started, a net change of 0%. The formula gives the same answer: 25 − 20 + (25 × −20) / 100 = 0.",
      },

      { kind: "h2", text: "\"More than\" is not the same as \"less than\"" },
      { kind: "p", text: "If A is r% more than B, then B is less than A by a smaller percentage, because the base changes." },
      { kind: "formula", text: "If A is r% more than B, B is (r / (100 + r)) × 100 % less than A", note: "If A is 25% more than B, B is 25/125 = 20% less than A." },
      { kind: "p", text: "The same idea answers a common question: if a price rises by r%, by how much must you cut the quantity you buy to keep spending the same? The answer is r / (100 + r) × 100 %." },

      { kind: "h2", text: "Percentage points versus percent" },
      { kind: "p", text: "If a pass rate moves from 40% to 50%, it has risen by **10 percentage points** but by **25 percent** (10 / 40 × 100). Data interpretation questions often test whether you notice which one is being asked." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Identify the base: change is measured against the original value.",
          "For two or more changes, multiply multipliers instead of adding percentages.",
          "Check whether the question asks for percent or percentage points.",
          "Use fraction equivalents to avoid long division.",
        ],
      },
    ],
    sources: [
      { title: "NCERT textbooks (Class 7 and Class 8 Mathematics, chapter \"Comparing Quantities\")", url: "https://ncert.nic.in/textbook.php", note: "standard definitions of percentage and percentage change" },
    ],
  },
  test: {
    minutes: 20,
    questions: [
      {
        id: "qa-pct-001", type: "mcq", difficulty: "easy", log: LOG,
        stem: "The price of cooking oil rises by 25%. By what percentage must a family reduce the quantity it buys so that its spending on oil stays the same?",
        options: ["15%", "20%", "25%", "30%"], answer: 1,
        solution: "Spending = price × quantity. The new price is 1.25 times the old, so the quantity must become 1 / 1.25 = 0.8 times the old.\nThat is a cut of **20%**. Shortcut: 25 / (100 + 25) × 100 = 20%.",
      },
      {
        id: "qa-pct-002", type: "mcq", difficulty: "easy", log: LOG,
        stem: "A gym raises its monthly fee by 10% in January and by a further 20% in July. By what percentage has the fee risen over the year?",
        options: ["30%", "31%", "32%", "33%"], answer: 2,
        solution: "Multiply the multipliers: 1.10 × 1.20 = 1.32.\nThe fee has risen by **32%**. Check with the formula: 10 + 20 + (10 × 20) / 100 = 32%.",
      },
      {
        id: "qa-pct-003", type: "tita", difficulty: "easy", log: LOG,
        stem: "A town has 50,000 residents, and its population grows by 10% each year. What will its population be after 2 years?",
        answer: 60500,
        solution: "Each year multiplies the population by 1.1.\n50,000 × 1.1 × 1.1 = 50,000 × 1.21 = **60,500**.",
      },
      {
        id: "qa-pct-004", type: "tita", difficulty: "medium", log: LOG,
        stem: "In an exam, Ravi scores 30% of the maximum marks and fails by 25 marks. Meena scores 42% of the maximum marks and gets 35 marks more than the pass mark. What are the maximum marks?",
        answer: 500,
        solution: "Let the maximum be M. Ravi's score is 25 below the pass mark and Meena's is 35 above it, so the gap between them is 25 + 35 = 60 marks.\nThat gap is 42% − 30% = 12% of M. So 0.12M = 60, giving M = **500**.",
      },
      {
        id: "qa-pct-005", type: "mcq", difficulty: "easy", log: LOG,
        stem: "The length of a rectangular plot is increased by 20% and its breadth is decreased by 20%. What happens to its area?",
        options: ["No change", "Decreases by 4%", "Increases by 4%", "Decreases by 2%"], answer: 1,
        solution: "Area multiplier = 1.20 × 0.80 = 0.96.\nThe area **decreases by 4%**. With the formula: 20 − 20 + (20 × −20) / 100 = −4%.",
      },
      {
        id: "qa-pct-006", type: "tita", difficulty: "medium", log: LOG,
        stem: "In a ward election with only two candidates, 60% of registered voters cast a vote and every vote was valid. The winner received 55% of the votes cast and won by 3,600 votes. How many registered voters are there in the ward?",
        answer: 60000,
        solution: "The winner got 55% and the loser 45% of votes cast, so the margin is 10% of votes cast.\n10% of votes cast = 3,600, so votes cast = 36,000.\nVotes cast are 60% of registered voters, so registered voters = 36,000 / 0.6 = **60,000**.",
      },
      {
        id: "qa-pct-007", type: "tita", difficulty: "medium", log: LOG, unit: "litres",
        stem: "A tank holds 40 litres of salt water that is 15% salt by volume. How many litres of water must evaporate for the solution to become 20% salt?",
        answer: 10,
        solution: "Salt stays the same: 15% of 40 = 6 litres.\nFor 6 litres to be 20% of the solution, the solution must be 6 / 0.20 = 30 litres.\nSo 40 − 30 = **10 litres** of water must evaporate.",
      },
      {
        id: "qa-pct-008", type: "mcq", difficulty: "easy", log: LOG,
        stem: "x is 40% of y, and y is 150% of z. What percentage of z is x?",
        options: ["50%", "60%", "75%", "90%"], answer: 1,
        solution: "x = 0.4y and y = 1.5z, so x = 0.4 × 1.5z = 0.6z.\nx is **60%** of z.",
      },
      {
        id: "qa-pct-009", type: "mcq", difficulty: "medium", log: LOG,
        stem: "Priya spends 75% of her income and saves the rest. Her income rises by 20% and her spending rises by 10%. By what percentage do her savings rise?",
        options: ["30%", "40%", "50%", "60%"], answer: 2,
        solution: "Take her income as 100. She spends 75 and saves 25.\nNew income = 120 and new spending = 75 × 1.1 = 82.5, so new savings = 37.5.\nSavings rise from 25 to 37.5, which is 12.5 / 25 × 100 = **50%**.",
      },
      {
        id: "qa-pct-010", type: "mcq", difficulty: "medium", log: LOG,
        stem: "A café cuts the price of its sandwiches by 10%, and the number of sandwiches it sells rises by 30%. What is the change in its sandwich revenue?",
        options: ["Rises by 17%", "Rises by 20%", "Rises by 23%", "Rises by 27%"], answer: 0,
        solution: "Revenue = price × number sold. Multiplier = 0.90 × 1.30 = 1.17.\nRevenue **rises by 17%**. With the formula: −10 + 30 + (−10 × 30) / 100 = 17%.",
      },
    ],
  },
};
