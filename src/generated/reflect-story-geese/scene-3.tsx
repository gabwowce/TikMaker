import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Boots, Goose, Gosling, Ground, Nest, Stage } from "./shared";

export const description = "On 'hatch' the eggs crack one by one and goslings pop out; on 'mother' a faint mother goose appears far right, then fades; on 'him' the goslings turn to the boots and hop: 'not mom. *him.*'";

export default function Scene3(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const hatch = onWord(p, "hatch", 10);
  const crack = ease(frame, hatch - 4, 24);
  const open = ease(frame, hatch + 18, 20);
  const mother = onWord(p, "mother", hatch + 50);
  const him = onWord(p, "him", mother + 30);
  const mom = ease(frame, mother - 6, 12) * (1 - ease(frame, him - 4, 14));
  const turn = ease(frame, him - 4, 10);
  return (
    <Moment
      p={p}
      phrase="not mom. *him.*"
      on="him"
      size={112}
      y={330}
      keepIn
      stay={
        <Stage>
          <Ground />
          <Nest x={620} crack={crack} open={open} />
          <Boots x={300} />
          <Goose x={930} s={0.7} face={-1} show={mom * 0.35} />
          {[550, 620, 690].map((x, i) => {
            const t = Math.max(0, Math.min(1, open * 3 - i));
            const hop = turn > 0 ? Math.abs(Math.sin((frame - him) / 4 + i)) * 18 * turn : 0;
            return <Gosling key={i} x={x} y={1150 - 20} face={1 - 2 * turn} show={t} hop={hop} />;
          })}
        </Stage>
      }
    />
  );
}
