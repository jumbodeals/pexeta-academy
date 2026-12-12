// QA › Arithmetic › Simple and compound interest. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-09", by: "Pexeta Academy (drafted with AI assistance, answers verified by calculation)", basis: "Original; written from our topic map, no past paper or coaching material used" };
const LOG10 = { ...LOG, written: "2026-12-10" };
const LOG11 = { ...LOG, written: "2026-12-11" };
const LOG12 = { ...LOG, written: "2026-12-12" };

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
      n: 4,
      questions: [
        {
          id: "qa-int-031", type: "tita", difficulty: "medium", log: LOG11,
          stem: "A sum doubles in 5 years at simple interest. In how many years will it become 4 times itself at the same rate?",
          answer: 15,
          solution: "Doubling in 5 years means interest of P in 5 years, so the rate is 20% a year.\nBecoming 4 times needs interest of 3P: 3P ÷ (0.2P a year) = **15 years**.\n10 years would be the compound-interest answer, not simple interest.",
        },
        {
          id: "qa-int-032", type: "mcq", difficulty: "medium", log: LOG11,
          stem: "What is the compound interest on ₹12,000 for 2½ years at 10% a year, compounded annually (simple interest for the final half-year)?",
          options: ["₹3,246", "₹3,000", "₹3,315", "₹3,200"], answer: 0,
          solution: "After 2 years: 12,000 × 1.1 × 1.1 = 14,520.\nFor the last half-year, 5% on 14,520: 14,520 × 1.05 = 15,246.\nCI = 15,246 − 12,000 = **₹3,246**.\n₹3,315 is what half-yearly compounding throughout would give.",
        },
        {
          id: "qa-int-033", type: "tita", difficulty: "medium", log: LOG11,
          stem: "A sum at compound interest amounts to ₹9,680 in 2 years and ₹10,648 in 3 years. What is the sum, in rupees?",
          answer: 8000,
          solution: "Third-year interest: 10,648 − 9,680 = 968 on 9,680, so the rate is 10%.\nSum = 9,680 ÷ 1.1² = 9,680 ÷ 1.21 = **₹8,000**.",
        },
        {
          id: "qa-int-034", type: "mcq", difficulty: "medium", log: LOG11,
          stem: "The difference between compound and simple interest on a sum for 2 years at 8% a year is ₹96. What is the simple interest for those 2 years?",
          options: ["₹2,400", "₹2,496", "₹1,200", "₹2,304"], answer: 0,
          solution: "CI − SI for 2 years = P × (0.08)² = 0.0064P = 96, so P = 15,000.\nSI = 15,000 × 8 × 2 / 100 = **₹2,400**.\n₹2,496 is the compound interest.",
        },
        {
          id: "qa-int-035", type: "tita", difficulty: "medium", log: LOG11,
          stem: "What is the compound interest on ₹6,000 for 1½ years at 10% a year, compounded half-yearly, in rupees?",
          answer: 945.75,
          solution: "Half-yearly: 5% per half-year for 3 half-years.\nA = 6,000 × 1.05³ = 6,000 × 1.157625 = 6,945.75.\nCI = **₹945.75**.",
        },
        {
          id: "qa-int-036", type: "mcq", difficulty: "medium", log: LOG11,
          stem: "₹8,200 is borrowed at 5% a year compound interest and repaid in two equal annual instalments, the first after one year. What is each instalment?",
          options: ["₹4,410", "₹4,100", "₹4,305", "₹4,620"], answer: 0,
          solution: "x / 1.05 + x / 1.05² = 8,200, so x × (1.05 + 1) / 1.1025 = 8,200.\nx = 8,200 × 1.1025 / 2.05 = **₹4,410**.\nCheck: after year 1 the debt is 8,610; paying 4,410 leaves 4,200, which grows to 4,410.",
        },
        {
          id: "qa-int-037", type: "tita", difficulty: "medium", log: LOG11,
          stem: "A sum is lent at simple interest for 3 years. Had the rate been 2% higher, it would have earned ₹360 more. What is the sum, in rupees?",
          answer: 6000,
          solution: "The extra 2% for 3 years is 6% of the sum.\n0.06P = 360, so P = **₹6,000**.",
        },
        {
          id: "qa-int-038", type: "mcq", difficulty: "medium", log: LOG11,
          stem: "A town's population rises 10% in one year and falls 10% the next. What is the net change over the two years?",
          options: ["1% decrease", "No change", "1% increase", "2% decrease"], answer: 0,
          solution: "1.1 × 0.9 = 0.99, a **1% decrease**.\nA 10% fall is taken on the bigger, already-increased figure, so the two changes don't cancel.",
        },
        {
          id: "qa-int-039", type: "tita", difficulty: "medium", log: LOG11,
          stem: "The compound interest on a sum for 2 years at 10% a year is ₹1,050. What is the sum, in rupees?",
          answer: 5000,
          solution: "CI for 2 years at 10% = P × (1.21 − 1) = 0.21P.\n0.21P = 1,050, so P = **₹5,000**.",
        },
        {
          id: "qa-int-040", type: "mcq", difficulty: "medium", log: LOG11,
          stem: "At compound interest, a sum becomes 1.44 times itself in 2 years. What is the annual rate?",
          options: ["20%", "22%", "12%", "44%"], answer: 0,
          solution: "(1 + r)² = 1.44, so 1 + r = 1.2 and r = **20%**.\n22% splits the 44% gain equally between two years, which is the simple-interest view.",
        },
      ],
    },
    {
      n: 5,
      questions: [
        {
          id: "qa-int-041", type: "tita", difficulty: "hard", log: LOG11,
          stem: "₹10,000 is split into two parts. One part is lent at 8% simple interest and the rest at 12%. The total interest after one year is ₹1,040. How much was lent at 8%, in rupees?",
          answer: 4000,
          solution: "Let the 8% part be a. Interest: 0.08a + 0.12(10,000 − a) = 1,040.\n1,200 − 0.04a = 1,040, so 0.04a = 160 and a = **₹4,000**.\nShortcut: at 12% on everything the interest would be 1,200; each rupee moved to 8% cuts it by 0.04.",
        },
        {
          id: "qa-int-042", type: "mcq", difficulty: "hard", log: LOG11,
          stem: "A sum at compound interest doubles in 3 years. In how many years will it become 16 times itself?",
          options: ["12 years", "16 years", "24 years", "48 years"], answer: 0,
          solution: "16 = 2⁴, so it takes four doublings: 4 × 3 = **12 years**.\n48 years multiplies the doubling time by 16 instead of counting doublings.",
        },
        {
          id: "qa-int-043", type: "tita", difficulty: "hard", log: LOG11,
          stem: "On a sum at 12.5% a year compound interest, the interest for the second year exceeds the interest for the first year by ₹125. What is the sum, in rupees?",
          answer: 8000,
          solution: "The second year's extra interest is 12.5% of the first year's interest: P × 0.125 × 0.125 = 0.015625P.\n0.015625P = 125, so P = **₹8,000**.\nNote 12.5% = 1/8, so P × 1/64 = 125 gives P = 8,000 quickly.",
        },
        {
          id: "qa-int-044", type: "mcq", difficulty: "hard", log: LOG11,
          stem: "A machine loses 20% of its value every year. After 3 years it is worth ₹2,56,000. What was its original price?",
          options: ["₹5,00,000", "₹4,00,000", "₹3,20,000", "₹6,40,000"], answer: 0,
          solution: "Value after 3 years = P × 0.8³ = 0.512P.\nP = 2,56,000 ÷ 0.512 = **₹5,00,000**.\n₹6,40,000 assumes a flat 60% fall over three years.",
        },
        {
          id: "qa-int-045", type: "tita", difficulty: "hard", log: LOG11,
          stem: "A deposit pays 8% a year compounded quarterly. What is the effective annual rate, in %, to two decimal places?",
          answer: 8.24, unit: "%",
          solution: "Quarterly rate 2%, four quarters: 1.02⁴ = 1.0824 (to 4 decimals).\nEffective rate = **8.24%**.",
        },
        {
          id: "qa-int-046", type: "mcq", difficulty: "hard", log: LOG11,
          stem: "A lends ₹15,000 to B at 8% simple interest. B lends the same amount to C at 10% compound interest, compounded annually. What does B gain after 2 years?",
          options: ["₹750", "₹600", "₹900", "₹3,150"], answer: 0,
          solution: "B pays A: 15,000 × 8 × 2 / 100 = 2,400.\nB receives from C: 15,000 × (1.21 − 1) = 3,150.\nGain = 3,150 − 2,400 = **₹750**.\n₹600 is the gain if C also paid simple interest.",
        },
        {
          id: "qa-int-047", type: "tita", difficulty: "hard", log: LOG11,
          stem: "The simple interest on a sum for 4 years at 5% a year is ₹2,000. What is the compound interest on the same sum for 2 years at the same rate, in rupees?",
          answer: 1025,
          solution: "SI = P × 5 × 4 / 100 = 0.2P = 2,000, so P = 10,000.\nCI for 2 years = 10,000 × (1.05² − 1) = 10,000 × 0.1025 = **₹1,025**.",
        },
        {
          id: "qa-int-048", type: "mcq", difficulty: "hard", log: LOG11,
          stem: "At what rate of compound interest does a sum become 2.25 times itself in 2 years?",
          options: ["50%", "62.5%", "25%", "125%"], answer: 0,
          solution: "(1 + r)² = 2.25, so 1 + r = 1.5 and r = **50%**.\n62.5% splits the 125% gain equally between two years.",
        },
        {
          id: "qa-int-049", type: "tita", difficulty: "hard", log: LOG11,
          stem: "₹1,000 is deposited at the start of each year for 2 years at 10% a year compound interest. What is the total at the end of the second year, in rupees?",
          answer: 2310,
          solution: "The first ₹1,000 earns for 2 years: 1,000 × 1.21 = 1,210.\nThe second earns for 1 year: 1,000 × 1.1 = 1,100.\nTotal = **₹2,310**.",
        },
        {
          id: "qa-int-050", type: "mcq", difficulty: "hard", log: LOG11,
          stem: "Two equal sums are lent at simple interest: one at 5% for 15 years and the other at 8% for 10 years. The difference in the interest earned is ₹500. What is each sum?",
          options: ["₹10,000", "₹5,000", "₹20,000", "₹12,500"], answer: 0,
          solution: "Interest: 5 × 15 = 75% of P, and 8 × 10 = 80% of P. The difference is 5% of P.\n0.05P = 500, so P = **₹10,000**.",
        },
      ],
    },
    {
      n: 6,
      questions: [
        {
          id: "qa-int-051", type: "tita", difficulty: "hard", log: LOG12,
          stem: "The difference between the compound interest and the simple interest on a sum for 3 years at 10% a year is ₹93. What is the sum, in rupees?",
          answer: 3000,
          solution: "For 3 years at 10%, CI is 33.1% of P and SI is 30% of P, so the difference is 3.1% of P.\n0.031P = 93, so P = **₹3,000**.",
        },
        {
          id: "qa-int-052", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "A sum at compound interest amounts to ₹6,050 in 2 years and ₹6,655 in 3 years. What is the sum?",
          options: ["₹5,000", "₹5,500", "₹4,840", "₹5,445"], answer: 0,
          solution: "One year turns 6,050 into 6,655, so the yearly multiplier is 6,655 ÷ 6,050 = 1.1 (10%).\nP = 6,050 ÷ 1.1² = 6,050 ÷ 1.21 = **₹5,000**.\n₹5,445 treats the ₹605 rise as simple interest added back twice.",
        },
        {
          id: "qa-int-053", type: "tita", difficulty: "hard", log: LOG12,
          stem: "A loan of ₹21,000 at 10% a year compound interest is repaid in two equal yearly instalments, the first at the end of year 1. What is each instalment, in rupees?",
          answer: 12100,
          solution: "The loan equals the present value of the two instalments x: x/1.1 + x/1.21 = 21,000.\nMultiply by 1.21: 1.1x + x = 25,410, so 2.1x = 25,410 and x = **₹12,100**.",
        },
        {
          id: "qa-int-054", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "A sum doubles in 5 years at simple interest. In how many years will it become 4 times itself at the same rate?",
          options: ["15 years", "10 years", "20 years", "12.5 years"], answer: 0,
          solution: "Doubling in 5 years means the interest each year is P/5.\nTo become 4P the interest must total 3P, which takes 3 × 5 = **15 years**.\n10 years is the compound-interest answer; simple interest doesn't double the doubling.",
        },
        {
          id: "qa-int-055", type: "tita", difficulty: "hard", log: LOG12,
          stem: "A town of 1,25,000 people grows by 4% in the first year, falls by 4% in the second year and grows by 4% in the third year. What is its population after 3 years?",
          answer: 129792,
          solution: "1,25,000 × 1.04 = 1,30,000; × 0.96 = 1,24,800; × 1.04 = **1,29,792**.\nA 4% rise followed by a 4% fall is not a net zero: 1.04 × 0.96 = 0.9984.",
        },
        {
          id: "qa-int-056", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "A sum at compound interest becomes 1.44 times itself in 2 years. At the same rate of simple interest, in how many years will it double?",
          options: ["5 years", "4 years", "6.25 years", "10 years"], answer: 0,
          solution: "(1 + r)² = 1.44, so r = 20%.\nAt 20% simple interest a sum doubles when R × T = 100, so T = **5 years**.",
        },
        {
          id: "qa-int-057", type: "tita", difficulty: "hard", log: LOG12,
          stem: "What is the compound interest on ₹16,000 for 1½ years at 10% a year, compounded half-yearly, in rupees?",
          answer: 2522,
          solution: "Half-yearly rate 5%, three periods: 16,000 × 1.05³ = 16,000 × 1.157625 = 18,522.\nCI = 18,522 − 16,000 = **₹2,522**.",
        },
        {
          id: "qa-int-058", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "On ₹20,000 at 20% a year for 1 year, how much more is the interest if it is compounded half-yearly instead of yearly?",
          options: ["₹200", "₹400", "₹100", "₹210"], answer: 0,
          solution: "Yearly: interest = ₹4,000.\nHalf-yearly at 10% for two periods: 20,000 × 1.21 = 24,200, so interest = ₹4,200.\nDifference = **₹200**.",
        },
        {
          id: "qa-int-059", type: "tita", difficulty: "hard", log: LOG12,
          stem: "The compound interest on ₹8,000 for 3 years, compounded yearly, is ₹2,648. What is the rate of interest, in % a year?",
          answer: 10, unit: "%",
          solution: "Amount = 8,000 + 2,648 = 10,648, and 10,648 ÷ 8,000 = 1.331 = 1.1³.\nSo the rate is **10%**.",
        },
        {
          id: "qa-int-060", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "A machine loses 10% of its value in the first year and 20% in the second. After 2 years it is worth ₹36,000. What was it worth new?",
          options: ["₹50,000", "₹51,429", "₹45,000", "₹40,000"], answer: 0,
          solution: "Value after 2 years = P × 0.9 × 0.8 = 0.72P.\nP = 36,000 ÷ 0.72 = **₹50,000**.\n₹51,429 adds the two falls into a flat 30%.",
        },
      ],
    },
    {
      n: 7,
      questions: [
        {
          id: "qa-int-061", type: "tita", difficulty: "hard", log: LOG12,
          stem: "₹10,000 is borrowed at 20% a year compound interest. ₹4,000 is repaid at the end of the first year and ₹4,000 at the end of the second. How much must be paid at the end of the third year to clear the loan, in rupees?",
          answer: 6720,
          solution: "End of year 1: 10,000 × 1.2 − 4,000 = 8,000.\nEnd of year 2: 8,000 × 1.2 − 4,000 = 5,600.\nEnd of year 3: 5,600 × 1.2 = **₹6,720**.",
        },
        {
          id: "qa-int-062", type: "mcq", difficulty: "medium", log: LOG12,
          stem: "On a certain sum for 2 years, the simple interest is ₹1,200 and the compound interest (compounded yearly) is ₹1,260, at the same rate. What is the sum?",
          options: ["₹6,000", "₹12,000", "₹3,000", "₹6,300"], answer: 0,
          solution: "One year's simple interest is 600. The extra ₹60 in CI is interest on that 600, so the rate is 60 ÷ 600 = 10%.\nP = 600 ÷ 0.10 = **₹6,000**.",
        },
        {
          id: "qa-int-063", type: "tita", difficulty: "hard", log: LOG12,
          stem: "₹20,000 is split into two parts. One part is invested at 10% compound interest and the other at 10% simple interest, both for 2 years. The total interest is ₹4,100. How much was invested at compound interest, in rupees?",
          answer: 10000,
          solution: "On x at CI the interest is 0.21x; on (20,000 − x) at SI it is 0.20(20,000 − x).\nTotal: 4,000 + 0.01x = 4,100, so x = **₹10,000**.\nThe 1% gap between 21% and 20% is the whole story.",
        },
        {
          id: "qa-int-064", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "The compound interest for the third year alone on a sum at 10% a year is ₹1,331. What is the sum?",
          options: ["₹11,000", "₹10,000", "₹13,310", "₹12,100"], answer: 0,
          solution: "At the start of year 3 the amount is P × 1.1² = 1.21P, and the third year's interest is 10% of that: 0.121P.\n0.121P = 1,331, so P = **₹11,000**.\n₹13,310 treats ₹1,331 as the first year's interest.",
        },
        {
          id: "qa-int-065", type: "tita", difficulty: "medium", log: LOG12,
          stem: "₹5,000 is invested at 12% simple interest for 3 years. The whole amount is then invested at 10% compound interest for 2 more years. What is the final amount, in rupees?",
          answer: 8228,
          solution: "After 3 years: 5,000 + 5,000 × 0.36 = 6,800.\nThen 6,800 × 1.1² = 6,800 × 1.21 = **₹8,228**.",
        },
        {
          id: "qa-int-066", type: "mcq", difficulty: "hard", log: LOG12,
          stem: "₹4,200 is split into two parts so that the first part's amount after 2 years equals the second part's amount after 3 years, both at 10% compound interest. What is the first part?",
          options: ["₹2,200", "₹2,000", "₹2,100", "₹2,310"], answer: 0,
          solution: "x × 1.1² = (4,200 − x) × 1.1³, so x = 1.1(4,200 − x).\n2.1x = 4,620, so x = **₹2,200**.\nCheck: 2,200 × 1.21 = 2,662 = 2,000 × 1.331.",
        },
        {
          id: "qa-int-067", type: "tita", difficulty: "hard", log: LOG12,
          stem: "A town of 1,00,000 people grows by 10% a year, but 5,000 people move away at the end of each year, after the growth. What is the population after 2 years?",
          answer: 110500,
          solution: "Year 1: 1,00,000 × 1.1 − 5,000 = 1,05,000.\nYear 2: 1,05,000 × 1.1 − 5,000 = **1,10,500**.\nThe order matters: growth first, then the move.",
        },
        {
          id: "qa-int-068", type: "mcq", difficulty: "medium", log: LOG12,
          stem: "For ₹10,000 over 3 years, which earns more: 10% a year compound interest or 11% a year simple interest, and by how much?",
          options: ["Compound interest, by ₹10", "Simple interest, by ₹10", "They are equal", "Compound interest, by ₹31"], answer: 0,
          solution: "CI: 10,000 × (1.331 − 1) = 3,310. SI: 10,000 × 0.11 × 3 = 3,300.\nCompound interest earns **₹10 more**.",
        },
        {
          id: "qa-int-069", type: "tita", difficulty: "hard", log: LOG12,
          stem: "A loan of ₹3,310 at 10% a year compound interest is repaid in three equal yearly instalments, the first at the end of year 1. What is each instalment, in rupees?",
          answer: 1331,
          solution: "x/1.1 + x/1.21 + x/1.331 = 3,310.\nMultiply by 1.331: 1.21x + 1.1x + x = 4,405.61, so 3.31x = 4,405.61 and x = **₹1,331**.",
        },
        {
          id: "qa-int-070", type: "mcq", difficulty: "medium", log: LOG12,
          stem: "At what rate of simple interest does ₹4,000 amount to ₹5,200 in 4 years?",
          options: ["7.5%", "7%", "8%", "6.5%"], answer: 0,
          solution: "Interest = 1,200 over 4 years, so ₹300 a year on ₹4,000.\nRate = 300 ÷ 4,000 = **7.5%**.",
        },
      ],
    },
  ],
};
