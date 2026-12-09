import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { conceptGroups, concepts, decisionsForConcept, findConcept } from "../content";

export function ConceptIndex() {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const shown = query
    ? concepts.filter(
        (c) =>
          c.term.toLowerCase().includes(query) ||
          c.oneLine.toLowerCase().includes(query) ||
          c.body.join(" ").toLowerCase().includes(query)
      )
    : concepts;

  return (
    <div className="wrap">
      <span className="kicker">Module 01</span>
      <h1>Concepts</h1>
      <p className="lead">
        The pieces a developer actually works with, each in plain words: what it is, why it exists,
        where it shows up in these courses and in the projects, and what it costs you.
      </p>
      <input
        className="filter"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={`Filter ${concepts.length} concepts`}
        aria-label="Filter concepts"
      />
      {shown.length === 0 ? <p className="empty">Nothing matches that.</p> : null}
      {conceptGroups.map((group) => {
        const items = shown.filter((c) => c.group === group);
        if (items.length === 0) return null;
        return (
          <section className="block" key={group}>
            <div className="block-head">
              <h2>{group}</h2>
              <span className="block-note">{items.length}</span>
            </div>
            <ul className="rowlist">
              {items.map((c) => (
                <li key={c.id}>
                  <Link className="row" to={`/concepts/${c.id}`}>
                    <span className="row-title">{c.term}</span>
                    <span className="row-sub">{c.oneLine}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function ConceptPage() {
  const { conceptId } = useParams();
  const c = conceptId ? findConcept(conceptId) : undefined;
  if (!c) return <Navigate to="/concepts" replace />;
  const linked = decisionsForConcept(c.id);
  const related = (c.related ?? [])
    .map((id) => findConcept(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="wrap">
      <nav className="crumbs">
        <Link to="/concepts">Concepts</Link>
        <span aria-hidden="true">/</span>
        <span>{c.group}</span>
      </nav>
      <header className="unit-head">
        <span className="kicker">{c.group}</span>
        <h1>{c.term}</h1>
        <p className="lead">{c.oneLine}</p>
      </header>

      {c.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      {c.cost ? (
        <aside className="caveat">
          <div className="caveat-title">What it costs</div>
          <p>{c.cost}</p>
        </aside>
      ) : null}

      {c.where.length > 0 ? (
        <section className="block">
          <div className="block-head">
            <h2>Where it shows up</h2>
          </div>
          <ul className="rowlist">
            {c.where.map((w) => (
              <li key={w.to + w.label}>
                <Link className="row row-sm" to={w.to}>
                  <span className="row-sub">{w.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {linked.length > 0 ? (
        <section className="block">
          <div className="block-head">
            <h2>Decisions that turn on it</h2>
          </div>
          <ul className="rowlist">
            {linked.map((d) => (
              <li key={d.id}>
                <Link className="row" to={`/decisions/${d.id}`}>
                  <span className="row-title">{d.title}</span>
                  <span className="row-sub">{d.project}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="chips">
          <span className="chips-label">Next to it</span>
          <div className="chips-row">
            {related.map((r) => (
              <Link key={r.id} className="chip" to={`/concepts/${r.id}`}>
                {r.term}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
