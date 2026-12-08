import { Link, Navigate, useParams } from "react-router-dom";
import { findUnit, nextUnit } from "../content";
import type { Progress } from "../progress";
import { Blocks } from "./Blocks";
import { Quiz } from "./Quiz";

export function UnitPage({
  progress,
  onAnswer,
  onReset,
}: {
  progress: Progress;
  onAnswer: (unitId: string, questionId: string, optionId: string) => void;
  onReset: (unitId: string, questionId: string) => void;
}) {
  const { unitId } = useParams();
  const ref = unitId ? findUnit(unitId) : undefined;
  if (!ref) return <Navigate to="/learn" replace />;
  const { unit } = ref;
  const next = nextUnit(unit.id);
  const answers = progress[unit.id]?.answers ?? {};

  return (
    <div className="wrap unitpage">
      <Link to="/learn" className="back">
        Syllabus
      </Link>
      <span className="kicker">{unit.kicker}</span>
      <h1>{unit.title}</h1>
      <p className="meta">
        {unit.minutes} min read, {unit.quiz.length} questions
      </p>

      <div className="covers">
        <span className="covers-label">What this unit covers</span>
        <ul>
          {unit.covers.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <Blocks blocks={unit.blocks} />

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
        {next ? (
          <Link className="nextbtn" to={`/learn/${next.unit.id}`}>
            <span className="nextbtn-label">Next unit</span>
            <span className="nextbtn-title">{next.unit.title}</span>
          </Link>
        ) : (
          <Link className="nextbtn" to="/learn">
            <span className="nextbtn-label">Back to</span>
            <span className="nextbtn-title">The syllabus</span>
          </Link>
        )}
      </footer>
    </div>
  );
}
