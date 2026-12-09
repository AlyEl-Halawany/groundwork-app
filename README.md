# Groundwork

A study bench for machine learning, and a breakdown of the projects built alongside it.
Dark, phone first, built to be read on a train.

Four modules, one app:

- **Learn**: the DeepLearning.AI and Stanford Machine Learning Specialization, unit by
  unit. Each unit explains the idea in plain English, has interactive labs where they
  help, and ends with a quiz whose every answer explains itself.
- **Concepts**: the pieces a developer actually works with, in plain words. A request,
  an index, a transaction, a queue, a hash chain, an embedding. Each entry says what it
  is, why it exists, where it shows up in the courses, and what it costs.
- **Decisions**: the log for the projects. The situation, the choice, the alternative
  that lost, and what the choice cost. Every entry links to the document in the repo it
  came from, and says so plainly when a reason is not written down anywhere.
- **Projects**: every project on the CV, taken apart the way an interviewer takes it
  apart: what it does, how it was built, what each choice cost, and the questions you
  will be asked.

No backend, no database, no accounts, no paid services. Progress is kept in the
browser's localStorage, and the build is a progressive web app, so it installs to a
home screen and works offline.

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints, normally http://localhost:5173.

To build a static copy:

```bash
npm run build
npm run preview
```

The output lands in `dist/` and is plain files. Routing uses the URL hash, so no server
rewrite rules are needed on the host. The published copy lives in `docs/` and is served
by GitHub Pages.

## How it is put together

```
src/
  App.tsx              routes and the one piece of state that matters: your answers
  progress.ts          localStorage, one object, versioned
  search.ts            the index over every unit, concept, decision and project
  styles.css           one stylesheet, mobile first, rail on wide screens
  components/
    Shell.tsx          top bar, side rail, bottom tabs
    Home.tsx           where to go next, and progress at a glance
    CoursePage.tsx     a course, its weeks, its units
    UnitPage.tsx       one unit: prose, blocks, quiz, what comes next
    Concepts.tsx       the index and one concept
    Decisions.tsx      the log and one decision
    Projects.tsx       the project index and one write-up
    SearchPage.tsx     results, grouped by module
    Blocks.tsx         the block renderer
    Quiz.tsx           the questions
    Labs.tsx           the interactive pieces
    Diagrams.tsx       the figures
  content/
    types.ts           the shape of a track, course, week, unit, block, question, project
    ml.ts              the course spine
    ml/week1..10.ts    the units
    projects.ts        the project write-ups
    concepts.ts        the concept entries
    decisions.ts       the decision log
    index.ts           flattens everything into the lists the app walks
```

Content is typed data. The app reads it; the app does not contain the lessons. Adding a
unit, a concept or a decision is a new object in a file, not a change to a component.

### Add a unit to an existing week

```ts
const unit: Unit = {
  id: "c1w2u1",
  title: "Multiple linear regression",
  kicker: "Course 1, Week 2, Unit 1",
  minutes: 12,
  summary: "One sentence that shows in the week list.",
  covers: ["Vector notation", "The normal equation versus gradient descent"],
  blocks: [
    { kind: "lead", text: "..." },
    { kind: "p", text: "..." },
    { kind: "formula", text: "f(x) = w1 x1 + w2 x2 + b", caption: "..." },
    { kind: "lab", lab: "model" },
  ],
  quiz: [
    {
      id: "q1",
      prompt: "...",
      options: [
        { id: "a", text: "...", correct: false, why: "Why it is wrong." },
        { id: "b", text: "...", correct: true, why: "Why it is right." },
      ],
    },
  ],
  source: { label: "Watch the week on Coursera", url: C1 },
};
```

Then put `units: [unit]` on that week in `courses`. Ids must be unique; the progress
store is keyed by them. A block is one of a small set of kinds: `lead`, `p`, `h`,
`formula`, `list`, `steps`, `table`, `example`, `caveat`, `analogy`, `figure`, `code`,
`lab`, `note`. Adding a kind means adding one case to `src/components/Blocks.tsx`.

### Add a concept

```ts
{
  id: "index",
  term: "Index",
  group: "Data",
  oneLine: "One sentence a person could repeat.",
  body: ["Two or three short paragraphs."],
  where: [{ label: "Sanad indexes its knowledge base", to: "/decisions/sanad-fusion" }],
  cost: "What it costs you.",
  related: ["primary-key", "full-text-search"],
}
```

`where` entries are routes, so a concept can point at a unit (`/u/c1w2u2`), a decision
(`/decisions/mizan-piastres`) or a project. A unit page shows the concepts whose `where`
points at it, which is how the two modules stay joined without a second list to keep in
sync.

### Add a decision

A decision names its project, its sources in the repo, and the three parts that make it
worth reading: the choice, what it beat, and what it cost. `honest` is for the limit that
does not fit in `cost`, such as a metric whose ceiling comes from how the test set was
built.

## Search

`src/search.ts` builds one index at load from the content already bundled: every unit's
prose, quiz and captions, every concept, every decision, every project. There is no
server and no index file to keep fresh. A hit scores by where the words appear (title,
subtitle, body) and every term has to match somewhere, so a two word query narrows
rather than widens.

## The labs

Five interactive pieces, all driven by the same six data points and the real maths rather
than a scripted animation:

- `ModelLab`: sliders for the slope, the intercept and a size to predict.
- `CostLab`: the same line next to a heat map of J(w, b), with the current parameters
  marked on it.
- `GradientLab`: the actual gradient descent update on the actual squared error cost,
  with a learning rate you can push until it diverges.
- `LrLab`: the cost against the iteration count for several learning rates at once.
- `BoundaryLab`: a decision boundary you can move through a logistic regression.

The cost and gradient functions are in `src/components/Plot.tsx`, about twenty lines, and
they are the same formulas the units teach.

## Design

A reading room, not a dashboard. One column of serif prose at a comfortable measure,
monospace only for labels, numbers, formulas and metadata, hairline rules instead of
cards, and a single soft green accent that marks progress, links and the current state of
a lab. On a phone the four modules sit in a bottom bar within thumb reach and the
reading column stays one column; from 900px the same four move to a left rail. The
layout is built for a 390px phone first and widens rather than rearranging.

## Status

- Course 1: eighteen units written. Course 2: twenty four. Course 3: eighteen. Sixty in
  total, 302 questions, five labs.
- Wording: week 1 of course 1 has been rewritten in plainer language, one idea per
  sentence. The remaining weeks are on the older, denser wording and are being worked
  through course by course.
- Concepts: 56 entries. Decisions: 14 entries across five projects.
- Projects: six write-ups.

## A note on the course material

The course is DeepLearning.AI's. Nothing in this app reproduces its text, transcripts or
videos. The explanations are original and every unit links out to the real lesson on
Coursera. The app is not affiliated with DeepLearning.AI or Stanford.

## Install it on a phone

1. Serve the built folder over https, or open it on `localhost`.
2. Open the site in Chrome on Android, or Safari on iOS.
3. Android: menu, then "Add to Home screen", or accept the install prompt. iOS: Share,
   then "Add to Home Screen".

It opens full screen with no browser chrome, and every unit, quiz and lab keeps working
with no connection. When the content changes and you rebuild, `scripts/stamp-sw.mjs`
rewrites the cache name in `public/sw.js` so installed copies pick up the new version.
