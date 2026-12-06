import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Journal, Moment, onWord } from "../../video/brand/reflect";
import { Tick } from "./shared";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "'write three lines' – a journal page writes: what happened / what I learned / what I'll do next time.";

export default function Scene11(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const words = ["happened", "learned", "next"];
  return (
    <Moment p={p}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="write three lines" at={2} />
      </div>
      <div style={{ position: "absolute", left: 515 - 350, top: 430 }}>
        <Journal prompt="my ending" text={"1. What happened.\n2. What I learned.\n3. What I'll do next time."} at={onWord(p, "what", 14)} speed={0.75} />
      </div>
      {words.map((w, i) => (
        <Tick key={w} x={790} y={548 + i * 80} t={ease(frame, onWord(p, w, 30 + i * 30) + 8, 10)} size={24} />
      ))}
    </Moment>
  );
}
