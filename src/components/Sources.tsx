import type { Source } from "@/lib/types";

export default function Sources({ items, checked }: { items: Source[]; checked?: string }) {
  return (
    <section className="mt-10 rounded-lg border-2 border-accent/60 bg-accent/5 p-5">
      <h2 id="sources" className="scroll-mt-6" style={{ marginTop: 0 }}>Sources</h2>
      <ol>
        {items.map((s, i) => (
          <li key={i}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
            {s.note && <span className="text-muted"> ({s.note})</span>}
          </li>
        ))}
      </ol>
      {checked && <p className="text-sm text-muted">Last checked {checked}. If an official notice differs from this page, the official notice is correct.</p>}
    </section>
  );
}
