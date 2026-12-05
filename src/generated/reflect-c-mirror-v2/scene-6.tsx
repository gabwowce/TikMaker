import { Line, Moment, onWord, Rule } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Cream: 'what you see first' – a gold rule – 'is *where you are*'.";

export default function Scene6(p: CodeSceneProps) {
  const second = onWord(p, "usually", 40);
  return (
    <Moment p={p} tone="cream">
      <div style={{ position: "absolute", left: 130, top: 700, width: 770, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <Line text="what you see first" at={onWord(p, "what", 6)} gap={3} size={86} tone="cream" width={770} />
        <Rule at={second - 6} width={240} />
        <Line text="is *where you are*" at={second} gap={3} size={124} tone="cream" width={770} />
      </div>
    </Moment>
  );
}
