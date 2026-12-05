import { useCurrentFrame } from "remotion";
import { ease, Line, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { ThreeCards } from "./shared";

export const description = "The same three cards turn over one by one – all three are The Devil; on 'pattern': 'a *pattern*'.";

export default function Scene2(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const flip = ease(frame, onWord(p, "pattern", 10) - 8, 34);
  return (
    <Moment p={p} keepIn stay={<ThreeCards flip={flip} enterAt={-40} />}>
      <div style={{ position: "absolute", left: 130, top: 360, width: 770, display: "flex", justifyContent: "center" }}>
        <Line text="it's a *pattern*" at={onWord(p, "pattern", 10)} gap={3} size={118} width={770} />
      </div>
    </Moment>
  );
}
