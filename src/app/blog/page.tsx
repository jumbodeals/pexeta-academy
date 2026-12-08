import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_CATEGORIES, blogCategoryUrl, blogUrl, latestPosts, postsIn } from "@/lib/blog";
import { fmtDate } from "@/lib/cat";

export const metadata: Metadata = {
  title: "Blog: IIM admissions, colleges, GD-WAT-PI and CAT explained",
  description:
    "Admission policies, cut-offs, college profiles, GD, WAT and interview formats, and CAT explainers, written from each institute's official documents and linked to them.",
  alternates: { canonical: "/blog" },
};

export default function BlogHome() {
  const latest = latestPosts(6);
  return (
    <div className="mx-auto my-6 max-w-5xl px-4">
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
        <p className="text-sm font-semibold text-brand">Pexeta Academy blog</p>
        <h1 className="headline text-3xl font-bold sm:text-4xl">After CAT: colleges, admissions and interviews</h1>
        <p className="mt-3 text-lg text-muted">
          How each institute shortlists and selects, what its programmes cost and pay, and what to expect at the group
          discussion, writing test and interview. Every figure comes from the institute&apos;s own documents, linked under Sources.
        </p>
        <nav className="mt-5 flex flex-wrap gap-2 text-sm">
          {BLOG_CATEGORIES.map((c) => (
            <Link key={c.slug} href={blogCategoryUrl(c.slug)} className="rounded-full border border-line px-4 py-2 font-medium text-muted hover:text-brand">
              {c.name} ({postsIn(c.slug).length})
            </Link>
          ))}
        </nav>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-navy">Latest</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {latest.map((p) => {
            const cat = BLOG_CATEGORIES.find((c) => c.slug === p.category);
            return (
              <Link key={p.slug} href={blogUrl(p.slug)} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line hover:ring-brand">
                <p className="text-xs font-semibold uppercase text-brand">{cat?.name}</p>
                <p className="mt-2 text-lg font-bold leading-snug text-navy">{p.title}</p>
                <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
                <p className="mt-3 text-xs text-muted">{fmtDate(p.datePublished)} · {p.readMinutes} min read</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
