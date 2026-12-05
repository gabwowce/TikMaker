import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Pulse } from "./shared";

export const description = "The same line calms into a slow gentle wave; on 'boring': 'steady = *boring?*'.";

export default function Scene6(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const calm = ease(frame, onWord(p, "calm", 6), 30);
  return (
    <Moment p={p} phrase="steady = *boring?*" on="boring" size={110} y={1050}>
      <Pulse wild={1 - calm} draw={1} />
    </Moment>
  );
}
