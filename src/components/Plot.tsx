import { useId } from "react";

export const DATA = [
  { x: 1.0, y: 300 },
  { x: 1.4, y: 355 },
  { x: 1.8, y: 400 },
  { x: 2.2, y: 460 },
  { x: 2.6, y: 505 },
  { x: 3.0, y: 560 },
];

export function cost(w: number, b: number): number {
  const m = DATA.length;
  let s = 0;
  for (const p of DATA) {
    const e = w * p.x + b - p.y;
    s += e * e;
  }
  return s / (2 * m);
}

export function gradient(w: number, b: number): { dw: number; db: number } {
  const m = DATA.length;
  let dw = 0;
  let db = 0;
  for (const p of DATA) {
    const e = w * p.x + b - p.y;
    dw += e * p.x;
    db += e;
  }
  return { dw: dw / m, db: db / m };
}

const W = 340;
const H = 232;
const P = { l: 42, r: 14, t: 14, b: 28 };
const X0 = 0.8;
const X1 = 3.2;
const Y0 = 0;
const Y1 = 620;

const sx = (x: number) => P.l + ((x - X0) / (X1 - X0)) * (W - P.l - P.r);
const sy = (y: number) => H - P.b - ((y - Y0) / (Y1 - Y0)) * (H - P.t - P.b);

export function LinePlot({
  w,
  b,
  predictX,
  label,
}: {
  w: number;
  b: number;
  predictX?: number;
  label: string;
}) {
  const clip = useId();
  const pred = predictX === undefined ? null : w * predictX + b;
  return (
    <svg
      className="plot"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id={clip}>
          <rect
            x={P.l}
            y={P.t}
            width={W - P.l - P.r}
            height={H - P.t - P.b}
          />
        </clipPath>
      </defs>
      {[200, 400, 600].map((g) => (
        <line
          key={g}
          x1={P.l}
          y1={sy(g)}
          x2={W - P.r}
          y2={sy(g)}
          className="grid"
        />
      ))}
      <line x1={P.l} y1={P.t} x2={P.l} y2={H - P.b} className="axis" />
      <line
        x1={P.l}
        y1={H - P.b}
        x2={W - P.r}
        y2={H - P.b}
        className="axis"
      />
      {[1, 2, 3].map((t) => (
        <text key={t} x={sx(t)} y={H - P.b + 14} className="tick" textAnchor="middle">
          {t}
        </text>
      ))}
      {[200, 400, 600].map((t) => (
        <text key={t} x={P.l - 6} y={sy(t) + 3} className="tick" textAnchor="end">
          {t}
        </text>
      ))}
      <text x={W - P.r} y={H - 6} className="tick" textAnchor="end">
        size
      </text>
      <text x={P.l + 6} y={P.t - 3} className="tick">
        price
      </text>
      <g clipPath={`url(#${clip})`}>
        <line
          x1={sx(X0)}
          y1={sy(w * X0 + b)}
          x2={sx(X1)}
          y2={sy(w * X1 + b)}
          className="fitline"
        />
      </g>
      {DATA.map((p) => (
        <circle key={p.x} cx={sx(p.x)} cy={sy(p.y)} r={4} className="dot" />
      ))}
      {pred !== null && predictX !== undefined ? (
        <g>
          <line
            x1={sx(predictX)}
            y1={sy(pred)}
            x2={sx(predictX)}
            y2={H - P.b}
            className="drop"
          />
          <circle cx={sx(predictX)} cy={sy(pred)} r={4.5} className="preddot" />
        </g>
      ) : null}
    </svg>
  );
}

const CW = 340;
const CH = 190;
const CP = { l: 40, r: 12, t: 10, b: 26 };
const WMIN = -60;
const WMAX = 340;
const BMIN = -80;
const BMAX = 480;
const COLS = 46;
const ROWS = 26;

function lerpColor(t: number): string {
  const lo = [22, 48, 42];
  const hi = [242, 163, 60];
  const c = lo.map((v, i) => Math.round(v + (hi[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function CostHeat({ w, b }: { w: number; b: number }) {
  const jMin = cost(129.3, 171.4);
  const jMax = Math.max(cost(WMIN, BMAX), cost(WMAX, BMIN), cost(WMIN, BMIN));
  const lo = Math.log(jMin + 1);
  const hi = Math.log(jMax + 1);
  const cells = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cw = WMIN + ((c + 0.5) / COLS) * (WMAX - WMIN);
      const cb = BMAX - ((r + 0.5) / ROWS) * (BMAX - BMIN);
      const t = (Math.log(cost(cw, cb) + 1) - lo) / (hi - lo);
      const x = CP.l + (c / COLS) * (CW - CP.l - CP.r);
      const y = CP.t + (r / ROWS) * (CH - CP.t - CP.b);
      const cwid = (CW - CP.l - CP.r) / COLS + 0.4;
      const chgt = (CH - CP.t - CP.b) / ROWS + 0.4;
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x}
          y={y}
          width={cwid}
          height={chgt}
          fill={lerpColor(Math.pow(Math.min(1, Math.max(0, t)), 2.1))}
        />
      );
    }
  }
  const mx =
    CP.l + ((Math.min(WMAX, Math.max(WMIN, w)) - WMIN) / (WMAX - WMIN)) * (CW - CP.l - CP.r);
  const my =
    CP.t + ((BMAX - Math.min(BMAX, Math.max(BMIN, b))) / (BMAX - BMIN)) * (CH - CP.t - CP.b);
  return (
    <svg className="plot" viewBox={`0 0 ${CW} ${CH}`} role="img" aria-label="Cost surface">
      {cells}
      <rect
        x={CP.l}
        y={CP.t}
        width={CW - CP.l - CP.r}
        height={CH - CP.t - CP.b}
        className="heatframe"
      />
      <circle cx={mx} cy={my} r={5} className="heatmark" />
      <text x={CP.l} y={CH - 8} className="tick">
        {WMIN}
      </text>
      <text x={(CP.l + CW - CP.r) / 2} y={CH - 8} className="tick" textAnchor="middle">
        w
      </text>
      <text x={CW - CP.r} y={CH - 8} className="tick" textAnchor="end">
        {WMAX}
      </text>
      <text x={4} y={CP.t + 8} className="tick">
        b {BMAX}
      </text>
      <text x={4} y={CH - CP.b} className="tick">
        {BMIN}
      </text>
    </svg>
  );
}
