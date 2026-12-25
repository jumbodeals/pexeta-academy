// DILR › Logical reasoning › Grouping and selection. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2026-12-25", by: "Pexeta Academy (drafted with AI assistance, every answer checked by computation)", basis: "Original; written from our topic map, no past paper or coaching material used. Every answer checked by listing all possible selections in code" };

export const dilrGroupingSelection: ChapterContent = {
  section: "dilr",
  chapter: "grouping-selection",
  note: {
    title: "Grouping and selection for CAT: turn each condition into a rule, then count",
    titleTag: "Grouping and selection puzzles in CAT DILR: conditions, cases and counting",
    metaDescription: "An original CAT note on grouping and selection puzzles: writing conditions as rules, together/not-together and if-then conditions, splitting into cases, counting valid teams, worked examples and practice sets.",
    intro: "Selection sets ask you to pick a team, committee or menu from a list under a few conditions, then ask which group is possible, who must or can't be chosen, or how many groups exist. The work is the same every time: write each condition as a short rule, place the people who are fixed, and split the rest into cases.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    body: [
      { kind: "h2", text: "Write every condition as a rule" },
      { kind: "table", headers: ["Condition in words", "Short rule", "What it allows"], rows: [
        ["A must be chosen", "A ✓", "A is in every team"],
        ["B is not chosen", "B ✗", "Remove B from the list"],
        ["A and B cannot both be chosen", "not (A and B)", "A alone, B alone, or neither"],
        ["A and B must go together or not at all", "A ⇔ B", "Both, or neither"],
        ["If C is chosen, D must be chosen", "C → D", "C with D, D without C, or neither. Not C without D"],
        ["Exactly two of X, Y, Z", "2 of {X, Y, Z}", "XY, XZ or YZ"],
      ] },
      { kind: "tip", text: "\"If C, then D\" does NOT mean \"if D, then C\". D can be chosen without C. The only thing it rules out is C without D." },

      { kind: "h2", text: "A method that works on most sets" },
      { kind: "ol", items: [
        "**Fix the certain ones first:** put in everyone who must be chosen and strike out everyone who can't be.",
        "**Apply the knock-on rules:** if a fixed person triggers an if-then or a not-together rule, apply it now.",
        "**Count the places left** and the people still available.",
        "**Split into cases** on the person with the most conditions (in or out), and finish each case.",
      ] },
      { kind: "example",
        title: "Counting valid teams",
        text: "Choose 3 from A, B, C, D, E, F. E must be chosen. A and B can't both be chosen. If C is chosen, D must be chosen. How many teams are possible?",
        solution: "E is in, so choose 2 from A, B, C, D, F: 10 pairs. Remove A + B (1). Remove pairs with C but not D: C + A, C + B, C + F (3). 10 − 1 − 3 = **6** teams." },

      { kind: "h2", text: "The four usual questions" },
      { kind: "table", headers: ["Question", "Fastest approach"], rows: [
        ["Which group is possible?", "Check each option against each rule; strike an option the moment it breaks one"],
        ["Who must be chosen?", "Look for someone forced in by the rules in every case"],
        ["Who can't be chosen?", "Try to build one valid group with that person; if you can't, they're out"],
        ["How many groups?", "Count all groups, then subtract the ones that break a rule, or count case by case"],
      ] },
      { kind: "example",
        title: "Who can never be chosen",
        text: "Pick 3 projects from P1 (₹40 lakh), P2 (30), P3 (25), P4 (20), P5 (15), P6 (10). P1 must be picked and the total can't exceed ₹75 lakh. Which project can never be picked?",
        solution: "With P1 the other two must total at most 35. P2 (30) plus the cheapest other project (P6, 10) is 40, too much. **P2** can never be picked." },

      { kind: "h2", text: "Common traps" },
      { kind: "ul", items: [
        "Reading \"if C then D\" both ways.",
        "Forgetting that \"together or not at all\" uses two places, so it can leave too few places for others.",
        "Counting a group twice when two cases overlap. Make the cases cover different situations (C in / C out).",
        "Missing a size rule (\"exactly 2 girls\") while checking the other conditions.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "dilr-grp-001", type: "mcq", difficulty: "easy", log: LOG, stem: "A team of 3 is to be chosen from six people: A, B, C, D, E and F.\n• A and B cannot both be chosen.\n• If C is chosen, D must also be chosen.\n• E must be chosen.\n\nWhich of these could be the team?", options: ["A, B, E", "C, E, F", "C, D, E", "A, C, F"], answer: 2, solution: "A, B, E breaks the A–B rule. C, E, F has C without D. A, C, F has no E. **C, D, E** meets every condition." },
        { id: "dilr-grp-002", type: "mcq", difficulty: "easy", log: LOG, stem: "A team of 3 is to be chosen from six people: A, B, C, D, E and F.\n• A and B cannot both be chosen.\n• If C is chosen, D must also be chosen.\n• E must be chosen.\n\nWho must be in the team?", options: ["A", "D", "E", "F"], answer: 2, solution: "The third condition says E must be chosen. A, D and F each appear in some valid teams but not others, so only **E** must be in the team." },
        { id: "dilr-grp-003", type: "tita", difficulty: "easy", log: LOG, stem: "A team of 3 is to be chosen from six people: A, B, C, D, E and F.\n• A and B cannot both be chosen.\n• If C is chosen, D must also be chosen.\n• E must be chosen.\n\nHow many different teams are possible?", answer: 6, solution: "E is in. Choose 2 more from A, B, C, D, F.\nAll pairs: 10. Remove A+B (1). Remove pairs with C but not D: C+A, C+B, C+F (3).\n10 − 1 − 3 = **6**." },
        { id: "dilr-grp-004", type: "mcq", difficulty: "easy", log: LOG, stem: "A team of 3 is to be chosen from six people: A, B, C, D, E and F.\n• A and B cannot both be chosen.\n• If C is chosen, D must also be chosen.\n• E must be chosen.\n• F is chosen.\n\nWhich of these could be the team?", options: ["E, F, C", "E, F, D", "A, B, F", "C, D, F"], answer: 1, solution: "E and F are both in, so one more person is needed. C would need D too, which makes four. **D, E, F** works." },
        { id: "dilr-grp-005", type: "mcq", difficulty: "easy", log: LOG, stem: "A committee of 4 is to be selected from seven people: P, Q, R, S, T, U and V.\n• P and Q must be selected together or not at all.\n• R cannot be selected with S.\n• T must be selected.\n• V is not selected.\n\nWhich of these could be the committee?", options: ["P, R, S, T", "P, Q, T, U", "Q, R, T, U", "P, Q, R, S"], answer: 1, solution: "P, R, S, T has P without Q and R with S. Q, R, T, U has Q without P. P, Q, R, S has no T. **P, Q, T, U** works." },
        { id: "dilr-grp-006", type: "tita", difficulty: "easy", log: LOG, stem: "A committee of 4 is to be selected from seven people: P, Q, R, S, T, U and V.\n• P and Q must be selected together or not at all.\n• R cannot be selected with S.\n• T must be selected.\n• V is not selected.\n\nHow many different teams are possible?", answer: 3, solution: "T is in and V is out, so choose 3 from P, Q, R, S, U.\nWith P and Q: one more from R, S or U: 3 ways.\nWithout P and Q: the 3 must be R, S and U, but R and S can't both be in: 0 ways.\nTotal **3**." },
        { id: "dilr-grp-007", type: "tita", difficulty: "easy", log: LOG, stem: "Four students are to be chosen for a quiz team from eight: four girls (G1, G2, G3, G4) and four boys (B1, B2, B3, B4).\n• The team must have exactly 2 girls and 2 boys.\n• G1 and B1 refuse to be in the same team.\n• B2 must be chosen.\n\nHow many different teams are possible?", answer: 15, solution: "B2 is in, so choose 1 more boy from B1, B3, B4 and 2 girls from G1–G4 (6 ways).\nWith B3 or B4: 2 × 6 = 12 teams.\nWith B1: the girls can't include G1, so 3 ways.\nTotal 12 + 3 = **15**." },
        { id: "dilr-grp-008", type: "mcq", difficulty: "easy", log: LOG, stem: "Four students are to be chosen for a quiz team from eight: four girls (G1, G2, G3, G4) and four boys (B1, B2, B3, B4).\n• The team must have exactly 2 girls and 2 boys.\n• G1 and B1 refuse to be in the same team.\n• B2 must be chosen.\n\nWhich of these could be the team?", options: ["G1, B1, B2, G2", "G2, G3, B2, B4", "G1, G2, G3, B2", "G3, B1, B3, B4"], answer: 1, solution: "G1, B1, B2, G2 has G1 with B1. G1, G2, G3, B2 has three girls. G3, B1, B3, B4 has no B2 and three boys. **G2, G3, B2, B4** works." },
        { id: "dilr-grp-009", type: "tita", difficulty: "easy", log: LOG, stem: "Four players are to be picked for a doubles league from seven: K, L, M, N, O, R and S.\n• K and L must both be picked.\n• M and N cannot both be picked.\n• If O is picked, S must be picked.\n\nHow many different groups of four are possible?", answer: 6, solution: "K and L are in; choose 2 from M, N, O, R, S (10 pairs).\nRemove M+N (1). Remove pairs with O but not S: O+M, O+N, O+R (3).\n10 − 1 − 3 = **6**." },
        { id: "dilr-grp-010", type: "mcq", difficulty: "easy", log: LOG, stem: "Four players are to be picked for a doubles league from seven: K, L, M, N, O, R and S.\n• K and L must both be picked.\n• M and N cannot both be picked.\n• If O is picked, S must be picked.\n\nWhich of these could be the group?", options: ["K, L, M, N", "K, L, O, R", "K, L, O, S", "K, M, R, S"], answer: 2, solution: "K, L, M, N has M with N. K, L, O, R has O without S. K, M, R, S has no L. **K, L, O, S** works." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "dilr-grp-011", type: "mcq", difficulty: "easy", log: LOG, stem: "Five dishes are to be chosen for a menu from eight: Idli, Dosa, Pongal, Vada, Upma, Poori, Pulao and Biryani.\n• Exactly two of Idli, Dosa and Pongal must be on the menu.\n• If Vada is on the menu, Poori is not.\n• Biryani must be on the menu.\n• Pulao and Biryani cannot both be on the menu.\n\nWhich dish can never be on the menu?", options: ["Upma", "Pulao", "Vada", "Poori"], answer: 1, solution: "Biryani is in, so Pulao is out. Every other dish appears in at least one valid menu. **Pulao**." },
        { id: "dilr-grp-012", type: "tita", difficulty: "easy", log: LOG, stem: "Five dishes are to be chosen for a menu from eight: Idli, Dosa, Pongal, Vada, Upma, Poori, Pulao and Biryani.\n• Exactly two of Idli, Dosa and Pongal must be on the menu.\n• If Vada is on the menu, Poori is not.\n• Biryani must be on the menu.\n• Pulao and Biryani cannot both be on the menu.\n\nHow many different menus are possible?", answer: 6, solution: "Biryani is in and Pulao is out. Two of Idli/Dosa/Pongal: 3 ways. The remaining 2 places come from Vada, Upma and Poori, but not Vada with Poori: Vada + Upma or Upma + Poori, 2 ways.\n3 × 2 = **6**." },
        { id: "dilr-grp-013", type: "mcq", difficulty: "easy", log: LOG, stem: "Five dishes are to be chosen for a menu from eight: Idli, Dosa, Pongal, Vada, Upma, Poori, Pulao and Biryani.\n• Exactly two of Idli, Dosa and Pongal must be on the menu.\n• If Vada is on the menu, Poori is not.\n• Biryani must be on the menu.\n• Pulao and Biryani cannot both be on the menu.\n\nWhich of these dishes must be on the menu?", options: ["Idli", "Upma", "Vada", "Poori"], answer: 1, solution: "After Biryani and two of Idli/Dosa/Pongal, two more come from Vada, Upma and Poori without Vada and Poori together, so **Upma** is always needed." },
        { id: "dilr-grp-014", type: "tita", difficulty: "easy", log: LOG, stem: "Three projects are to be funded from six: P1, P2, P3, P4, P5 and P6. Their costs (₹ lakh) are P1: 40, P2: 30, P3: 25, P4: 20, P5: 15, P6: 10.\n• The total cost must not exceed ₹75 lakh.\n• P1 must be funded.\n\nHow many different sets of three projects can be funded?", answer: 4, solution: "P1 (40) is in, so the other two must cost at most 35.\nPairs within 35: P3+P6 (35), P4+P5 (35), P4+P6 (30), P5+P6 (25).\nTotal **4**." },
        { id: "dilr-grp-015", type: "mcq", difficulty: "easy", log: LOG, stem: "Three projects are to be funded from six: P1, P2, P3, P4, P5 and P6. Their costs (₹ lakh) are P1: 40, P2: 30, P3: 25, P4: 20, P5: 15, P6: 10.\n• The total cost must not exceed ₹75 lakh.\n• P1 must be funded.\n\nWhich project can never be funded?", options: ["P2", "P3", "P4", "P6"], answer: 0, solution: "With P1, the other two must total at most 35. P2 (30) plus the cheapest remaining project (P6, 10) is 40, too much. So **P2** can never be funded." },
        { id: "dilr-grp-016", type: "mcq", difficulty: "easy", log: LOG, stem: "Three projects are to be funded from six: P1, P2, P3, P4, P5 and P6. Their costs (₹ lakh) are P1: 40, P2: 30, P3: 25, P4: 20, P5: 15, P6: 10.\n• The total cost must not exceed ₹75 lakh.\n• P1 must be funded.\n\nWhich of these sets could be funded?", options: ["P1, P2, P6", "P1, P3, P5", "P1, P4, P5", "P2, P3, P4"], answer: 2, solution: "P1, P2, P6 costs 80. P1, P3, P5 costs 80. P2, P3, P4 has no P1. **P1, P4, P5** costs 75." },
        { id: "dilr-grp-017", type: "tita", difficulty: "easy", log: LOG, stem: "Three speakers are to be invited for a seminar from six: two economists (E1, E2), two engineers (N1, N2) and two lawyers (L1, L2).\n• At least one economist must be invited.\n• No two speakers from the same field can be invited.\n• E2 and N1 will not attend together.\n\nHow many different groups of three speakers are possible?", answer: 6, solution: "One from each field. Economist: 2 ways, engineer: 2, lawyer: 2, so 8 groups. Remove those with E2 and N1: 2 (with L1 or L2).\n8 − 2 = **6**." },
        { id: "dilr-grp-018", type: "mcq", difficulty: "easy", log: LOG, stem: "Three speakers are to be invited for a seminar from six: two economists (E1, E2), two engineers (N1, N2) and two lawyers (L1, L2).\n• At least one economist must be invited.\n• No two speakers from the same field can be invited.\n• E2 and N1 will not attend together.\n\nWhich of these could be the group of speakers?", options: ["E1, E2, L1", "E2, N1, L2", "E1, N1, L2", "N1, N2, L1"], answer: 2, solution: "E1, E2, L1 has two economists. E2, N1, L2 has E2 with N1. N1, N2, L1 has two engineers and no economist. **E1, N1, L2** works." },
        { id: "dilr-grp-019", type: "tita", difficulty: "easy", log: LOG, stem: "Four books are to be packed in a gift box from seven: three novels (A, B, C) and four non-fiction titles (W, X, Y, Z).\n• At least two novels must be packed.\n• W and X cannot both be packed.\n• If C is packed, Z must be packed.\n\nHow many different boxes are possible?", answer: 12, solution: "**All three novels:** C needs Z, so the fourth book is Z: 1 way.\n**Exactly A and B:** choose 2 from W, X, Y, Z (6 pairs), minus W + X: 5 ways.\n**A or B with C:** C needs Z, so the box is that novel, C, Z and one of W, X, Y: 2 × 3 = 6 ways.\nTotal 1 + 5 + 6 = **12**." },
        { id: "dilr-grp-020", type: "mcq", difficulty: "easy", log: LOG, stem: "Four books are to be packed in a gift box from seven: three novels (A, B, C) and four non-fiction titles (W, X, Y, Z).\n• At least two novels must be packed.\n• W and X cannot both be packed.\n• If C is packed, Z must be packed.\n• Z is not packed.\n\nWhich book cannot be packed?", options: ["A", "B", "C", "Y"], answer: 2, solution: "Without Z, C can't be packed. Then the two novels must be A and B, and the other two books come from W, X and Y without W and X together. **C** is never packed." },
      ],
    },
  ],
};
