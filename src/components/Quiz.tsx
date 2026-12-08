import type { Question, Unit } from "../content/types";

export function Quiz({
  unit,
  answers,
  onAnswer,
  onReset,
}: {
  unit: Unit;
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
  onReset: (questionId: string) => void;
}) {
  const answered = unit.quiz.filter((q) => answers[q.id]).length;
  const correct = unit.quiz.filter((q) => {
    const chosen = answers[q.id];
    return chosen && q.options.find((o) => o.id === chosen)?.correct;
  }).length;

  return (
    <section className="quiz">
      <div className="quiz-head">
        <h2>Check yourself</h2>
        <span className="quiz-count">
          {answered} of {unit.quiz.length} answered
        </span>
      </div>
      <p className="quiz-note">
        Every answer explains itself, right or wrong. Wrong answers are the
        useful ones.
      </p>
      {unit.quiz.map((q, i) => (
        <QuestionCard
          key={q.id}
          q={q}
          index={i}
          chosen={answers[q.id]}
          onAnswer={(optionId) => onAnswer(q.id, optionId)}
          onReset={() => onReset(q.id)}
        />
      ))}
      {answered === unit.quiz.length ? (
        <div className="quiz-score">
          <span className="readout-label">Score</span>
          <span>
            {correct} of {unit.quiz.length}
          </span>
          <span className="quiz-score-note">
            {correct === unit.quiz.length
              ? "Every one right."
              : "Reread the explanations for the ones you missed, then move on."}
          </span>
        </div>
      ) : null}
    </section>
  );
}

function QuestionCard({
  q,
  index,
  chosen,
  onAnswer,
  onReset,
}: {
  q: Question;
  index: number;
  chosen?: string;
  onAnswer: (optionId: string) => void;
  onReset: () => void;
}) {
  const correctOption = q.options.find((o) => o.correct);
  const chosenOption = q.options.find((o) => o.id === chosen);
  const isRight = Boolean(chosenOption?.correct);

  return (
    <article className="q">
      <div className="q-prompt">
        <span className="q-index">Q{index + 1}</span>
        <p>{q.prompt}</p>
      </div>
      <div className="q-options">
        {q.options.map((o) => {
          const state = chosen
            ? o.correct
              ? "opt opt-correct"
              : o.id === chosen
                ? "opt opt-wrong"
                : "opt opt-dim"
            : "opt";
          return (
            <button
              key={o.id}
              className={state}
              onClick={() => onAnswer(o.id)}
              disabled={Boolean(chosen)}
              aria-pressed={o.id === chosen}
            >
              <span className="opt-mark">{o.id}</span>
              <span className="opt-text">{o.text}</span>
            </button>
          );
        })}
      </div>
      {chosen && chosenOption ? (
        <div className={isRight ? "why why-right" : "why why-wrong"}>
          <p className="why-head">
            {isRight ? "Right." : "Not quite."}
          </p>
          {!isRight ? <p className="why-body">{chosenOption.why}</p> : null}
          {!isRight && correctOption ? (
            <p className="why-body">
              <span className="why-label">The right answer: </span>
              {correctOption.text} {correctOption.why}
            </p>
          ) : null}
          {isRight ? <p className="why-body">{chosenOption.why}</p> : null}
          <button className="why-again" onClick={onReset}>
            Answer again
          </button>
        </div>
      ) : null}
    </article>
  );
}
