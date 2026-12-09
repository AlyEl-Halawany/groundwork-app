import { Link, Navigate, useParams } from "react-router-dom";
import { courseUnits, findCourse, weekUnits } from "../content";
import type { Store } from "../progress";

export function CoursePage({ store }: { store: Store }) {
  const { courseId } = useParams();
  const course = courseId ? findCourse(courseId) : undefined;
  if (!course) return <Navigate to="/learn" replace />;

  const units = courseUnits(course);
  const done = units.filter((r) => store.progress[r.unit.id]?.done).length;
  const pct = units.length ? Math.round((done / units.length) * 100) : 0;
  const here = store.last ? units.find((r) => r.unit.id === store.last) : undefined;

  return (
    <div className="wrap">
      <nav className="crumbs">
        <Link to="/learn">Learn</Link>
        <span aria-hidden="true">/</span>
        <span>Course {course.number}</span>
      </nav>

      <header className="course-head">
        <span className="kicker">
          Course {course.number} · {units.length} units
        </span>
        <h1>{course.title}</h1>
        <p className="lead">{course.subtitle}</p>
        <div className="hero-progress">
          <div className="barline" aria-hidden="true">
            <div className="barline-fill" style={{ width: `${pct}%` }} />
          </div>
          <span>
            {done} of {units.length} units done
          </span>
        </div>
        <p className="meta">
          <a className="ext" href={course.url} target="_blank" rel="noreferrer">
            The course on Coursera
          </a>
        </p>
      </header>

      <div className="weeks">
        {course.weeks.map((week) => {
          const wu = weekUnits(week.id);
          const wdone = wu.filter((r) => store.progress[r.unit.id]?.done).length;
          const isHere = here?.week.id === week.id;
          const firstOpen = wu.find((r) => !store.progress[r.unit.id]?.done);
          const start = firstOpen ?? wu[0];
          return (
            <details className="week" key={week.id} open={isHere || (!store.last && week.id === course.weeks[0].id)}>
              <summary className="week-head">
                <span className="week-num">Week {week.number}</span>
                <span className="week-title">{week.title}</span>
                <span
                  className={
                    wdone === wu.length && wu.length > 0
                      ? "week-count week-count-done"
                      : "week-count"
                  }
                >
                  {wdone}/{wu.length}
                </span>
              </summary>
              {wu.length > 0 ? (
                <ol className="unitlist">
                  {wu.map((r) => {
                    const state = store.progress[r.unit.id];
                    const cls = state?.done
                      ? "unitrow unitrow-done"
                      : isHere && r.unit.id === store.last
                        ? "unitrow unitrow-here"
                        : "unitrow";
                    return (
                      <li key={r.unit.id}>
                        <Link to={`/u/${r.unit.id}`} className={cls}>
                          <span className="unit-num">{String(r.index + 1).padStart(2, "0")}</span>
                          <span className="unit-body">
                            <span className="unit-title">{r.unit.title}</span>
                            <span className="unit-sum">{r.unit.summary}</span>
                          </span>
                          <span className="unit-state">
                            {state?.done ? "done" : `${r.unit.minutes}m`}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="week-topics">{week.topics.join(" · ")}</p>
              )}
              {wu.length > 0 && start ? (
                <p className="week-start">
                  <Link to={`/u/${start.unit.id}`}>
                    {wdone === wu.length ? "Reread this week" : "Start this week"} →
                  </Link>
                </p>
              ) : null}
            </details>
          );
        })}
      </div>
    </div>
  );
}
