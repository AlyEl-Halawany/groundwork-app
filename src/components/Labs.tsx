import { useCallback, useEffect, useMemo, useState } from "react";
import { cost, gradient, LinePlot, CostHeat } from "./Plot";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <label className="slider">
      <span className="slider-head">
        <span className="slider-label">{label}</span>
        <span className="slider-value">{format ? format(value) : value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

const fmt = (v: number, digits = 0) => v.toFixed(digits);

export function ModelLab() {
  const [w, setW] = useState(160);
  const [b, setB] = useState(120);
  const [px, setPx] = useState(2);
  const pred = w * px + b;
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="lab-kicker">Lab</span>
        <span className="lab-title">Move the line</span>
      </div>
      <p className="lab-note">
        The dots are real sales: size in thousands of square feet, price in
        thousands of dollars. The line is the model. Move w and b and watch the
        prediction at the chosen size.
      </p>
      <LinePlot
        w={w}
        b={b}
        predictX={px}
        label={`Line with slope ${fmt(w)} and intercept ${fmt(b)} through the sales data`}
      />
      <div className="readout">
        <div>
          <span className="readout-label">f(x)</span>
          <span className="readout-value">{fmt(pred)}k</span>
        </div>
        <div>
          <span className="readout-label">at size</span>
          <span className="readout-value">{px.toFixed(1)}k sqft</span>
        </div>
      </div>
      <Slider label="w, slope" value={w} min={0} max={300} step={5} onChange={setW} />
      <Slider label="b, intercept" value={b} min={0} max={620} step={5} onChange={setB} />
      <Slider
        label="size to predict"
        value={px}
        min={1}
        max={3}
        step={0.1}
        onChange={setPx}
        format={(v) => `${v.toFixed(1)}k sqft`}
      />
    </div>
  );
}

export function CostLab() {
  const [w, setW] = useState(20);
  const [b, setB] = useState(20);
  const j = cost(w, b);
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="lab-kicker">Lab</span>
        <span className="lab-title">Fit and cost, side by side</span>
      </div>
      <p className="lab-note">
        Left: the line against the data. Right: the cost surface, with darker
        meaning lower cost. The white dot is the current pair of parameters. The
        best fit sits at the darkest point, around w = 129 and b = 171, where J
        is about 4.05.
      </p>
      <div className="lab-grid">
        <LinePlot w={w} b={b} label="Current line against the data" />
        <CostHeat w={w} b={b} />
      </div>
      <div className="readout">
        <div>
          <span className="readout-label">J(w, b)</span>
          <span className="readout-value">{j.toFixed(1)}</span>
        </div>
        <div>
          <span className="readout-label">w</span>
          <span className="readout-value">{fmt(w)}</span>
        </div>
        <div>
          <span className="readout-label">b</span>
          <span className="readout-value">{fmt(b)}</span>
        </div>
      </div>
      <Slider label="w, slope" value={w} min={-60} max={340} step={5} onChange={setW} />
      <Slider label="b, intercept" value={b} min={-80} max={480} step={5} onChange={setB} />
    </div>
  );
}

type GState = {
  w: number;
  b: number;
  lr: number;
  steps: number;
  trace: number[];
  diverged: boolean;
};

const START: GState = { w: 0, b: 0, lr: 0.1, steps: 0, trace: [cost(0, 0)], diverged: false };
const LIMIT = 1e6;

export function GradientLab() {
  const [s, setS] = useState<GState>(START);
  const [running, setRunning] = useState(false);

  const advance = useCallback(() => {
    setS((prev) => {
      if (prev.diverged) return prev;
      const g = gradient(prev.w, prev.b);
      const w = prev.w - prev.lr * g.dw;
      const b = prev.b - prev.lr * g.db;
      const j = cost(w, b);
      const bad = !Number.isFinite(j) || j > LIMIT;
      const trace = [...prev.trace, bad ? LIMIT : j].slice(-800);
      return { ...prev, w, b, steps: prev.steps + 1, trace, diverged: bad };
    });
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(advance, 55);
    return () => window.clearInterval(id);
  }, [running, advance]);

  useEffect(() => {
    if (s.diverged || s.steps >= 900) setRunning(false);
  }, [s.diverged, s.steps]);

  const setParam = (w: number, b: number) => {
    setRunning(false);
    setS((prev) => ({ ...prev, w, b, steps: 0, trace: [cost(w, b)], diverged: false }));
  };

  const j = cost(s.w, s.b);
  const trace = s.trace;
  const lmax = Math.log(Math.max(...trace, 10) + 1);
  const lmin = Math.log(1);
  const points = trace
    .map((v, i) => {
      const x = 4 + (i / Math.max(1, trace.length - 1)) * 132;
      const t = (Math.log(Math.min(v, LIMIT) + 1) - lmin) / Math.max(0.0001, lmax - lmin);
      const y = 44 - t * 40;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="lab">
      <div className="lab-head">
        <span className="lab-kicker">Lab</span>
        <span className="lab-title">Gradient descent</span>
      </div>
      <p className="lab-note">
        Start anywhere, then let the algorithm step downhill. It uses the real
        update rule and the real derivatives for this dataset. Try a learning
        rate of 0.1, then 0.4.
      </p>
      <LinePlot
        w={s.w}
        b={s.b}
        label={`Line during descent, slope ${s.w.toFixed(1)}, intercept ${s.b.toFixed(1)}`}
      />
      <div className="readout">
        <div>
          <span className="readout-label">J</span>
          <span className="readout-value">{s.diverged ? "diverged" : j.toFixed(2)}</span>
        </div>
        <div>
          <span className="readout-label">w</span>
          <span className="readout-value">{fmt(s.w)}</span>
        </div>
        <div>
          <span className="readout-label">b</span>
          <span className="readout-value">{fmt(s.b)}</span>
        </div>
        <div>
          <span className="readout-label">step</span>
          <span className="readout-value">{s.steps}</span>
        </div>
      </div>
      <div className="trace">
        <svg viewBox="0 0 140 48" role="img" aria-label="Cost over iterations, log scale">
          <line x1="4" y1="44" x2="136" y2="44" className="axis" />
          <polyline points={points} className="traceline" />
        </svg>
        <span className="trace-label">J over iterations</span>
      </div>
      <div className="lab-buttons">
        <button className="btn" onClick={advance} disabled={s.diverged}>
          Step
        </button>
        <button
          className="btn"
          onClick={() => setRunning((r) => !r)}
          disabled={s.diverged}
        >
          {running ? "Pause" : "Run"}
        </button>
        <button className="btn btn-quiet" onClick={() => { setRunning(false); setS(START); }}>
          Reset
        </button>
      </div>
      <Slider
        label="learning rate"
        value={s.lr}
        min={0.01}
        max={0.5}
        step={0.01}
        onChange={(v) => { setRunning(false); setS((p) => ({ ...p, lr: v })); }}
        format={(v) => v.toFixed(2)}
      />
      <Slider
        label="starting w"
        value={s.w}
        min={-60}
        max={340}
        step={5}
        onChange={(v) => setParam(v, s.b)}
        format={(v) => v.toFixed(0)}
      />
      <Slider
        label="starting b"
        value={s.b}
        min={-80}
        max={480}
        step={5}
        onChange={(v) => setParam(s.w, v)}
        format={(v) => v.toFixed(0)}
      />
      {s.diverged ? (
        <p className="lab-warn">
          The cost ran away. That is divergence: the step was larger than the
          bowl could absorb. Lower the learning rate and reset.
        </p>
      ) : null}
    </div>
  );
}

const MULTI = [
  { x: [-1, -1], y: 0 },
  { x: [-1, 0], y: 2 },
  { x: [-1, 1], y: 4 },
  { x: [0, -1], y: 3 },
  { x: [0, 0], y: 5 },
  { x: [0, 1], y: 7 },
  { x: [1, -1], y: 6 },
  { x: [1, 0], y: 8 },
  { x: [1, 1], y: 10 },
];

function multiCost(w1: number, w2: number, b: number): number {
  let s = 0;
  for (const p of MULTI) {
    const e = w1 * p.x[0] + w2 * p.x[1] + b - p.y;
    s += e * e;
  }
  return s / (2 * MULTI.length);
}

function runMulti(alpha: number, steps: number): number[] {
  let w1 = 0;
  let w2 = 0;
  let b = 0;
  const trace: number[] = [multiCost(w1, w2, b)];
  for (let k = 0; k < steps; k++) {
    let d1 = 0;
    let d2 = 0;
    let db = 0;
    for (const p of MULTI) {
      const e = w1 * p.x[0] + w2 * p.x[1] + b - p.y;
      d1 += e * p.x[0];
      d2 += e * p.x[1];
      db += e;
    }
    const m = MULTI.length;
    w1 -= (alpha * d1) / m;
    w2 -= (alpha * d2) / m;
    b -= (alpha * db) / m;
    const j = multiCost(w1, w2, b);
    trace.push(j);
    if (!Number.isFinite(j) || j > 1e9) break;
  }
  return trace;
}

const ALPHAS = [0.01, 0.03, 0.1, 0.3, 1, 2.5];
const STEPS = 120;

export function LrLab() {
  const [alpha, setAlpha] = useState(0.1);
  const trace = useMemo(() => runMulti(alpha, STEPS), [alpha]);
  const last = trace[trace.length - 1];
  const diverged = !Number.isFinite(last) || last > 1e6;
  const converged = last < 1e-3;
  const maxLog = Math.log(Math.max(...trace.filter((v) => Number.isFinite(v) && v < 1e7), 10) + 1);
  const points = trace
    .map((v, i) => {
      const x = 6 + (i / STEPS) * 128;
      const t = (Math.log(Math.min(Math.max(v, 0), 1e7) + 1) / maxLog) * 1;
      const y = 64 - Math.min(1, Math.max(0, t)) * 56;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="lab-kicker">Lab</span>
        <span className="lab-title">Choosing a learning rate</span>
      </div>
      <p className="lab-note">
        A model with two features, nine examples, and a true answer of 3 x1 plus
        2 x2 plus 5. Each curve below is a full run of 120 iterations at one
        learning rate, starting from zero. Watch what the same algorithm does at
        each one.
      </p>
      <div className="alpha-row">
        {ALPHAS.map((a) => (
          <button
            key={a}
            className={a === alpha ? "alpha alpha-on" : "alpha"}
            onClick={() => setAlpha(a)}
          >
            {a}
          </button>
        ))}
      </div>
      <svg className="lrtrace" viewBox="0 0 140 70" role="img" aria-label="Cost over iterations">
        <line x1="6" y1="64" x2="134" y2="64" className="axis" />
        <polyline points={points} className={diverged ? "traceline trace-bad" : "traceline"} />
        <text x="6" y="10" className="tick">
          J
        </text>
        <text x="134" y="12" className="tick" textAnchor="end">
          120 iterations
        </text>
      </svg>
      <div className="readout">
        <div>
          <span className="readout-label">J at the end</span>
          <span className="readout-value">
            {diverged ? "ran away" : last < 0.001 ? last.toExponential(1) : last.toFixed(3)}
          </span>
        </div>
        <div>
          <span className="readout-label">verdict</span>
          <span className="readout-value">
            {diverged ? "diverged" : converged ? "converged" : "still falling"}
          </span>
        </div>
      </div>
      <p className="lab-note">
        {alpha === 0.01
          ? "Too small. The cost does fall, but 120 iterations is nowhere near the bottom. In a real run you would wait a very long time for a result you could have had in thirty steps."
          : alpha === 0.03
            ? "Still small. Falling steadily, and still not there. This is the learning rate that makes people think gradient descent is broken."
            : alpha === 0.1
              ? "A reasonable default. The cost drops fast at first and then flattens, which is the shape you want to see."
              : alpha === 0.3
                ? "Faster, and still stable. Larger is often better, up to the point where it is not."
                : alpha === 1
                  ? "The largest rate this problem tolerates. It converges, but one step in the first iterations jumps almost to the answer, so a slightly larger value is a coin flip."
                  : "Diverged. At 2.5 the step is bigger than the bowl can absorb, the cost grows with every iteration, and no amount of patience fixes it."}
      </p>
    </div>
  );
}

const BOUNDARY = [
  { x: [0.7, 0.8], y: 1 },
  { x: [0.8, 0.65], y: 1 },
  { x: [0.9, 0.9], y: 1 },
  { x: [0.62, 0.72], y: 1 },
  { x: [0.78, 0.95], y: 1 },
  { x: [0.86, 0.74], y: 1 },
  { x: [0.3, 0.4], y: 0 },
  { x: [0.4, 0.3], y: 0 },
  { x: [0.35, 0.55], y: 0 },
  { x: [0.5, 0.32], y: 0 },
  { x: [0.45, 0.5], y: 0 },
  { x: [0.55, 0.45], y: 0 },
];

const BW = 300;
const BH = 250;
const BP = { l: 34, r: 12, t: 12, b: 26 };

export function BoundaryLab() {
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(1);
  const [b, setB] = useState(-1.1);
  const px = (v: number) => BP.l + ((v - 0) / 1) * (BW - BP.l - BP.r);
  const py = (v: number) => BH - BP.b - ((v - 0) / 1) * (BH - BP.t - BP.b);
  let wrong = 0;
  for (const p of BOUNDARY) {
    const z = w1 * p.x[0] + w2 * p.x[1] + b;
    const pred = z >= 0 ? 1 : 0;
    if (pred !== p.y) wrong += 1;
  }
  const x1a = -0.2;
  const x2a = -(w1 * x1a + b) / (w2 === 0 ? 0.0001 : w2);
  const x1b = 1.2;
  const x2b = -(w1 * x1b + b) / (w2 === 0 ? 0.0001 : w2);
  return (
    <div className="lab">
      <div className="lab-head">
        <span className="lab-kicker">Lab</span>
        <span className="lab-title">Where the boundary sits</span>
      </div>
      <p className="lab-note">
        Twelve students, two exam scores, admitted or not. The line is where the
        model's score is exactly zero: one side predicts admitted, the other side
        predicts rejected. Move the weights and the line turns; move the bias and
        it shifts.
      </p>
      <svg className="plot" viewBox={`0 0 ${BW} ${BH}`} role="img" aria-label="Decision boundary">
        <line x1={BP.l} y1={BH - BP.b} x2={BW - BP.r} y2={BH - BP.b} className="axis" />
        <line x1={BP.l} y1={BP.t} x2={BP.l} y2={BH - BP.b} className="axis" />
        <line
          x1={px(x1a)}
          y1={py(x2a)}
          x2={px(x1b)}
          y2={py(x2b)}
          className="fitline"
          clipPath="url(#bclip)"
        />
        <defs>
          <clipPath id="bclip">
            <rect x={BP.l} y={BP.t} width={BW - BP.l - BP.r} height={BH - BP.t - BP.b} />
          </clipPath>
        </defs>
        {BOUNDARY.map((p, i) => {
          const z = w1 * p.x[0] + w2 * p.x[1] + b;
          const pred = z >= 0 ? 1 : 0;
          const right = pred === p.y;
          return (
            <g key={i}>
              <circle
                cx={px(p.x[0])}
                cy={py(p.x[1])}
                r={5}
                className={p.y === 1 ? "dot dot-pos" : "dot dot-neg"}
              />
              {!right ? (
                <circle cx={px(p.x[0])} cy={py(p.x[1])} r={8.5} className="missring" />
              ) : null}
            </g>
          );
        })}
        <text x={BP.l} y={BH - 8} className="tick">
          exam 1
        </text>
        <text x={BP.l} y={BP.t + 8} className="tick">
          exam 2
        </text>
      </svg>
      <div className="readout">
        <div>
          <span className="readout-label">misclassified</span>
          <span className="readout-value">
            {wrong} of {BOUNDARY.length}
          </span>
        </div>
        <div>
          <span className="readout-label">z = 0 line</span>
          <span className="readout-value">
            {w1.toFixed(1)} x1 + {w2.toFixed(1)} x2 {b >= 0 ? "+" : "-"} {Math.abs(b).toFixed(1)} = 0
          </span>
        </div>
      </div>
      <Slider label="w1" value={w1} min={-2} max={4} step={0.1} onChange={setW1} format={(v) => v.toFixed(1)} />
      <Slider label="w2" value={w2} min={-2} max={4} step={0.1} onChange={setW2} format={(v) => v.toFixed(1)} />
      <Slider label="b" value={b} min={-4} max={1} step={0.05} onChange={setB} format={(v) => v.toFixed(2)} />
      <p className="lab-note">
        The dashed rings mark the students the model gets wrong. With w1 and w2
        both near 1 and b near -1.1 the line separates the two groups cleanly.
        Push b to zero and the line slides through the middle of the admitted
        group: the boundary moved, but the weights did not.
      </p>
    </div>
  );
}
