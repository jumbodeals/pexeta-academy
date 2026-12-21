// DILR › Logical reasoning › Venn diagrams and sets. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-21", by: "Pexeta Academy (drafted with AI assistance, every answer checked by computation, and every three-set case checked for non-negative regions)", basis: "Original; written from our topic map, no past paper or coaching material used" };

export const dilrVennDiagrams: ChapterContent = {
  section: "dilr",
  chapter: "venn-diagrams",
  note: {
    title: "Venn diagrams for CAT: two and three overlapping groups, made simple",
    titleTag: "Venn diagrams for CAT DILR: formulas, regions and examples",
    metaDescription: "An original CAT note on Venn diagram questions: the two-set and three-set formulas, filling the regions from the centre outwards, 'exactly one' and 'exactly two', maximum and minimum overlaps, worked examples and practice sets.",
    intro: "Venn diagram questions give you groups that overlap (people who play cricket, football, or both) and ask how many fall in one region. The trick is to stop counting people twice. This note gives the two formulas you need, a reliable way to fill a three-set diagram, and the traps that cost marks.",
    datePublished: "2026-12-21",
    dateModified: "2026-12-21",
    body: [
      { kind: "h2", text: "Two groups" },
      { kind: "formula", text: "n(A or B) = n(A) + n(B) − n(A and B)", note: "Everyone in the overlap is counted in both A and B, so subtract them once." },
      { kind: "p", text: "Add the people outside both groups to get the total: Total = n(A or B) + neither. Only A = n(A) − both, and only B = n(B) − both." },
      { kind: "example",
        title: "Two-set example",
        text: "In a class of 60, 35 play cricket, 25 play football and 10 play both. How many play neither?",
        solution: "At least one = 35 + 25 − 10 = 50. Neither = 60 − 50 = **10**." },

      { kind: "h2", text: "Three groups" },
      { kind: "formula", text: "n(A or B or C) = A + B + C − (A∩B) − (B∩C) − (A∩C) + (A∩B∩C)", note: "Here each pairwise figure includes the people in all three." },
      { kind: "p", text: "When a question gives you how many are in **exactly two** groups and **all three**, use the second form:" },
      { kind: "formula", text: "n(A or B or C) = A + B + C − (exactly two) − 2 × (all three)" },
      { kind: "tip", text: "Read whether a pair figure means 'both, possibly also the third' or 'exactly these two'. It is the most common source of wrong answers." },

      { kind: "h2", text: "Fill the diagram from the centre" },
      { kind: "ol", items: [
        "Write the all-three number in the centre.",
        "For each pair, subtract the centre to get the 'only these two' region.",
        "For each group, subtract its two 'only-pair' regions and the centre to get 'only this group'.",
        "Add all seven regions for 'at least one'; subtract from the total for 'none'.",
      ] },
      { kind: "example",
        title: "Three-set example",
        text: "Of 100 students, 50 take Maths, 40 Physics and 30 Chemistry. 15 take Maths and Physics, 10 Physics and Chemistry, 12 Maths and Chemistry, and 5 take all three. How many take only Maths?",
        solution: "Only Maths and Physics = 15 − 5 = 10; only Maths and Chemistry = 12 − 5 = 7. Only Maths = 50 − 10 − 7 − 5 = **28**." },

      { kind: "h2", text: "Largest and smallest overlap" },
      { kind: "ul", items: [
        "**Smallest possible overlap** of A and B = A + B − Total (if positive; otherwise 0).",
        "**Largest possible overlap** = the smaller of A and B.",
      ] },

      { kind: "h2", text: "Common traps" },
      { kind: "ul", items: [
        "Forgetting the 'neither' group when the total is given.",
        "Using pair figures that already exclude the centre as if they include it, or the other way round.",
        "Confusing 'at least one' with 'exactly one'.",
        "Not checking that no region comes out negative, which signals a misread figure.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "dilr-venn-001", type: "tita", difficulty: "easy", log: LOG, stem: "In a class of 60 students, 35 play cricket, 25 play football and 10 play both.\nHow many students play neither game?", answer: 10, solution: "At least one = 35 + 25 − 10 = 50. Neither = 60 − 50 = **10**." },
        { id: "dilr-venn-002", type: "tita", difficulty: "easy", log: LOG, stem: "In a group of 100 people, 70 drink tea and 50 drink coffee. Everyone drinks at least one of the two.\nHow many drink both?", answer: 20, solution: "70 + 50 − both = 100, so both = **20**." },
        { id: "dilr-venn-003", type: "tita", difficulty: "easy", log: LOG, stem: "Of 50 students, 30 speak Hindi, 25 speak Tamil and 8 speak neither.\nHow many speak both languages?", answer: 13, solution: "At least one = 50 − 8 = 42. Both = 30 + 25 − 42 = **13**." },
        { id: "dilr-venn-004", type: "mcq", difficulty: "easy", log: LOG, stem: "In an office of 80 employees, 45 know Excel, 40 know SQL and 15 know both.\nHow many know Excel but not SQL?", options: ["15", "25", "30", "45"], answer: 2, solution: "Only Excel = 45 − 15 = **30**." },
        { id: "dilr-venn-005", type: "mcq", difficulty: "easy", log: LOG, stem: "In a survey of 200 people, 120 read newspaper A, 90 read newspaper B and 40 read both.\nHow many read exactly one of the two newspapers?", options: ["130", "140", "170", "210"], answer: 0, solution: "Only A = 120 − 40 = 80; only B = 90 − 40 = 50. Exactly one = 80 + 50 = **130**." },
        { id: "dilr-venn-006", type: "tita", difficulty: "easy", log: LOG, stem: "Of 100 students, 50 take Maths, 40 take Physics and 30 take Chemistry. 15 take both Maths and Physics, 10 take both Physics and Chemistry, 12 take both Maths and Chemistry, and 5 take all three. (Each pair figure includes those who take all three.)\nHow many students take at least one of the three subjects?", answer: 88, solution: "50 + 40 + 30 − 15 − 10 − 12 + 5 = **88**." },
        { id: "dilr-venn-007", type: "tita", difficulty: "easy", log: LOG, stem: "Of 100 students, 50 take Maths, 40 take Physics and 30 take Chemistry. 15 take both Maths and Physics, 10 take both Physics and Chemistry, 12 take both Maths and Chemistry, and 5 take all three. (Each pair figure includes those who take all three.)\nHow many students take none of the three subjects?", answer: 12, solution: "At least one = 50 + 40 + 30 − 15 − 10 − 12 + 5 = 88. None = 100 − 88 = **12**." },
        { id: "dilr-venn-008", type: "mcq", difficulty: "easy", log: LOG, stem: "Of 100 students, 50 take Maths, 40 take Physics and 30 take Chemistry. 15 take both Maths and Physics, 10 take both Physics and Chemistry, 12 take both Maths and Chemistry, and 5 take all three. (Each pair figure includes those who take all three.)\nHow many students take Maths only?", options: ["23", "28", "33", "35"], answer: 1, solution: "Only Maths and Physics = 15 − 5 = 10; only Maths and Chemistry = 12 − 5 = 7. Only Maths = 50 − 10 − 7 − 5 = **28**." },
        { id: "dilr-venn-009", type: "tita", difficulty: "easy", log: LOG, stem: "A club has 40 members. 22 swim, 18 run and 12 cycle. 8 swim and run, 6 run and cycle, 5 swim and cycle, and 3 do all three. (Each pair figure includes those who do all three.)\nHow many members do none of the three?", answer: 4, solution: "At least one = 22 + 18 + 12 − 8 − 6 − 5 + 3 = 36. None = 40 − 36 = **4**." },
        { id: "dilr-venn-010", type: "mcq", difficulty: "easy", log: LOG, stem: "A club has 40 members. 22 swim, 18 run and 12 cycle. 8 swim and run, 6 run and cycle, 5 swim and cycle, and 3 do all three. (Each pair figure includes those who do all three.)\nHow many members do exactly two of the three activities?", options: ["7", "10", "13", "19"], answer: 1, solution: "Exactly two = (8 − 3) + (6 − 3) + (5 − 3) = 5 + 3 + 2 = **10**." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "dilr-venn-011", type: "tita", difficulty: "easy", log: LOG, stem: "Of 120 customers at a store, 75 bought shirts, 60 bought trousers and 25 bought neither.\nHow many bought both?", answer: 40, solution: "At least one = 120 − 25 = 95. Both = 75 + 60 − 95 = **40**." },
        { id: "dilr-venn-012", type: "tita", difficulty: "easy", log: LOG, stem: "In a group of 90 students, twice as many like dance as like music. 16 like both and 10 like neither.\nHow many students like music?", answer: 32, solution: "At least one = 90 − 10 = 80. If music = x, dance = 2x, so 2x + x − 16 = 80 and 3x = 96. Music = **32**." },
        { id: "dilr-venn-013", type: "mcq", difficulty: "easy", log: LOG, stem: "In a group of 60 people, 40 like film A and 35 like film B.\nWhat is the smallest possible number of people who like both films?", options: ["0", "5", "15", "35"], answer: 2, solution: "Both is smallest when everyone likes at least one: 40 + 35 − 60 = **15**." },
        { id: "dilr-venn-014", type: "tita", difficulty: "easy", log: LOG, stem: "In a group of 60 people, 40 like film A and 35 like film B.\nWhat is the largest possible number of people who like both films?", answer: 35, solution: "The overlap can't be larger than the smaller group: everyone who likes B could also like A. Largest = **35**." },
        { id: "dilr-venn-015", type: "tita", difficulty: "easy", log: LOG, stem: "Of 150 people, 90 speak English, 70 speak Hindi and 40 speak Tamil. 40 people speak exactly two of these languages and 10 speak all three.\nHow many speak none of the three?", answer: 10, solution: "At least one = 90 + 70 + 40 − (exactly two) − 2 × (all three) = 200 − 40 − 20 = 140. None = 150 − 140 = **10**." },
        { id: "dilr-venn-016", type: "mcq", difficulty: "easy", log: LOG, stem: "Of 150 people, 90 speak English, 70 speak Hindi and 40 speak Tamil. 40 people speak exactly two of these languages and 10 speak all three.\nHow many speak exactly one of the three?", options: ["80", "90", "100", "110"], answer: 1, solution: "At least one = 200 − 40 − 20 = 140. Exactly one = 140 − 40 − 10 = **90**." },
        { id: "dilr-venn-017", type: "tita", difficulty: "easy", log: LOG, stem: "In a survey of 200 people, every person uses at least one of three apps A, B and C. 110 use A, 90 use B and 70 use C. 50 people use exactly two of the apps.\nHow many use all three?", answer: 10, solution: "200 = 110 + 90 + 70 − 50 − 2x, so 2x = 20 and x = **10**." },
        { id: "dilr-venn-018", type: "mcq", difficulty: "easy", log: LOG, stem: "A club has 50 members. 30 play chess, 25 play carrom and 5 play neither.\nHow many play carrom only?", options: ["10", "15", "20", "25"], answer: 1, solution: "At least one = 45, so both = 30 + 25 − 45 = 10. Carrom only = 25 − 10 = **15**." },
        { id: "dilr-venn-019", type: "tita", difficulty: "easy", log: LOG, stem: "70 students passed at least one of two tests. 50 passed test 1 and 45 passed test 2.\nHow many passed test 2 only?", answer: 20, solution: "Both = 50 + 45 − 70 = 25. Test 2 only = 45 − 25 = **20**." },
        { id: "dilr-venn-020", type: "tita", difficulty: "easy", log: LOG, stem: "In a town, 60% of people like tea, 50% like coffee and 20% like both.\nWhat percentage like neither?", answer: 10, unit: "%", solution: "At least one = 60 + 50 − 20 = 90%. Neither = **10%**." },
      ],
    },
  ],
};
