import Link from "next/link";
import { BellRing, GraduationCap, Map as MapIcon } from "lucide-react";

export default function Header() {
  return (
    <header className="print:hidden">
      <div className="bg-navy text-xs text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-2 text-center">
          Original questions and notes · Dates linked to official notices · Not affiliated with the IIMs
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:py-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-indigo-700 to-violet-500 text-white sm:h-10 sm:w-10">
              <GraduationCap size={22} />
            </span>
            <span className="text-xl font-black tracking-tight text-navy sm:text-3xl">pexeta<span className="text-brand">.academy</span></span>
          </Link>
          <div className="flex items-center gap-2 text-sm">
            <Link href="/cat/updates" aria-label="CAT updates" className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 font-semibold text-white hover:brightness-95 sm:px-4">
              <BellRing size={16} /> <span className="hidden sm:inline">CAT 2026 updates</span>
            </Link>
            <Link href="/cat/topic-map" className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 font-medium text-muted hover:text-brand sm:flex">
              <MapIcon size={16} /> Topic map
            </Link>
          </div>
        </div>
      </div>

      <nav className="bg-brand-dark">
        <div className="mx-auto flex max-w-6xl gap-x-1 overflow-x-auto whitespace-nowrap px-2 text-sm font-semibold text-white">
          <Link href="/" className="px-3 py-3 hover:bg-white/10">Home</Link>
          <Link href="/cat" className="px-3 py-3 hover:bg-white/10">CAT</Link>
          <Link href="/cat/topic-map" className="px-3 py-3 hover:bg-white/10">Topic map</Link>
          <Link href="/cat/updates" className="px-3 py-3 hover:bg-white/10">Stay updated</Link>
          <Link href="/blog" className="px-3 py-3 hover:bg-white/10">Blog</Link>
          <span className="px-3 py-3 text-white/50" title="Coming after CAT">Bank exams (soon)</span>
          <Link href="/about" className="px-3 py-3 hover:bg-white/10">About</Link>
        </div>
      </nav>
    </header>
  );
}
