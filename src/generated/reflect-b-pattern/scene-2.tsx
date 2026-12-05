import { Beat } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "One line alone on midnight: 'It's not bad luck.'";

export default function Scene2({ durationInFrames }: CodeSceneProps) {
  return <Beat durationInFrames={durationInFrames} ghost="back" lines={[{ text: "It's not *bad luck.*", size: 128 }]} />;
}
