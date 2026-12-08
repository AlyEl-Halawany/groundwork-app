export type UnitProgress = {
  answers: Record<string, string>;
  done: boolean;
};

export type Progress = Record<string, UnitProgress>;

const KEY = "groundwork.progress.v1";

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Progress;
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // A browser with storage disabled still works, it just forgets between visits.
  }
}
