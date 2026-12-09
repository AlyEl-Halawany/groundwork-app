import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { search, type Hit, type Kind } from "../search";

const LABEL: Record<Kind, string> = {
  unit: "Unit",
  concept: "Concept",
  decision: "Decision",
  project: "Project",
};

const ORDER: Kind[] = ["unit", "concept", "decision", "project"];

export function SearchPage() {
  const [q, setQ] = useState("");
  const hits = useMemo(() => search(q), [q]);

  return (
    <div className="wrap">
      <span className="kicker">Everything</span>
      <h1>Search</h1>
      <input
        className="filter filter-lg"
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="gradient descent, outbox, idempotency, backtest"
        aria-label="Search the whole app"
      />
      {q.trim().length < 2 ? (
        <p className="empty">
          Type a word or two. This searches every unit, every concept, every decision and every
          project write-up.
        </p>
      ) : hits.length === 0 ? (
        <p className="empty">Nothing matches that.</p>
      ) : (
        <>
          <p className="meta">{hits.length} results</p>
          {ORDER.map((kind) => {
            const group = hits.filter((h) => h.kind === kind);
            if (group.length === 0) return null;
            return (
              <section className="block" key={kind}>
                <div className="block-head">
                  <h2>{LABEL[kind]}s</h2>
                  <span className="block-note">{group.length}</span>
                </div>
                <ul className="rowlist">
                  {group.map((h: Hit) => (
                    <li key={h.kind + h.id}>
                      <Link className="row" to={h.to}>
                        <span className="row-title">{h.title}</span>
                        <span className="row-sub">{h.sub}</span>
                        <span className="row-snip">{h.snippet}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
