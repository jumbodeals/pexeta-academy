// QA › Arithmetic › Ratio, proportion and variation. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-15", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaRatioProportion: ChapterContent = {
  section: "qa",
  chapter: "ratio-proportion",
  note: {
    title: "Ratio, proportion and variation for CAT: rules, shortcuts and worked examples",
    titleTag: "Ratio, proportion and variation for CAT: concepts and examples",
    metaDescription: "A short, original CAT note on ratio, proportion and variation: combining ratios, dividing in a ratio, fourth, third and mean proportionals, direct and inverse variation, and partnership profit sharing, with worked examples and graded practice sets.",
    intro: "Ratio questions turn up across CAT: on their own, inside mixtures, time and work, and data interpretation. The trick is almost always the same: write each quantity as a multiple of one unknown, x, and let the ratio do the work. This note covers the rules you need, the shortcuts worth knowing and the common traps, then hands you to the practice sets.",
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
    body: [
      { kind: "h2", text: "Ratio" },
      { kind: "p", text: "A ratio a : b compares two quantities of the same kind by division. It doesn't change if you multiply or divide both terms by the same number, so 6 : 9 = 2 : 3." },
      { kind: "formula", text: "If a : b = m : n, write a = mx and b = nx", note: "Two numbers in the ratio 5 : 7 that add up to 96: 5x + 7x = 96, so x = 8 and the numbers are 40 and 56." },
      { kind: "formula", text: "Dividing an amount S in the ratio m : n gives S × m/(m + n) and S × n/(m + n)", note: "₹2,400 in the ratio 3 : 5: shares ₹900 and ₹1,500." },

      { kind: "h2", text: "Combining ratios" },
      { kind: "p", text: "To join a : b and b : c, make the common term equal. If a : b = 2 : 3 and b : c = 4 : 5, multiply the first by 4 and the second by 3: a : b : c = 8 : 12 : 15." },
      { kind: "tip", text: "Always check which term the two ratios share. Joining them on the wrong term is the most common mistake in this chapter." },

      { kind: "h2", text: "Proportion" },
      { kind: "p", text: "Four numbers a, b, c, d are in proportion if a : b = c : d, which means a × d = b × c (product of the extremes equals product of the means)." },
      {
        kind: "table",
        headers: ["Term", "Meaning", "Example"],
        rows: [
          ["Fourth proportional to a, b, c", "x such that a : b = c : x, so x = bc/a", "4, 6, 10 → 15"],
          ["Third proportional to a, b", "x such that a : b = b : x, so x = b²/a", "4, 10 → 25"],
          ["Mean proportional of a, b", "x such that a : x = x : b, so x = √(ab)", "9, 16 → 12"],
        ],
      },

      { kind: "h2", text: "Variation" },
      { kind: "formula", text: "Direct: y ∝ x means y = kx. Inverse: y ∝ 1/x means xy = k", note: "If y varies inversely with x and y = 10 when x = 6, then k = 60, so y = 4 when x = 15." },
      { kind: "p", text: "Find k from the pair you are given, then use it for the new value. Joint variation works the same way: if y varies directly with x and inversely with z, y = kx/z." },

      { kind: "h2", text: "Partnership" },
      { kind: "p", text: "Profit is shared in the ratio of each partner's capital × time. A partner who invests ₹40,000 for 12 months and one who invests ₹60,000 for 6 months share profit in the ratio 4,80,000 : 3,60,000, or 4 : 3." },
      {
        kind: "example",
        title: "Worked example",
        text: "The ages of A and B are in the ratio 3 : 4. In 5 years the ratio will be 4 : 5. How old is A now?",
        solution: "Let the ages be 3x and 4x. Then (3x + 5)/(4x + 5) = 4/5, so 15x + 25 = 16x + 20 and x = 5.\nA is **15** years old.",
      },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Write every quantity as a multiple of the same x.",
          "Before joining two ratios, make the shared term equal.",
          "Check whether the question asks for a share, a difference or the whole.",
          "In partnership, multiply capital by months before comparing.",
          "When something is added to both terms, the ratio changes: set up an equation rather than adding to the ratio.",
        ],
      },
    ],
    sources: [
      { title: "NCERT textbooks (Class 6 Mathematics, chapter \"Ratio and Proportion\"; Class 8, \"Direct and Inverse Proportions\")", url: "https://ncert.nic.in/textbook.php", note: "standard definitions of ratio, proportion and direct and inverse proportion" },
    ],
  },
  sets: [
    {
      n: 1,
      questions: [
        {
          id: "qa-rat-001", type: "tita", difficulty: "easy", log: LOG,
          stem: "₹2,400 is divided between two people in the ratio 3 : 5. What is the larger share, in rupees?",
          answer: 1500,
          solution: "Larger share = 2,400 × 5/8 = **₹1,500**.",
        },
        {
          id: "qa-rat-002", type: "mcq", difficulty: "easy", log: LOG,
          stem: "If a : b = 2 : 3 and b : c = 4 : 5, what is a : c?",
          options: ["8 : 15", "2 : 5", "6 : 15", "4 : 5"], answer: 0,
          solution: "Make b equal: a : b = 8 : 12 and b : c = 12 : 15.\nSo a : c = **8 : 15**.",
        },
        {
          id: "qa-rat-003", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is the fourth proportional to 4, 6 and 10?",
          answer: 15,
          solution: "4 : 6 = 10 : x, so 4x = 60 and x = **15**.",
        },
        {
          id: "qa-rat-004", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is the mean proportional of 9 and 16?",
          answer: 12,
          solution: "Mean proportional = √(9 × 16) = √144 = **12**.",
        },
        {
          id: "qa-rat-005", type: "tita", difficulty: "easy", log: LOG,
          stem: "Two numbers are in the ratio 5 : 7 and their sum is 96. What is the smaller number?",
          answer: 40,
          solution: "5x + 7x = 96, so x = 8.\nSmaller number = 5 × 8 = **40**.",
        },
        {
          id: "qa-rat-006", type: "tita", difficulty: "easy", log: LOG,
          stem: "The present ages of A and B are in the ratio 3 : 4. After 5 years the ratio will be 4 : 5. What is A's present age, in years?",
          answer: 15,
          solution: "(3x + 5)/(4x + 5) = 4/5, so 15x + 25 = 16x + 20 and x = 5.\nA's age = 3 × 5 = **15** years.",
        },
        {
          id: "qa-rat-007", type: "tita", difficulty: "easy", log: LOG,
          stem: "x varies directly with y, and x = 12 when y = 4. What is x when y = 7?",
          answer: 21,
          solution: "x = ky, so k = 12/4 = 3.\nWhen y = 7, x = 3 × 7 = **21**.",
        },
        {
          id: "qa-rat-008", type: "tita", difficulty: "easy", log: LOG,
          stem: "y varies inversely with x, and y = 10 when x = 6. What is y when x = 15?",
          answer: 4,
          solution: "xy = k = 6 × 10 = 60.\nWhen x = 15, y = 60/15 = **4**.",
        },
        {
          id: "qa-rat-009", type: "tita", difficulty: "easy", log: LOG,
          stem: "A invests ₹40,000 for 12 months and B invests ₹60,000 for 6 months in a business. The profit is ₹21,000. What is A's share, in rupees?",
          answer: 12000,
          solution: "Capital × time: A = 4,80,000, B = 3,60,000, a ratio of 4 : 3.\nA's share = 21,000 × 4/7 = **₹12,000**.",
        },
        {
          id: "qa-rat-010", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is the third proportional to 4 and 10?",
          answer: 25,
          solution: "4 : 10 = 10 : x, so 4x = 100 and x = **25**.",
        },
      ],
    },
    {
      n: 2,
      questions: [
        {
          id: "qa-rat-011", type: "tita", difficulty: "easy", log: LOG,
          stem: "A bag has ₹1, 50-paise and 25-paise coins in the ratio 2 : 3 : 4 by number. Their total value is ₹180. How many 50-paise coins are there?",
          answer: 120,
          solution: "Let the numbers be 2x, 3x and 4x.\nValue = 2x × 1 + 3x × 0.5 + 4x × 0.25 = 4.5x = 180, so x = 40.\n50-paise coins = 3 × 40 = **120**.",
        },
        {
          id: "qa-rat-012", type: "tita", difficulty: "easy", log: LOG,
          stem: "The incomes of A and B are in the ratio 4 : 3 and their expenses in the ratio 3 : 2. Each saves ₹5,000 a month. What is A's monthly income, in rupees?",
          answer: 20000,
          solution: "Incomes 4x and 3x; expenses 3y and 2y.\n4x − 3y = 5,000 and 3x − 2y = 5,000.\nMultiply the second by 1.5: 4.5x − 3y = 7,500. Subtract the first: 0.5x = 2,500, so x = 5,000.\nA's income = 4 × 5,000 = **₹20,000**.",
        },
        {
          id: "qa-rat-013", type: "tita", difficulty: "easy", log: LOG,
          stem: "What number must be added to each of 5, 9, 7 and 12 so that the results are in proportion?",
          answer: 3,
          solution: "(5 + x)(12 + x) = (9 + x)(7 + x), so 60 + 17x = 63 + 16x and x = **3**.\nCheck: 8 : 12 = 10 : 15.",
        },
        {
          id: "qa-rat-014", type: "tita", difficulty: "easy", log: LOG,
          stem: "The salaries of A and B are in the ratio 2 : 3. If each gets a raise of ₹4,000, the ratio becomes 3 : 4. What is B's original salary, in rupees?",
          answer: 12000,
          solution: "(2x + 4,000)/(3x + 4,000) = 3/4, so 8x + 16,000 = 9x + 12,000 and x = 4,000.\nB's salary = 3 × 4,000 = **₹12,000**.",
        },
        {
          id: "qa-rat-015", type: "mcq", difficulty: "easy", log: LOG,
          stem: "If a : b = 3 : 4, what is (2a + 3b) : (3a + 4b)?",
          options: ["18 : 25", "6 : 7", "17 : 24", "3 : 4"], answer: 0,
          solution: "Take a = 3 and b = 4: (6 + 12) : (9 + 16) = **18 : 25**.",
        },
        {
          id: "qa-rat-016", type: "tita", difficulty: "easy", log: LOG,
          stem: "40 litres of a mixture has milk and water in the ratio 5 : 3. How many litres of water must be added to make the ratio 1 : 1?",
          answer: 10, unit: "litres",
          solution: "Milk = 40 × 5/8 = 25 litres; water = 15 litres.\nFor 1 : 1, water must be 25 litres, so add **10 litres**.",
        },
        {
          id: "qa-rat-017", type: "tita", difficulty: "easy", log: LOG,
          stem: "₹7,000 is divided among A, B and C so that A : B = 2 : 3 and B : C = 4 : 5. What is C's share, in rupees?",
          answer: 3000,
          solution: "Make B equal: A : B : C = 8 : 12 : 15, a total of 35 parts.\nC's share = 7,000 × 15/35 = **₹3,000**.",
        },
        {
          id: "qa-rat-018", type: "tita", difficulty: "easy", log: LOG,
          stem: "The value of a diamond varies as the square of its weight. A 10-gram diamond worth ₹1,00,000 breaks into two pieces of 4 g and 6 g. What is the loss in value, in rupees?",
          answer: 48000,
          solution: "Value = k × weight², so k = 1,00,000/100 = 1,000.\nPieces: 1,000 × 16 = 16,000 and 1,000 × 36 = 36,000, total 52,000.\nLoss = 1,00,000 − 52,000 = **₹48,000**.",
        },
        {
          id: "qa-rat-019", type: "tita", difficulty: "easy", log: LOG,
          stem: "A, B and C start a business with ₹20,000, ₹30,000 and ₹50,000. After 6 months, A adds ₹20,000 more. The profit at the end of the year is ₹33,000. What is A's share, in rupees?",
          answer: 9000,
          solution: "Capital × months: A = 20,000 × 6 + 40,000 × 6 = 3,60,000; B = 3,60,000; C = 6,00,000. Total 13,20,000.\nA's share = 33,000 × 3,60,000/13,20,000 = **₹9,000**.",
        },
        {
          id: "qa-rat-020", type: "tita", difficulty: "easy", log: LOG,
          stem: "Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the ratio becomes 12 : 23. What is the larger number?",
          answer: 55,
          solution: "(3x − 9)/(5x − 9) = 12/23, so 69x − 207 = 60x − 108 and x = 11.\nLarger number = 5 × 11 = **55**.",
        },
      ],
    },
  ],
};
