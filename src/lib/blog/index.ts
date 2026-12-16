// lib/blog/index.ts: register every blog post here.
import type { BlogPost, BlogCategorySlug } from "./types";
import { BLOG_CATEGORIES } from "./types";
import { iimAhmedabadAdmissionProcess202729 } from "./iim-ahmedabad-admission-process-2027-29";
import { iimBangaloreAdmissionProcess202729 } from "./iim-bangalore-admission-process-2027-29";
import { iimCalcuttaAdmissionProcess202729 } from "./iim-calcutta-admission-process-2027-29";
import { iimLucknowAdmissionProcess202729 } from "./iim-lucknow-admission-process-2027-29";
import { iimKozhikodeAdmissionProcess202729 } from "./iim-kozhikode-admission-process-2027-29";
import { iimIndoreAdmissionProcess202729 } from "./iim-indore-admission-process-2027-29";
import { iimAmritsarAdmissionProcess202729 } from "./iim-amritsar-admission-process-2027-29";

export const BLOG_POSTS: BlogPost[] = [iimAhmedabadAdmissionProcess202729, iimBangaloreAdmissionProcess202729, iimCalcuttaAdmissionProcess202729, iimLucknowAdmissionProcess202729, iimKozhikodeAdmissionProcess202729, iimIndoreAdmissionProcess202729, iimAmritsarAdmissionProcess202729];

export { BLOG_CATEGORIES };

export const blogUrl = (slug: string) => `/blog/${slug}`;
export const blogCategoryUrl = (slug: BlogCategorySlug) => `/blog/category/${slug}`;
export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
export const getCategory = (slug: string) => BLOG_CATEGORIES.find((c) => c.slug === slug);
export const postsIn = (cat: string) =>
  BLOG_POSTS.filter((p) => p.category === cat).sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const latestPosts = (n?: number) =>
  [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, n);
