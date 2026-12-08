import Link from "next/link";
import { DISCLAIMER_SHORT, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { SECTIONS } from "@/lib/cat";

export default function Footer() {
  return (
    <footer className="print:hidden mt-16 bg-navy text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="text-xl font-black text-white">pexeta<span className="text-indigo-300">.academy</span></p>
          <p className="mt-2 font-semibold text-slate-200">{SITE_TAGLINE}</p>
          <p className="mt-1 text-slate-400">Topic maps, notes and practice for competitive exams in India. Starting with CAT.</p>
        </div>
        <div>
          <Link href="/cat" className="font-semibold text-white">CAT</Link>
          <ul className="mt-2 space-y-1">
            <li><Link href="/cat/updates" className="hover:text-white">CAT 2026 updates</Link></li>
            <li><Link href="/cat/topic-map" className="hover:text-white">Topic map</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            {SECTIONS.map((s) => <li key={s.slug}><Link href={`/cat/topic-map#${s.slug}`} className="hover:text-white">{s.code}: {s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Coming next</p>
          <ul className="mt-2 space-y-1 text-slate-400">
            <li>Chapter-wise practice tests</li>
            <li>Weekly study calendar</li>
            <li>Bank exams (SBI and IBPS PO)</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Pexeta Academy</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-white">How we write questions</Link></li>
            <li><Link href="/author/balasubramanian-va" className="hover:text-white">Our editor</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-400">
          <p className="max-w-4xl">{DISCLAIMER_SHORT}</p>
          <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-slate-300">
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <p className="mt-4">© {new Date().getFullYear()} {SITE_NAME}, a Pexeta Analytics Solutions website. Questions and notes on this site are original works; please do not copy them.</p>
        </div>
      </div>
    </footer>
  );
}
