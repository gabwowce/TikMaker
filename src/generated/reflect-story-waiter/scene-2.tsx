import { useCurrentFrame } from "remotion";
import { ease, Eyebrow, Moment, onWord } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Cafe, Waiter } from "./shared";

export const description = "'Berlin, 1920s'; the line-drawn waiter walks in from the right; on 'students' three students appear one by one at a café table on the left.";

export default function Scene2(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const walk = ease(frame, 2, 40);
  const students = ease(frame, onWord(p, "students", 40) - 6, 24);
  return (
    <Moment
      p={p}
      stay={
        <>
          <Cafe show={students} />
          <Waiter dx={(1 - walk) * 420} />
        </>
      }
    >
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Berlin, 1920s" at={4} />
      </div>
    </Moment>
  );
}
