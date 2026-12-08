# Groundwork

A study bench for machine learning, and a breakdown of your own projects. Dark,
phone-first, one column, built to be read on a train.

Two tracks live in one app:

- **Learn**: the DeepLearning.AI and Stanford Machine Learning Specialization,
  unit by unit. Each unit explains the idea in plain English, has one or more
  interactive labs where they help, and ends with a quiz whose every answer
  explains itself.
- **Projects**: every project on your CV, written up the way an interviewer will
  take it apart: what it does, how it was built, what each choice cost, and the
  questions you will be asked.

No backend, no database, no accounts, no paid services. Progress is kept in the
browser's localStorage.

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

The output lands in `dist/` and is plain files. Any free static host will serve
it (GitHub Pages, Netlify, Cloudflare Pages, Vercel). Routing uses the URL hash,
so no server rewrite rules are needed on the host.

## Where the content lives

Content is typed data, one file per track. The app reads it; the app does not
contain the lessons.

```
src/content/
  types.ts       the shape of a track, course, week, unit, block, question, project
  ml.ts          track 1: the Machine Learning Specialization
  projects.ts    track 2: the projects
  index.ts       flattens the tracks into the unit list the app walks
```

A unit is a title, a few metadata fields, a list of blocks, and a quiz. A block
is one of a small set of kinds: `lead`, `p`, `h`, `formula`, `list`, `steps`,
`table`, `example`, `caveat`, `lab`, `note`. Adding a new kind means adding one
case to `src/components/Blocks.tsx`.

### Add a unit to an existing week

```ts
// src/content/ml.ts
const unit: Unit = {
  id: "c1w2u1",
  title: "Multiple linear regression",
  kicker: "Course 1, Week 2, Unit 1",
  minutes: 12,
  summary: "One sentence that shows in the syllabus.",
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

Then put `units: [unit]` on that week in the `courses` array. Ids must be
unique; the progress store is keyed by them.

### Add a whole new track

A track is a name, a provider, an intro, and a list of courses. Each course has
weeks, and each week either has units or a list of topics still to write.

1. Copy `src/content/ml.ts` to `src/content/<your-track>.ts` and rewrite the
   contents.
2. Export it as a `Track`.
3. In `src/content/index.ts`, import it and point `track` at it, or extend
   `unitRefs` to walk several tracks and add a route per track.

The app has no idea what a course is beyond that data, which is the point: a new
course is a new file, not a rewrite.

## The labs

Three interactive pieces, all driven by the same six data points and the real
math rather than a scripted animation:

- `ModelLab`: sliders for the slope, the intercept and a size to predict.
- `CostLab`: the same line next to a heat map of J(w, b), with the current
  parameters marked on it.
- `GradientLab`: the actual gradient descent update on the actual squared error
  cost, with a learning rate you can push until it diverges.

The cost and gradient functions are in `src/components/Plot.tsx`, about twenty
lines, and they are the same formulas the units teach.

## Design

Dark reading room, not a dashboard. A single column of serif prose at a
comfortable measure, monospace only for labels, numbers, formulas and metadata,
hairline rules instead of cards, and one amber accent that marks progress,
links and the current state of a lab. The layout is built for a 390px phone
first and widens rather than rearranging.

## Status

- Course 1, week 1: five units, 33 quiz questions, three labs. Written.
- The remaining weeks of the three courses: the spine is in the app, with the
  topics listed for each week. Units are being written.
- Projects: AccessDesk, the intrusion detection system and lora-text-to-sql are
  written. The other three are queued.

## A note on the course material

The course is DeepLearning.AI's. Nothing in this app reproduces its text,
transcripts or videos. The explanations are original and every unit links out to
the real lesson on Coursera. The app is not affiliated with DeepLearning.AI or
Stanford.

## Install it on a phone

The build is a progressive web app, so it installs to a home screen and works offline after the first visit. No app store, no APK.

1. Serve the built `dist` folder over https, or open it on `localhost`.
2. Open the site in Chrome on Android, or Safari on iOS.
3. Android: menu, then "Add to Home screen", or accept the install prompt. iOS: Share, then "Add to Home Screen".

It opens full screen with no browser chrome, and every unit, quiz and lab keeps working with no connection. When you change the content and rebuild, bump `CACHE` in `public/sw.js` so installed copies pick up the new version.
