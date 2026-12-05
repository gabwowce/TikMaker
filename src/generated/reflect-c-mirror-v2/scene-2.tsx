import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Fan } from "./shared";

export const description = "On 'pull' the middle card lifts out of the fan, the others fall away; on 'don't': '*don't* look it up'.";

export default function Scene2(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const pulled = ease(frame, onWord(p, "pull", 4), 34);
  return (
    <Moment p={p} phrase="*don't* look it up yet" on="don't" size={100} y={1200} keepIn stay={<Fan pulled={pulled} enterAt={-40} />} />
  );
}
