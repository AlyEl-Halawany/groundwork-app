import { mlSpecialization } from "./ml";
import { projects } from "./projects";
import type { Course, Unit, Week } from "./types";

export const track = mlSpecialization;
export const projectList = projects;

export type UnitRef = { unit: Unit; course: Course; week: Week };

export const unitRefs: UnitRef[] = track.courses.flatMap((course) =>
  course.weeks.flatMap((week) => (week.units ?? []).map((unit) => ({ unit, course, week })))
);

export const totalUnits = unitRefs.length;

export function findUnit(id: string): UnitRef | undefined {
  return unitRefs.find((r) => r.unit.id === id);
}

export function nextUnit(id: string): UnitRef | undefined {
  const i = unitRefs.findIndex((r) => r.unit.id === id);
  if (i < 0 || i + 1 >= unitRefs.length) return undefined;
  return unitRefs[i + 1];
}
