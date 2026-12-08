import { useCallback, useMemo, useState } from "react";
import { Navigate, NavLink, Route, Routes, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { findUnit, totalUnits, unitRefs } from "./content";
import { loadProgress, saveProgress, type Progress } from "./progress";
import { Syllabus } from "./components/Syllabus";
import { UnitPage } from "./components/UnitPage";
import { ProjectIndex, ProjectPage } from "./components/Projects";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  const done = useMemo(
    () => unitRefs.filter((r) => progress[r.unit.id]?.done).length,
    [progress]
  );

  const answer = useCallback((unitId: string, questionId: string, optionId: string) => {
    setProgress((prev) => {
      const unit = findUnit(unitId)?.unit;
      if (!unit) return prev;
      const current = prev[unitId] ?? { answers: {}, done: false };
      const answers = { ...current.answers, [questionId]: optionId };
      const complete = unit.quiz.every((q) => answers[q.id]);
      const next: Progress = {
        ...prev,
        [unitId]: { answers, done: complete || current.done },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetAnswer = useCallback((unitId: string, questionId: string) => {
    setProgress((prev) => {
      const current = prev[unitId];
      if (!current) return prev;
      const answers = { ...current.answers };
      delete answers[questionId];
      const next: Progress = {
        ...prev,
        [unitId]: { answers, done: current.done },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const pct = totalUnits === 0 ? 0 : (done / totalUnits) * 100;

  return (
    <div className="app">
      <ScrollToTop />
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/learn" className="mark">
            Groundwork
          </Link>
          <nav className="tabs">
            <NavLink
              to="/learn"
              className={({ isActive }) => (isActive ? "tab tab-on" : "tab")}
            >
              Learn
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) => (isActive ? "tab tab-on" : "tab")}
            >
              Projects
            </NavLink>
          </nav>
          <span className="counter">
            {done}/{totalUnits}
          </span>
        </div>
        <div className="rail" aria-hidden="true">
          <div className="rail-fill" style={{ width: `${pct}%` }} />
        </div>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Navigate to="/learn" replace />} />
          <Route path="/learn" element={<Syllabus progress={progress} />} />
          <Route
            path="/learn/:unitId"
            element={
              <UnitPage
                progress={progress}
                onAnswer={answer}
                onReset={resetAnswer}
              />
            }
          />
          <Route path="/projects" element={<ProjectIndex />} />
          <Route path="/projects/:projectId" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/learn" replace />} />
        </Routes>
      </main>
    </div>
  );
}
