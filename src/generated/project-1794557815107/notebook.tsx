import type { CSSProperties } from "react";
import { random } from "remotion";
import { useBrand } from "../../video/brand/kit";
import { LIGHT_TEXT } from "./shared";

// A paper order notebook (no photo of one could be fetched): cream page,
// spiral rings, a heading, and rows of handwriting that draw themselves.
// rowProgress(i) 0..1 = how much of row i has been written.

const INK = "#1f3a8a";

// A cursive-looking scribble: little loops grouped into "words".
function scribble(seed: number, width: number) {
  let d = "";
  let x = 0;
  let w = 0;
  while (x < width - 30) {
    const len = 50 + random(`${seed}-w${w}`) * 70;
    const end = Math.min(width, x + len);
    d += `M ${x} 26 `;
    let k = 0;
    while (x < end) {
      const up = 6 + random(`${seed}-${w}-${k}`) * 16;
      const step = 11 + random(`${seed}-s${w}-${k}`) * 6;
      d += `C ${x + step * 0.2} ${26 - up}, ${x + step * 0.8} ${26 - up}, ${x + step * 0.55} 26 S ${x + step} 32, ${x + step} 26 `;
      x += step;
      k++;
    }
    x += 22;
    w++;
  }
  return d;
}

export function Notebook({
  left,
  top,
  width,
  height,
  heading,
  rows,
  rowProgress,
  style,
}: {
  left: number;
  top: number;
  width: number;
  height: number;
  heading: string;
  rows: number;
  rowProgress: (i: number) => number;
  style?: CSSProperties;
}) {
  const c = useBrand();
  const rowH = 62;
  const rowW = 400;
  const firstRow = 150;
  // the row being written now – the pen sits at its tip
  let active = -1;
  for (let i = 0; i < rows; i++) {
    const p = rowProgress(i);
    if (p > 0 && p < 1) active = i;
  }
  const pen = active >= 0 ? { x: 92 + rowW * rowProgress(active), y: firstRow + active * rowH } : null;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height,
        borderRadius: 34,
        background: "linear-gradient(170deg, #fbf6ea 0%, #f3ead4 100%)",
        boxShadow: "0 8px 16px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.5)",
        ...style,
      }}
    >
      {/* spiral rings */}
      <div style={{ position: "absolute", left: 60, right: 60, top: -18, display: "flex", justifyContent: "space-between" }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} style={{ width: 18, height: 44, borderRadius: 9, background: "linear-gradient(90deg,#9aa0ab,#e5e7eb,#9aa0ab)", boxShadow: "0 3px 6px rgba(0,0,0,0.3)" }} />
        ))}
      </div>
      {/* margin line */}
      <div style={{ position: "absolute", left: 70, top: 0, bottom: 0, width: 3, background: "rgba(225,29,116,0.3)" }} />
      <div style={{ position: "absolute", left: 92, top: 50, fontFamily: c.fontUi, fontWeight: 800, fontSize: 50, color: LIGHT_TEXT, letterSpacing: -1 }}>
        {heading}
      </div>
      {/* ruled lines + handwriting */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: firstRow + i * rowH, height: rowH, borderBottom: "2px solid rgba(59,130,246,0.22)" }}>
          <svg width={rowW + 20} height={rowH} style={{ position: "absolute", left: 92, top: 4 }}>
            <path
              d={scribble(i + 3, rowW)}
              fill="none"
              stroke={INK}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={`${rowProgress(i)} 1`}
            />
          </svg>
        </div>
      ))}
      {pen ? (
        <svg width={120} height={120} viewBox="0 0 120 120" style={{ position: "absolute", left: pen.x - 6, top: pen.y - 92 }}>
          <g transform="rotate(35 10 110)">
            <rect x="2" y="0" width="16" height="96" rx="4" fill="#ff7024" />
            <rect x="2" y="70" width="16" height="12" fill="#1b1d22" />
            <path d="M2 96 L10 116 L18 96 Z" fill="#f3d9b1" />
            <path d="M7 108 L10 116 L13 108 Z" fill="#1b1d22" />
          </g>
        </svg>
      ) : null}
    </div>
  );
}
