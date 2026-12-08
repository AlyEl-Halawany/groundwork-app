import { Link } from "react-router-dom";
import { track, totalUnits, unitRefs } from "../content";
import type { Progress } from "../progress";

export function Syllabus({ progress }: { progress: Progress }) {
  const done = unitRefs.filter((r) => progress[r.unit.id]?.done).length;
  return (
    <div className="wrap">
      <section className="trackhead">
        <span className="kicker">Track 01</span>
        <h1>{track.name}</h1>
        <p className="meta">{track.provider}</p>
        <p className="lead">{track.intro}</p>
        <p className="meta">
          {done} of {totalUnits} written units finished.{" "}
          <a className="ext" href={track.sourceUrl} target="_blank" rel="noreferrer">
            The specialization on deeplearning.ai
          </a>
        </p>
      </section>

      {track.courses.map((course) => (
        <section className="course" key={course.id}>
          <div className="course-head">
            <span className="kicker">Course {course.number}</span>
            <h2>{course.title}</h2>
            <p className="course-sub">{course.subtitle}</p>
          </div>
          {course.weeks.map((week) => (
            <div className="week" key={week.id}>
              <div className="week-head">
                <span className="week-num">W{week.number}</span>
                <h3>{week.title}</h3>
                <span className={week.units ? "week-status" : "week-status week-todo"}>
                  {week.units ? `${week.units.length} units` : "to write"}
                </span>
              </div>
              {week.units ? (
                <ol className="unitlist">
                  {week.units.map((u, i) => {
                    const state = progress[u.id];
                    return (
                      <li key={u.id}>
                        <Link to={`/learn/${u.id}`} className="unitrow">
                          <span className="unit-num">{String(i + 1).padStart(2, "0")}</span>
                          <span className="unit-body">
                            <span className="unit-title">{u.title}</span>
                            <span className="unit-sum">{u.summary}</span>
                          </span>
                          <span className={state?.done ? "unit-state unit-done" : "unit-state"}>
                            {state?.done ? "done" : `${u.minutes}m`}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="week-topics">{week.topics.join(" / ")}</p>
              )}
            </div>
          ))}
        </section>
      ))}
      <p className="footnote">
        The explanations here are written for this app. The lessons, labs and
        videos are DeepLearning.AI's, on Coursera, and every unit links to them.
      </p>
    </div>
  );
}
