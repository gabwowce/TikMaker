import { useCurrentFrame } from "remotion";
import { ease, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Boots, Goose, Ground, Heart, Stage } from "./shared";

export const description = "Grown geese: two together on the left; on 'ignored' the third turns its back on them toward the boots on the right; on 'courted' hearts rise from it: 'courted *humans*'.";

export default function Scene5(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const grown = ease(frame, 2, 18);
  const turn = ease(frame, onWord(p, "ignored", 40) - 4, 12);
  const court = onWord(p, "courted", 70);
  return (
    <Moment p={p} phrase="courted *humans* instead" on="courted" size={100} y={330}>
      <Stage>
        <Ground />
        <Goose x={190} face={1} show={grown} />
        <Goose x={340} face={-1} show={grown} />
        <Goose x={560} face={-1 + 2 * turn} show={grown} neck={turn} />
        <Boots x={830} />
        {[0, 1, 2].map((i) => (
          <Heart key={i} x={660 + i * 24} y={960} t={Math.max(0, Math.min(1, (frame - court - i * 10) / 40))} />
        ))}
      </Stage>
    </Moment>
  );
}
