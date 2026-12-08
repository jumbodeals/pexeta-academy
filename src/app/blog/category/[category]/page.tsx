import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_CATEGORIES, blogUrl, getCategory, postsIn } from "@/lib/blog";
import { fmtDate } from "@/lib/cat";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

type P = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) return {};
  const empty = postsIn(c.slug).length === 0;
  return {
    title: `${c.name}: Pexeta Academy blog`,
    description: c.intro,
    alternates: { canonical: `/blog/category/${c.slug}` },
    // An empty category page has no content of its own, so keep it out of search until it has posts.
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function BlogCategoryPage({ params }: P) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const posts = postsIn(c.slug);
  return (
    <div className="mx-auto my-6 max-w-5xl px-4">
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
        <p className="text-sm font-semibold text-brand"><Link href="/blog">Blog</Link> › {c.name}</p>
        <h1 className="headline text-3xl font-bold sm:text-4xl">{c.name}</h1>
        <p className="mt-3 text-lg text-muted">{c.intro}</p>
        <ul className="mt-4 list-disc pl-5 text-sm text-muted">
          {c.covers.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </section>
      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        {posts.length === 0 && <p className="text-muted">The first posts in this section are being written.</p>}
        {posts.map((p) => (
          <Link key={p.slug} href={blogUrl(p.slug)} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line hover:ring-brand">
            <p className="text-lg font-bold leading-snug text-navy">{p.title}</p>
            <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            <p className="mt-3 text-xs text-muted">{fmtDate(p.datePublished)} · {p.readMinutes} min read</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
