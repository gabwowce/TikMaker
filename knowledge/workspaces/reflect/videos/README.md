# Reflect video v2 – su balsu

| | Kryptis | Trukmė | Scenarijus | Scenos |
|---|---|---|---|---|
| A | Išsiskyrimas: 3 klausimai, „open loop“, pratimas užrašuose, Eight of Cups, Ieva | ~54 s | `a-breakup.json` | `src/generated/reflect-a-breakup-v2/` |
| B | Pasikartojantis šablonas: kodėl pažįstama = saugu, kaip pagauti „kibirkštį“, The Devil, Laura | ~51 s | `b-pattern.json` | `src/generated/reflect-b-pattern-v2/` |
| C | Kaip naudoti kortą kaip veidrodį: ką pamatai pirma, Five of Cups, Marta | ~39 s | `c-mirror.json` | `src/generated/reflect-c-mirror-v2/` |

Pakeitus tekstą (`vo`) – iš naujo įgarsinamos tik pakeistos eilutės, perskaičiuojama
trukmė, garsai ir muzika:

```bash
NODE_USE_ENV_PROXY=1 npx tsx scripts/reflectVideo.ts knowledge/workspaces/reflect/videos/a-breakup.json
```

```bash
npm run render:project -- db/projects/reflect-a-breakup-v2.json out/reflect-a-breakup-v2.mp4
```

Balsas – ElevenLabs „Sarah“ (`VOICE` skripte arba `voiceId` scenarijuje).
Garsai – `scripts/reflectSounds.py` (sfx/reflect-*). Veidas – kiekvieno video
1 scenos laukas „Your face (optional)“ redaktoriuje.

v1 (be balso) liko `../test-videos/` palyginimui.
