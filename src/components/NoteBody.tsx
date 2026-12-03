import type { Block } from "@/lib/content/types";
import Inline from "./Inline";

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function NoteBody({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p": return <p key={i}><Inline text={b.text} /></p>;
          case "h2": return <h2 key={i} id={slug(b.text)} className="scroll-mt-6">{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "ul": return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
          case "ol": return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table>
                  <thead><tr>{b.headers.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><Inline text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          case "formula":
            return (
              <div key={i} className="my-6 rounded-xl bg-navy p-5 text-white">
                <p className="font-mono text-base sm:text-lg" style={{ margin: 0 }}>{b.text}</p>
                {b.note && <p className="text-sm text-slate-300" style={{ margin: "0.5rem 0 0" }}><Inline text={b.note} /></p>}
              </div>
            );
          case "tip":
            return <div key={i} className="my-5 rounded-xl border-l-4 border-accent bg-orange-50 p-4"><strong>Tip: </strong><Inline text={b.text} /></div>;
          case "example":
            return (
              <div key={i} className="my-6 rounded-xl border border-line bg-paper p-5">
                <p className="text-sm font-bold uppercase text-brand" style={{ margin: 0 }}>{b.title}</p>
                <p style={{ margin: "0.5rem 0" }}><Inline text={b.text} /></p>
                <details>
                  <summary className="cursor-pointer font-semibold text-brand">Show solution</summary>
                  <p style={{ margin: "0.5rem 0 0" }}><Inline text={b.solution} /></p>
                </details>
              </div>
            );
        }
      })}
    </>
  );
}
