import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord, R } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Boots, Gosling, Ground, Stage } from "./shared";

export const description = "'imprinting'; a gosling at the boots; on 'home' a house outline draws itself around them both: 'feels like *home*'.";

export default function Scene6(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const home = ease(frame, onWord(p, "first", 40) - 4, 30);
  return (
    <Moment p={p} phrase="feels like *home*" on="home" size={116} y={380}>
      <div style={{ position: "absolute", left: 130, top: 230, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="imprinting" at={onWord(p, "imprinting", 10)} />
      </div>
      <Stage>
        <Ground />
        <Boots x={600} />
        <Gosling x={420} face={1} hop={Math.abs(Math.sin(frame / 5)) * 10} />
        <path
          d="M240 1150 L240 760 L520 560 L800 760 L800 1150"
          fill="none"
          stroke={R.gold}
          strokeWidth={5}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={`${home} 1`}
          style={{ filter: "drop-shadow(0 0 14px rgba(209,160,79,0.7))" }}
        />
      </Stage>
    </Moment>
  );
}
