import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R, SANS, useVideoFrame } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Pulse } from "../reflect-story-waiter/shared";

export const description = "Two lines – 'calm' (flat) and 'unpredictable' (wild); on 'unpredictable' a heart drifts down to the wild line, and on 'chemistry' it glows there with a '?': 'feels like *chemistry*'.";

export default function Scene8(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const vf = useVideoFrame();
  const lines = ease(frame, 2, 16);
  const go = ease(frame, onWord(p, "unpredictable", 30) - 4, 30);
  const chem = ease(frame, onWord(p, "chemistry", 80) - 4, 14);
  const hy = 560 + go * 320;
  return (
    <Moment p={p} phrase="feels like *chemistry*" on="chemistry" size={110} y={1200}>
      <Pulse y={560} wild={0.08} phase={vf / 6} show={lines} />
      <Pulse y={880} wild={1} phase={vf / 2.5} show={lines} />
      <div style={{ position: "absolute", left: 160, top: 470, fontFamily: SANS, fontSize: 28, letterSpacing: 5, color: R.textSoft, opacity: lines }}>calm</div>
      <div style={{ position: "absolute", left: 160, top: 760, fontFamily: SANS, fontSize: 28, letterSpacing: 5, color: R.goldSoft, opacity: lines }}>unpredictable</div>
      <svg width={120} height={110} viewBox="-30 -28 60 56" style={{ position: "absolute", left: 515 - 60, top: hy - 160, overflow: "visible", filter: `drop-shadow(0 0 ${10 + 30 * chem}px ${R.gold})` }}>
        <path d="M0 22 C-22 8 -26 -4 -22 -12 C-18 -22 -4 -22 0 -10 C4 -22 18 -22 22 -12 C26 -4 22 8 0 22 Z" fill={R.gold} opacity={lines} />
      </svg>
      <div style={{ position: "absolute", left: 600, top: hy - 190, fontFamily: "Georgia, serif", fontSize: 70, color: R.goldSoft, opacity: chem }}>?</div>
    </Moment>
  );
}
