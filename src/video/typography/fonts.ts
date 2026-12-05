import { assetUrl } from "../../utils/assetUrl";
import { fontFamilies } from "./tokens";
const fontFiles: Record<
  string,
  {
    file: string;
    weight: string;
    italic?: boolean;
  }[]
> = {
  [fontFamilies.clashBold]: [{ file: "ClashDisplay-Bold.woff2", weight: "700" }],
  [fontFamilies.clashSemibold]: [{
    file: "ClashDisplay-Semibold.woff2",
    weight: "600",
  }],
  [fontFamilies.clashMedium]: [{
    file: "ClashDisplay-Medium.woff2",
    weight: "500",
  }],
  [fontFamilies.panchangSemibold]: [{
    file: "Panchang-Semibold.woff2",
    weight: "600",
  }],
  [fontFamilies.panchangMedium]: [{
    file: "Panchang-Medium.woff2",
    weight: "500",
  }],
  [fontFamilies.tanker]: [{ file: "Tanker-Regular.otf", weight: "400" }],
  [fontFamilies.cormorant]: [
    { file: "CormorantGaramond-Variable.ttf", weight: "300 700" },
    { file: "CormorantGaramond-Italic-Variable.ttf", weight: "300 700", italic: true },
  ],
};
let injected = false;
export function ensureFontsLoaded() {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const style = document.createElement("style");
  style.textContent = Object.entries(fontFiles)
    .flatMap(([family, faces]) => faces.map(({ file, weight, italic }) => [family, file, weight, italic] as const))
    .map(
      ([family, file, weight, italic]) => `
        @font-face {
          font-family: "${family}";
          src: url("${assetUrl(`/fonts/${file}`)}") format("${file.endsWith(".otf") ? "opentype" : file.endsWith(".ttf") ? "truetype" : "woff2"}");
          font-weight: ${weight};
          font-style: ${italic ? "italic" : "normal"};
          font-display: block;
        }
      `,
    )
    .join("\n");
  document.head.appendChild(style);
}
