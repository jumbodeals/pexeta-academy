"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { bestKey } from "./TestRunner";

export type SetCard = { n: number; label: string; aim: string; minutes: number; questions: number; href?: string; key: string; max: number };

const TONE: Record<string, string> = {
  Easy: "bg-emerald-100 text-emerald-800",
  Medium: "bg-amber-100 text-amber-800",
  Hard: "bg-rose-100 text-rose-800",
  "CAT level": "bg-indigo-100 text-indigo-800",
};

export default function SetList({ sets, nextAt }: { sets: SetCard[]; nextAt: number }) {
  const [best, setBest] = useState<Record<number, number>>({});
  useEffect(() => {
    const out: Record<number, number> = {};
    try {
      for (const s of sets) {
        const v = localStorage.getItem(bestKey(s.key));
        if (v !== null) out[s.n] = Number(v);
      }
    } catch { /* storage unavailable */ }
    setBest(out);
  }, [sets]);

  return (
    <ol className="space-y-3">
      {sets.map((s) => {
        const b = best[s.n];
        const cleared = b !== undefined && b >= s.max * nextAt;
        const inner = (
          <div className={`flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ${s.href ? "ring-line hover:ring-brand" : "ring-line opacity-60"}`}>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-paper text-lg font-black">{s.n}</span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 font-bold">
                Set {s.n}
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE[s.label]}`}>{s.label}</span>
              </p>
              <p className="mt-0.5 text-sm text-muted">{s.aim} · {s.questions} questions · {s.minutes} min</p>
            </div>
            <div className="shrink-0 text-right text-sm">
              {!s.href ? (
                <span className="flex items-center gap-1 text-muted"><Lock size={14} /> Coming soon</span>
              ) : b !== undefined ? (
                <span className={`flex items-center gap-1 font-semibold ${cleared ? "text-emerald-700" : "text-ink"}`}>
                  {cleared && <CheckCircle2 size={16} />} Best {b}/{s.max}
                </span>
              ) : (
                <span className="font-semibold text-brand">Start →</span>
              )}
            </div>
          </div>
        );
        return <li key={s.n}>{s.href ? <Link href={s.href}>{inner}</Link> : inner}</li>;
      })}
    </ol>
  );
}
