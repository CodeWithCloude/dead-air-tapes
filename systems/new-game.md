# Starting a new tape

## 1. Ask first
Ask the user these before writing anything, and save the answers in `games/<id>/CLAUDE.md`:

1. **Theme**: what kind of fear (being watched, the wrong house, a broadcast, a missing person)?
2. **Characters**: who is the player, who else appears, who or what is the threat?
3. **Setting**: which country and place, when (year), how many rooms? Ask for names too: never pick Thai names yourself.
4. **Story shape**: opening, the twist, and the endings, one sentence for each (tapes 01 to 08: any number; from tape 09 on: one ending, plus each game over).
5. **Art**: drawing style for backgrounds and for the character sprites, palette, references. For an Entity, bring analog-horror references for its shape before designing it.
6. **Sound**: room tone, key cues, any voice.
7. **Items**: how many key items, and which one is a tool (light, key).
8. **Puzzles**: how many, and where each clue is found. Keep them easy: the clue is close by and in plain sight, and the prompt says what to look for; the engine adds help after wrong tries.
9. **Time**: a clock or none? Start and end, each deadline and what must be done by then. Without a clock, what wrong move is game over?
10. **Difficulty** label (`story` from tape 09 on; easy or normal before), and whether there are routes, a stalker, quick-time events or timed choices (see "Routes" and "The stalker" in `systems/engine.md`).
11. **Content notes** to show before play.

The box text (`tagline`, `synopsis`, `notes`) is what a player reads before playing: it sets up the premise and stops there. No twist, no later day, nothing an ending decides, and content notes name kinds of content (a child in danger, death), never who or how (user, 2026-12-19). Say who, where, and what they are doing when the tape starts; the first strange thing belongs to the tape, not the box, and so does a line that sounds clever only because of the ending (user, 2026-12-22, all tapes).

## 2. Write the plan
Plan with the `horror-director` skill, and give its verdict with the plan. Then send the user a readable synopsis in chat, start to ending, and wait for the yes before the script or any media (user, 2026-12-27); do it again when the story changes. No StoryFlow (user, 2026-12-20). Write the story plan under the answers in `games/<id>/CLAUDE.md`: scenes, story beats, items, puzzles, endings, short. Check every line against the answers before building.

## 3. Build the folder
```
games/<id>/
  CLAUDE.md   brief from step 1
  text.ts     every line, { en, th }, Thai written first
  game.ts     data only; see games/my-room/game.ts
  assets/     cover + one picture per scene
```
- `id` equals the folder name. Give the next free `tapeNo`.
- Hotspot `at` is `[x, y, width, height]` in percent of the 4:3 picture.
- Every hotspot ends with a rule without `if`.
- Several nights: `nights` plus `night:<n>` conditions; a `sleep` step ends a night. Puzzle kinds: `code`, `pieces`, `order`, and `talk` (a one-try question inside a `choice`, counted by a `solve` step; see `systems/engine.md`).
- A puzzle the story lets the player skip is a `choice` in front of the `puzzle` step (tape 05: fix it properly, or patch it roughly and set a flag).
- A `pieces` picture must look different in every tile, or it cannot be solved.
- Bump `rev` when ids change after release.

## 4. Art and sound (GeminiBridge)
- Run pictures and sound with the `gemini-media` skill.
- Prompt rules, each tape's look, Entities and each tape's own prompts: `systems/prompts/`. Save a new tape's prompts there as `tape-<no>.md`.
- The bridge was fixed on 2026-12-20 for the changed Gemini page (attach through the page's file input, clear the box and old attachments, bring the tab to the front before sending: a hidden Gemini tab takes no send at all, which was the cause of every "typed but not sent"): `gemini_send` with `attachments` works again. Run one picture job at a time.
- Scene pictures 4:3 (1600x1200), cover 3:4 (900x1200), with no characters in them. The player adds no video effects.
- Character sprites: anime visual-novel style, knees up, drawn on flat pure green, then cut out to a transparent `.webp` about 1100px tall. One per mood or night; list them in `cast` (shown while they talk) and as a hotspot's `art` (standing in the scene).
- Keep clickable objects readable in silhouette, then measure their boxes for `at`.
- Save as `.webp` in `assets/` and point `art` / `cover` at the file names.
- Photographic tapes: one base room, then edit that same picture for every later version of it. Numbers on signs and buttons are printed by script afterwards. Generate the empty room first, ask Gemini to add the person to that same picture, then cut the changed rectangle with soft edges as the hotspot's `art`. Light, scale and legs then match the room.
- Event pictures: 4:3 close-ups for the finds that matter, saved as `cg-<name>.webp` and shown with a `{ cg }` step. Keep numbers and dates out of them; Gemini draws them wrong.
- Video (tape 05's ending recordings): ask Gemini to make a video from a still (about 8 seconds each), save it from the page's `<video>` source, then cut, join and stamp the date with `ffmpeg`. Keep each file small (720p or less, a few MB).
- Voice: `systems/prompts/voice.md`.
- Sound: ask Gemini to "create music" as a "sound pack" (about 1 minute each): one music loop, one ambience, one pack per kind of cue (voice, interface clicks). One track can serve many rooms, slowed and dulled by script. Save the track from the page's `<video>` source through the signed-in page (CDP port 9333; `download-track.mjs` does this by itself when the download button gives no file), cut with `ffmpeg` to `.ogg`, and list the files in `audio` with a volume each.

## 5. The bar (tape 09)
- **Script**: told like somebody telling it, with small everyday details of the people in it; the truth comes from things found. Text and picture never disagree.
- **Pictures**: one look, agreed on a test; a creature design agreed on its own test; every room drawn once and edited for later days, so the spots still fit.
- **Sound**: changes as the story does (tape 09: the birds stop on day 5; the voice on the radio loses its static on day 7).
- **Mini-games**: serve the scene, forgive the first mistake, say what went wrong, fit a phone without scrolling.
- **Every way to lose** has its own scene, picture and text.
- **Played**: start to ending, every mini-game wrong and right, every game over, Thai and English, phone size (`play-tape`).

## 6. Finish
`npm run check`, play every ending once in both languages, add the tape to the table in `systems/INDEX.md`.
