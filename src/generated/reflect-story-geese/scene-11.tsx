import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord, R, SANS, SERIF, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Slip } from "../reflect-story-waiter/shared";

export const description = "CTA: the one-page worksheet floats in; on 'comment' a comment box types 'pattern' with a blinking caret, a gold glow pulses on it; 'comment *“pattern”*'.";

export default function Scene11(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const sheet = ease(frame, onWord(p, "worksheet", 14) - 4, 18);
  const typeAt = onWord(p, "comment", 60);
  const box = ease(frame, typeAt - 8, 14);
  const word = "pattern";
  const typed = word.slice(0, Math.max(0, Math.min(word.length, Math.floor((frame - typeAt) / 3))));
  const caret = Math.floor(vf / 15) % 2 === 0;
  const pulse = 0.5 + 0.5 * Math.sin(vf / 10);
  // on "send" the worksheet flies down into the comment box, as a DM
  const send = ease(frame, onWord(p, "send", typeAt + 40), 22);
  return (
    <Moment p={p} phrase="comment *“pattern”*" on="comment" size={112} y={1200}>
      <div style={{ position: "absolute", left: 130, top: 270, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="free · one-page worksheet" at={2} />
      </div>
      <Slip x={515 + send * 200} y={560 + Math.sin(vf / 16) * 6 + send * 365} width={240 - send * 190} rot={-3 + send * 20} icon="heart" no={1} show={sheet * (1 - ease(frame, onWord(p, "send", typeAt + 40) + 16, 8))} stamp={sheet} stampText="MY PATTERN" />
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 870,
          width: 650,
          height: 110,
          borderRadius: 55,
          border: `2px solid rgba(230,201,148,${0.4 + 0.4 * pulse * box})`,
          background: R.midnight,
          boxShadow: `0 0 ${30 + 30 * pulse}px rgba(209,160,79,${0.25 * box})`,
          opacity: box,
          transform: `translateY(${(1 - box) * 20}px)`,
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "0 30px",
        }}
      >
        <div style={{ width: 56, height: 56, borderRadius: 28, border: `2px solid ${R.goldSoft}`, flexShrink: 0 }} />
        <div style={{ fontFamily: SERIF, fontSize: 56, color: R.text, fontStyle: "italic" }}>
          {typed || <span style={{ fontFamily: SANS, fontStyle: "normal", fontSize: 32, color: R.textSoft }}>Add comment…</span>}
          {typed && caret ? <span style={{ color: R.goldSoft }}>|</span> : null}
        </div>
      </div>
    </Moment>
  );
}
