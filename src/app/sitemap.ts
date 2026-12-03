import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CAT_CHECKED } from "@/lib/cat";
import { CONTENT, chapterUrl, setUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cat", "/cat/topic-map", "/cat/updates", "/about", "/editorial-policy", "/author/balasubramanian-va", "/contact", "/privacy", "/terms", "/disclaimer"];
  const base = pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: p.startsWith("/cat") ? CAT_CHECKED : undefined }));
  const chapters = CONTENT.flatMap((c) => {
    const u = `${SITE_URL}${chapterUrl(c.section, c.chapter)}`;
    const out: MetadataRoute.Sitemap = [];
    if (c.note) out.push({ url: u, lastModified: c.note.dateModified });
    if (c.sets?.length) {
      out.push({ url: `${u}/test` });
      for (const st of c.sets) out.push({ url: `${SITE_URL}${setUrl(c.section, c.chapter, st.n)}` });
    }
    return out;
  });
  return [...base, ...chapters];
}
