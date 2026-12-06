import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord, R, SANS } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'Bluma Zeigarnik · 1927'; two bars rise – 'finished' and 'unfinished'; on 'twice' the unfinished one grows to double; '*twice* as well'.";

function Bar({ x, h, label, lit }: { x: number; h: number; label: string; lit: boolean }) {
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
      <div style={{ position: "absolute", left: x - 150, top: base + 22, width: 300, textAlign: "center", fontFamily: SANS, fontSize: 28, letterSpacing: 5, color: lit ? R.goldSoft : R.textSoft }}>
        {label}
      </div>
    </>
  );
}

export default function Scene6(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const grow = ease(frame, onWord(p, "experiment", 30), 24);
  const twice = ease(frame, onWord(p, "twice", 90) - 4, 26);
  return (
    <Moment p={p} phrase="*twice* as well" on="twice" size={116} y={1190}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Bluma Zeigarnik · 1927" at={onWord(p, "bluma", 10)} />
      </div>
      <div style={{ position: "absolute", left: 250, top: 1020, width: 530, height: 3, background: "rgba(230,201,148,0.3)" }} />
      <Bar x={380} h={210 * grow} label="finished" lit={false} />
      <Bar x={650} h={210 * grow + 210 * twice} label="unfinished" lit />
    </Moment>
  );
}
