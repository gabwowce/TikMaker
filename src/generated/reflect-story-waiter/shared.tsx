// The drawings of the waiter story: thin gold lines on the night, cream
// paper slips with ink. Shared so the same waiter, slips and head stay in the
// same place across the scenes that continue each other.
import type { CSSProperties, ReactNode } from "react";
import { R, SANS, useVideoFrame } from "../../video/brand/reflect";

const GLOW = "drop-shadow(0 0 10px rgba(230,201,148,0.45))";

// The waiter: tray with a steaming cup on the raised hand, a towel on the
// other arm. His head's centre is at (515, 730), his feet at y 1250.
export const WAITER = { x: 515, headY: 730 };
export function Waiter({ opacity = 1, blank = 0, dx = 0 }: { opacity?: number; blank?: number; dx?: number }) {
  const vf = useVideoFrame();
  const bob = Math.sin(vf / 22) * 3;
  const steam = (k: number) => 0.35 + 0.35 * Math.sin(vf / 10 + k);
  const s = { fill: "none", stroke: R.goldSoft, strokeWidth: 4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg
      width={440}
      height={640}
      viewBox="0 0 440 640"
      style={{ position: "absolute", left: WAITER.x - 200 + dx, top: WAITER.headY - 90 + bob - Math.abs(Math.sin(dx / 40)) * 10, opacity, filter: GLOW, overflow: "visible" }}
    >
      {/* legs */}
      <path d="M172 428 L166 582 M228 428 L234 582" {...s} />
      <ellipse cx={156} cy={590} rx={24} ry={9} {...s} />
      <ellipse cx={244} cy={590} rx={24} ry={9} {...s} />
      {/* body */}
      <path d="M150 176 C118 204 112 330 134 400 C150 444 250 444 266 400 C288 330 282 204 250 176 Z" {...s} fill={R.night} />
      <path d="M200 178 L178 166 L178 192 Z M200 178 L222 166 L222 192 Z" fill={R.gold} stroke={R.gold} strokeWidth={2} strokeLinejoin="round" />
      {[232, 274, 316].map((y) => (
        <circle key={y} cx={200} cy={y} r={3.5} fill={R.goldSoft} />
      ))}
      {/* arm with the towel */}
      <path d="M142 210 C106 262 100 320 112 360" {...s} />
      <path d="M98 332 L128 332 L124 396 L102 396 Z" fill={R.cream} fillOpacity={0.35} stroke={R.goldSoft} strokeWidth={3} strokeLinejoin="round" />
      {/* arm with the tray */}
      <path d="M258 210 C300 232 322 204 326 160" {...s} />
      <ellipse cx={334} cy={152} rx={74} ry={10} {...s} />
      <path d="M312 142 L316 112 L350 112 L354 142" {...s} />
      <path d="M352 118 q 16 5 1 18" {...s} strokeWidth={3} />
      <path d="M326 100 q -9 -14 2 -26 q 9 -12 0 -24" {...s} strokeWidth={3} opacity={steam(0)} />
      <path d="M342 98 q -9 -14 2 -26 q 9 -12 0 -24" {...s} strokeWidth={3} opacity={steam(2)} />
      {/* head */}
      <circle cx={200} cy={90} r={72} {...s} fill={R.night} />
      <path d="M130 84 C134 24 266 24 270 84 C238 60 162 60 130 84 Z" fill={R.goldSoft} fillOpacity={0.9} stroke={R.goldSoft} strokeWidth={3} />
      {/* happy (closed eyes, smile) → blank (dots, flat mouth, a question mark) */}
      <g opacity={1 - blank}>
        <path d="M166 100 q 11 -11 22 0 M212 100 q 11 -11 22 0" {...s} strokeWidth={3.5} />
        <path d="M182 124 q 18 14 36 0" {...s} strokeWidth={3.5} />
      </g>
      <g opacity={blank}>
        <circle cx={177} cy={98} r={6} fill={R.goldSoft} />
        <circle cx={223} cy={98} r={6} fill={R.goldSoft} />
        <path d="M186 128 L214 128" {...s} strokeWidth={3.5} />
        <text x={286} y={30 - blank * 10} fontFamily="Georgia, serif" fontSize={64} fill={R.goldSoft}>?</text>
      </g>
    </svg>
  );
}

export type Icon = "cup" | "cake" | "wine" | "bread" | "heart";
function IconDraw({ icon }: { icon: Icon }) {
  const s = { fill: "none", stroke: R.ink, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (icon) {
    case "cup":
      return <path d="M14 18 L18 46 L42 46 L46 18 Z M46 24 q 12 2 2 14 M8 52 L52 52" {...s} />;
    case "cake":
      return <path d="M8 46 L52 46 L52 30 L8 18 Z M8 30 L52 30 M30 12 L30 4" {...s} />;
    case "wine":
      return <path d="M16 6 L44 6 C46 26 38 34 30 34 C22 34 14 26 16 6 Z M30 34 L30 50 M20 52 L40 52" {...s} />;
    case "bread":
      return <path d="M6 40 C6 18 54 18 54 40 L54 48 L6 48 Z M20 26 L24 36 M32 24 L34 36 M44 26 L42 36" {...s} />;
    case "heart":
      return (
        <path
          d="M30 50 C8 36 4 24 8 16 C12 6 26 6 30 18 C34 6 48 6 52 16 C56 24 52 36 30 50 Z"
          fill={R.gold}
          fillOpacity={0.85}
          stroke={R.gold}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      );
  }
}

// A cream order slip, centred on (x, y). `stamp` 0–1 brings in the gold
// PAID stamp; `gone` 0–1 lifts it away into the dark.
export function Slip({
  x,
  y,
  width = 150,
  rot = 0,
  icon = "cup",
  no = 12,
  show = 1,
  stamp = 0,
  stampText = "PAID",
  gone = 0,
  style,
  children,
}: {
  x: number;
  y: number;
  width?: number;
  rot?: number;
  icon?: Icon;
  no?: number;
  show?: number;
  stamp?: number;
  stampText?: string;
  gone?: number;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const h = width * 1.26;
  const k = width / 150;
  const scale = (0.7 + 0.3 * show) * (1 + gone * 0.08);
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y - h / 2 - gone * 70,
        width,
        height: h,
        opacity: show * (1 - gone),
        filter: gone > 0 ? `blur(${gone * 10}px)` : undefined,
        transform: `rotate(${rot}deg) scale(${scale})`,
        background: `linear-gradient(170deg, ${R.cream}, ${R.creamDeep})`,
        borderRadius: 6 * k,
        boxShadow: "0 0 40px rgba(230,201,148,0.28), 0 10px 30px rgba(0,0,0,0.35)",
        ...style,
      }}
    >
      <div style={{ position: "absolute", left: 14 * k, top: 12 * k, fontFamily: SANS, fontSize: 15 * k, letterSpacing: 2 * k, color: R.inkSoft }}>
        No. {no}
      </div>
      <svg width={60 * k} height={60 * k} viewBox="0 0 60 60" style={{ position: "absolute", left: (width - 60 * k) / 2, top: 40 * k }}>
        <IconDraw icon={icon} />
      </svg>
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 18 * k,
            top: (118 + i * 22) * k,
            width: (i ? 70 : 110) * k,
            height: 5 * k,
            borderRadius: 3 * k,
            background: R.ink,
            opacity: 0.28,
          }}
        />
      ))}
      {stamp > 0 ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%,-50%) rotate(-14deg) scale(${1.6 - 0.6 * stamp})`,
            opacity: stamp,
            border: `${3 * k}px solid ${R.gold}`,
            borderRadius: 6 * k,
            padding: `${4 * k}px ${12 * k}px`,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 26 * k,
            letterSpacing: 4 * k,
            color: R.gold,
            background: "rgba(246,241,231,0.7)",
            whiteSpace: "nowrap",
          }}
        >
          {stampText}
        </div>
      ) : null}
      {children}
    </div>
  );
}

// The slips around the waiter's head (scenes 2 and 3).
export const SLIPS: { x: number; y: number; rot: number; icon: Icon; no: number }[] = [
  { x: 220, y: 600, rot: -9, icon: "cup", no: 4 },
  { x: 360, y: 495, rot: 6, icon: "wine", no: 7 },
  { x: 520, y: 465, rot: -3, icon: "cake", no: 12 },
  { x: 680, y: 505, rot: 8, icon: "cup", no: 9 },
  { x: 820, y: 610, rot: -6, icon: "bread", no: 15 },
];

// A head in profile, facing right (scenes 5 and 6). `draw` 0–1 draws it.
export const HEAD_PATH =
  "M200 650 L200 560 C120 520 90 430 100 340 C110 200 220 100 360 100 C500 100 590 200 585 330 C583 380 600 400 625 445 C635 465 620 475 600 478 L600 520 C600 545 585 555 560 555 L520 555 L520 650";
export const HEAD_DX = 153;
export const HEAD_DY = 200;
export const LOOP = { x: 490, y: 560, r: 150 };
export function Head({ draw = 1 }: { draw?: number }) {
  return (
    <svg width={1080} height={1000} style={{ position: "absolute", left: 0, top: 0, filter: GLOW }}>
      <path
        d={HEAD_PATH}
        transform={`translate(${HEAD_DX} ${HEAD_DY})`}
        fill="none"
        stroke={R.goldSoft}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={`${draw} 1`}
      />
    </svg>
  );
}

// The heart tab circling the loop in scenes 8 and 9 – one motion across the
// change: the angle is counted from scene 8's first frame on the video clock.
export const LOOP_FROM = 1101; // scene 8's startFrame (set from the project)
export function loopAngle(videoFrame: number, from: number) {
  const f = Math.max(0, videoFrame - from - 4);
  // gathers speed over the first second, then 4.2° a frame
  const ramp = Math.min(f, 30);
  return -90 + (ramp * ramp) / 60 * 4.2 + Math.max(0, f - 30) * 4.2;
}

const line = { fill: "none", stroke: R.goldSoft, strokeWidth: 4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

// The students' table, left of the waiter: three round heads behind a café
// table. `show` brings them in one by one, `coins` 0–1 drops three coins.
export function Cafe({ show = 1, coins = 0, look = 0 }: { show?: number; coins?: number; look?: number }) {
  const heads = [
    { x: 175, y: 1040 },
    { x: 265, y: 1015 },
    { x: 355, y: 1040 },
  ];
  return (
    <svg width={1080} height={1400} style={{ position: "absolute", left: 0, top: 0, filter: GLOW, overflow: "visible" }}>
      {heads.map((h, i) => {
        const t = Math.max(0, Math.min(1, show * 3 - i));
        return (
          <g key={i} opacity={t} transform={`translate(0 ${(1 - t) * 20})`}>
            <path d={`M${h.x - 40} ${h.y + 130} C${h.x - 40} ${h.y + 60} ${h.x + 40} ${h.y + 60} ${h.x + 40} ${h.y + 130}`} {...line} fill={R.night} />
            <circle cx={h.x} cy={h.y} r={34} {...line} fill={R.night} />
            <circle cx={h.x - 10 + look * 8} cy={h.y - 2} r={3.5} fill={R.goldSoft} />
            <circle cx={h.x + 10 + look * 8} cy={h.y - 2} r={3.5} fill={R.goldSoft} />
          </g>
        );
      })}
      <g opacity={Math.min(1, show * 2)}>
        <ellipse cx={265} cy={1150} rx={160} ry={22} {...line} fill={R.night} />
        <path d="M265 1172 L265 1290 M215 1295 L315 1295" {...line} />
        <path d="M200 1140 L204 1122 L224 1122 L228 1140 M300 1140 L304 1118 L326 1118 L330 1140" {...line} strokeWidth={3} />
      </g>
      {[0, 1, 2].map((i) => {
        const t = Math.max(0, Math.min(1, coins * 3 - i));
        const y = 1000 + t * 142;
        return t > 0 ? (
          <ellipse key={i} cx={240 + i * 26} cy={Math.min(y, 1142 - i * 4)} rx={14} ry={t >= 1 ? 5 : 14} fill={R.gold} stroke={R.goldSoft} strokeWidth={2} />
        ) : null;
      })}
    </svg>
  );
}

// A small notepad, crossed out on `cross` 0–1 – "writes nothing down".
export function Notepad({ x, y, show = 1, cross = 0 }: { x: number; y: number; show?: number; cross?: number }) {
  return (
    <svg width={140} height={160} style={{ position: "absolute", left: x - 70, top: y - 80, opacity: show, transform: `scale(${0.8 + 0.2 * show})`, filter: GLOW, overflow: "visible" }}>
      <rect x={20} y={20} width={100} height={124} rx={8} {...line} fill={R.night} />
      <path d="M40 56 L100 56 M40 80 L100 80 M40 104 L80 104" {...line} strokeWidth={3} opacity={0.6} />
      <path d={`M10 10 L${10 + 120 * cross} ${10 + 140 * cross}`} stroke={R.gold} strokeWidth={7} strokeLinecap="round" />
      <path d={`M130 10 L${130 - 120 * cross} ${10 + 140 * cross}`} stroke={R.gold} strokeWidth={7} strokeLinecap="round" opacity={cross > 0 ? 1 : 0} />
    </svg>
  );
}

// A gold tick that draws itself.
export function Tick({ x, y, t, size = 40 }: { x: number; y: number; t: number; size?: number }) {
  return t > 0 ? (
    <svg width={size * 2} height={size * 2} viewBox="0 0 80 80" style={{ position: "absolute", left: x - size, top: y - size, overflow: "visible", filter: "drop-shadow(0 0 8px rgba(209,160,79,0.8))" }}>
      <circle cx={40} cy={40} r={34} fill={R.gold} opacity={t} />
      <path d="M24 41 L35 52 L57 29" fill="none" stroke={R.night} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${t} 1`} />
    </svg>
  ) : null;
}

// A heartbeat-like line: `wild` 1 = jagged, 0 = calm and flat.
export function Pulse({ y, wild, show = 1, phase = 0 }: { y: number; wild: number; show?: number; phase?: number }) {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = 160 + i * 6;
    const a = Math.sin(i * 0.9 + phase) * 0.6 + Math.sin(i * 2.3 + phase * 1.7) * 0.4;
    pts.push(`${x},${y + a * 60 * wild * Math.sin((i / 120) * Math.PI)}`);
  }
  return (
    <svg width={1080} height={300} style={{ position: "absolute", left: 0, top: 0, opacity: show, overflow: "visible", filter: GLOW }}>
      <polyline points={pts.join(" ")} fill="none" stroke={R.goldSoft} strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
}
