import { Line, Moment, onWord, R } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";
import { useCurrentFrame } from "remotion";
import { ease } from "../../video/brand/reflect";

export const description = "Two words with a gold equals sign between them: 'familiar = *safe*', 'safe' landing on its word; 'even when it hurts' under.";

export default function Scene4(p: CodeSceneProps) {
  const frame = useCurrentFrame();
  const eq = ease(frame, onWord(p, "feels", 20), 14);
  return (
    <Moment p={p} ghost="the-devil">
      <div style={{ position: "absolute", left: 130, top: 540, width: 770, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <Line text="familiar" at={onWord(p, "familiar", 10)} size={124} width={770} />
        <div style={{ fontFamily: "serif", fontSize: 90, color: R.gold, opacity: eq, transform: `scale(${0.6 + eq * 0.4})`, lineHeight: 1 }}>=</div>
        <Line text="*safe*" at={onWord(p, "safe", 40)} size={150} width={770} />
        <div style={{ height: 30 }} />
        <Line text="even when it hurts" at={onWord(p, "hurts", 70) - 6} size={70} color={R.textSoft} width={770} />
      </div>
    </Moment>
  );
}
