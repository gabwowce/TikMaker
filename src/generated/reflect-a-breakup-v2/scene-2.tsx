import { Moment } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Numeral I; on 'who': 'or who *you* were?'";

export default function Scene2(p: CodeSceneProps) {
  return <Moment p={p} numeral="I" phrase="or who *you* were?" on="who" size={120} ghost="the-moon" />;
}
