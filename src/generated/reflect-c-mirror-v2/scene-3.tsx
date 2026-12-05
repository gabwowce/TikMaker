import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { BigCard } from "./shared";

export const description = "On 'look' the card turns over – the real Five of Cups; on 'first': 'what do you see *first?*'";

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const flip = ease(frame, onWord(p, "look", 4) - 4, 26);
  return <Moment p={p} phrase="what do you see *first?*" on="notice" size={92} y={1270} keepOut stay={<BigCard flip={flip} />} />;
}
