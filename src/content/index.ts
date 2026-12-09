import { mlSpecialization } from "./ml";
import { projects } from "./projects";
import { conceptGroups, concepts, findConcept } from "./concepts";
import { decisions, findDecision } from "./decisions";
import type { Course, Unit, Week } from "./types";

export const track = mlSpecialization;
export const projectList = projects;
export { conceptGroups, concepts, decisions, findConcept, findDecision };

export type UnitRef = { unit: Unit; course: Course; week: Week; index: number };

export const unitRefs: UnitRef[] = (() => {
  const out: Omit<UnitRef, "index">[] = [];
  for (const course of track.courses) {
    for (const week of course.weeks) {
      for (const unit of week.units ?? []) {
        out.push({ unit, course, week });
      }
    }
  }
  return out.map((r, index) => ({ ...r, index }));
})();

export const totalUnits = unitRefs.length;

export function findUnit(id: string): UnitRef | undefined {
  return unitRefs.find((r) => r.unit.id === id);
}

export function nextUnit(id: string): UnitRef | undefined {
  const i = unitRefs.findIndex((r) => r.unit.id === id);
  if (i < 0) return undefined;
  return unitRefs[i + 1];
}

export function prevUnit(id: string): UnitRef | undefined {
  const i = unitRefs.findIndex((r) => r.unit.id === id);
  if (i <= 0) return undefined;
  return unitRefs[i - 1];
}

export function findCourse(id: string): Course | undefined {
  return track.courses.find((c) => c.id === id);
}

export function weekOf(weekId: string): { course: Course; week: Week } | undefined {
  for (const course of track.courses) {
    const week = course.weeks.find((w) => w.id === weekId);
    if (week) return { course, week };
  }
  return undefined;
}

export function courseUnits(course: Course): UnitRef[] {
  return unitRefs.filter((r) => r.course.id === course.id);
}

export function weekUnits(weekId: string): UnitRef[] {
  return unitRefs.filter((r) => r.week.id === weekId);
}

/** Concepts that point at a given unit, so a unit can show what it touches. */
export function conceptsForUnit(unitId: string): typeof concepts {
  const route = `/u/${unitId}`;
  return concepts.filter((c) => c.where.some((w) => w.to === route));
}

/** Decisions that touch a given concept. */
export function decisionsForConcept(conceptId: string): typeof decisions {
  return decisions.filter((d) => (d.concepts ?? []).includes(conceptId));
}

export function findProject(id: string) {
  return projects.find((p) => p.id === id);
}
