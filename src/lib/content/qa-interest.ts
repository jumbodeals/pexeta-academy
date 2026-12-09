// QA › Arithmetic › Simple and compound interest. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-09", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const qaInterest: ChapterContent = {
  section: "qa",
  chapter: "interest",
  note: {
    title: "Simple and compound interest for CAT: formulas, shortcuts and worked examples",
    titleTag: "Simple and compound interest for CAT: concepts and examples",
    metaDescription: "A short, original CAT note on simple and compound interest: the SI and CI formulas, half-yearly and quarterly compounding, the difference between CI and SI, doubling time and depreciation, with worked examples and graded practice sets.",
    intro: "Interest questions are percentages applied over time. Simple interest adds the same amount every year; compound interest multiplies by the same factor every period. Get that difference clear and the chapter becomes a set of multiplier problems. This note covers the formulas CAT uses, the shortcuts worth knowing and the traps, then hands you to the practice sets.",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    body: [
      { kind: "h2", text: "The terms" },
      {
        kind: "table",
        headers: ["Term", "Meaning"],
        rows: [
          ["Principal (P)", "The sum lent or borrowed"],
          ["Rate (R)", "Interest per ₹100 for one period, usually a year (% per annum)"],
          ["Time (T or n)", "How long the money is lent, in years unless the question says otherwise"],
          ["Amount (A)", "Principal plus interest at the end"],
        ],
      },

      { kind: "h2", text: "Simple interest" },
      { kind: "formula", text: "SI = P × R × T / 100, and A = P + SI", note: "₹8,000 at 6% for 3 years: SI = 8,000 × 6 × 3 / 100 = ₹1,440." },
      { kind: "p", text: "Simple interest is the same every year, so the amount grows in a straight line. If a sum amounts to ₹7,200 in 3 years and ₹7,800 in 5 years, the two extra years earned ₹600, so one year's interest is ₹300 and the principal is 7,200 − 900 = ₹6,300." },
      { kind: "tip", text: "Under simple interest a sum doubles when the total interest equals the principal: R × T = 100. At 8% that takes 100 / 8 = 12.5 years." },

      { kind: "h2", text: "Compound interest" },
      { kind: "p", text: "With compound interest, each period's interest is added to the principal, and the next period's interest is worked out on the bigger amount." },
      { kind: "formula", text: "A = P × (1 + R/100)ⁿ, and CI = A − P", note: "₹10,000 at 10% for 2 years: A = 10,000 × 1.1 × 1.1 = 12,100, so CI = ₹2,100." },
      { kind: "p", text: "If interest is compounded more often than once a year, divide the rate and multiply the number of periods:" },
      { kind: "formula", text: "Half-yearly: A = P × (1 + R/200)²ⁿ. Quarterly: A = P × (1 + R/400)⁴ⁿ", note: "₹40,000 at 10% a year compounded half-yearly for 1 year: 40,000 × 1.05 × 1.05 = ₹44,100." },
      {
        kind: "example",
        title: "Worked example",
        text: "₹16,000 is invested at 5% a year compound interest. What is the amount after 2 years?",
        solution: "A = 16,000 × 1.05 × 1.05 = 16,000 × 1.1025 = **₹17,640**.",
      },

      { kind: "h2", text: "The difference between CI and SI" },
      { kind: "p", text: "In the first year, CI and SI are equal. From the second year, CI also earns interest on the first year's interest, and that is the whole difference." },
      { kind: "formula", text: "For 2 years: CI − SI = P × (R/100)²", note: "₹20,000 at 5%: 20,000 × 0.05 × 0.05 = ₹50." },
      { kind: "formula", text: "For 3 years: CI − SI = P × (R/100)² × (3 + R/100)", note: "Use it to find P when the difference is given." },

      { kind: "h2", text: "Depreciation and growth" },
      { kind: "p", text: "A value that falls by a fixed percentage each year uses the same formula with a minus sign. The same goes for population or sales that grow by a fixed percentage." },
      { kind: "formula", text: "Value after n years = P × (1 − R/100)ⁿ", note: "A machine worth ₹50,000 that loses 10% a year is worth 50,000 × 0.9 × 0.9 = ₹40,500 after 2 years." },

      { kind: "h2", text: "Quick checklist before you answer" },
      {
        kind: "ul",
        items: [
          "Check whether the question uses simple or compound interest.",
          "Match the rate to the compounding period: halve it for half-yearly, quarter it for quarterly.",
          "Check whether the question asks for the interest or the amount.",
          "For CI over 2 or 3 years, multiply the factors directly rather than expanding powers.",
          "In SI, the yearly interest is the same every year: use the gap between two amounts.",
        ],
      },
    ],
    sources: [
      { title: "NCERT textbooks (Class 8 Mathematics, chapter \"Comparing Quantities\")", url: "https://ncert.nic.in/textbook.php", note: "standard definitions and formulas for simple and compound interest, half-yearly compounding and depreciation" },
    ],
  },
  sets: [
    {
      n: 1,
      questions: [
        {
          id: "qa-int-001", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is the simple interest on ₹8,000 at 6% a year for 3 years, in rupees?",
          answer: 1440,
          solution: "SI = 8,000 × 6 × 3 / 100 = **₹1,440**.",
        },
        {
          id: "qa-int-002", type: "tita", difficulty: "easy", log: LOG,
          stem: "A sum earns ₹900 as simple interest in 2 years at 7.5% a year. What is the sum, in rupees?",
          answer: 6000,
          solution: "SI = P × 7.5 × 2 / 100 = 0.15P.\n0.15P = 900, so P = **₹6,000**.",
        },
        {
          id: "qa-int-003", type: "tita", difficulty: "easy", log: LOG,
          stem: "₹5,000 becomes ₹6,200 in 4 years at simple interest. What is the rate of interest per year?",
          answer: 6, unit: "%",
          solution: "Interest = 6,200 − 5,000 = 1,200 over 4 years, or 300 a year.\nRate = 300 / 5,000 × 100 = **6%**.",
        },
        {
          id: "qa-int-004", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is the compound interest on ₹10,000 at 10% a year for 2 years, compounded yearly, in rupees?",
          answer: 2100,
          solution: "A = 10,000 × 1.1 × 1.1 = 12,100.\nCI = 12,100 − 10,000 = **₹2,100**.",
        },
        {
          id: "qa-int-005", type: "mcq", difficulty: "easy", log: LOG,
          stem: "₹16,000 is invested at 5% a year, compounded yearly. What is the amount after 2 years?",
          options: ["₹17,600", "₹17,640", "₹17,680", "₹17,500"], answer: 1,
          solution: "A = 16,000 × 1.05 × 1.05 = 16,000 × 1.1025 = **₹17,640**.\n₹17,600 is the simple-interest amount.",
        },
        {
          id: "qa-int-006", type: "mcq", difficulty: "easy", log: LOG,
          stem: "At 8% a year simple interest, in how many years does a sum double itself?",
          options: ["10 years", "12 years", "12.5 years", "15 years"], answer: 2,
          solution: "The sum doubles when the interest equals the principal: 8 × T = 100.\nT = 100 / 8 = **12.5 years**.",
        },
        {
          id: "qa-int-007", type: "tita", difficulty: "easy", log: LOG,
          stem: "What is the difference, in rupees, between the compound interest (compounded yearly) and the simple interest on ₹20,000 at 5% a year for 2 years?",
          answer: 50,
          solution: "CI − SI for 2 years = P × (R/100)² = 20,000 × 0.05 × 0.05 = **₹50**.\nCheck: SI = 2,000; CI = 20,000 × 1.1025 − 20,000 = 2,050.",
        },
        {
          id: "qa-int-008", type: "mcq", difficulty: "easy", log: LOG,
          stem: "₹40,000 is deposited at 10% a year, compounded half-yearly. What is the amount after 1 year?",
          options: ["₹44,000", "₹44,100", "₹44,200", "₹42,000"], answer: 1,
          solution: "Half-yearly: rate 5% per half-year, for 2 half-years.\nA = 40,000 × 1.05 × 1.05 = **₹44,100**.",
        },
        {
          id: "qa-int-009", type: "tita", difficulty: "easy", log: LOG,
          stem: "A sum at simple interest amounts to ₹7,200 in 3 years and to ₹7,800 in 5 years. What is the sum, in rupees?",
          answer: 6300,
          solution: "The 2 extra years earned 7,800 − 7,200 = 600, so one year's interest is 300.\nThree years' interest = 900, so the sum is 7,200 − 900 = **₹6,300**.",
        },
        {
          id: "qa-int-010", type: "mcq", difficulty: "easy", log: LOG,
          stem: "A machine worth ₹50,000 loses 10% of its value every year. What is it worth after 2 years?",
          options: ["₹40,000", "₹40,500", "₹41,000", "₹45,000"], answer: 1,
          solution: "Value = 50,000 × 0.9 × 0.9 = **₹40,500**.\n₹40,000 assumes a flat ₹5,000 a year, which is not how a percentage fall works.",
        },
      ],
    },
  ],
};
