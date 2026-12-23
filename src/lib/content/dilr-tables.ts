// DILR › Data interpretation › Tables. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-23", by: "Pexeta Academy (drafted with AI assistance, every answer checked by computation)", basis: "Original; written from our topic map, no past paper or coaching material used. All figures are made up for practice" };

export const dilrTables: ChapterContent = {
  section: "dilr",
  chapter: "tables",
  note: {
    title: "Tables for CAT DI: read the grid, then calculate only what is asked",
    titleTag: "Tables in CAT DILR: totals, growth, shares and averages",
    metaDescription: "An original CAT note on table-based data interpretation: reading rows and columns, totals, percentage growth, shares of a total, averages and ratios, quick approximation, worked examples and practice sets.",
    intro: "Table sets give you a grid of numbers (sales by store and month, students by stream and gender) and ask four or five questions on it. Most questions use the same few calculations: a total, a change, a percentage change, a share or an average. This note shows each one and how to save time on them.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    body: [
      { kind: "h2", text: "First, read the table" },
      { kind: "ul", items: [
        "**Units:** check whether figures are in thousands, lakh, crore or per cent before you answer.",
        "**Rows and columns:** say to yourself what one cell means (\"Store Q's sales in February\").",
        "**Totals:** if you will need row or column totals for several questions, write them down once.",
      ] },

      { kind: "h2", text: "The five calculations" },
      { kind: "table", headers: ["Asked for", "Formula"], rows: [
        ["Change", "New − Old"],
        ["Percentage change", "(New − Old) ÷ Old × 100"],
        ["Share of a total", "Part ÷ Total × 100"],
        ["Average", "Sum of values ÷ number of values"],
        ["Ratio", "A : B, simplified by their common factor"],
      ] },
      { kind: "tip", text: "Percentage change is always measured against the OLD value. A rise from 30 to 42 is 40%, but a fall from 42 to 30 is about 28.6%." },
      { kind: "example",
        title: "Growth and share",
        text: "A store's sales were ₹30 lakh in January and ₹42 lakh in March. The four stores together sold ₹187 lakh in March. Find the store's growth and its share of March sales.",
        solution: "Growth = (42 − 30) ÷ 30 × 100 = **40%**. Share = 42 ÷ 187 × 100 ≈ **22.5%**." },

      { kind: "h2", text: "Save time when comparing" },
      { kind: "ul", items: [
        "**Compare without dividing fully:** to find the largest share, compare fractions by cross-multiplying, or by rough percentages.",
        "**Round only at the end** when the question asks for the nearest whole number.",
        "**Know your fractions:** 1/8 = 12.5%, 1/6 ≈ 16.67%, 1/3 ≈ 33.33%, 3/8 = 37.5%, 5/12 ≈ 41.67%.",
      ] },
      { kind: "example",
        title: "Largest share",
        text: "Girls are 60 of 100 Arts students, 50 of 120 Commerce students and 60 of 150 Science students. Where are girls the largest share?",
        solution: "60/100 = 60%, 50/120 ≈ 41.7%, 60/150 = 40%. **Arts**." },

      { kind: "h2", text: "Common traps" },
      { kind: "ul", items: [
        "Taking a percentage of the wrong base (the new value instead of the old).",
        "Adding a row when the question asks about a column.",
        "Treating \"no change\" as a fall or a rise.",
        "Mixing units, for example lakh in one table and thousand in another.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "dilr-tab-001", type: "tita", difficulty: "easy", log: LOG, stem: "Sales of four stores (₹ lakh):\nStore | Jan | Feb | Mar\nP | 40 | 45 | 50\nQ | 30 | 36 | 42\nR | 55 | 50 | 60\nS | 25 | 30 | 35\n\nWhat were the total sales of all four stores in March (₹ lakh)?", answer: 187, solution: "March column: 50 + 42 + 60 + 35 = **187**." },
        { id: "dilr-tab-002", type: "mcq", difficulty: "easy", log: LOG, stem: "Sales of four stores (₹ lakh):\nStore | Jan | Feb | Mar\nP | 40 | 45 | 50\nQ | 30 | 36 | 42\nR | 55 | 50 | 60\nS | 25 | 30 | 35\n\nWhich store had the highest total sales over the three months?", options: ["P", "Q", "R", "S"], answer: 2, solution: "Totals: P 135, Q 108, R 165, S 90. Highest is **R**." },
        { id: "dilr-tab-003", type: "tita", difficulty: "easy", log: LOG, stem: "Sales of four stores (₹ lakh):\nStore | Jan | Feb | Mar\nP | 40 | 45 | 50\nQ | 30 | 36 | 42\nR | 55 | 50 | 60\nS | 25 | 30 | 35\n\nBy what percentage did Store Q's sales grow from January to March?", answer: 40, unit: "%", solution: "(42 − 30) ÷ 30 × 100 = **40%**." },
        { id: "dilr-tab-004", type: "tita", difficulty: "easy", log: LOG, stem: "Sales of four stores (₹ lakh):\nStore | Jan | Feb | Mar\nP | 40 | 45 | 50\nQ | 30 | 36 | 42\nR | 55 | 50 | 60\nS | 25 | 30 | 35\n\nStore R's sales fell in February. By how many ₹ lakh did they rise from February to March?", answer: 10, solution: "60 − 50 = **10**." },
        { id: "dilr-tab-005", type: "tita", difficulty: "easy", log: LOG, stem: "Sales of four stores (₹ lakh):\nStore | Jan | Feb | Mar\nP | 40 | 45 | 50\nQ | 30 | 36 | 42\nR | 55 | 50 | 60\nS | 25 | 30 | 35\n\nWhat share of the total three-month sales of all four stores came from Store S, to the nearest whole per cent?", answer: 18, unit: "%", solution: "Total = 135 + 108 + 165 + 90 = 498. S = 90 ÷ 498 × 100 ≈ 18.07%, so **18%**." },
        { id: "dilr-tab-006", type: "tita", difficulty: "easy", log: LOG, stem: "Students in a college, by stream:\nStream | Boys | Girls\nArts | 40 | 60\nCommerce | 70 | 50\nScience | 90 | 60\n\nHow many students are there in the college in all?", answer: 370, solution: "Boys 40 + 70 + 90 = 200; girls 60 + 50 + 60 = 170. Total = **370**." },
        { id: "dilr-tab-007", type: "tita", difficulty: "easy", log: LOG, stem: "Students in a college, by stream:\nStream | Boys | Girls\nArts | 40 | 60\nCommerce | 70 | 50\nScience | 90 | 60\n\nWhat percentage of Science students are girls?", answer: 40, unit: "%", solution: "60 ÷ (90 + 60) × 100 = **40%**." },
        { id: "dilr-tab-008", type: "mcq", difficulty: "easy", log: LOG, stem: "Students in a college, by stream:\nStream | Boys | Girls\nArts | 40 | 60\nCommerce | 70 | 50\nScience | 90 | 60\n\nWhat is the ratio of boys to girls in the college?", options: ["10 : 9", "20 : 17", "17 : 20", "4 : 3"], answer: 1, solution: "Boys 200, girls 170: 200 : 170 = **20 : 17**." },
        { id: "dilr-tab-009", type: "mcq", difficulty: "easy", log: LOG, stem: "Students in a college, by stream:\nStream | Boys | Girls\nArts | 40 | 60\nCommerce | 70 | 50\nScience | 90 | 60\n\nIn which stream is the number of girls the largest share of that stream's students?", options: ["Arts", "Commerce", "Science", "All equal"], answer: 0, solution: "Girls' share: Arts 60/100 = 60%, Commerce 50/120 ≈ 41.7%, Science 60/150 = 40%. **Arts**." },
        { id: "dilr-tab-010", type: "tita", difficulty: "easy", log: LOG, stem: "Students in a college, by stream:\nStream | Boys | Girls\nArts | 40 | 60\nCommerce | 70 | 50\nScience | 90 | 60\n\nHow many more boys than girls are there in Commerce and Science together?", answer: 50, solution: "Boys 70 + 90 = 160; girls 50 + 60 = 110. Difference = **50**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "dilr-tab-011", type: "tita", difficulty: "easy", log: LOG, stem: "Production of a factory ('000 units):\nProduct | 2023 | 2024 | 2025\nA | 120 | 150 | 180\nB | 80 | 100 | 90\nC | 60 | 60 | 75\n\nWhat was the total production in 2024 ('000 units)?", answer: 310, solution: "150 + 100 + 60 = **310**." },
        { id: "dilr-tab-012", type: "tita", difficulty: "easy", log: LOG, stem: "Production of a factory ('000 units):\nProduct | 2023 | 2024 | 2025\nA | 120 | 150 | 180\nB | 80 | 100 | 90\nC | 60 | 60 | 75\n\nBy what percentage did total production rise from 2023 to 2025, to the nearest whole per cent?", answer: 33, unit: "%", solution: "2023: 120 + 80 + 60 = 260. 2025: 180 + 90 + 75 = 345. (345 − 260) ÷ 260 × 100 ≈ 32.7%, so **33%**." },
        { id: "dilr-tab-013", type: "mcq", difficulty: "easy", log: LOG, stem: "Production of a factory ('000 units):\nProduct | 2023 | 2024 | 2025\nA | 120 | 150 | 180\nB | 80 | 100 | 90\nC | 60 | 60 | 75\n\nWhich product's production fell in any year compared with the year before?", options: ["A only", "B only", "C only", "B and C"], answer: 1, solution: "A rose every year. B fell from 100 to 90 in 2025. C stayed at 60 in 2024, which is no fall, then rose. **B only**." },
        { id: "dilr-tab-014", type: "tita", difficulty: "easy", log: LOG, stem: "Production of a factory ('000 units):\nProduct | 2023 | 2024 | 2025\nA | 120 | 150 | 180\nB | 80 | 100 | 90\nC | 60 | 60 | 75\n\nWhat was Product A's average yearly production over the three years ('000 units)?", answer: 150, solution: "(120 + 150 + 180) ÷ 3 = **150**." },
        { id: "dilr-tab-015", type: "mcq", difficulty: "easy", log: LOG, stem: "Production of a factory ('000 units):\nProduct | 2023 | 2024 | 2025\nA | 120 | 150 | 180\nB | 80 | 100 | 90\nC | 60 | 60 | 75\n\nIn 2025, Product C's production was what percentage of Product A's?", options: ["37.5%", "41.67%", "45%", "50%"], answer: 1, solution: "75 ÷ 180 × 100 = 41.67%." },
        { id: "dilr-tab-016", type: "tita", difficulty: "easy", log: LOG, stem: "A family's monthly expenses (₹ thousand):\nItem | 2025 | 2026\nRent | 20 | 22\nFood | 15 | 18\nTransport | 5 | 6\nEducation | 10 | 10\nOther | 10 | 14\n\nBy how many ₹ thousand did the family's total monthly expenses rise from 2025 to 2026?", answer: 10, solution: "2025 total = 60; 2026 total = 70. Rise = **10**." },
        { id: "dilr-tab-017", type: "tita", difficulty: "easy", log: LOG, stem: "A family's monthly expenses (₹ thousand):\nItem | 2025 | 2026\nRent | 20 | 22\nFood | 15 | 18\nTransport | 5 | 6\nEducation | 10 | 10\nOther | 10 | 14\n\nWhat percentage of the 2026 total went on Rent, to the nearest whole per cent?", answer: 31, unit: "%", solution: "22 ÷ 70 × 100 ≈ 31.4%, so **31%**." },
        { id: "dilr-tab-018", type: "mcq", difficulty: "easy", log: LOG, stem: "A family's monthly expenses (₹ thousand):\nItem | 2025 | 2026\nRent | 20 | 22\nFood | 15 | 18\nTransport | 5 | 6\nEducation | 10 | 10\nOther | 10 | 14\n\nWhich item had the largest percentage increase from 2025 to 2026?", options: ["Food", "Transport", "Other", "Rent"], answer: 2, solution: "Rent 10%, Food 20%, Transport 20%, Education 0%, Other 40%. **Other**." },
        { id: "dilr-tab-019", type: "tita", difficulty: "easy", log: LOG, stem: "A family's monthly expenses (₹ thousand):\nItem | 2025 | 2026\nRent | 20 | 22\nFood | 15 | 18\nTransport | 5 | 6\nEducation | 10 | 10\nOther | 10 | 14\n\nBy what percentage did Food expenses rise from 2025 to 2026?", answer: 20, unit: "%", solution: "(18 − 15) ÷ 15 × 100 = **20%**." },
        { id: "dilr-tab-020", type: "tita", difficulty: "easy", log: LOG, stem: "A family's monthly expenses (₹ thousand):\nItem | 2025 | 2026\nRent | 20 | 22\nFood | 15 | 18\nTransport | 5 | 6\nEducation | 10 | 10\nOther | 10 | 14\n\nIf the family's monthly income in 2026 was ₹1,00,000, what percentage of it was left after expenses?", answer: 30, unit: "%", solution: "Expenses 70 thousand of 100 thousand, so **30%** was left." },
      ],
    },
  ],
};
