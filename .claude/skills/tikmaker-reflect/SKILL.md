---
name: tikmaker-reflect
description: TikMaker visual style "reflect" – the look of the Reflect app (tarot as a mirror): candle-lit midnight indigo or warm cream, the real Rider–Waite cards and the app's gold-lined card back, one quiet Cormorant Garamond line at a time with one italic gold phrase, slow intimate motion, text-led (no voiceover). Use with tikmaker-scene (the scene file contract) and the official Remotion skill.
---

# TikMaker style: reflect

This skill is the LOOK of the Reflect channel (workspace `reflect`). How a
scene file is written (zone, slots, sound, technical) is in
`.claude/skills/tikmaker-scene/SKILL.md`; this style replaces that skill's
brand kit with its own: **`src/video/brand/reflect.tsx`** (import from
`../../video/brand/reflect`). Read it – every piece below is in it.

**Look at the example frames first** – they ARE the style:
`.claude/skills/tikmaker-reflect/references/*.png` (frames of the three test
videos, A breakup, B pattern, C card as a mirror) and their code in
`src/generated/reflect-a-breakup/`, `reflect-b-pattern/`, `reflect-c-mirror/`.
Your frames are judged against them.

## What it is

The videos lead to Reflect, a tarot app that does not predict anything: you
draw a card and it asks you something about yourself. So the video feels
like the app – a quiet room at night, a candle, one card, one honest
question. Calm is the hook: it stands out in a loud feed.

## Text-led, no voiceover

Reflect videos have **no voiceover and no captions** (the creator adds a
trending sound in TikTok). The scene draws its own words – this is the one
style where you do: the on-screen line IS the content.
- One beat per scene: an optional eyebrow or numeral, then 1–3 short lines.
  ≤ 12 words on screen per scene; split a longer thought into two scenes
  (`…or who *you* were when he was around?` continues `Do you miss *him…*`).
- **The hook is readable on frame 0** (start its `Line` at a negative `at`,
  gap 2) – TikTok shows the first frame as the cover and people decide in
  half a second.
- Scene length = reading time: ~2 words per second + 1 s to sit with it
  (2.2–5 s). Set `durationSeconds`; `words` is empty – time by frames from
  `durationInFrames`.
- Sentence case, never all caps. Second person ("you"), plain words, no
  mystic promises, no predictions.
- Mark the ONE key phrase of a line with `*asterisks*`: it is set in italic
  gold. One per line, at most two per scene.

## The pieces (all in `reflect.tsx`)

- `ReflectScene` – the frame of every scene: `Backdrop` (night or cream,
  one breathing candle glow, grain, vignette), `Dust` (motes of light),
  a slow push-in. Every scene starts with it (it also waits for the serif).
- `Beat` – a text scene in one line of code: `eyebrow` / `numeral`, `lines`
  (`{ text, size, rule }`), `ghost` (a card as the faint motif behind),
  `tone`. Most body scenes are a `Beat`.
- `Line` – one serif line rising word by word out of a blur. Sizes: hook
  104–116, body 88–104, a single word or the payoff 120–150, a lead-in
  line 80–92.
- `TarotCard id width flip reversed glow` – **the real Rider–Waite scan**
  (78 ids in `knowledge/workspaces/reflect/cards.json`: `getCard(id)` gives
  its name, keywords and its own reflection `questions`). `flip` 0→1 turns
  it over in 3D from the app's card back.
- `CardBack` – the app's back: midnight, three gold frames, a crescent moon
  and a pulsing star. Face-down cards, fans, a deck.
- `GhostCard` – the motif: a giant blurred card at ~5 % behind the text.
- `Eyebrow` (letter-spaced gold caps between ✧), `Numeral` (I, II, III in
  gold serif between rules), `Rule` (a thin gold line), `Wordmark`
  ("Reflect" + "Reflect. Ask. Listen.").
- Colours `R` (night, midnight, plum, lavender, gold, cream, ink, …), fonts
  `SERIF` (Cormorant Garamond – everything you read) and `SANS` (only the
  small letter-spaced labels). No other colours, no other fonts. Gold is
  the only accent.

## Composition

- One focal thing per scene: a line, or a card, or a card and its line.
  Everything centred on x = 515 inside x 130–900 (TikTok's buttons cover
  the right side). Lines 770 px wide.
- Text block centred around y 650–760; a card above its line (card top
  ≥ 260, the line under it, nothing below y 1340 – TikTok's description
  covers the bottom).
- A card on its own: 440–520 px wide; a card with its question: 260–300 px
  wide on top; three in a row: 220–250 px.
- Lots of empty dark space. Never fill the frame.

## Light and colour

- Most scenes are **night**: midnight indigo with one warm candle glow
  behind the focal thing (`glowY` = its y).
- **One cream scene per video** – the payoff (the line she will remember),
  in ink with the key phrase in deep gold. Come in with `flash`.
- The real card scan is the only saturated colour. Do not tint it.

## Motion (30 fps) – slow, never jumpy

- Words rise out of a blur (`Line`), 4 frames apart; lines follow each
  other when the one before has landed (`Beat` does it).
- A card turns over in ~26 frames (`ease`), then floats (`sin(frame/14)*6`).
- Glow breathes, dust drifts, the scene pushes in 1.00 → 1.04: nothing is
  ever frozen, nothing ever pops or bounces. No springs with overshoot, no
  shakes, no fast zooms – except one slow push into a detail of a card (the
  two standing cups of the Five of Cups) when the line is about it.
- Transitions: `dissolve` between beats, `flash` into the cream scene,
  `zoomThrough` into a card detail; never `push`/`slide`/`cut`.

## The shape of a video (25–32 s, 7–8 scenes)

1. Hook on frame 0 (+ a card back or a fan of backs, so the card is there
   from the start).
2. 3–5 beats, one thought each (questions numbered I, II, III; or a
   pattern named in short steps).
3. The payoff on cream.
4. The card: "the card for this" – a real card turns over, its name.
5. Its question (from `cards.json`, the card's own words) + the
   `Wordmark`. Never prices or "download".

The three directions: **A** breakup – questions for the night you want to
text him (cards: Eight of Cups, Three of Swords, The Moon, Five of Cups);
**B** understanding yourself – one pattern, plainly (The Devil, Two of
Swords, The Lovers, The Hermit); **C** the card as a mirror – pull, turn,
it asks you (any card; `CARD` in the video's `shared.tsx` makes a series).

## Sound

Few and soft: `paper-slide` on a card turning, `bloom` on the payoff or the
card's reveal, `soft-whoosh` on a card lifting. 0–1 per scene, most scenes
none – the trending sound carries the video.

## Do not

- No predictions, no "he will…", no zodiac, no "the universe".
- No drawn tarot cards – only the real scans and the app's back.
- No neon, no bright colours, no glass cards, no logos, no dock, no emoji.
- No all caps lines, no Tanker or Clash, no more than ~12 words a scene.
