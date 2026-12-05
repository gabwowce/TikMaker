---
name: tikmaker-reflect
description: TikMaker visual style "reflect" – the look of the Reflect app (tarot as a mirror): candle-lit midnight indigo with one cream payoff, the real Rider–Waite cards and the app's gold-lined card back, a calm voice with only the key phrase on screen (Cormorant Garamond, one italic gold part), one continuous light so the cuts are not seen, soft synthesised sounds and an ambient bed. Use with tikmaker-scene (the scene file contract) and the official Remotion skill.
---

# TikMaker style: reflect

The look of the Reflect channel (workspace `reflect`). How a scene file is
written (slots, technical limits) is in `.claude/skills/tikmaker-scene/SKILL.md`;
this style has its own kit, **`src/video/brand/reflect.tsx`** (import from
`../../video/brand/reflect`). Read it – every piece below is in it.

**Look at the example frames first** – `references/*.jpg` – and the code of
the three videos in `src/generated/reflect-a-breakup-v2/`,
`reflect-b-pattern-v2/`, `reflect-c-mirror-v2/` (their scripts:
`knowledge/workspaces/reflect/videos/*.json`).

## What it is

The videos lead to Reflect, a tarot app that predicts nothing: you draw a
card and it asks you something about yourself. The video feels like the app –
a quiet room at night, one candle, one card, one honest question – and it
gives the viewer something real before Reflect is named.

## Script: value first

1. **Hook** (≤ 14 words, said and shown at once): the viewer's own situation.
2. **Insight**: why it happens, in plain words (an open loop, a learned
   pattern, where your attention is) – no diagnoses, no therapy-speak.
3. **Something to try**: questions (I, II, III), a journal line, a way of
   looking at a card. The viewer can do it tonight.
4. **Payoff** on cream – the one line she will remember.
5. **The card**: "In Reflect, this is the …" – a real card turns over, its
   own question from `cards.json` (word for word or shortened).
6. **Proof + CTA**: a real user's words (`QuoteCard`, only the quotes in the
   workspace facts) and the `Wordmark`; the voice says "Pull your card on
   Reflect." Never prices, never "download now".

35–55 s, 8–11 scenes, one sentence or two short ones per scene.

## Voice, and only the key phrase on screen

- The voice carries the thought (scripts/reflectVideo.ts voices every scene,
  times it by its voice and lays the sounds on words). Captions are OFF.
- The screen shows **only the key phrase** of the line, ≤ 5 words, appearing
  on the word it belongs to: `Moment` with `phrase` + `on="word"`, or
  `onWord(p, "word")` for your own timing. One *italic gold* part per phrase.
- The hook is readable on **frame 0** (`at={-30}`, `enter={false}`) – it is
  the TikTok cover.

## Seamless – one shot, one voice

The video must feel like one continuous shot with one continuous voice:
- **One take**: scripts/reflectVideo.ts voices the whole script in ONE
  ElevenLabs request and cuts it in the pauses between the lines; each scene
  plays its part of the same file, the parts touch – the voice never stops,
  never restarts, never loses a tail. (The agent's voice step does the same.)
- **Blend**: scenes are joined with the `blend` transition – the next scene
  fills in over the last (18 frames, no blur), which stays as it is. Never
  `cut`, `push`, `slide`, `dissolve` or `flash` between Reflect scenes.
- `ReflectScene` / `Moment` draw the backdrop, the candle glow, the dust and
  the camera's slow breath on the **video's clock** (`p.startFrame`) – the
  same at both sides of a change. Always pass `startFrame` (Moment does).
- The scene's things come in softly and do NOT fade at the end – the next
  scene covers them. Nothing ever blinks out to an empty background.
- What continues (the same card, row of cards, journal page) goes in `stay`
  in the same place in both scenes, `keepIn` on the second.

## The pieces

- `Moment` – a voiced scene: `phrase`, `on`, `numeral` / `eyebrow`, `ghost`
  (a faint card behind), `tone`, `stay`, children for the picture.
- `TarotCard id width flip glow` – **the real Rider–Waite scan**; `flip` 0→1
  turns it over from the app's back. `getCard(id)` → name, keywords,
  `questions`. Avoid cards with nudes as the big focal card (The Star, The
  Sun, The Lovers) – TikTok may restrict them; fine small or as a ghost.
- `CardBack`, fans and rows of backs (see the videos' `shared.tsx`).
- `Spot card x y` – candlelight on one detail of a card, the rest dimmed
  (fractions of the card) – "look here", synced to the word.
- `Journal text from at prompt` – a cream page that writes itself; `from`
  continues the same page in the next scene.
- `QuoteCard quote name` – a real user's words. `Wordmark`.
- Drawn symbols where a thought has no card: a gold loop that never closes, a
  pulse line wild → calm, a spark, a road of card backs fading – thin gold
  lines with a soft glow, nothing else.
- `FaceSlot` – the hook's optional `face` field (the creator's selfie clip);
  empty, the scene draws its card picture. Every hook scene has it.
- Colours `R`, fonts `SERIF` (all reading) and `SANS` (small labels only).
  Gold is the only accent.

## Composition

One focal thing per scene, centred on x = 515 inside x 130–900. Phrase lines
770 px wide; a card above its phrase (card top ≥ 260, nothing below y 1340).
A card alone 420–520 px wide; with its question 260–300 px on top.
Lots of empty dark space.

## Motion – slow, never jumpy

Words rise out of a blur 3 frames apart; a card turns in ~24 frames, then
floats; light glides; glow breathes; dust drifts. No springs with overshoot,
no shakes, no fast zooms.

## Sound (sfx/reflect-*.wav, made by scripts/reflectSounds.py)

- `reflect-bowl` – a soft singing bowl: the hook's first frame (`"^"`), the CTA.
- `reflect-bell` – a soft bell: a numeral (one, two, three), a key word.
- `reflect-card` – a card turning over.
- `reflect-air` – a breath of air: a card lifting.
- `reflect-shimmer` – the payoff's key word, a reveal.
- `reflect-ambient` – the bed under the whole video (the script sets it; it
  ducks under the voice).
0–1 per scene; most scenes none.

## Do not

- No predictions, no "he will…", no zodiac, no "the universe".
- No invented quotes, users or results; no AI person "recommending" Reflect.
- No drawn tarot cards – only the real scans and the app's back.
- No neon, no glass cards, no logos, no emoji, no all caps lines.
- No full sentences on screen – the voice says them.
