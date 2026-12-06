import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord, R, SANS } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Tick } from "./shared";

export const description = "'Bluma Zeigarnik · 1927'; on 'experiment' six task cards appear – three finished (ticked), three interrupted (half done); on 'stayed' they drop into two bars; on 'twice' the unfinished bar grows to double with '2×'; '*twice* as well'.";

function Bar({ x, h, label, lit, mult }: { x: number; h: number; label: string; lit: boolean; mult?: string }) {
  const base = 1020;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x - 70,
          top: base - h,
          width: 140,
          height: h,
          borderRadius: "10px 10px 0 0",
          border: `3px solid ${lit ? R.goldSoft : "rgba(230,201,148,0.35)"}`,
          borderBottom: "none",
          background: lit ? "linear-gradient(180deg, rgba(209,160,79,0.45), rgba(209,160,79,0.08))" : "rgba(230,201,148,0.05)",
          boxShadow: lit ? "0 0 40px rgba(209,160,79,0.35)" : undefined,
        }}
      />
      {mult ? (
        <div style={{ position: "absolute", left: x - 100, top: base - h - 70, width: 200, textAlign: "center", fontFamily: SANS, fontSize: 44, fontWeight: 600, color: lit ? R.goldSoft : R.textSoft }}>{mult}</div>
      ) : null}
      <div style={{ position: "absolute", left: x - 150, top: base + 22, width: 300, textAlign: "center", fontFamily: SANS, fontSize: 28, letterSpacing: 5, color: lit ? R.goldSoft : R.textSoft }}>
        {label}
      </div>
    </>
  );
}

export default function Scene6(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const exp = onWord(p, "experiment", 30);
  const stayed = onWord(p, "stayed", exp + 30);
  const cards = ease(frame, exp - 4, 14);
  const drop = ease(frame, stayed - 4, 18);
  const grow = ease(frame, stayed + 6, 20);
  const twice = ease(frame, onWord(p, "twice", stayed + 30) - 4, 22);
  return (
    <Moment p={p} phrase="*twice* as well" on="twice" size={116} y={1190}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Bluma Zeigarnik · 1927" at={onWord(p, "bluma", 10)} />
      </div>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const done = i % 2 === 0;
        const t = Math.max(0, Math.min(1, cards * 6 - i));
        const tx = done ? 380 : 650;
        const x = 200 + i * 126;
        const cx = x + (tx - x) * drop;
        const cy = 520 + drop * 380;
        return (
          <div key={i} style={{ position: "absolute", left: cx - 45, top: cy - 55, width: 90, height: 110, borderRadius: 8, border: `3px solid ${R.goldSoft}`, opacity: t * (1 - drop), transform: `scale(${0.7 + 0.3 * t})` }}>
            <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: done ? "100%" : "45%", background: "rgba(209,160,79,0.35)" }} />
            {done ? <Tick x={45} y={55} t={t} size={20} /> : null}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 250, top: 1020, width: 530, height: 3, background: "rgba(230,201,148,0.3)" }} />
      <Bar x={380} h={210 * grow} label="finished" lit={false} mult={twice > 0.5 ? "1×" : undefined} />
      <Bar x={650} h={210 * grow + 210 * twice} label="unfinished" lit mult={twice > 0.5 ? "2×" : undefined} />
    </Moment>
  );
}
