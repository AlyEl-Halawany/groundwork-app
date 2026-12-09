import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { findUnit, unitRefs } from "./content";
import { loadStore, saveStore, type Store } from "./progress";
import { Shell } from "./components/Shell";
import { Home } from "./components/Home";
import { CoursePage } from "./components/CoursePage";
import { UnitPage } from "./components/UnitPage";
import { ConceptIndex, ConceptPage } from "./components/Concepts";
import { DecisionIndex, DecisionPage } from "./components/Decisions";
import { ProjectIndex, ProjectPage } from "./components/Projects";
import { SearchPage } from "./components/SearchPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [store, setStore] = useState<Store>(() => loadStore());
  const location = useLocation();

  // Remember which unit was open last, so the home screen can offer it back.
  useEffect(() => {
    const m = location.pathname.match(/^\/u\/(.+)$/);
    if (!m) return;
    const ref = findUnit(m[1]);
    if (!ref) return;
    setStore((prev) => {
      if (prev.last === ref.unit.id) return prev;
      const next = { ...prev, last: ref.unit.id };
      saveStore(next);
      return next;
    });
  }, [location.pathname]);

  const answer = useCallback(
    (unitId: string, questionId: string, optionId: string) => {
      setStore((prev) => {
        const unit = findUnit(unitId)?.unit;
        if (!unit) return prev;
        const current = prev.progress[unitId] ?? { answers: {}, done: false };
        const answers = { ...current.answers, [questionId]: optionId };
        const complete = unit.quiz.every((q) => answers[q.id]);
        const next: Store = {
          ...prev,
          progress: {
            ...prev.progress,
            [unitId]: { answers, done: complete || current.done },
          },
        };
        saveStore(next);
        return next;
      });
    },
    []
  );

  const resetAnswer = useCallback((unitId: string, questionId: string) => {
    setStore((prev) => {
      const current = prev.progress[unitId];
      if (!current) return prev;
      const answers = { ...current.answers };
      delete answers[questionId];
      const next: Store = {
        ...prev,
        progress: { ...prev.progress, [unitId]: { answers, done: current.done } },
      };
      saveStore(next);
      return next;
    });
  }, []);

  const done = useMemo(
    () => unitRefs.filter((r) => store.progress[r.unit.id]?.done).length,
    [store.progress]
  );

  return (
    <Shell done={done}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home store={store} />} />
        <Route path="/learn" element={<Navigate to="/learn/c1" replace />} />
        <Route path="/learn/:courseId" element={<CoursePage store={store} />} />
        <Route path="/learn/:unitId" element={<UnitPage store={store} onAnswer={answer} onReset={resetAnswer} />} />
        <Route path="/u/:unitId" element={<UnitPage store={store} onAnswer={answer} onReset={resetAnswer} />} />
        <Route path="/concepts" element={<ConceptIndex />} />
        <Route path="/concepts/:conceptId" element={<ConceptPage />} />
        <Route path="/decisions" element={<DecisionIndex />} />
        <Route path="/decisions/:decisionId" element={<DecisionPage />} />
        <Route path="/projects" element={<ProjectIndex />} />
        <Route path="/projects/:projectId" element={<ProjectPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
