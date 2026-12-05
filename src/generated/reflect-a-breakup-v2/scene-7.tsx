import { Line, Moment, onWord, Rule } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream: 'you don't miss him.' then, on 'hoped', big: 'who you *hoped* he'd become'.";

export default function Scene7(p: CodeSceneProps) {
  const second = onWord(p, "hoped", 60) - 6;
  return (
    <Moment p={p} tone="cream">
      <div style={{ position: "absolute", left: 130, top: 700, width: 770, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <Line text="you don't miss him." at={onWord(p, "you", 20)} gap={3} size={80} tone="cream" width={770} />
        <Rule at={second - 6} width={240} />
        <Line text="you miss who you *hoped* he'd become" at={second} gap={3} size={112} tone="cream" width={770} />
      </div>
    </Moment>
  );
}
