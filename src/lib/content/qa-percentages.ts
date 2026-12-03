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
  sets: [
    {
      n: 1,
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
          id: "qa-pct-005", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The length of a rectangular plot is increased by 20% and its breadth is decreased by 20%. What happens to its area?",
          options: ["No change", "Decreases by 4%", "Increases by 4%", "Decreases by 2%"], answer: 1,
          solution: "Area multiplier = 1.20 × 0.80 = 0.96.\nThe area **decreases by 4%**. With the formula: 20 − 20 + (20 × −20) / 100 = −4%.",
        },
        {
          id: "qa-pct-008", type: "mcq", difficulty: "easy", log: LOG,
          stem: "x is 40% of y, and y is 150% of z. What percentage of z is x?",
          options: ["50%", "60%", "75%", "90%"], answer: 1,
          solution: "x = 0.4y and y = 1.5z, so x = 0.4 × 1.5z = 0.6z.\nx is **60%** of z.",
        },
        {
          id: "qa-pct-011", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is 35% of 640?",
          answer: 224,
          solution: "35% of 640 = 640 × 35 / 100 = 6.4 × 35 = **224**.\nQuick check: 10% of 640 is 64, so 30% is 192 and 5% is 32; 192 + 32 = 224.",
        },
        {
          id: "qa-pct-012", type: "mcq", difficulty: "easy", log: LOG,
          stem: "45 is what percentage of 180?",
          options: ["20%", "25%", "30%", "40%"], answer: 1,
          solution: "45 / 180 = 1/4, and 1/4 = **25%**.",
        },
        {
          id: "qa-pct-013", type: "tita", difficulty: "easy", log: LOG,
          stem: "A number increased by 15% becomes 391. What was the original number?",
          answer: 340,
          solution: "Increasing by 15% multiplies the number by 1.15.\nOriginal = 391 / 1.15 = **340**.\nCheck: 340 + 15% of 340 = 340 + 51 = 391.",
        },
        {
          id: "qa-pct-014", type: "tita", difficulty: "easy", log: LOG,
          stem: "12.5% of a number is 75. What is the number?",
          answer: 600,
          solution: "12.5% = 1/8, so the number is 75 × 8 = **600**.",
        },
        {
          id: "qa-pct-015", type: "tita", difficulty: "easy", log: LOG,
          stem: "A school has 1,200 students, and 45% of them are girls. How many boys are there?",
          answer: 660,
          solution: "Boys make up 100% − 45% = 55% of the students.\n55% of 1,200 = **660**.",
        },
      ],
    },
    {
      n: 2,
      questions: [
        {
          id: "qa-pct-016", type: "mcq", difficulty: "easy", log: LOG,
          stem: "Which percentage is equal to 3/8?",
          options: ["32.5%", "35%", "37.5%", "38%"], answer: 2,
          solution: "1/8 = 12.5%, so 3/8 = 3 × 12.5% = **37.5%**.",
        },
        {
          id: "qa-pct-017", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The price of a laptop falls from ₹62,500 to ₹55,000. By what percentage has the price fallen?",
          options: ["10%", "12%", "13.6%", "15%"], answer: 1,
          solution: "Fall = 62,500 − 55,000 = 7,500.\nMeasured against the old price: 7,500 / 62,500 × 100 = **12%**.",
        },
        {
          id: "qa-pct-018", type: "tita", difficulty: "easy", log: LOG,
          stem: "After spending 70% of his monthly salary, a clerk has ₹10,800 left. What is his monthly salary in rupees?",
          answer: 36000,
          solution: "He has 30% of his salary left, and that is ₹10,800.\nSalary = 10,800 / 0.30 = **₹36,000**.",
        },
        {
          id: "qa-pct-019", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A college's pass rate rises from 40% to 46%. Which statement is correct?",
          options: ["It rose by 6% and by 6 percentage points", "It rose by 6 percentage points, which is a 15% increase", "It rose by 15 percentage points, which is a 6% increase", "It rose by 46%"], answer: 1,
          solution: "The difference 46 − 40 = 6 is in **percentage points**.\nAs a percentage of the old rate, the rise is 6 / 40 × 100 = **15%**.",
        },
        {
          id: "qa-pct-020", type: "mcq", difficulty: "easy", log: LOG,
          stem: "Anil's income is 20% less than Bina's. By what percentage is Bina's income more than Anil's?",
          options: ["20%", "22.5%", "25%", "30%"], answer: 2,
          solution: "Take Bina's income as 100; Anil's is 80.\nBina's is 20 more than Anil's 80, which is 20 / 80 × 100 = **25%** more.\nShortcut: r / (100 − r) × 100 = 20 / 80 × 100 = 25%.",
        },
        {
          id: "qa-pct-021", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A shop gives a discount of 20% and then a further 10% off the reduced price. What single discount is this equal to?",
          options: ["28%", "30%", "27%", "29%"], answer: 0,
          solution: "Multipliers: 0.80 × 0.90 = 0.72, so the customer pays 72% of the price.\nSingle discount = **28%**. With the formula: −20 − 10 + (−20 × −10) / 100 = −28%.",
        },
        {
          id: "qa-pct-022", type: "mcq", difficulty: "easy", log: LOG,
          stem: "The price of milk rises from ₹56 to ₹63 a litre. What is the percentage increase?",
          options: ["11.1%", "12%", "12.5%", "14%"], answer: 2,
          solution: "Rise = 63 − 56 = 7.\n7 / 56 = 1/8 = **12.5%**.",
        },
        {
          id: "qa-pct-023", type: "mcq", difficulty: "easy", log: LOG,
          stem: "In a class of 40 students, 25% failed a maths test. If 4 of those who failed had passed instead, what percentage of the class would have failed?",
          options: ["10%", "15%", "20%", "21%"], answer: 1,
          solution: "25% of 40 = 10 students failed.\nWith 4 fewer, 6 fail, which is 6 / 40 × 100 = **15%**.",
        },
        {
          id: "qa-pct-024", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A number is decreased by 25% and the result is then increased by 25%. What is the net change?",
          options: ["No change", "A fall of 6.25%", "A rise of 6.25%", "A fall of 5%"], answer: 1,
          solution: "Multipliers: 0.75 × 1.25 = 0.9375.\nThe number ends 6.25% lower, a **fall of 6.25%**.",
        },
        {
          id: "qa-pct-025", type: "tita", difficulty: "easy", log: LOG, unit: "runs",
          stem: "A batter scores 120 runs, and 60% of those runs come from fours and sixes. How many runs did the batter score in other ways?",
          answer: 48,
          solution: "Runs not from fours and sixes = 40% of 120 = **48**.",
        },
      ],
    },
    {
      n: 3,
      questions: [
        {
          id: "qa-pct-004", type: "tita", difficulty: "medium", log: LOG,
          stem: "In an exam, Ravi scores 30% of the maximum marks and fails by 25 marks. Meena scores 42% of the maximum marks and gets 35 marks more than the pass mark. What are the maximum marks?",
          answer: 500,
          solution: "Let the maximum be M. Ravi's score is 25 below the pass mark and Meena's is 35 above it, so the gap between them is 25 + 35 = 60 marks.\nThat gap is 42% − 30% = 12% of M. So 0.12M = 60, giving M = **500**.",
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
        {
          id: "qa-pct-026", type: "tita", difficulty: "medium", log: LOG,
          stem: "A candidate needs 36% of the maximum marks to pass. She scores 102 marks and fails by 24 marks. What are the maximum marks?",
          answer: 350,
          solution: "The pass mark is 102 + 24 = 126.\n126 is 36% of the maximum, so maximum = 126 / 0.36 = **350**.",
        },
        {
          id: "qa-pct-027", type: "mcq", difficulty: "medium", log: LOG,
          stem: "The price of sugar rises by 20%. A household cuts its consumption so that its spending on sugar rises by only 8%. By what percentage did it cut consumption?",
          options: ["8%", "10%", "12%", "12.5%"], answer: 1,
          solution: "Spending = price × quantity, so the quantity multiplier = 1.08 / 1.20 = 0.90.\nConsumption fell by **10%**.",
        },
        {
          id: "qa-pct-028", type: "mcq", difficulty: "medium", log: LOG,
          stem: "Two numbers are 20% and 50% more than a third number. What percentage of the second number is the first?",
          options: ["70%", "75%", "80%", "85%"], answer: 2,
          solution: "Take the third number as 100. The first is 120 and the second is 150.\n120 / 150 × 100 = **80%**.",
        },
        {
          id: "qa-pct-029", type: "tita", difficulty: "medium", log: LOG,
          stem: "A company's revenue was ₹80 crore in 2024. It grew by 25% in 2025 and then fell by 10% in 2026. What was its revenue in 2026, in ₹ crore?",
          answer: 90,
          solution: "80 × 1.25 = 100 in 2025.\n100 × 0.90 = **90** in 2026.",
        },
        {
          id: "qa-pct-030", type: "mcq", difficulty: "medium", log: LOG,
          stem: "In a firm, 60% of employees are men. 25% of the men and 40% of the women are graduates. What percentage of all employees are graduates?",
          options: ["30%", "31%", "32.5%", "35%"], answer: 1,
          solution: "Take 100 employees: 60 men and 40 women.\nGraduates = 25% of 60 + 40% of 40 = 15 + 16 = 31, which is **31%**.",
        },
      ],
    },
  ],
};
