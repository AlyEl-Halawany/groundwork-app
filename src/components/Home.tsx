import { Link } from "react-router-dom";
import { concepts, courseUnits, decisions, findUnit, projectList, totalUnits, track, unitRefs } from "../content";
import type { Store } from "../progress";

export function Home({ store }: { store: Store }) {
  const done = unitRefs.filter((r) => store.progress[r.unit.id]?.done).length;
  const pct = totalUnits === 0 ? 0 : Math.round((done / totalUnits) * 100);

  const last = store.last ? findUnit(store.last) : undefined;
  const firstOpen = unitRefs.find((r) => !store.progress[r.unit.id]?.done);
  const next = last && !store.progress[last.unit.id]?.done ? last : firstOpen ?? last;

  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">Machine learning, one unit at a time</span>
        <h1>
          {next ? (
            <>
              Next up: <span className="hero-title">{next.unit.title}</span>
            </>
          ) : (
            "Every unit is done"
          )}
        </h1>
        {next ? (
          <p className="hero-meta">
            Unit {next.index + 1} of {totalUnits} · {next.course.title}, week {next.week.number} ·{" "}
            {next.unit.minutes} min
          </p>
        ) : (
          <p className="hero-meta">Pick any unit and answer again, or start on the projects.</p>
        )}
        <div className="hero-actions">
          {next ? (
            <Link className="btn" to={`/u/${next.unit.id}`}>
              {store.last ? "Continue" : "Start the first unit"}
            </Link>
          ) : null}
          <Link className="btn btn-quiet" to="/search">
            Search everything
          </Link>
        </div>
        <div className="hero-progress">
          <div className="barline" aria-hidden="true">
            <div className="barline-fill" style={{ width: `${pct}%` }} />
          </div>
          <span>
            {done} of {totalUnits} units done
          </span>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Courses</h2>
          <span className="block-note">{track.provider}</span>
        </div>
        <div className="cards">
          {track.courses.map((course) => {
            const units = courseUnits(course);
            const cdone = units.filter((r) => store.progress[r.unit.id]?.done).length;
            const cpct = units.length ? Math.round((cdone / units.length) * 100) : 0;
            return (
              <Link key={course.id} to={`/learn/${course.id}`} className="card">
                <span className="card-kicker">Course {course.number}</span>
                <span className="card-title">{course.title}</span>
                <span className="card-sub">{course.subtitle}</span>
                <span className="card-foot">
                  <span className="barline barline-sm" aria-hidden="true">
                    <span className="barline-fill" style={{ width: `${cpct}%` }} />
                  </span>
                  <span className="card-count">
                    {cdone}/{units.length} units
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>The other two modules</h2>
        </div>
        <div className="cards cards-2">
          <Link to="/concepts" className="card card-quiet">
            <span className="card-kicker">{concepts.length} entries</span>
            <span className="card-title">Concepts</span>
            <span className="card-sub">
              The pieces a developer actually works with, in plain words: requests, indexes,
              transactions, queues, hashes, embeddings. Each one says where it shows up in these
              courses.
            </span>
          </Link>
          <Link to="/decisions" className="card card-quiet">
            <span className="card-kicker">{decisions.length} entries</span>
            <span className="card-title">Decisions</span>
            <span className="card-sub">
              Why the projects were built the way they were: what the alternative was, what it cost,
              and where to read it in the repo.
            </span>
          </Link>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Projects</h2>
          <Link to="/projects" className="block-more">
            {projectList.length} write-ups
          </Link>
        </div>
        <p className="block-note">
          Every project on the CV, taken apart the way an interviewer takes it apart.
        </p>
      </section>
    </div>
  );
}
