export type UnitProgress = {
  answers: Record<string, string>;
  done: boolean;
};

export type Store = {
  progress: Record<string, UnitProgress>;
  last: string | null;
  seen: Record<string, boolean>;
};

const KEY = "groundwork.store.v2";
const OLD = "groundwork.progress.v1";

const empty: Store = { progress: {}, last: null, seen: {} };

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Store>;
      return {
        progress: parsed.progress ?? {},
        last: parsed.last ?? null,
        seen: parsed.seen ?? {},
      };
    }
    // Carry over progress from the first version of the store.
    const old = localStorage.getItem(OLD);
    if (old) {
      const progress = JSON.parse(old) as Record<string, UnitProgress>;
      return { ...empty, progress: progress ?? {} };
    }
    return empty;
  } catch {
    return empty;
  }
}

export function saveStore(store: Store): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // A browser with storage disabled still works, it just forgets between visits.
  }
}
