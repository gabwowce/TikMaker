import { Moment } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Hook alone on frame 0: 'the same kind of *wrong person*… again?'";

export default function Scene1(p: CodeSceneProps) {
  return <Moment p={p} phrase="the same kind of *wrong person*… again?" at={-30} enter={false} size={116} y={820} />;
}
