import { Link, Navigate, useParams } from "react-router-dom";
import { decisions, findConcept, findDecision } from "../content";

export function DecisionIndex() {
  const projects = Array.from(new Set(decisions.map((d) => d.project)));
  return (
    <div className="wrap">
      <span className="kicker">Module 02</span>
      <h1>Decisions</h1>
      <p className="lead">
        The log for the projects: the situation, the choice, the alternative that lost, and what the
        choice cost. Where a reason is not written down in the repo, the entry says what the
        tradeoff was instead of inventing a motive.
      </p>
      {projects.map((project) => {
        const items = decisions.filter((d) => d.project === project);
        return (
          <section className="block" key={project}>
            <div className="block-head">
              <h2>{project}</h2>
              <span className="block-note">{items.length} decisions</span>
            </div>
            <ul className="rowlist">
              {items.map((d) => (
                <li key={d.id}>
                  <Link className="row" to={`/decisions/${d.id}`}>
                    <span className="row-title">{d.title}</span>
                    <span className="row-sub">{d.question}</span>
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

export function DecisionPage() {
  const { decisionId } = useParams();
  const d = decisionId ? findDecision(decisionId) : undefined;
  if (!d) return <Navigate to="/decisions" replace />;
  const chips = (d.concepts ?? [])
    .map((id) => findConcept(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="wrap">
      <nav className="crumbs">
        <Link to="/decisions">Decisions</Link>
        <span aria-hidden="true">/</span>
        <span>{d.project}</span>
      </nav>
      <header className="unit-head">
        <span className="kicker">{d.project}</span>
        <h1>{d.title}</h1>
      </header>

      <section className="block">
        <div className="block-head">
          <h2>The situation</h2>
        </div>
        <p>{d.question}</p>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>The choice</h2>
        </div>
        {d.choice.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="block">
        <div className="block-head">
          <h2>What it beat</h2>
        </div>
        <div className="alt">
          {d.alternatives.map((a) => (
            <div className="alt-item" key={a.name}>
              <div className="alt-name">{a.name}</div>
              <p>{a.why}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>What it costs</h2>
        </div>
        <ul className="list">
          {d.cost.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      {d.honest ? (
        <aside className="caveat">
          <div className="caveat-title">The honest limit</div>
          <p>{d.honest}</p>
        </aside>
      ) : null}

      {chips.length > 0 ? (
        <section className="chips">
          <span className="chips-label">Concepts behind it</span>
          <div className="chips-row">
            {chips.map((c) => (
              <Link key={c.id} className="chip" to={`/concepts/${c.id}`}>
                {c.term}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="block">
        <div className="block-head">
          <h2>Read it in the repo</h2>
        </div>
        <ul className="rowlist">
          {d.sources.map((s) => (
            <li key={s.href}>
              <a className="row row-sm ext" href={s.href} target="_blank" rel="noreferrer">
                <span className="row-sub">{s.label}</span>
              </a>
            </li>
          ))}
          <li>
            <a className="row row-sm ext" href={d.repo} target="_blank" rel="noreferrer">
              <span className="row-sub">{d.repo.replace("https://github.com/", "")}</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
