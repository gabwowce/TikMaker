import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import { Pulse } from "./shared";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "A gold pulse line jumping wildly up and down, drawn left to right; on 'chemistry': 'hot & cold = *chemistry*'.";

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const draw = ease(frame, onWord(p, "hot", 20) - 10, 30);
  return (
    <Moment p={p} phrase="hot & cold = *chemistry*" on="chemistry" size={96} y={1050}>
      <Pulse wild={1} draw={draw} />
    </Moment>
  );
}
