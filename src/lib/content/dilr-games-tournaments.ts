// DILR › Logical reasoning › Games and tournaments. Note and chapter sets, all written from scratch for Pexeta Academy.
import type { ChapterContent } from "./types";

const LOG = { written: "2027-01-01", by: "Pexeta Academy (drafted with AI assistance, every puzzle solved by computer enumeration of all possible match results and every answer checked against it)", basis: "Original; written from our topic map, no past paper or coaching material used" };

const RR1 = "Four teams, A, B, C and D, play a round-robin tournament: each pair of teams plays exactly once. A win earns 2 points, a draw 1 point each and a loss 0.\n• A finished with 5 points.\n• B did not win any match.\n• Exactly two matches were drawn, and one of them was C against D.\n• D finished with more points than C.";
const KO = "Eight players, seeded 1 (strongest) to 8, play a knock-out tournament with no draws. First round: 1 v 8, 4 v 5, 2 v 7 and 3 v 6. In the semi-finals, the winner of 1 v 8 plays the winner of 4 v 5, and the winner of 2 v 7 plays the winner of 3 v 6. The two semi-final winners play the final. A match is an upset if the higher-numbered seed wins.\n• Exactly two matches in the tournament were upsets.\n• Seed 1 reached the final but did not win it.\n• Seed 3 lost its first match.";
const RR2 = "Five football teams, P, Q, R, S and T, play a round-robin league: each pair plays exactly once. A win earns 3 points, a draw 1 point each and a loss 0. The final points were P 10, Q 7, R 5, S 4 and T 1.\n• R and T drew their match.\n• P beat Q.";
const RR3 = "Five players, J, K, L, M and N, play a round-robin chess event: each pair plays exactly one game, and no game is drawn.\n• All five players finished with different numbers of wins.\n• M won more games than K.\n• J beat M, and N beat J.\n• L won exactly one game.";

export const dilrGamesTournaments: ChapterContent = {
  section: "dilr",
  chapter: "games-tournaments",
  note: {
    title: "Games and tournaments for CAT: round-robins, knock-outs and points tables",
    titleTag: "Games and tournaments in CAT DILR: round-robin and knock-out method with examples",
    metaDescription: "An original CAT note on games and tournaments: how many matches a round-robin or knock-out has, using total points to count draws, working back from a points table, bracket logic, worked examples and two practice sets.",
    intro: "Tournament sets give you a format (round-robin or knock-out), a points system and a few facts about results, then ask what must follow. A handful of counting facts do much of the work, because they tell you how many matches, wins and draws there are before you read a single clue.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    body: [
      { kind: "h2", text: "Count the matches first" },
      { kind: "table", headers: ["Format", "Matches with n teams", "Example"], rows: [
        ["Single round-robin (each pair once)", "n(n − 1) ÷ 2", "5 teams: 10 matches"],
        ["Double round-robin (home and away)", "n(n − 1)", "5 teams: 20 matches"],
        ["Knock-out, no byes or replays", "n − 1", "8 players: 7 matches"],
      ] },
      { kind: "p", text: "In a single round-robin, each team plays n − 1 matches. In a knock-out, every match eliminates exactly one player, so there are n − 1 matches and the champion is the only player who never loses." },

      { kind: "h2", text: "Use total points to count draws" },
      { kind: "p", text: "When a win and a draw give different totals, the sum of all points tells you how many draws there were. With 3 points for a win and 1 each for a draw, a won match adds 3 points to the table and a drawn match adds 2. So with M matches and D draws, **total points = 3M − D**." },
      { kind: "example",
        title: "Worked example",
        text: "Five teams play a single round-robin with 3 points for a win and 1 for a draw. The final points add up to 27. How many matches were drawn?",
        solution: "There are 5 × 4 ÷ 2 = 10 matches. If none were drawn, the total would be 30. Each draw removes 1 point from that total, so there were 30 − 27 = **3** draws." },
      { kind: "tip", text: "With 2 points for a win and 1 for a draw, every match adds exactly 2 points, so the total is always 2M and tells you nothing about draws. Check which system the set uses before reaching for this trick." },

      { kind: "h2", text: "Work back from a points table" },
      { kind: "p", text: "A team's points usually allow only a few combinations of wins, draws and losses. With 3-1-0 scoring and four matches, 10 points can only be 3 wins and 1 draw; 7 points is 2 wins and 1 draw; 1 point is a single draw. Write each team's possible records first, then match up the draws, since every draw needs a partner." },

      { kind: "h2", text: "Knock-out brackets" },
      { kind: "p", text: "Draw the bracket. A player can only meet players from the same half of the draw before the final, so a clue about the final fixes one winner in each half. Clues such as 'exactly two upsets' are best handled by listing where upsets could happen and checking each case." },
      { kind: "example",
        title: "When all win totals differ",
        text: "Four players play a round-robin with no draws, and all four finish with different numbers of wins. What were the win totals?",
        solution: "There are 6 games, so 6 wins in total. Four different totals from 0 to 3 that add to 6 must be **3, 2, 1 and 0**. The top player beat everyone, the second beat everyone except the top player, and so on: the results are completely determined by the ranking." },

      { kind: "h2", text: "Common traps" },
      { kind: "ul", items: [
        "Using the total-points trick when every match gives the same number of points.",
        "Forgetting that a draw counts for both teams, so draws come in pairs across the table.",
        "Assuming the two strongest seeds meet in the final. Check the bracket: they may be in the same half.",
        "Answering a 'must be true' question from one possible set of results when the clues allow more than one.",
      ] },
    ],
    sources: [],
  },
  sets: [
    {
      n: 1,
      questions: [
        { id: "dilr-gt-001", type: "tita", difficulty: "easy", log: LOG, stem: RR1 + "\n\nHow many points did D finish with?", answer: 4, solution: "A has 5 points from 3 matches: 2 wins and 1 draw. B won nothing. The two draws are C–D and one of A's matches.\nC and D both beat B. If A drew with B, C and D would both finish on 3; if A drew with C, C would have 4 and D 3. Only A drawing with D leaves D above C, so the table is: A beat B and C, A drew with D, C beat B, D beat B, C drew with D.\nD has 1 + 2 + 1 = **4** points." },
        { id: "dilr-gt-002", type: "mcq", difficulty: "easy", log: LOG, stem: RR1 + "\n\nApart from C against D, which match was drawn?", options: ["A against B", "A against C", "A against D", "B against C"], answer: 2, solution: "The other draw is one of A's matches, since A's 5 points need 2 wins and a draw.\nC and D both beat B. A drawing with B would leave C and D level on 3; A drawing with C would put C on 4 and D on 3. Both break 'D finished with more points than C'.\nSo **A against D** was drawn." },
        { id: "dilr-gt-003", type: "tita", difficulty: "easy", log: LOG, stem: RR1 + "\n\nHow many points did C finish with?", answer: 3, solution: "In the only possible table, C lost to A, beat B and drew with D: 0 + 2 + 1 = **3** points." },
        { id: "dilr-gt-004", type: "mcq", difficulty: "easy", log: LOG, stem: RR1 + "\n\nWhich team or teams beat C?", options: ["A only", "B only", "A and D", "None"], answer: 0, solution: "C lost to A, beat B and drew with D. Only **A** beat C." },
        { id: "dilr-gt-005", type: "tita", difficulty: "medium", log: LOG, stem: "Four teams, A, B, C and D, play a round-robin tournament: each pair of teams plays exactly once. A win earns 2 points, a draw 1 point each and a loss 0.\n• A finished with 5 points.\n• B did not win any match.\n• Exactly two matches were drawn, and one of them was C against D.\n\nHow many different sets of match results are possible?", answer: 3, solution: "A has 2 wins and 1 draw. B lost all its other matches. The second draw must be one of A's three matches.\nA drew with B: A beat C and D; C and D beat B.\nA drew with C: A beat B and D; C and D beat B.\nA drew with D: A beat B and C; C and D beat B.\nEach is a valid table, so there are **3**." },
        { id: "dilr-gt-006", type: "mcq", difficulty: "easy", log: LOG, stem: KO + "\n\nWho won the tournament?", options: ["Seed 2", "Seed 4", "Seed 6", "Seed 7"], answer: 0, solution: "Seed 1 reached the final and lost it, so the champion comes from the bottom half and the final was an upset: that's one upset.\nSeed 3 lost to seed 6 in the first round: the second upset. So every other match was won by the lower-numbered seed.\nBottom half: 2 beat 7, then 2 beat 6. Top half: 1 beat 8, 4 beat 5, 1 beat 4. Final: 2 beat 1. **Seed 2** won." },
        { id: "dilr-gt-007", type: "mcq", difficulty: "easy", log: LOG, stem: KO + "\n\nWhom did the champion beat in the semi-final?", options: ["Seed 3", "Seed 4", "Seed 6", "Seed 7"], answer: 2, solution: "The two upsets are 6 over 3 and the final. So 2 beat 7, and then 2 beat **seed 6** in the semi-final." },
        { id: "dilr-gt-008", type: "tita", difficulty: "easy", log: LOG, stem: KO + "\n\nWhat is the sum of the seed numbers of the four semi-finalists?", answer: 13, solution: "The semi-finalists are 1, 4, 2 and 6 (only two upsets: 6 over 3 and the final). 1 + 4 + 2 + 6 = **13**." },
        { id: "dilr-gt-009", type: "mcq", difficulty: "easy", log: LOG, stem: KO + "\n\nTo whom did seed 4 lose?", options: ["Seed 1", "Seed 2", "Seed 5", "Seed 8"], answer: 0, solution: "Seed 4 beat 5 in the first round and then met seed 1, the winner of 1 v 8, in the semi-final. No further upsets were possible, so seed 4 lost to **seed 1**." },
        { id: "dilr-gt-010", type: "mcq", difficulty: "easy", log: LOG, stem: KO + "\n\nWhich of these is true?", options: ["Seed 7 won a match", "Seed 6 played three matches", "Seed 5 reached the semi-finals", "Seed 2 played three matches"], answer: 3, solution: "The results are fixed: 1, 4, 2 and 6 win in the first round; 1 and 2 win the semi-finals; 2 wins the final. Seed 7 won nothing, seed 6 played two matches and seed 5 lost in the first round. **Seed 2 played three matches**, one in each round." },
      ],
    },
    {
      n: 2,
      questions: [
        { id: "dilr-gt-011", type: "mcq", difficulty: "medium", log: LOG, stem: RR2 + "\n\nWhich match must R have won?", options: ["R against P", "R against Q", "R against S", "R against T"], answer: 2, solution: "Each team plays 4 matches. With 3-1-0 scoring: P 10 = 3 wins, 1 draw; Q 7 = 2 wins, 1 draw; R 5 = 1 win, 2 draws; S 4 = 1 win, 1 draw; T 1 = 1 draw.\nT's draw is with R, so T lost to P, Q and S. P beat Q, and checking every result leaves two tables. In both, R's single win is **against S**." },
        { id: "dilr-gt-012", type: "tita", difficulty: "easy", log: LOG, stem: RR2 + "\n\nHow many matches ended in a draw?", answer: 3, solution: "There are 10 matches. Without draws the total would be 30 points. The table adds up to 10 + 7 + 5 + 4 + 1 = 27, and each draw takes 1 point off the 30, so **3** matches were drawn." },
        { id: "dilr-gt-013", type: "mcq", difficulty: "easy", log: LOG, stem: RR2 + "\n\nWhich team did S beat?", options: ["P", "Q", "R", "T"], answer: 3, solution: "T drew only with R, so T lost its other three matches, including the one against S. S has exactly one win, so S beat **T**." },
        { id: "dilr-gt-014", type: "mcq", difficulty: "medium", log: LOG, stem: RR2 + "\n\nIf Q beat R, with which team did P draw?", options: ["Q", "R", "S", "T"], answer: 1, solution: "R's record is 1 win (over S) and 2 draws (one with T). If Q beat R, R's other draw must be with P. So P drew with **R**, and P beat Q, S and T." },
        { id: "dilr-gt-015", type: "tita", difficulty: "easy", log: LOG, stem: RR2 + "\n\nHow many matches did Q win?", answer: 2, solution: "Q has 7 points from 4 matches. The only way to make 7 with 3 for a win and 1 for a draw is 2 wins and 1 draw. So Q won **2** matches." },
        { id: "dilr-gt-016", type: "mcq", difficulty: "easy", log: LOG, stem: RR3 + "\n\nWho won all four of their games?", options: ["J", "K", "M", "N"], answer: 3, solution: "There are 10 games. Five different win totals from 0 to 4 adding to 10 must be 4, 3, 2, 1 and 0. L has 1. N beat J and J beat M, and M beat more than K, so the order is N (4), J (3), M (2), L (1), K (0). **N** won all four." },
        { id: "dilr-gt-017", type: "tita", difficulty: "easy", log: LOG, stem: RR3 + "\n\nHow many games did M win?", answer: 2, solution: "The win totals are N 4, J 3, M 2, L 1 and K 0. M won **2**." },
        { id: "dilr-gt-018", type: "mcq", difficulty: "easy", log: LOG, stem: RR3 + "\n\nWhom did L beat?", options: ["J", "K", "M", "N"], answer: 1, solution: "With all totals different, each player beat everyone below them in the order N, J, M, L, K. L's one win was against **K**." },
        { id: "dilr-gt-019", type: "mcq", difficulty: "easy", log: LOG, stem: RR3 + "\n\nWhich of these is true?", options: ["K beat M", "J beat L", "M beat N", "L beat J"], answer: 1, solution: "Each player beat everyone below them in the order N, J, M, L, K. So **J beat L**; the other three are wrong." },
        { id: "dilr-gt-020", type: "tita", difficulty: "medium", log: LOG, stem: RR3 + "\n\nWhat is the total number of games won by the players whom M beat?", answer: 1, solution: "M beat L and K, the two players below it. L won 1 game and K won none, so the total is **1**." },
      ],
    },
  ],
};
