export type LabKind = "model" | "cost" | "gradient" | "lr" | "boundary";

export type FigName =
  | "rule-vs-fit"
  | "sup-unsup"
  | "slope-intercept"
  | "residuals"
  | "cost-curve"
  | "descent-path"
  | "dot-product"
  | "loop-vs-vector"
  | "scaling"
  | "poly"
  | "sigmoid"
  | "under-over"
  | "ratings-matrix"
  | "kmeans-steps"
  | "rl-loop";

export type Block =
  | { kind: "lead"; text: string }
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "formula"; text: string; caption?: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: { label: string; text: string }[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "example"; title: string; steps: string[]; result?: string }
  | { kind: "caveat"; title: string; text: string }
  | { kind: "analogy"; text: string }
  | { kind: "figure"; fig: FigName; caption: string }
  | { kind: "code"; title: string; text: string }
  | { kind: "lab"; lab: LabKind }
  | { kind: "note"; text: string };

export type Question = {
  id: string;
  prompt: string;
  options: { id: string; text: string; correct: boolean; why: string }[];
};

export type Unit = {
  id: string;
  title: string;
  kicker: string;
  minutes: number;
  summary: string;
  covers: string[];
  blocks: Block[];
  quiz: Question[];
  source: { label: string; url: string };
};

export type Week = {
  id: string;
  number: number;
  title: string;
  topics: string[];
  units?: Unit[];
};

export type Course = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  url: string;
  weeks: Week[];
};

export type Track = {
  id: string;
  name: string;
  provider: string;
  intro: string;
  sourceUrl: string;
  courses: Course[];
};

export type ProjectQuestion = { q: string; answer: string; testing: string };

export type Project = {
  id: string;
  name: string;
  oneLine: string;
  repo: string;
  stack: string[];
  status: "written" | "queued";
  queuedNote?: string;
  what?: string[];
  how?: { label: string; text: string }[];
  choices?: { choice: string; why: string; cost: string }[];
  numbers?: { label: string; value: string; note?: string }[];
  sayItOutLoud?: string;
  questions?: ProjectQuestion[];
  sourceNote?: string;
};
