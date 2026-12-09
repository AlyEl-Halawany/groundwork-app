import { Link, NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { concepts, decisions, projectList, totalUnits } from "../content";

const TABS = [
  { to: "/learn", label: "Learn" },
  { to: "/concepts", label: "Concepts" },
  { to: "/decisions", label: "Decisions" },
  { to: "/projects", label: "Projects" },
];

export function Shell({
  children,
  done,
}: {
  children: ReactNode;
  done: number;
}) {
  const pct = totalUnits === 0 ? 0 : Math.round((done / totalUnits) * 100);
  return (
    <div className="app">
      <header className="bar">
        <div className="bar-in">
          <Link to="/" className="mark">
            Groundwork
          </Link>
          <Link to="/search" className="searchlink" aria-label="Search everything">
            <span className="searchglyph" aria-hidden="true">
              /
            </span>
            <span className="searchlabel">Search</span>
          </Link>
          <span className="counter" title={`${done} of ${totalUnits} units done`}>
            {done}
            <span className="counter-of">/{totalUnits}</span>
          </span>
        </div>
        <div className="bar-rail" aria-hidden="true">
          <div className="bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </header>

      <nav className="rail" aria-label="Sections">
        <Link to="/" className="rail-mark">
          Groundwork
        </Link>
        <div className="rail-links">
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              className={({ isActive }) => (isActive ? "rail-link rail-on" : "rail-link")}
            >
              {t.label}
            </NavLink>
          ))}
        </div>
        <div className="rail-counts">
          <Link to="/learn" className="rail-count">
            <span>{totalUnits}</span> units
          </Link>
          <Link to="/concepts" className="rail-count">
            <span>{concepts.length}</span> concepts
          </Link>
          <Link to="/decisions" className="rail-count">
            <span>{decisions.length}</span> decisions
          </Link>
          <Link to="/projects" className="rail-count">
            <span>{projectList.length}</span> projects
          </Link>
        </div>
        <div className="rail-foot">
          <div className="rail-bar" aria-hidden="true">
            <div className="rail-bar-fill" style={{ width: `${pct}%` }} />
          </div>
          <span>
            {done} of {totalUnits} units done
          </span>
        </div>
      </nav>

      <main className="page">{children}</main>

      <nav className="tabs" aria-label="Sections">
        {TABS.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            className={({ isActive }) => (isActive ? "tab tab-on" : "tab")}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
