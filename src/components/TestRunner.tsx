"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Printer, RotateCcw, XCircle } from "lucide-react";
import Inline from "./Inline";

export type PublicQuestion =
  | { id: string; type: "mcq"; difficulty: string; stem: string; options: string[]; answer: number; solution: string }
  | { id: string; type: "tita"; difficulty: string; stem: string; answer: number; unit?: string; plain?: boolean; solution: string };

type Answer = number | string | undefined; // option index for MCQ, typed text for TITA

const MARK_RIGHT = 3;
const MARK_WRONG_MCQ = -1;

function parseNum(s: string) {
  const n = Number(s.replace(/[,\s]/g, ""));
  return s.trim() === "" || Number.isNaN(n) ? undefined : n;
}

function isCorrect(q: PublicQuestion, a: Answer) {
  if (a === undefined) return undefined;
  if (q.type === "mcq") return a === q.answer;
  const n = parseNum(String(a));
  if (n === undefined) return undefined;
  return Math.abs(n - q.answer) < 1e-9;
}

function mmss(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function Lines({ text }: { text: string }) {
  return <>{text.split("\n").map((l, i) => <p key={i} className="my-1.5 leading-7"><Inline text={l} /></p>)}</>;
}

type Props = {
  questions: PublicQuestion[];
  minutes: number;
  title: string;
  storageKey: string;               // where this set's best score is kept in the browser
  next?: { href: string; label: string; ready: boolean };
  nextAt: number;                   // share of max score at which the next set is suggested
  hubHref: string;
};

export function bestKey(k: string) { return `pexeta-academy:best:${k}`; }

export default function TestRunner({ questions, minutes, title, storageKey, next, nextAt, hubHref }: Props) {
  const [answers, setAnswers] = useState<Answer[]>(() => questions.map(() => undefined));
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [left, setLeft] = useState(minutes * 60);
  const [takenAt, setTakenAt] = useState<string>("");

  useEffect(() => {
    if (submitted && !takenAt) setTakenAt(new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }));
  }, [submitted, takenAt]);

  useEffect(() => {
    if (!started || submitted) return;
    if (left <= 0) { setSubmitted(true); return; }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [started, submitted, left]);

  const result = useMemo(() => {
    let score = 0, right = 0, wrong = 0, skipped = 0;
    questions.forEach((q, i) => {
      const c = isCorrect(q, answers[i]);
      if (c === undefined) skipped++;
      else if (c) { right++; score += MARK_RIGHT; }
      else { wrong++; if (q.type === "mcq") score += MARK_WRONG_MCQ; }
    });
    return { score, right, wrong, skipped, max: questions.length * MARK_RIGHT };
  }, [answers, questions]);

  // Keep the best score for this set in this browser only (used on the sets page).
  useEffect(() => {
    if (!submitted) return;
    try {
      const k = bestKey(storageKey);
      const prev = Number(localStorage.getItem(k) ?? "-999");
      if (result.score > prev) localStorage.setItem(k, String(result.score));
    } catch { /* storage unavailable: ignore */ }
  }, [submitted, storageKey, result.score]);


  function setAnswer(i: number, a: Answer) {
    setAnswers((prev) => prev.map((x, j) => (j === i ? a : x)));
  }

  function restart() {
    setAnswers(questions.map(() => undefined));
    setCurrent(0);
    setSubmitted(false);
    setTakenAt("");
    setLeft(minutes * 60);
    setStarted(true);
  }

  if (!started) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
        <h2 className="text-xl font-bold">Before you start</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px]">
          <li>{questions.length} questions, {minutes} minutes. The test submits itself when time runs out.</li>
          <li>Marking follows CAT: +3 for a right answer, −1 for a wrong multiple-choice answer, and no negative mark for a wrong typed (TITA) answer.</li>
          <li>You can move between questions and change answers until you submit.</li>
          <li>Worked solutions appear after you submit. Nothing is saved or sent anywhere.</li>
        </ul>
        <button onClick={() => setStarted(true)} className="mt-6 rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">Start the test</button>
      </div>
    );
  }

  if (submitted) {
    const used = minutes * 60 - left;
    return (
      <div className="space-y-6">
        <div className="print-card rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
          <p className="hidden text-sm print:block">Pexeta Academy · {title} · Taken {takenAt} · pexeta.academy</p>
          <h2 className="text-xl font-bold">Your result</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Score" value={`${result.score} / ${result.max}`} />
            <Stat label="Right" value={String(result.right)} />
            <Stat label="Wrong" value={String(result.wrong)} />
            <Stat label="Skipped" value={String(result.skipped)} />
          </div>
          <p className="mt-4 text-sm text-muted">
            Accuracy {result.right + result.wrong ? Math.round((result.right / (result.right + result.wrong)) * 100) : 0}% of attempted questions · Time used {mmss(used)}
          </p>
          {(() => {
            const passed = result.score >= result.max * nextAt;
            return (
              <div className={`mt-5 rounded-xl p-4 text-[15px] print:hidden ${passed ? "bg-emerald-50" : "bg-orange-50"}`}>
                {passed ? (
                  next ? (
                    next.ready
                      ? <>Well done: you scored {Math.round(nextAt * 100)}% or more. Move on to <Link href={next.href} className="font-semibold text-brand underline">{next.label}</Link>.</>
                      : <>Well done: you scored {Math.round(nextAt * 100)}% or more. {next.label} is being written; meanwhile try another chapter from the <Link href="/cat/topic-map" className="font-semibold text-brand underline">topic map</Link>.</>
                  ) : <>Well done: you have finished the last set of this chapter.</>
                ) : (
                  <>Aim for {Math.round(nextAt * 100)}% ({Math.ceil(result.max * nextAt)} marks) before moving on. Read the solutions below, then take this set again.</>
                )}
              </div>
            );
          })()}
          <div className="mt-5 flex flex-wrap gap-3 print:hidden">
            <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"><Printer size={16} /> Print or save as PDF</button>
            <button onClick={restart} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-semibold text-brand hover:border-brand"><RotateCcw size={16} /> Take it again</button>
            <Link href={hubHref} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-semibold text-brand hover:border-brand">All 7 sets <ArrowRight size={16} /></Link>
          </div>
          <p className="mt-2 text-xs text-muted print:hidden">To save a PDF, choose &ldquo;Save as PDF&rdquo; as the printer in the print window.</p>
        </div>

        {questions.map((q, i) => {
          const c = isCorrect(q, answers[i]);
          const yours = answers[i] === undefined || (q.type === "tita" && parseNum(String(answers[i])) === undefined)
            ? "Not answered"
            : q.type === "mcq" ? q.options[answers[i] as number] : String(answers[i]);
          const right = q.type === "mcq" ? q.options[q.answer] : `${q.plain ? String(q.answer) : q.answer.toLocaleString("en-IN")}${q.unit ? " " + q.unit : ""}`;
          return (
            <div key={q.id} className="print-card rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line">
              <p className="flex items-center gap-2 text-sm font-semibold">
                {c === true ? <CheckCircle2 size={18} className="text-emerald-600" /> : c === false ? <XCircle size={18} className="text-red-600" /> : <span className="h-[18px] w-[18px] rounded-full border-2 border-slate-300" />}
                Question {i + 1} · {q.type === "mcq" ? "Multiple choice" : "Type in the answer"} · {q.difficulty}
              </p>
              <p className="mt-3 whitespace-pre-line leading-7"><Inline text={q.stem} /></p>
              <p className="mt-3 text-sm"><span className="text-muted">Your answer:</span> <strong>{yours}</strong> · <span className="text-muted">Correct answer:</span> <strong>{right}</strong></p>
              <div className="mt-4 rounded-xl bg-paper p-4 text-[15px]">
                <p className="text-sm font-bold uppercase text-brand">Solution</p>
                <Lines text={q.solution} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const q = questions[current];
  const a = answers[current];
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line sm:p-8">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <p className="font-semibold">Question {current + 1} of {questions.length}</p>
        <p className={`flex items-center gap-1.5 font-mono font-semibold ${left < 60 ? "text-red-600" : ""}`}><Clock size={16} /> {mmss(left)}</p>
      </div>

      <p className="mt-2 text-xs font-semibold uppercase text-muted">{q.type === "mcq" ? "Multiple choice · −1 if wrong" : "Type in the answer · no negative mark"}</p>
      <p className="mt-3 whitespace-pre-line text-[17px] leading-8"><Inline text={q.stem} /></p>

      {q.type === "mcq" ? (
        <div className="mt-5 space-y-2.5">
          {q.options.map((o, j) => (
            <button key={j} onClick={() => setAnswer(current, a === j ? undefined : j)}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${a === j ? "border-brand bg-indigo-50 font-semibold" : "border-line hover:border-brand"}`}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold ${a === j ? "bg-brand text-white" : "bg-paper"}`}>{String.fromCharCode(65 + j)}</span>
              {o}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex items-center gap-3">
          <input inputMode="decimal" value={(a as string) ?? ""} onChange={(e) => setAnswer(current, e.target.value === "" ? undefined : e.target.value)}
            placeholder="Type your answer" aria-label="Your answer"
            className="w-48 rounded-xl border border-line px-4 py-3 text-lg outline-none focus:border-brand" />
          {q.unit && <span className="text-muted">{q.unit}</span>}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button disabled={current === 0} onClick={() => setCurrent(current - 1)} className="rounded-full border border-line px-4 py-2 font-semibold disabled:opacity-40">Previous</button>
          <button disabled={current === questions.length - 1} onClick={() => setCurrent(current + 1)} className="rounded-full border border-line px-4 py-2 font-semibold disabled:opacity-40">Next</button>
        </div>
        <button onClick={() => { if (confirm("Submit the test now?")) setSubmitted(true); }} className="rounded-full bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark">Submit</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
        {questions.map((_, i) => {
          const done = answers[i] !== undefined;
          return (
            <button key={i} onClick={() => setCurrent(i)} aria-label={`Go to question ${i + 1}`}
              className={`h-9 w-9 rounded-lg text-sm font-semibold ${i === current ? "ring-2 ring-brand" : ""} ${done ? "bg-brand text-white" : "bg-paper"}`}>{i + 1}</button>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-paper p-4 text-center">
      <p className="text-2xl font-black">{value}</p>
      <p className="text-xs font-semibold uppercase text-muted">{label}</p>
    </div>
  );
}
