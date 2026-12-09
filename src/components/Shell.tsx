import { Link, NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { totalUnits } from "../content";

const SECTIONS = [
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
            <span className="counter-of"> / {totalUnits}</span>
          </span>
        </div>
        <nav className="sections" aria-label="Sections">
          {SECTIONS.map((s) => (
            <NavLink
              key={s.to}
              to={s.to}
              className={({ isActive }) => (isActive ? "section-link on" : "section-link")}
            >
              {s.label}
            </NavLink>
          ))}
        </nav>
        <div className="bar-rail" aria-hidden="true">
          <div className="bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </header>

      <main className="page">{children}</main>
    </div>
  );
}
