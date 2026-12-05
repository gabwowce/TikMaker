import { Moment } from "../../video/brand/reflect";
import type { CodeSceneProps } from "../../video/code/types";

export const description = "Numeral III; on 'exactly': '*exactly* as he was?'";

export default function Scene6(p: CodeSceneProps) {
  return <Moment p={p} numeral="III" phrase="*exactly* as he was?" on="exactly" size={120} ghost="three-of-swords" />;
}
