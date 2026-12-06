import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Boots, Ground, Nest, Stage } from "./shared";

export const description = "'Austria, 1930s'; the ground draws itself; on 'Lorenz' a pair of boots walks in from the left and stops; on 'nest' a nest of three eggs appears.";

export function Scene2Stage({ walk, nest }: { walk: number; nest: number }) {
  return (
    <Stage>
      <Ground />
      <Nest x={620} show={nest} />
      <Boots x={-120 + 420 * walk} phase={walk * 12} walking={walk < 1 ? 1 : 0} />
    </Stage>
  );
}

export default function Scene2(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const walk = ease(frame, onWord(p, "konrad", 40) - 8, 40);
  const nest = ease(frame, onWord(p, "nest", 80) - 4, 14);
  return (
    <Moment p={p} stay={<Scene2Stage walk={walk} nest={nest} />}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Austria, 1930s" at={4} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 400, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Konrad Lorenz" at={onWord(p, "konrad", 40)} />
      </div>
    </Moment>
  );
}
