import { Link, Navigate, useParams } from "react-router-dom";
import { conceptsForUnit, findUnit, nextUnit, prevUnit } from "../content";
import type { Store } from "../progress";
import { Blocks } from "./Blocks";
import { Quiz } from "./Quiz";

export function UnitPage({
  store,
  onAnswer,
  onReset,
}: {
  store: Store;
  onAnswer: (unitId: string, questionId: string, optionId: string) => void;
  onReset: (unitId: string, questionId: string) => void;
}) {
  const { unitId } = useParams();
  const ref = unitId ? findUnit(unitId) : undefined;
  if (!ref) return <Navigate to="/learn" replace />;

  const { unit, course, week, index } = ref;
  const next = nextUnit(unit.id);
  const prev = prevUnit(unit.id);
  const answers = store.progress[unit.id]?.answers ?? {};
  const answered = unit.quiz.filter((q) => answers[q.id]).length;
  const touched = conceptsForUnit(unit.id);

  return (
    <div className="wrap unitpage">
      <nav className="crumbs">
        <Link to="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/learn/${course.id}`}>Course {course.number}</Link>
        <span aria-hidden="true">/</span>
        <span>Week {week.number}</span>
      </nav>

      <header className="unit-head">
        <span className="kicker">{unit.kicker}</span>
        <h1>{unit.title}</h1>
        <p className="unit-meta">
          Unit {index + 1} of 60 · {unit.minutes} min · {unit.quiz.length} questions
          {answered > 0 ? ` · ${answered} answered` : ""}
        </p>
      </header>

      <details className="covers">
        <summary>
          What this unit covers <span className="covers-count">{unit.covers.length}</span>
        </summary>
        <ul>
          {unit.covers.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </details>

      <Blocks blocks={unit.blocks} />

      {touched.length > 0 ? (
        <section className="chips">
          <span className="chips-label">Concepts here</span>
          <div className="chips-row">
            {touched.map((c) => (
              <Link key={c.id} className="chip" to={`/concepts/${c.id}`}>
                {c.term}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <Quiz
        unit={unit}
        answers={answers}
        onAnswer={(qid, oid) => onAnswer(unit.id, qid, oid)}
        onReset={(qid) => onReset(unit.id, qid)}
      />

      <footer className="unitfoot">
        <a className="ext" href={unit.source.url} target="_blank" rel="noreferrer">
          {unit.source.label}
        </a>
        <div className="unitnav">
          {prev ? (
            <Link className="navbtn" to={`/u/${prev.unit.id}`}>
              <span className="navbtn-label">Previous</span>
              <span className="navbtn-title">{prev.unit.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link className="navbtn navbtn-next" to={`/u/${next.unit.id}`}>
              <span className="navbtn-label">Next unit</span>
              <span className="navbtn-title">{next.unit.title}</span>
            </Link>
          ) : (
            <Link className="navbtn navbtn-next" to={`/learn/${course.id}`}>
              <span className="navbtn-label">End of the course</span>
              <span className="navbtn-title">Back to course {course.number}</span>
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}
