import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord, R } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Boots, GROUND, Gosling, Stage } from "./shared";

export const description = "The boots walk, the goslings follow in a hopping line; grass slides past ('fields'); on 'water' the ground turns to waves and they bob: 'they *follow him* everywhere'.";

export default function Scene4(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const phase = frame / 4.5;
  const water = ease(frame, onWord(p, "water", 90) - 6, 18);
  const scroll = (frame * 7) % 180;
  return (
    <Moment p={p} phrase="they *follow him* everywhere" on="follow" size={100} y={330}>
      <Stage>
        {/* grass tufts sliding by, then waves */}
        {Array.from({ length: 8 }, (_, i) => {
          const x = 1000 - ((i * 180 + scroll) % 1260) + 60;
          return <path key={i} d={`M${x} ${GROUND} l8 -24 M${x + 14} ${GROUND} l0 -30 M${x + 28} ${GROUND} l-8 -22`} fill="none" stroke={R.goldSoft} strokeWidth={3} strokeLinecap="round" opacity={0.6 * (1 - water)} />;
        })}
        <path d={`M120 ${GROUND} L960 ${GROUND}`} stroke={R.goldSoft} strokeWidth={3} opacity={0.5 * (1 - water)} />
        {[0, 1, 2].map((k) => {
          let d = "";
          for (let x = 120; x <= 960; x += 10) d += `${x === 120 ? "M" : "L"}${x} ${GROUND - 30 + k * 30 + Math.sin(x / 40 + frame / 6 + k) * 8}`;
          return <path key={k} d={d} fill="none" stroke={R.goldSoft} strokeWidth={3} opacity={water * (0.7 - k * 0.2)} />;
        })}
        <g transform={`translate(0 ${water * -10})`}>
          <Boots x={740} phase={phase} walking={1 - water * 0.7} />
        </g>
        {[540, 400, 260].map((x, i) => {
          const bob = water * Math.sin(frame / 7 + i) * 8;
          const hop = (1 - water) * Math.abs(Math.sin(phase + i * 0.9)) * 26;
          return <Gosling key={i} x={x} y={GROUND - 4 - water * 14 + bob} s={0.9} hop={hop} />;
        })}
      </Stage>
    </Moment>
  );
}
