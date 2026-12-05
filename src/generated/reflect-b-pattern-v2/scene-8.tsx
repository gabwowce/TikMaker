import { Moment } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream, the question alone and big: 'who does this person *remind me of?*'";

export default function Scene8(p: CodeSceneProps) {
  return <Moment p={p} tone="cream" phrase="who does this person *remind me of?*" at={2} size={116} y={720} lightIn={false} />;
}
