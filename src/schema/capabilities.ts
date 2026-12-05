import { z } from "zod";

// Everything TikMaker can render, in one place. The editor, the knowledge base
// and the agent choose only from these lists. What we SAW in the analysed videos
// is a different list: src/knowledge/analysisVocabulary.ts.

// A scene background is one of two things (scene.ts → sceneBackgroundSchema):
// 1) a ready-made one, by name: backgroundIdSchema
// 2) your own ("custom"): a fill of one of backgroundFillKindSchema,
//    optionally with a grid (backgroundGridSchema) on top
export const backgroundIdSchema = z.enum([
  "solid-dark",
  "soft-grid",
  "orange-glow",
  "perspective-data-grid",
  "floating-glass-layers",
  "dot-grid",
  "spotlight",
  "stage",
]);

export const backgroundGridSchema = z.enum(["none", "lines", "dots"]);
export const backgroundFillKindSchema = z.enum([
  "solid",
  "gradient",
  "image",
  "video",
]);
export const entrancePresetSchema = z.enum([
  "none",
  "fade",
  "slideUp",
  "slideDown",
  "slideLeft",
  "slideRight",
  "scaleIn",
  "pop",
  "zoomSettleRight",
  "zoomSettleLeft",
  "zoomSettleTop",
  "zoomSettleBottom",
  "zoomIn",
  "blurIn",
  "spinIn",
  "flipIn",
  "bounceIn",
  "dropIn",
  "rollIn",
]);
export const exitPresetSchema = z.enum([
  "none",
  "fade",
  "slideUp",
  "slideDown",
  "slideLeft",
  "slideRight",
  "scaleOut",
  "burstOut",
  "zoomOut",
  "blurOut",
  "spinOut",
  "flipOut",
  "dropOut",
  "rollOut",
]);
export const kenBurnsPresetSchema = z.enum([
  "zoomIn",
  "zoomOut",
  "panLeft",
  "panRight",
  "panUp",
  "panDown",
  "float",
  "rotateCW",
  "rotateCCW",
]);
export const visualEffectSchema = z.enum(["shadow", "glow", "outline"]);
export const layoutIdSchema = z.enum([
  "visual-hero",
  "visual-top",
  "visual-bottom",
  "icon-corner-tr",
  "icon-corner-tl",
  "icon-corner-br",
  "icon-corner-bl",
  "text-only",
]);
export const transitionPresetSchema = z.enum([
  "cut",
  "push",
  "slideLeft",
  "slideRight",
  "slideUp",
  "slideDown",
  // spatial: the next scene comes through depth instead of across the frame
  "zoomThrough",
  "fromDepth",
  "flip",
  // soft: the scenes dissolve through a blur; a burst of light between them
  "dissolve",
  "flash",
  // seamless: the new scene slowly fills in over the old one, which stays as
  // it is – no blur, no move; for scenes on one shared background
  "blend",
]);
export const richTextSizeSchema = z.enum([
  "hero",
  "headline",
  "title",
  "bodyLarge",
  "body",
  "label",
]);
export const richTextFontSchema = z.enum([
  "tanker",
  "clash",
  "clashMedium",
  "clashSemibold",
  "clashBold",
  "panchangMedium",
  "panchangSemibold",
]);
export const textCaseSchema = z.enum(["upper", "lower", "none"]);
export const richTextSplitBySchema = z.enum(["word", "letter", "line"]);
export const highlightStyleSchema = z.enum(["pill", "color", "bold"]);
export const sceneTypeSchema = z.enum([
  "hook-centered",
  "hook-visual",
  "visual-explainer",
  "screen-demo",
  "takeaway",
  "comparison",
  "steps",
  // A scene whose picture is code written by the agent (src/generated/,
  // src/video/code/): the scene's `code` says which file and its fields.
  "code",
]);
// Where an element's centre may be, in % of the frame. Beyond 0–100 so text
// and visuals can sit off the frame and slide in or out with keyframes.
export const POSITION_MIN = -100;
export const POSITION_MAX = 200;
export const blockTypeSchema = z.enum(["text", "badge"]);
export const screenAspectSchema = z.enum([
  "16:9",
  "16:10",
  "4:3",
  "1:1",
  "9:16",
]);
// Where a talking head (B5) sits. Full-bleed: placed against the whole frame.
export const talkingHeadPlacementSchema = z.enum([
  "full",
  "top",
  "bottom",
  "circle-tl",
  "circle-tr",
  "circle-bl",
  "circle-br",
]);

// Every visual element TikMaker can put into a scene: the "type" field of a
// visual in visual.ts. Grouped like the folders in src/video/visuals/, so each
// group says what kind of element it is.
export const visualTypesByGroup = {
  assets: ["logo", "logo-flow", "prop", "image"], // logos, library pictures, own images
  media: ["recording", "talking-head"], // own video or screen recording, own face
  devices: ["browser", "screen", "phone"], // a frame around other content
  data: [
    "stat-counter",
    "checklist",
    "checkpoint",
    "pricing-card",
    "app-mockup",
    "progress",
  ],
  dev: ["keycap", "claude-cli", "terminal", "code-diff"],
  diagrams: [
    "flow",
    "node-group",
    "stack",
    "grid",
    "highlight",
    "line",
    "transform",
    "corner-props",
  ],
  custom: ["custom-scene"], // drawn for one video only (src/video/custom/)
} as const;
export const visualTypeSchema = z.enum(
  Object.values(visualTypesByGroup).flat() as [string, ...string[]],
);
