# Reflect – testiniai video (A / B / C)

Trys kryptys, po vieną video kiekvienai, tuo pačiu „reflect“ stiliumi
(Reflect spalvos, Cormorant Garamond, tikros Rider–Waite kortos, programos
kortos nugarėlė). Be įgarsinimo: tekstas ekrane, garsą (trending sound)
pridedi TikTok'e.

| | Kryptis | Hook (matosi nuo 0 kadro) | Korta | Trukmė |
|---|---|---|---|---|
| A | Išsiskyrimas | ask yourself this – if you can't stop *thinking about him* | Eight of Cups | 30 s |
| B | Savęs supratimas | Why you keep choosing *the wrong people* | The Devil ×3 | 28,8 s |
| C | Korta kaip veidrodis | Pull a card. *It's asking you something.* | Five of Cups | 24,6 s |

Failai:
- `a-breakup.json`, `b-pattern.json`, `c-mirror.json` – scenarijus: kiekvienos
  scenos tekstas, trukmė, perėjimas, garsai.
- `src/generated/reflect-*/scene-N.tsx` – scenų kodas (stilius:
  `src/video/brand/reflect.tsx`, skilas `.claude/skills/tikmaker-reflect`).
- `db/projects/reflect-*.json` – projektai, atsidaro TikMaker redaktoriuje.

Atnaujinti projektą po scenarijaus pakeitimo:

```bash
python3 knowledge/workspaces/reflect/test-videos/make-project.py knowledge/workspaces/reflect/test-videos/c-mirror.json
```

Surenderinti MP4:

```bash
npm run render:project -- db/projects/reflect-c-mirror.json out/reflect-c-mirror.mp4
```

## Kaip testuoti

1. Kelk visus tris tą pačią savaitę, panašiu laiku (vakare, 20–23 val. JAV
   laiku – auditorija žiūri naktį), su tuo pačiu tipu trending garso
   (ramus, melancholiškas).
2. Aprašymas trumpas, be nuorodos prašymo; 3–5 hashtag'ai pagal kryptį:
   A `#breakup #healing #situationship`, B `#selfawareness #attachmentstyle`,
   C `#tarot #pickacard #shadowwork`.
3. Po 48 val. lygink ne peržiūras, o **kiek žmonių liko ir kiek išsisaugojo**:
   - 2 s išlaikymas (ar hook'as veikia) ir vidutinis peržiūros laikas %;
   - išsaugojimai ir pasidalinimai / 1000 peržiūrų (ar klausimas „limpa“);
   - profilio paspaudimai (ar veda į Reflect).
4. Laimėjusiai krypčiai – 3–5 variantai (kitas hook'as, kita korta).
   C kryptis – serija: `src/generated/reflect-c-mirror/shared.tsx` pakeisk
   `CARD` (pvz. `the-moon`, `the-tower`, `two-of-swords`) ir klausimą
   4–5 scenose iš `knowledge/workspaces/reflect/cards.json`.
