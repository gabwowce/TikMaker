// The drawings of the goslings story: thin gold lines on the night,
// goslings in soft gold. The ground is at y 1150.
import { R } from "../../video/brand/reflect";

export const GROUND = 1150;
const GLOW = "drop-shadow(0 0 10px rgba(230,201,148,0.45))";
const line = { fill: "none", stroke: R.goldSoft, strokeWidth: 4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Stage({ children, opacity = 1 }: { children: React.ReactNode; opacity?: number }) {
  return (
    <svg width={1080} height={1400} style={{ position: "absolute", left: 0, top: 0, filter: GLOW, overflow: "visible", opacity }}>
      {/* drawn 1.3× around the ground's centre: bigger, nearer */}
      <g transform="translate(515 1150) scale(1.3) translate(-515 -1150)">{children}</g>
    </svg>
  );
}

export function Ground({ from = 140, to = 900, show = 1 }: { from?: number; to?: number; show?: number }) {
  return <path d={`M${from} ${GROUND} L${from + (to - from) * show} ${GROUND}`} {...line} strokeWidth={3} opacity={0.5} />;
}

// A gosling standing on the ground at x (its feet at y). `face` 1 = looks
// right, -1 = left. `hop` lifts it.
export function Gosling({ x, y = GROUND, s = 1, face = 1, hop = 0, show = 1 }: { x: number; y?: number; s?: number; face?: number; hop?: number; show?: number }) {
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${face * s * (0.6 + 0.4 * show)} ${s * (0.6 + 0.4 * show)})`} opacity={show}>
      <path d="M-8 -4 L-8 0 M8 -4 L8 0" {...line} strokeWidth={3} />
      <ellipse cx={0} cy={-30} rx={36} ry={26} fill={R.goldSoft} fillOpacity={0.9} stroke={R.goldSoft} strokeWidth={3} />
      <path d="M-14 -34 q 14 12 28 0" fill="none" stroke={R.night} strokeOpacity={0.5} strokeWidth={3} strokeLinecap="round" />
      <circle cx={24} cy={-64} r={20} fill={R.goldSoft} stroke={R.goldSoft} strokeWidth={3} />
      <path d="M42 -66 L58 -61 L42 -56 Z" fill={R.gold} stroke={R.gold} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={30} cy={-68} r={3.5} fill={R.night} />
    </g>
  );
}

// A grown goose, outline only.
export function Goose({ x, y = GROUND, s = 1, face = 1, show = 1, neck = 0 }: { x: number; y?: number; s?: number; face?: number; show?: number; neck?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${face * s} ${s})`} opacity={show}>
      <path d="M-12 -6 L-12 0 M12 -6 L12 0" {...line} />
      <path d="M-70 -50 C-70 -90 20 -96 44 -70 C60 -52 40 -10 0 -8 C-40 -6 -70 -20 -70 -50 Z" {...line} fill={R.night} />
      <path d="M-62 -60 C-40 -40 0 -42 20 -60" {...line} strokeWidth={3} opacity={0.6} />
      <path d={`M36 -74 C44 -110 ${40 + neck * 10} -140 ${52 + neck * 12} -150`} {...line} />
      <circle cx={58 + neck * 12} cy={-156} r={14} {...line} fill={R.night} />
      <path d={`M${70 + neck * 12} -158 L${88 + neck * 12} -152 L${70 + neck * 12} -148`} {...line} strokeWidth={3} />
      <circle cx={62 + neck * 12} cy={-160} r={2.5} fill={R.goldSoft} />
    </g>
  );
}

// Lorenz from the knees down: trousers and boots, walking when `phase`
// moves (a step every π). x = between his feet.
export function Boots({ x, phase = 0, walking = 0, color = R.goldSoft }: { x: number; phase?: number; walking?: number; color?: string }) {
  const line = { fill: "none", stroke: color, strokeWidth: 4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const leg = (side: number) => {
    const swing = Math.sin(phase) * 46 * side * walking;
    const lift = Math.max(0, Math.sin(phase) * side) * 22 * walking;
    const fx = x + side * 26 + swing;
    const fy = GROUND - lift;
    return (
      <g key={side}>
        <path d={`M${x + side * 30} 760 L${x + side * 34 + swing * 0.5} 960 L${fx - 4} ${fy - 70}`} {...line} strokeWidth={5} />
        <path d={`M${fx - 26} ${fy - 72} L${fx + 20} ${fy - 72} L${fx + 24} ${fy - 20} C${fx + 60} ${fy - 18} ${fx + 64} ${fy} ${fx + 58} ${fy} L${fx - 26} ${fy} Z`} {...line} fill={R.night} />
      </g>
    );
  };
  return (
    <g>
      <path d={`M${x - 60} 740 L${x + 60} 740`} {...line} strokeWidth={5} />
      {leg(-1)}
      {leg(1)}
    </g>
  );
}

// Three eggs in a nest; `crack` 0–1 cracks them one by one, `open` lifts
// the tops off.
export function Nest({ x, crack = 0, open = 0, show = 1 }: { x: number; crack?: number; open?: number; show?: number }) {
  return (
    <g opacity={show}>
      {[-70, 0, 70].map((dx, i) => {
        const c = Math.max(0, Math.min(1, crack * 3 - i));
        const o = Math.max(0, Math.min(1, open * 3 - i));
        const ex = x + dx;
        const ey = GROUND - 64 - (i === 1 ? 10 : 0);
        return (
          <g key={i} opacity={1 - o}>
            <ellipse cx={ex} cy={ey} rx={36} ry={46} {...line} fill={R.cream} fillOpacity={0.85} transform={`rotate(${Math.sin(c * 20) * 6 * (1 - o)} ${ex} ${ey + 40})`} />
            {c > 0 ? <path d={`M${ex - 30} ${ey - 6} l12 -10 l12 12 l12 -12 l12 10 l12 -8`} fill="none" stroke={R.ink} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray={`${c} 1`} /> : null}
          </g>
        );
      })}
      <path d={`M${x - 140} ${GROUND - 10} C${x - 110} ${GROUND + 10} ${x + 110} ${GROUND + 10} ${x + 140} ${GROUND - 10} M${x - 130} ${GROUND - 24} C${x - 60} ${GROUND - 4} ${x + 60} ${GROUND - 4} ${x + 130} ${GROUND - 24}`} {...line} strokeWidth={3} />
    </g>
  );
}

// A small heart that rises and fades.
export function Heart({ x, y, t }: { x: number; y: number; t: number }) {
  if (t <= 0) return null;
  return (
    <path
      transform={`translate(${x} ${y - t * 120}) scale(${0.8 + t * 0.6})`}
      d="M0 22 C-22 8 -26 -4 -22 -12 C-18 -22 -4 -22 0 -10 C4 -22 18 -22 22 -12 C26 -4 22 8 0 22 Z"
      fill={R.gold}
      opacity={t < 0.8 ? 1 : (1 - t) * 5}
    />
  );
}
