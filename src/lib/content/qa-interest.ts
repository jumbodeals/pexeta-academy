// QA › Arithmetic › Simple and compound interest. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-09", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };
const LOG10 = { ...LOG, written: "2026-12-10" };
const LOG11 = { ...LOG, written: "2026-12-11" };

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
    {
      n: 2,
      questions: [
        {
          id: "qa-int-011", type: "tita", difficulty: "easy", log: LOG10,
          stem: "What is the simple interest on ₹12,500 at 8% a year for 2 years and 6 months, in rupees?",
          answer: 2500,
          solution: "2 years 6 months = 2.5 years.\nSI = 12,500 × 8 × 2.5 / 100 = **₹2,500**.",
        },
        {
          id: "qa-int-012", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "At what rate of simple interest does a sum become three times itself in 16 years?",
          options: ["12%", "12.5%", "6.25%", "25%"], answer: 1,
          solution: "Tripling means the interest is 2P.\nP × R × 16 / 100 = 2P, so R = 200 / 16 = **12.5%**.\n6.25% is the rate for doubling, not tripling.",
        },
        {
          id: "qa-int-013", type: "tita", difficulty: "easy", log: LOG10,
          stem: "What is the compound interest on ₹25,000 at 8% a year for 2 years, compounded annually, in rupees?",
          answer: 4160,
          solution: "A = 25,000 × 1.08 × 1.08 = 25,000 × 1.1664 = 29,160.\nCI = 29,160 − 25,000 = **₹4,160**.",
        },
        {
          id: "qa-int-014", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "A sum amounts to ₹13,310 in 3 years at 10% a year compound interest. What is the sum?",
          options: ["₹10,000", "₹11,000", "₹9,000", "₹10,500"], answer: 0,
          solution: "P × 1.1³ = 13,310, and 1.1³ = 1.331.\nP = 13,310 / 1.331 = **₹10,000**.",
        },
        {
          id: "qa-int-015", type: "tita", difficulty: "easy", log: LOG10,
          stem: "The difference between the compound interest and the simple interest on a sum for 2 years at 6% a year is ₹72. What is the sum, in rupees?",
          answer: 20000,
          solution: "For 2 years, CI − SI = P × (R/100)².\nP × 0.06 × 0.06 = 72, so P = 72 / 0.0036 = **₹20,000**.",
        },
        {
          id: "qa-int-016", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "₹16,000 is invested at 20% a year, compounded quarterly. What is the amount after 6 months?",
          options: ["₹17,600", "₹17,640", "₹17,680", "₹19,200"], answer: 1,
          solution: "Quarterly: rate 20 / 4 = 5% per quarter; 6 months = 2 quarters.\nA = 16,000 × 1.05 × 1.05 = **₹17,640**.\n₹17,600 is simple interest for 6 months.",
        },
        {
          id: "qa-int-017", type: "tita", difficulty: "easy", log: LOG10,
          stem: "A town's population of 20,000 grows by 5% every year. What will it be after 2 years?",
          answer: 22050,
          solution: "Population = 20,000 × 1.05 × 1.05 = 20,000 × 1.1025 = **22,050**.",
        },
        {
          id: "qa-int-018", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "A sum at compound interest doubles in 4 years. In how many years will it become 8 times itself?",
          options: ["8 years", "12 years", "16 years", "32 years"], answer: 1,
          solution: "Under compound interest the sum doubles every 4 years: 2 → 4 → 8 times takes three doublings.\n3 × 4 = **12 years**.\n32 years treats the growth as simple interest.",
        },
        {
          id: "qa-int-019", type: "tita", difficulty: "easy", log: LOG10,
          stem: "₹5,000 is lent for 3 years and ₹4,000 for 4 years at the same rate of simple interest. The total interest is ₹2,480. What is the rate, in % a year?",
          answer: 8, unit: "%",
          solution: "Interest = 5,000 × R × 3 / 100 + 4,000 × R × 4 / 100 = 150R + 160R = 310R.\n310R = 2,480, so R = **8%**.",
        },
        {
          id: "qa-int-020", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "The compound interest on a sum is ₹500 for the first year and ₹550 for the second year. What is the rate?",
          options: ["5%", "10%", "11%", "20%"], answer: 1,
          solution: "The second year's extra ₹50 is interest on the first year's ₹500 interest.\nRate = 50 / 500 × 100 = **10%**.",
        },
      ],
    },
    {
      n: 3,
      questions: [
        {
          id: "qa-int-021", type: "tita", difficulty: "medium", log: LOG10,
          stem: "The difference between compound interest and simple interest on a sum for 3 years at 10% a year is ₹465. What is the sum, in rupees?",
          answer: 15000,
          solution: "For 3 years, CI − SI = P × (R/100)² × (3 + R/100) = P × 0.01 × 3.1 = 0.031P.\n0.031P = 465, so P = **₹15,000**.",
        },
        {
          id: "qa-int-022", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "A sum at compound interest amounts to ₹8,820 in 2 years and to ₹9,261 in 3 years. What is the sum?",
          options: ["₹8,000", "₹8,400", "₹7,500", "₹8,200"], answer: 0,
          solution: "The third year's interest is 9,261 − 8,820 = 441 on 8,820, so the rate is 441 / 8,820 = 5%.\nP = 8,820 / 1.05² = 8,820 / 1.1025 = **₹8,000**.",
        },
        {
          id: "qa-int-023", type: "tita", difficulty: "medium", log: LOG10,
          stem: "₹21,000 is borrowed at 10% a year compound interest and repaid in two equal annual instalments, the first at the end of year 1. What is each instalment, in rupees?",
          answer: 12100,
          solution: "Each instalment x must have a present value that adds to the loan: x / 1.1 + x / 1.21 = 21,000.\nx × (1.1 + 1) / 1.21 = 21,000, so x = 21,000 × 1.21 / 2.1 = **₹12,100**.\nCheck: after year 1 the debt is 23,100; paying 12,100 leaves 11,000, which grows to 12,100.",
        },
        {
          id: "qa-int-024", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "₹13,000 is split into two parts. The simple interest on the first part at 10% for 2 years equals the simple interest on the second part at 5% for 6 years. What is the first part?",
          options: ["₹7,800", "₹5,200", "₹6,500", "₹8,000"], answer: 0,
          solution: "First part a earns 0.2a; second part b earns 0.3b.\n0.2a = 0.3b, so a : b = 3 : 2.\na = 13,000 × 3 / 5 = **₹7,800**.",
        },
        {
          id: "qa-int-025", type: "tita", difficulty: "medium", log: LOG10,
          stem: "A deposit pays 10% a year compounded half-yearly. What is the effective annual rate, in %?",
          answer: 10.25, unit: "%",
          solution: "One year = two half-years at 5%: 1.05 × 1.05 = 1.1025.\nEffective rate = **10.25%**.",
        },
        {
          id: "qa-int-026", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "A machine bought for ₹1,00,000 loses 20% of its value in the first year and 10% of its value in each later year. What is it worth after 3 years?",
          options: ["₹64,800", "₹70,000", "₹72,000", "₹51,200"], answer: 0,
          solution: "Value = 1,00,000 × 0.8 × 0.9 × 0.9 = **₹64,800**.\nPercentage falls multiply; they don't add.",
        },
        {
          id: "qa-int-027", type: "tita", difficulty: "medium", log: LOG10,
          stem: "At simple interest a sum becomes 7/4 of itself in 5 years. In how many years will it become 2.5 times itself at the same rate?",
          answer: 10,
          solution: "In 5 years the interest is 3/4 of P, so the rate is 0.75 / 5 = 15% a year.\nBecoming 2.5 times needs interest of 1.5P: 1.5 / 0.15 = **10 years**.",
        },
        {
          id: "qa-int-028", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "On ₹20,000 at 20% a year for 1 year, how much more is the compound interest if compounded half-yearly instead of annually?",
          options: ["₹100", "₹200", "₹400", "₹210"], answer: 1,
          solution: "Half-yearly: 20,000 × 1.1 × 1.1 = 24,200. Annually: 20,000 × 1.2 = 24,000.\nDifference = **₹200**.",
        },
        {
          id: "qa-int-029", type: "tita", difficulty: "medium", log: LOG10,
          stem: "A sum at compound interest amounts to ₹6,050 in 2 years and ₹6,655 in 3 years. What is the rate, in % a year?",
          answer: 10, unit: "%",
          solution: "The third year's interest is 6,655 − 6,050 = 605 on 6,050.\nRate = 605 / 6,050 × 100 = **10%**.",
        },
        {
          id: "qa-int-030", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "Two equal sums are lent at simple interest, one at 8% and the other at 6% a year. After 4 years the difference in their interest is ₹400. What is each sum?",
          options: ["₹5,000", "₹2,500", "₹10,000", "₹4,000"], answer: 0,
          solution: "The difference in rate is 2% a year, so over 4 years it is 8% of the sum.\n0.08P = 400, so P = **₹5,000**.\nCheck: 5,000 × 0.08 × 4 − 5,000 × 0.06 × 4 = 1,600 − 1,200 = 400.",
        },
      ],
    },
    {
      n: 2,
      questions: [
        {
          id: "qa-int-011", type: "tita", difficulty: "easy", log: LOG10,
          stem: "What is the simple interest on ₹12,500 at 8% a year for 2 years and 6 months, in rupees?",
          answer: 2500,
          solution: "2 years 6 months = 2.5 years.\nSI = 12,500 × 8 × 2.5 / 100 = **₹2,500**.",
        },
        {
          id: "qa-int-012", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "At what rate of simple interest does a sum become three times itself in 16 years?",
          options: ["12%", "12.5%", "6.25%", "25%"], answer: 1,
          solution: "Tripling means the interest is 2P.\nP × R × 16 / 100 = 2P, so R = 200 / 16 = **12.5%**.\n6.25% is the rate for doubling, not tripling.",
        },
        {
          id: "qa-int-013", type: "tita", difficulty: "easy", log: LOG10,
          stem: "What is the compound interest on ₹25,000 at 8% a year for 2 years, compounded annually, in rupees?",
          answer: 4160,
          solution: "A = 25,000 × 1.08 × 1.08 = 25,000 × 1.1664 = 29,160.\nCI = 29,160 − 25,000 = **₹4,160**.",
        },
        {
          id: "qa-int-014", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "A sum amounts to ₹13,310 in 3 years at 10% a year compound interest. What is the sum?",
          options: ["₹10,000", "₹11,000", "₹9,000", "₹10,500"], answer: 0,
          solution: "P × 1.1³ = 13,310, and 1.1³ = 1.331.\nP = 13,310 / 1.331 = **₹10,000**.",
        },
        {
          id: "qa-int-015", type: "tita", difficulty: "easy", log: LOG10,
          stem: "The difference between the compound interest and the simple interest on a sum for 2 years at 6% a year is ₹72. What is the sum, in rupees?",
          answer: 20000,
          solution: "For 2 years, CI − SI = P × (R/100)².\nP × 0.06 × 0.06 = 72, so P = 72 / 0.0036 = **₹20,000**.",
        },
        {
          id: "qa-int-016", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "₹16,000 is invested at 20% a year, compounded quarterly. What is the amount after 6 months?",
          options: ["₹17,600", "₹17,640", "₹17,680", "₹19,200"], answer: 1,
          solution: "Quarterly: rate 20 / 4 = 5% per quarter; 6 months = 2 quarters.\nA = 16,000 × 1.05 × 1.05 = **₹17,640**.\n₹17,600 is simple interest for 6 months.",
        },
        {
          id: "qa-int-017", type: "tita", difficulty: "easy", log: LOG10,
          stem: "A town's population of 20,000 grows by 5% every year. What will it be after 2 years?",
          answer: 22050,
          solution: "Population = 20,000 × 1.05 × 1.05 = 20,000 × 1.1025 = **22,050**.",
        },
        {
          id: "qa-int-018", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "A sum at compound interest doubles in 4 years. In how many years will it become 8 times itself?",
          options: ["8 years", "12 years", "16 years", "32 years"], answer: 1,
          solution: "Under compound interest the sum doubles every 4 years: 2 → 4 → 8 times takes three doublings.\n3 × 4 = **12 years**.\n32 years treats the growth as simple interest.",
        },
        {
          id: "qa-int-019", type: "tita", difficulty: "easy", log: LOG10,
          stem: "₹5,000 is lent for 3 years and ₹4,000 for 4 years at the same rate of simple interest. The total interest is ₹2,480. What is the rate, in % a year?",
          answer: 8, unit: "%",
          solution: "Interest = 5,000 × R × 3 / 100 + 4,000 × R × 4 / 100 = 150R + 160R = 310R.\n310R = 2,480, so R = **8%**.",
        },
        {
          id: "qa-int-020", type: "mcq", difficulty: "easy", log: LOG10,
          stem: "The compound interest on a sum is ₹500 for the first year and ₹550 for the second year. What is the rate?",
          options: ["5%", "10%", "11%", "20%"], answer: 1,
          solution: "The second year's extra ₹50 is interest on the first year's ₹500 interest.\nRate = 50 / 500 × 100 = **10%**.",
        },
      ],
    },
    {
      n: 3,
      questions: [
        {
          id: "qa-int-021", type: "tita", difficulty: "medium", log: LOG10,
          stem: "The difference between compound interest and simple interest on a sum for 3 years at 10% a year is ₹465. What is the sum, in rupees?",
          answer: 15000,
          solution: "For 3 years, CI − SI = P × (R/100)² × (3 + R/100) = P × 0.01 × 3.1 = 0.031P.\n0.031P = 465, so P = **₹15,000**.",
        },
        {
          id: "qa-int-022", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "A sum at compound interest amounts to ₹8,820 in 2 years and to ₹9,261 in 3 years. What is the sum?",
          options: ["₹8,000", "₹8,400", "₹7,500", "₹8,200"], answer: 0,
          solution: "The third year's interest is 9,261 − 8,820 = 441 on 8,820, so the rate is 441 / 8,820 = 5%.\nP = 8,820 / 1.05² = 8,820 / 1.1025 = **₹8,000**.",
        },
        {
          id: "qa-int-023", type: "tita", difficulty: "medium", log: LOG10,
          stem: "₹21,000 is borrowed at 10% a year compound interest and repaid in two equal annual instalments, the first at the end of year 1. What is each instalment, in rupees?",
          answer: 12100,
          solution: "Each instalment x must have a present value that adds to the loan: x / 1.1 + x / 1.21 = 21,000.\nx × (1.1 + 1) / 1.21 = 21,000, so x = 21,000 × 1.21 / 2.1 = **₹12,100**.\nCheck: after year 1 the debt is 23,100; paying 12,100 leaves 11,000, which grows to 12,100.",
        },
        {
          id: "qa-int-024", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "₹13,000 is split into two parts. The simple interest on the first part at 10% for 2 years equals the simple interest on the second part at 5% for 6 years. What is the first part?",
          options: ["₹7,800", "₹5,200", "₹6,500", "₹8,000"], answer: 0,
          solution: "First part a earns 0.2a; second part b earns 0.3b.\n0.2a = 0.3b, so a : b = 3 : 2.\na = 13,000 × 3 / 5 = **₹7,800**.",
        },
        {
          id: "qa-int-025", type: "tita", difficulty: "medium", log: LOG10,
          stem: "A deposit pays 10% a year compounded half-yearly. What is the effective annual rate, in %?",
          answer: 10.25, unit: "%",
          solution: "One year = two half-years at 5%: 1.05 × 1.05 = 1.1025.\nEffective rate = **10.25%**.",
        },
        {
          id: "qa-int-026", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "A machine bought for ₹1,00,000 loses 20% of its value in the first year and 10% of its value in each later year. What is it worth after 3 years?",
          options: ["₹64,800", "₹70,000", "₹72,000", "₹51,200"], answer: 0,
          solution: "Value = 1,00,000 × 0.8 × 0.9 × 0.9 = **₹64,800**.\nPercentage falls multiply; they don't add.",
        },
        {
          id: "qa-int-027", type: "tita", difficulty: "medium", log: LOG10,
          stem: "At simple interest a sum becomes 7/4 of itself in 5 years. In how many years will it become 2.5 times itself at the same rate?",
          answer: 10,
          solution: "In 5 years the interest is 3/4 of P, so the rate is 0.75 / 5 = 15% a year.\nBecoming 2.5 times needs interest of 1.5P: 1.5 / 0.15 = **10 years**.",
        },
        {
          id: "qa-int-028", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "On ₹20,000 at 20% a year for 1 year, how much more is the compound interest if compounded half-yearly instead of annually?",
          options: ["₹100", "₹200", "₹400", "₹210"], answer: 1,
          solution: "Half-yearly: 20,000 × 1.1 × 1.1 = 24,200. Annually: 20,000 × 1.2 = 24,000.\nDifference = **₹200**.",
        },
        {
          id: "qa-int-029", type: "tita", difficulty: "medium", log: LOG10,
          stem: "A sum at compound interest amounts to ₹6,050 in 2 years and ₹6,655 in 3 years. What is the rate, in % a year?",
          answer: 10, unit: "%",
          solution: "The third year's interest is 6,655 − 6,050 = 605 on 6,050.\nRate = 605 / 6,050 × 100 = **10%**.",
        },
        {
          id: "qa-int-030", type: "mcq", difficulty: "medium", log: LOG10,
          stem: "Two equal sums are lent at simple interest, one at 8% and the other at 6% a year. After 4 years the difference in their interest is ₹400. What is each sum?",
          options: ["₹5,000", "₹2,500", "₹10,000", "₹4,000"], answer: 0,
          solution: "The difference in rate is 2% a year, so over 4 years it is 8% of the sum.\n0.08P = 400, so P = **₹5,000**.\nCheck: 5,000 × 0.08 × 4 − 5,000 × 0.06 × 4 = 1,600 − 1,200 = 400.",
        },
      ],
    },
  ],
};
