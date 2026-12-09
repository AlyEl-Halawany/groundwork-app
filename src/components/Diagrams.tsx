import type { FigName } from "../content/types";

const INK = "#dcd8d0";
const DIM = "#7d8a83";
const ACC = "#f0a54a";
const LINE = "#2e3733";
const GOOD = "#7fc08e";

function Svg({ children, label, h = 168 }: { children: React.ReactNode; label: string; h?: number }) {
  return (
    <svg className="fig" viewBox={`0 0 340 ${h}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const T = ({ x, y, children, anchor = "start", size = 9, fill = DIM }: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  fill?: string;
}) => (
  <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size} fontFamily="ui-monospace, Menlo, monospace">
    {children}
  </text>
);

function RuleVsFit() {
  return (
    <Svg label="A hand-written rule on the left, a fitted line on the right">
      <rect x={8} y={16} width={150} height={112} fill="#0e1211" stroke={LINE} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={20} y={34 + i * 18} width={i === 3 ? 70 : 118} height={5} fill={i === 0 ? DIM : LINE} />
      ))}
      <T x={20} y={118}>if size &gt; 100 then ...</T>
      <T x={83} y={146} anchor="middle" fill={DIM}>written by hand</T>

      <line x1={196} y1={120} x2={330} y2={120} stroke={LINE} />
      <line x1={196} y1={120} x2={196} y2={24} stroke={LINE} />
      {[
        [206, 100],
        [222, 88],
        [238, 84],
        [254, 68],
        [270, 60],
        [286, 48],
        [302, 44],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={3} fill={INK} />
      ))}
      <line x1={200} y1={108} x2={318} y2={40} stroke={ACC} strokeWidth={2} />
      <T x={263} y={146} anchor="middle" fill={DIM}>fitted from data</T>
      <T x={170} y={12} anchor="middle" fill={DIM}>same job, two routes</T>
    </Svg>
  );
}

function SupUnsup() {
  return (
    <Svg label="Labeled pairs on the left, unlabeled groups on the right">
      <rect x={8} y={16} width={150} height={112} fill="#0e1211" stroke={LINE} />
      {[
        [30, 40],
        [30, 66],
        [30, 92],
      ].map(([x, y], i) => (
        <g key={y}>
          <rect x={x} y={y - 9} width={44} height={16} fill="none" stroke={DIM} />
          <T x={x + 6} y={y + 2}>x</T>
          <T x={x + 30} y={y + 2} fill={ACC}>y</T>
          <T x={x + 56} y={y + 2}>{i === 0 ? "spam" : i === 1 ? "ham" : "spam"}</T>
        </g>
      ))}
      <T x={83} y={146} anchor="middle" fill={DIM}>supervised: the answer comes with it</T>

      <rect x={182} y={16} width={150} height={112} fill="#0e1211" stroke={LINE} />
      {[
        [206, 48],
        [218, 60],
        [212, 72],
        [240, 44],
        [252, 56],
        [286, 92],
        [298, 104],
        [290, 80],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3} fill={i < 5 ? ACC : INK} />
      ))}
      <ellipse cx={230} cy={57} rx={34} ry={26} fill="none" stroke={DIM} strokeDasharray="3 3" />
      <ellipse cx={291} cy={92} rx={22} ry={22} fill="none" stroke={DIM} strokeDasharray="3 3" />
      <T x={257} y={146} anchor="middle" fill={DIM}>unsupervised: only the inputs</T>
    </Svg>
  );
}

function SlopeIntercept() {
  return (
    <Svg label="A line with its intercept and a slope triangle marked">
      <line x1={30} y1={130} x2={320} y2={130} stroke={LINE} />
      <line x1={30} y1={130} x2={30} y2={20} stroke={LINE} />
      <line x1={20} y1={96} x2={310} y2={36} stroke={ACC} strokeWidth={2} />
      <circle cx={30} cy={96} r={3.5} fill={ACC} />
      <T x={36} y={92} fill={ACC}>b</T>
      <path d="M 190 66 L 250 66 L 250 52" fill="none" stroke={DIM} />
      <T x={196} y={62}>1 unit</T>
      <T x={254} y={64}>w</T>
      <T x={300} y={148} anchor="end">x</T>
      <T x={22} y={30} anchor="end">y</T>
      <T x={170} y={160} anchor="middle" fill={DIM}>b is where the line starts, w is how fast it climbs</T>
    </Svg>
  );
}

function Residuals() {
  const pts = [
    [60, 60],
    [95, 78],
    [130, 70],
    [165, 92],
    [200, 84],
    [235, 108],
    [270, 100],
  ];
  return (
    <Svg label="Vertical gaps between each point and the line">
      <line x1={30} y1={130} x2={320} y2={130} stroke={LINE} />
      <line x1={30} y1={130} x2={30} y2={20} stroke={LINE} />
      <line x1={30} y1={72} x2={310} y2={112} stroke={ACC} strokeWidth={2} />
      {pts.map(([cx, cy]) => {
        const lineY = 72 + ((cx - 30) / 280) * 40;
        return (
          <g key={cx}>
            <line x1={cx} y1={cy} x2={cx} y2={lineY} stroke={DIM} strokeDasharray="2 3" />
            <circle cx={cx} cy={cy} r={3.2} fill={INK} />
          </g>
        );
      })}
      <T x={170} y={160} anchor="middle" fill={DIM}>each gap is an error; the cost adds up their squares</T>
    </Svg>
  );
}

function DescentPath() {
  const rings = [86, 68, 50, 32, 16];
  return (
    <Svg label="Contour rings with a path of gradient descent steps toward the center">
      {rings.map((r) => (
        <ellipse key={r} cx={150} cy={86} rx={r} ry={r * 0.72} fill="none" stroke={LINE} />
      ))}
      <circle cx={150} cy={86} r={2.5} fill={ACC} />
      {[
        [286, 40],
        [262, 62],
        [232, 72],
        [206, 80],
        [186, 83],
        [172, 85],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3} fill={ACC} opacity={0.45 + i * 0.1} />
      ))}
      <path d="M 286 40 L 262 62 L 232 72 L 206 80 L 186 83 L 172 85" fill="none" stroke={ACC} strokeWidth={1} strokeDasharray="2 3" />
      <T x={150} y={152} anchor="middle" fill={DIM}>each step is perpendicular to the ring it lands on</T>
      <T x={300} y={30} anchor="end">start</T>
    </Svg>
  );
}

function DotProduct() {
  return (
    <Svg label="Features times weights summed into a prediction" h={150}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={16} y={20 + i * 34} width={44} height={24} fill="#0e1211" stroke={LINE} />
          <T x={38} y={36 + i * 34} anchor="middle" fill={INK}>x{i + 1}</T>
          <T x={70} y={36 + i * 34} anchor="middle">x</T>
          <rect x={82} y={20 + i * 34} width={44} height={24} fill="#0e1211" stroke={ACC} />
          <T x={104} y={36 + i * 34} anchor="middle" fill={ACC}>w{i + 1}</T>
        </g>
      ))}
      <path d="M 130 34 L 148 34 M 130 68 L 148 68 M 130 102 L 148 102" stroke={DIM} />
      <path d="M 148 34 L 148 102" stroke={DIM} />
      <path d="M 148 68 L 168 68" stroke={DIM} />
      <rect x={168} y={52} width={56} height={32} fill="none" stroke={DIM} />
      <T x={196} y={72} anchor="middle">sum + b</T>
      <path d="M 224 68 L 248 68" stroke={DIM} />
      <rect x={248} y={52} width={56} height={32} fill="none" stroke={ACC} />
      <T x={276} y={72} anchor="middle" fill={ACC}>f(x)</T>
      <T x={170} y={132} anchor="middle" fill={DIM}>every feature votes, its weight decides how loudly</T>
    </Svg>
  );
}

function LoopVsVector() {
  return (
    <Svg label="One at a time in a loop, or the whole array in one call" h={140}>
      <T x={16} y={16}>loop</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={16} y={28 + i * 18} width={26} height={12} fill="none" stroke={LINE} />
          <T x={52} y={38 + i * 18}>one element</T>
        </g>
      ))}
      <T x={16} y={126} fill={BADISH}>n interpreter steps</T>
      <T x={186} y={16}>vector</T>
      <rect x={186} y={28} width={138} height={86} fill="none" stroke={ACC} />
      <T x={255} y={76} anchor="middle" fill={ACC}>one array call</T>
      <T x={186} y={126} fill={GOOD}>n operations, one step</T>
    </Svg>
  );
}

const BADISH = "#e0735f";

function Scaling() {
  return (
    <Svg label="An elongated cost bowl before scaling, a round one after">
      <T x={16} y={16}>before scaling</T>
      {[64, 52, 40, 28, 14].map((r) => (
        <ellipse key={r} cx={92} cy={86} rx={r} ry={r * 0.42} fill="none" stroke={LINE} transform="rotate(-18 92 86)" />
      ))}
      <path d="M 148 46 L 60 60 L 128 76 L 72 88 L 108 92 L 92 86" fill="none" stroke={ACC} strokeDasharray="2 3" />
      <T x={92} y={148} anchor="middle" fill={DIM}>zigzag</T>
      <T x={196} y={16}>after scaling</T>
      {[64, 52, 40, 28, 14].map((r) => (
        <circle key={r} cx={258} cy={86} r={r * 0.62} fill="none" stroke={LINE} />
      ))}
      <path d="M 306 46 L 282 66 L 268 78 L 260 84" fill="none" stroke={ACC} strokeDasharray="2 3" />
      <circle cx={258} cy={86} r={2.5} fill={ACC} />
      <T x={258} y={148} anchor="middle" fill={DIM}>straight down</T>
    </Svg>
  );
}

function Poly() {
  return (
    <Svg label="Three fits to the same points: a line, a gentle curve, and a wiggly curve">
      <line x1={24} y1={128} x2={320} y2={128} stroke={LINE} />
      <line x1={24} y1={128} x2={24} y2={18} stroke={LINE} />
      {[
        [52, 104],
        [86, 92],
        [120, 86],
        [154, 62],
        [188, 66],
        [222, 44],
        [256, 46],
        [290, 26],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={3} fill={INK} />
      ))}
      <line x1={40} y1={104} x2={300} y2={30} stroke={LINE} strokeWidth={1.5} />
      <path d="M 40 106 Q 165 66 300 28" fill="none" stroke={ACC} strokeWidth={1.6} />
      <path d="M 40 108 C 90 70 110 100 140 78 C 170 54 190 82 214 60 C 240 36 268 50 300 24" fill="none" stroke={GOOD} strokeWidth={1.2} strokeDasharray="4 3" />
      <T x={310} y={118} anchor="end" fill={DIM}>degree 1, 2, 3</T>
    </Svg>
  );
}

function Sigmoid() {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const z = -6 + (i / 40) * 12;
    const g = 1 / (1 + Math.exp(-z));
    const x = 30 + ((z + 6) / 12) * 280;
    const y = 130 - g * 100;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <Svg label="The sigmoid curve crossing one half at zero">
      <line x1={30} y1={130} x2={320} y2={130} stroke={LINE} />
      <line x1={30} y1={130} x2={30} y2={18} stroke={LINE} />
      <line x1={30} y1={80} x2={320} y2={80} stroke={LINE} strokeDasharray="2 3" />
      <line x1={170} y1={130} x2={170} y2={24} stroke={LINE} strokeDasharray="2 3" />
      <polyline points={pts.join(" ")} fill="none" stroke={ACC} strokeWidth={2} />
      <T x={324} y={80} anchor="end" fill={DIM}>0.5</T>
      <T x={170} y={146} anchor="middle" fill={DIM}>z = 0</T>
      <T x={40} y={28}>1</T>
      <T x={40} y={126}>0</T>
    </Svg>
  );
}

function UnderOver() {
  return (
    <Svg label="Underfitting, a good fit, and overfitting">
      {[0, 1, 2].map((k) => {
        const ox = 12 + k * 108;
        return (
          <g key={k}>
            <line x1={ox} y1={120} x2={ox + 92} y2={120} stroke={LINE} />
            <line x1={ox} y1={120} x2={ox} y2={30} stroke={LINE} />
            {[
              [18, 96],
              [36, 88],
              [54, 74],
              [72, 70],
              [86, 56],
            ].map(([dx, dy]) => (
              <circle key={dx} cx={ox + dx} cy={dy} r={2.6} fill={INK} />
            ))}
            {k === 0 ? (
              <line x1={ox + 6} y1={104} x2={ox + 88} y2={62} stroke={ACC} strokeWidth={1.6} />
            ) : k === 1 ? (
              <path d={`M ${ox + 6} 100 Q ${ox + 46} 84 ${ox + 88} 52`} fill="none" stroke={ACC} strokeWidth={1.6} />
            ) : (
              <path
                d={`M ${ox + 18} 96 C ${ox + 26} 84 ${ox + 30} 96 ${ox + 36} 88 C ${ox + 44} 78 ${ox + 50} 84 ${ox + 54} 74 C ${ox + 60} 64 ${ox + 66} 80 ${ox + 72} 70 C ${ox + 78} 60 ${ox + 82} 64 ${ox + 86} 56`}
                fill="none"
                stroke={BADISH}
                strokeWidth={1.4}
              />
            )}
            <T x={ox + 46} y={140} anchor="middle" fill={DIM}>
              {k === 0 ? "underfit" : k === 1 ? "about right" : "overfit"}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

function CostCurve() {
  const pts = [
    { cx: 71, cy: 78 },
    { cx: 105, cy: 116 },
    { cx: 170, cy: 145 },
    { cx: 235, cy: 116 },
    { cx: 269, cy: 78 },
  ];
  return (
    <Svg label="The cost as a U-shaped curve over w, with one lowest point" h={182}>
      <line x1={26} y1={152} x2={322} y2={152} stroke={LINE} />
      <line x1={32} y1={18} x2={32} y2={158} stroke={LINE} />
      <path d="M 40 30 Q 170 260 300 30" fill="none" stroke={ACC} strokeWidth={2} />
      {pts.map((p, i) => (
        <g key={i}>
          <line x1={p.cx} y1={p.cy} x2={p.cx} y2={152} stroke={LINE} strokeDasharray="3 3" />
          <circle cx={p.cx} cy={p.cy} r={i === 2 ? 4 : 3} fill={i === 2 ? ACC : INK} />
        </g>
      ))}
      <T x={38} y={14}>J(w)</T>
      <T x={300} y={168}>w</T>
      <T x={176} y={140} size={8} fill={ACC}>minimum</T>
      <T x={40} y={72} size={8}>steep</T>
      <T x={282} y={72} size={8}>steep</T>
      <T x={170} y={168} anchor="middle" size={8}>flat here</T>
    </Svg>
  );
}

function RatingsMatrix() {
  const rows = [
    { u: "U1", v: ["5", "4", "?", "1"] },
    { u: "U2", v: ["?", "3", "4", "?"] },
    { u: "U3", v: ["2", "?", "?", "5"] },
    { u: "U4", v: ["?", "?", "3", "4"] },
  ];
  const cols = ["I1", "I2", "I3", "I4"];
  const x0 = 56;
  const y0 = 34;
  const cw = 52;
  const ch = 28;
  return (
    <Svg label="A ratings grid with users as rows and items as columns, most cells empty" h={176}>
      {cols.map((c, j) => (
        <T key={c} x={x0 + j * cw + cw / 2} y={y0 - 8} anchor="middle" size={8}>
          {c}
        </T>
      ))}
      {rows.map((r, i) => (
        <g key={r.u}>
          <T x={x0 - 12} y={y0 + i * ch + ch / 2 + 3} anchor="end" size={8}>
            {r.u}
          </T>
          {r.v.map((v, j) => {
            const empty = v === "?";
            return (
              <g key={j}>
                <rect
                  x={x0 + j * cw}
                  y={y0 + i * ch}
                  width={cw}
                  height={ch}
                  fill="none"
                  stroke={LINE}
                />
                <T
                  x={x0 + j * cw + cw / 2}
                  y={y0 + i * ch + ch / 2 + 3}
                  anchor="middle"
                  size={9}
                  fill={empty ? LINE : INK}
                >
                  {v}
                </T>
              </g>
            );
          })}
        </g>
      ))}
      <T x={x0} y={y0 + 4 * ch + 20} size={8}>
        numbers are ratings, ? is a title nobody rated
      </T>
    </Svg>
  );
}

function KMeansSteps() {
  const pts = [
    [10, 16],
    [20, 26],
    [66, 18],
    [76, 28],
  ];
  const panels = [
    { x: 26, label: "1. place", centers: [[14, 32], [40, 10]], lines: false },
    { x: 134, label: "2. assign", centers: [[14, 32], [40, 10]], lines: true },
    { x: 242, label: "3. move", centers: [[15, 21], [71, 23]], lines: true },
  ];
  const y0 = 46;
  return (
    <Svg label="Three panels showing k-means: random centers, assignment to nearest, then centers moving to the middle of their points" h={168}>
      {panels.map((p, k) => (
        <g key={k}>
          <rect x={p.x} y={y0} width={92} height={62} fill="none" stroke={LINE} />
          {pts.map((pt, i) => {
            const cx = p.x + pt[0];
            const cy = y0 + pt[1];
            const nearest =
              Math.hypot(pt[0] - p.centers[0][0], pt[1] - p.centers[0][1]) <
              Math.hypot(pt[0] - p.centers[1][0], pt[1] - p.centers[1][1])
                ? p.centers[0]
                : p.centers[1];
            return (
              <g key={i}>
                {p.lines && (
                  <line
                    x1={cx}
                    y1={cy}
                    x2={p.x + nearest[0]}
                    y2={y0 + nearest[1]}
                    stroke={LINE}
                    strokeDasharray="2 2"
                  />
                )}
                <circle cx={cx} cy={cy} r={2.6} fill={INK} />
              </g>
            );
          })}
          {p.centers.map((c, i) => (
            <g key={i}>
              <line x1={p.x + c[0] - 4} y1={y0 + c[1]} x2={p.x + c[0] + 4} y2={y0 + c[1]} stroke={ACC} strokeWidth={1.5} />
              <line x1={p.x + c[0]} y1={y0 + c[1] - 4} x2={p.x + c[0]} y2={y0 + c[1] + 4} stroke={ACC} strokeWidth={1.5} />
            </g>
          ))}
          <T x={p.x + 46} y={y0 + 78} anchor="middle" size={8}>
            {p.label}
          </T>
        </g>
      ))}
      <T x={26} y={y0 + 92} size={8}>amber crosses are centroids, dots are examples</T>
    </Svg>
  );
}

function RLLoop() {
  return (
    <Svg label="An agent sends an action to the environment, which returns a new state and a reward" h={176}>
      <rect x={34} y={54} width={80} height={40} fill="none" stroke={INK} />
      <T x={74} y={78} anchor="middle" size={9} fill={INK}>
        agent
      </T>
      <rect x={212} y={54} width={104} height={40} fill="none" stroke={INK} />
      <T x={264} y={78} anchor="middle" size={9} fill={INK}>
        environment
      </T>
      <path d="M 118 66 L 206 66" stroke={ACC} strokeWidth={1.5} />
      <path d="M 206 66 l -7 -3 l 0 6 z" fill={ACC} />
      <T x={162} y={58} anchor="middle" size={8} fill={ACC}>
        action
      </T>
      <path d="M 208 84 L 120 84" stroke={ACC} strokeWidth={1.5} />
      <path d="M 120 84 l 7 -3 l 0 6 z" fill={ACC} />
      <T x={164} y={100} anchor="middle" size={8} fill={ACC}>
        state, reward
      </T>
      <T x={34} y={126} size={8}>
        the agent picks the action from its policy
      </T>
      <T x={34} y={142} size={8}>
        the environment decides what happens next
      </T>
    </Svg>
  );
}

export function Figure({ name, caption }: { name: FigName; caption: string }) {
  const map: Record<FigName, React.ReactNode> = {
    "rule-vs-fit": <RuleVsFit />,
    "sup-unsup": <SupUnsup />,
    "slope-intercept": <SlopeIntercept />,
    residuals: <Residuals />,
    "cost-curve": <CostCurve />,
    "descent-path": <DescentPath />,
    "dot-product": <DotProduct />,
    "loop-vs-vector": <LoopVsVector />,
    scaling: <Scaling />,
    poly: <Poly />,
    sigmoid: <Sigmoid />,
    "under-over": <UnderOver />,
    "ratings-matrix": <RatingsMatrix />,
    "kmeans-steps": <KMeansSteps />,
    "rl-loop": <RLLoop />,
  };
  return (
    <figure className="figure">
      {map[name]}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
