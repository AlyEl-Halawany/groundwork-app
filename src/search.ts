import { concepts, decisions, projectList, track, unitRefs } from "./content";
import type { Block } from "./content/types";

export type Kind = "unit" | "concept" | "decision" | "project";

export type Hit = {
  id: string;
  kind: Kind;
  title: string;
  sub: string;
  to: string;
  snippet: string;
  score: number;
};

type Entry = {
  id: string;
  kind: Kind;
  title: string;
  sub: string;
  to: string;
  body: string;
  lowerTitle: string;
  lowerSub: string;
  lowerBody: string;
};

function blockText(b: Block): string {
  switch (b.kind) {
    case "lead":
    case "p":
    case "h":
    case "note":
    case "analogy":
      return b.text;
    case "formula":
      return `${b.text} ${b.caption ?? ""}`;
    case "list":
      return b.items.join(" ");
    case "steps":
      return b.items.map((i) => `${i.label} ${i.text}`).join(" ");
    case "table":
      return `${b.head.join(" ")} ${b.rows.map((r) => r.join(" ")).join(" ")}`;
    case "example":
      return `${b.title} ${b.steps.join(" ")} ${b.result ?? ""}`;
    case "caveat":
      return `${b.title} ${b.text}`;
    case "figure":
      return b.caption;
    case "code":
      return `${b.title} ${b.text}`;
    default:
      return "";
  }
}

let index: Entry[] | null = null;

function build(): Entry[] {
  const out: Entry[] = [];

  for (const ref of unitRefs) {
    const body = [
      ref.unit.summary,
      ref.unit.covers.join(" "),
      ref.unit.blocks.map(blockText).join(" "),
      ref.unit.quiz.map((q) => `${q.prompt} ${q.options.map((o) => `${o.text} ${o.why}`).join(" ")}`).join(" "),
    ].join(" ");
    out.push({
      id: ref.unit.id,
      kind: "unit",
      title: ref.unit.title,
      sub: `${ref.course.title}, week ${ref.week.number}`,
      to: `/u/${ref.unit.id}`,
      body,
      lowerTitle: ref.unit.title.toLowerCase(),
      lowerSub: `${ref.course.title} week ${ref.week.number}`.toLowerCase(),
      lowerBody: body.toLowerCase(),
    });
  }

  for (const c of concepts) {
    const body = [c.oneLine, ...c.body, c.cost ?? "", ...c.where.map((w) => w.label)].join(" ");
    out.push({
      id: c.id,
      kind: "concept",
      title: c.term,
      sub: c.group,
      to: `/concepts/${c.id}`,
      body,
      lowerTitle: c.term.toLowerCase(),
      lowerSub: c.group.toLowerCase(),
      lowerBody: body.toLowerCase(),
    });
  }

  for (const d of decisions) {
    const body = [
      d.question,
      ...d.choice,
      ...d.alternatives.map((a) => `${a.name} ${a.why}`),
      ...d.cost,
      d.honest ?? "",
    ].join(" ");
    out.push({
      id: d.id,
      kind: "decision",
      title: d.title,
      sub: d.project,
      to: `/decisions/${d.id}`,
      body,
      lowerTitle: d.title.toLowerCase(),
      lowerSub: d.project.toLowerCase(),
      lowerBody: body.toLowerCase(),
    });
  }

  for (const p of projectList) {
    const body = [
      p.oneLine,
      p.stack.join(" "),
      ...(p.what ?? []),
      ...(p.how ?? []).map((h) => `${h.label} ${h.text}`),
      ...(p.choices ?? []).map((c) => `${c.choice} ${c.why} ${c.cost}`),
    ].join(" ");
    out.push({
      id: p.id,
      kind: "project",
      title: p.name,
      sub: p.stack.slice(0, 3).join(", "),
      to: `/projects/${p.id}`,
      body,
      lowerTitle: p.name.toLowerCase(),
      lowerSub: p.stack.join(" ").toLowerCase(),
      lowerBody: body.toLowerCase(),
    });
  }

  return out;
}

function snippetOf(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i >= 0 && (at < 0 || i < at)) at = i;
  }
  if (at < 0) return text.slice(0, 110);
  const start = Math.max(0, at - 40);
  const end = Math.min(text.length, start + 140);
  const cut = text.slice(start, end).replace(/\s+/g, " ").trim();
  return `${start > 0 ? "..." : ""}${cut}${end < text.length ? "..." : ""}`;
}

export function search(query: string, limit = 40): Hit[] {
  const terms = query
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter((t) => t.length > 1);
  if (terms.length === 0) return [];
  if (!index) index = build();

  const hits: Hit[] = [];
  for (const e of index) {
    let score = 0;
    let missing = false;
    for (const t of terms) {
      const inTitle = e.lowerTitle.includes(t);
      const inSub = e.lowerSub.includes(t);
      const inBody = e.lowerBody.includes(t);
      if (!inTitle && !inSub && !inBody) {
        missing = true;
        break;
      }
      if (inTitle) score += 8;
      else if (inSub) score += 3;
      if (inBody) score += 1;
      if (e.lowerTitle.startsWith(t)) score += 4;
    }
    if (missing) continue;
    hits.push({
      id: e.id,
      kind: e.kind,
      title: e.title,
      sub: e.sub,
      to: e.to,
      snippet: snippetOf(e.body, terms),
      score,
    });
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function courseTitle(id: string): string {
  return track.courses.find((c) => c.id === id)?.title ?? "";
}
