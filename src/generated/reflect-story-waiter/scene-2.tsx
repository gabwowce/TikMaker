import { Eyebrow, Moment } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { Waiter } from "./shared";

export const description = "'Berlin, 1920s'; the line-drawn waiter with his tray comes in.";

export default function Scene2(p: CodeSceneProps) {
  return (
    <Moment p={p} stay={<Waiter />}>
      <div style={{ position: "absolute", left: 130, top: 300, width: 770, display: "flex", justifyContent: "center" }}>
        <Eyebrow text="Berlin, 1920s" at={4} />
      </div>
    </Moment>
  );
}
