---
name: tikmaker-scene
description: How to write a TikMaker code scene (src/generated/<project>/scene-N.tsx) – the picture zone, the brand kit, the file contract (component, photo/recording slots, description), sound cues and the technical limits. Shared by every TikMaker visual style (tikmaker-explainer = clear, tikmaker-depth = depth, tikmaker-reflect = reflect).
---

# A TikMaker code scene

Every scene of a video is a **code scene**: one file
`src/generated/<project>/scene-N.tsx` whose component draws that scene's
picture. The video around it is already there – the voice and the captions
(and a dark backdrop); the scene draws the picture. **How it looks is the
style skill's job** (the brief names which one); this skill is what every
style shares.

## The picture zone

- Stage "top" (default): the captions are drawn by the video at y 1130–1340.
  The picture zone is **x 130–900, y 250–1080** – the editor's "Safe zones →
  All platforms" box. TikTok, Reels and Shorts draw their own UI over the rest:
  a top bar over the first 250 px and a column of like/comment/share buttons
  down the right 180 px, so anything there – even a small step badge or the
  edge of a card – is covered on the phone. Centre the main object in that
  box (x ≈ 515). Nothing of yours below y 1090.
- Stage "full" (only for a full-screen recording): the picture may fill the
  frame; the captions sit at y 1400–1600 over it – keep that band calm.

## Spacing and real screens

- **Room between things.** Separate elements never touch: at least 40 px
  between a card and the dock, a pill, the headline or another card (and
  ≥ 24 px between chips in a row). Nothing overlaps another element unless
  the overlap is the point (a sticker on a card's corner, a cursor) – then
  at least a third of it sits inside, on purpose.
- **Highlights on real screens must hit the real thing.** Never draw an
  outline or a box where you guess a button is – it will be off. With a
  `tikmaker` still, ask for `"mark": ["Approve"]`: you get where it is as
  fractions of the still's width/height – put the cursor, a ripple or a
  glow exactly there. Without a mark: a soft round glow (radial gradient,
  no hard edge) behind the area, or zoom/crop the screen to it – never a
  sharp border.
- **A real screen is never redrawn.** If the self-review says a real screen
  has too much to read, crop it tighter (`"of"` a smaller card or button) or
  zoom into it, and dim the rest – do not replace it with a drawing.
- **Stills for what is still, recordings for what moves.** A screen that
  just sits there is a `still` (a sharp 2x PNG) that your code animates
  (a slow push-in, a cursor you draw, a crop moving); a recording only when
  the real movement is the point (typing, a list filling, scrolling).
  Recordings are 2x too, but an enlarged area is always sharper as a still.

## The brand kit (fixed – do not invent your own)

(The "reflect" style has its own kit, `src/video/brand/reflect.tsx`, and
draws its own words – see its skill. Everything below is for the others.)

Import from `src/video/brand/kit.tsx` (relative path from the scene file:
`../../video/brand/kit`):

- `useBrand()` → colours and fonts: `bg`, `text`, `textSoft`, `accent` (the
  ONLY accent colour), `border`; fonts `fontStrong` / `fontSemi` /
  `fontRegular` – **one family, use only these** (plus `fontUi` for text inside
  an app, `MONO` for code/terminals). No other fonts, no other colours except
  neutral white/grey at low opacity and black shadows.
- `CAPTION_TOP` (1130).
- `<PhotoSlot src find look width height />` – a real photo the creator adds
  ("cutout" or "card"); `src` comes from a `field.photo`, `find` is an exact
  description of the picture to find.
- `<RecordingSlot src record at width height />` – a real screen recording;
  `src` from a `field.recording`, `record` says exactly what to record (app,
  clicks, what appears, start/stop).
- `<Logo id size />` – a tool's logo from the library (ids:
  `src/registries/assets.generated.ts`).
- `asset(path)` – the URL of a file the agent fetched with
  `scripts/asset.ts` (it prints `/assets/agent/<folder>/<name>.png|svg|jpg|mp4`)
  for `<Img src={asset(...)}>` or `<OffthreadVideo src={asset(...)}>`.
- `field.photo` / `field.recording` – the slots for the creator's own files
  (below); `wordFrame(words, word, fallback)` – the frame a word is said on.

Never draw the spoken words as captions (the captions are there). Whether
you draw your own background is the style's choice: the "clear" style
leaves the video's backdrop as it is, the "depth" style paints its own.

## A scene file

```tsx
import { z } from "zod";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { field, PhotoSlot, useBrand, wordFrame } from "../../video/brand/kit";
import type { CodeSceneProps } from "../../video/code/types";

// One line: what the viewer sees (shown in the editor and to the reviewer).
export const description = "One chat window grows taller and taller; its fuel bar drains to red";

// Only the slots for the creator's own files – a scene without one has no schema.
export const schema = z.object({
  photo: field.photo("Burning dollar", "a dollar bill on fire, cut out"),
});
type Params = z.infer<typeof schema>;

export default function Scene3({ words, durationInFrames, params }: CodeSceneProps<Params>) {
  const frame = useCurrentFrame();
  const c = useBrand();
  const label = "/clear"; // texts and numbers are plain values in the code
  const drain = wordFrame(words, "everything", 30) - 3;
  // … one window (grey bars for the messages), one orange fuel bar
  return <AbsoluteFill>{/* the main object centred in x 130–900, y 250–1080 */}</AbsoluteFill>;
}
```

The contract:
- `export default` the component; it gets `index`, `durationInFrames`,
  `voiceover`, `words` (every spoken word: `text`, `frame`, `endFrame`, frames
  from the scene's start) and `params` (the slots' files).
- `export const schema` – ONLY when the scene has a slot for the creator's own
  file: `field.photo` / `field.recording`. The creator puts the file in from
  the editor. Texts, numbers and the words things happen on are plain values
  in the code – the creator changes them by writing to the agent, who rewrites
  the scene. Do not invent other editable fields.
- `export const description` – one sentence, what the picture shows.
- Self-contained: imports only `remotion`, `react`, `zod`, the brand kit
  (or, in the "reflect" style, `../../video/brand/reflect`),
  `../../video/code/types` and files in its own folder (`./shared`).

## Technical

- Remotion 4.0.290: `useCurrentFrame`, `useVideoConfig`, `interpolate` (clamp
  both sides), `spring`, `Easing`, `Sequence`, `AbsoluteFill`, `Img`,
  `random(seed)`. No newer APIs (`Interactive`, `Easing.spring`,
  `perceptual-scale`, `@remotion/effects`), no new packages, no CSS
  animations – the frame is the only clock.
- The frame inside a scene starts at 0 at the scene's start and ends at
  `durationInFrames - 1`.
- TypeScript strict: the project must still pass `npx tsc --noEmit -p .`.

## Sound

Each scene gets 0–2 sound effects on its key moments (the main move, the
payoff), named in your answer (`sounds`: the spoken word + the kind) – never
`<Audio>` in the code: the video lays them on the timeline from its library
so the creator can edit them. A calm scene has none.
