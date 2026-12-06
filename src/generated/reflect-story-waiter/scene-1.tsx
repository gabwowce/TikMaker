import { useCurrentFrame } from "remotion";
import { ease, Line, Moment, onWord, R, SANS } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Hook alone on frame 0: 'why can't you *stop thinking about him?*'; on 'months': 'even months later?' and a little calendar flips month after month.";

const MONTHS = ["MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP"];

export default function Scene1(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const m = onWord(p, "months", 50);
  const cal = ease(frame, m - 4, 12);
  const i = Math.max(0, Math.min(MONTHS.length - 1, Math.floor((frame - m) / 5)));
  return (
    <Moment p={p} phrase="why can't you *stop thinking about him?*" at={-30} enter={false} size={116} y={700}>
      <div style={{ position: "absolute", left: 130, top: 940, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="even *months* later?" at={m} gap={3} size={72} width={770} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 515 - 80,
          top: 1110,
          width: 160,
          height: 170,
          borderRadius: 14,
          border: `3px solid ${R.goldSoft}`,
          opacity: cal,
          transform: `translateY(${(1 - cal) * 20}px)`,
          boxShadow: "0 0 30px rgba(209,160,79,0.3)",
          overflow: "hidden",
        }}
      >
        <div style={{ height: 46, background: R.gold, opacity: 0.85 }} />
        <div style={{ textAlign: "center", fontFamily: SANS, fontSize: 44, letterSpacing: 4, color: R.text, marginTop: 30 }}>{MONTHS[i]}</div>
      </div>
    </Moment>
  );
}
