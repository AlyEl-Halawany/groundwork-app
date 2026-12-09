import { Link, Navigate, useParams } from "react-router-dom";
import { projectList } from "../content";

export function ProjectIndex() {
  const written = projectList.filter((p) => p.status === "written");
  const queued = projectList.filter((p) => p.status === "queued");
  return (
    <div className="wrap">
      <span className="kicker">Track 02</span>
      <h1>Your projects</h1>
      <p className="lead">
        Every project on your CV, broken down the way an interviewer breaks it
        down. All six are written out in full: what it does, how it was built,
        what each choice cost, and the questions you will be asked about it.
      </p>
      <section className="projgroup">
        <span className="kicker">Written out</span>
        <ul className="projlist">
          {written.map((p) => (
            <li key={p.id}>
              <Link to={`/projects/${p.id}`} className="projrow">
                <span className="proj-name">{p.name}</span>
                <span className="proj-line">{p.oneLine}</span>
                <span className="proj-meta">
                  {p.questions?.length ?? 0} interview questions
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {queued.length > 0 ? (
        <section className="projgroup">
          <span className="kicker">Queued</span>
          <ul className="projlist">
            {queued.map((p) => (
              <li key={p.id}>
                <Link to={`/projects/${p.id}`} className="projrow projrow-quiet">
                  <span className="proj-name">{p.name}</span>
                  <span className="proj-line">{p.oneLine}</span>
                  <span className="proj-meta">to write</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

export function ProjectPage() {
  const { projectId } = useParams();
  const p = projectList.find((x) => x.id === projectId);
  if (!p) return <Navigate to="/projects" replace />;

  return (
    <div className="wrap unitpage">
      <Link to="/projects" className="back">
        Projects
      </Link>
      <span className="kicker">Track 02, project</span>
      <h1>{p.name}</h1>
      <p className="lead">{p.oneLine}</p>
      <p className="meta">
        <a className="ext" href={p.repo} target="_blank" rel="noreferrer">
          The repository
        </a>
      </p>
      <ul className="stack">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      {p.status === "queued" ? (
        <p className="queued">{p.queuedNote}</p>
      ) : (
        <>
          <h2 className="h">What it does</h2>
          {p.what?.map((t, i) => <p key={i}>{t}</p>)}

          <h2 className="h">How it was built</h2>
          <ol className="steps">
            {p.how?.map((s, i) => (
              <li key={i}>
                <span className="step-label">{s.label}</span>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>

          <h2 className="h">The choices, and what they cost</h2>
          <div className="choices">
            {p.choices?.map((c, i) => (
              <div className="choice" key={i}>
                <p className="choice-name">{c.choice}</p>
                <p className="choice-body">
                  <span className="why-label">Why: </span>
                  {c.why}
                </p>
                <p className="choice-body">
                  <span className="why-label">What it costs: </span>
                  {c.cost}
                </p>
              </div>
            ))}
          </div>

          <h2 className="h">Numbers worth knowing</h2>
          <dl className="numbers">
            {p.numbers?.map((n, i) => (
              <div key={i}>
                <dt>{n.label}</dt>
                <dd>
                  <span className="num-value">{n.value}</span>
                  {n.note ? <span className="num-note">{n.note}</span> : null}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className="h">Say it out loud</h2>
          <blockquote className="say">{p.sayItOutLoud}</blockquote>

          <h2 className="h">The questions</h2>
          <p className="meta">
            Answer each one in your head before you open it.
          </p>
          <div className="qa">
            {p.questions?.map((q, i) => (
              <details key={i} className="qa-item">
                <summary>
                  <span className="qa-num">Q{i + 1}</span>
                  <span>{q.q}</span>
                </summary>
                <p className="qa-answer">{q.answer}</p>
                <p className="qa-testing">
                  <span className="why-label">What they are testing: </span>
                  {q.testing}
                </p>
              </details>
            ))}
          </div>
          {p.sourceNote ? <p className="footnote">{p.sourceNote}</p> : null}
        </>
      )}
    </div>
  );
}
