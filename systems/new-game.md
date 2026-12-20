# Starting a new tape

## 1. Ask first
Ask the user these before writing anything, and save the answers in `games/<id>/CLAUDE.md`:

1. **Theme**: what kind of fear (being watched, the wrong house, a broadcast, a missing person)?
2. **Characters**: who is the player, who else appears, who or what is the threat?
3. **Setting**: which country and place, when (year), how many rooms? Ask for names too: never pick Thai names yourself.
4. **Story shape**: opening, the twist, and how many endings (any number, decided per tape) and one sentence for each.
5. **Art**: drawing style for backgrounds and for the character sprites, palette, references. For an Entity, bring analog-horror references for its shape before designing it.
6. **Sound**: room tone, key cues, any voice.
7. **Items**: how many key items, and which one is a tool (light, key).
8. **Puzzles**: how many, and where each clue is found. Keep them easy: the clue is close by and in plain sight, and the prompt says what to look for; the engine adds help after wrong tries.
9. **Time**: a clock or none? Start and end, each deadline and what must be done by then. Without a clock, what wrong move is game over?
10. **Difficulty** label (easy or normal), and whether there are routes, a stalker, quick-time events or timed choices (see "Routes" and "The stalker" in `systems/engine.md`).
11. **Content notes** to show before play.

The box text (`tagline`, `synopsis`, `notes`) is what a player reads before playing: it sets up the premise and stops there. No twist, no later day, nothing an ending decides, and content notes name kinds of content (a child in danger, death), never who or how (user, 2026-12-19).

## 2. Write the plan
No StoryFlow (user, 2026-12-20). Write the story plan under the answers in `games/<id>/CLAUDE.md`: scenes, story beats, items, puzzles, endings, short. Check every line against the answers before building.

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
- Ask for a picture that fills the frame edge to edge; a prompt that says "VHS frame" or "camcorder frame" makes Gemini draw black bars and a broken strip. Open every picture before using it (rule in `CLAUDE.md`).
- Since 2026-12-20 the Gemini page no longer takes the bridge's pasted attachments, keeps old text in the prompt box and moves its send button while a long prompt is typed. Until the bridge itself is fixed: clear the box with real Ctrl+A and Backspace keys, attach with `DOM.setFileInputFiles` on the page's first `input[type=file]`, wait about 12 seconds, and press Enter in the focused prompt box every few seconds until an answer starts (a click on the send button is not always taken). Run one picture job at a time: two at once fight over the page.
- Scene pictures 4:3 (1600x1200), cover 3:4 (900x1200), with no characters in them. The player adds no video effects.
- Character sprites: anime visual-novel style, knees up, drawn on flat pure green, then cut out to a transparent `.webp` about 1100px tall. One per mood or night; list them in `cast` (shown while they talk) and as a hotspot's `art` (standing in the scene).
- Keep clickable objects readable in silhouette, then measure their boxes for `at`.
- Save as `.webp` in `assets/` and point `art` / `cover` at the file names.
- Photographic tapes: one base room, then edit that same picture for every later version of it. Numbers on signs and buttons are printed by script afterwards. Generate the empty room first, ask Gemini to add the person to that same picture, then cut the changed rectangle with soft edges as the hotspot's `art`. Light, scale and legs then match the room.
- Event pictures: 4:3 close-ups for the finds that matter, saved as `cg-<name>.webp` and shown with a `{ cg }` step. Keep numbers and dates out of them; Gemini draws them wrong.
- Video (tape 05's ending recordings): ask Gemini to make a video from a still (about 8 seconds each), save it from the page's `<video>` source, then cut, join and stamp the date with `ffmpeg`. Keep each file small (720p or less, a few MB).
- Sound: ask Gemini to "create music" as a "sound pack" (about 1 minute each): one music loop, one ambience, one pack per kind of cue (voice, interface clicks). One track can serve many rooms, slowed and dulled by script. Save the track from the page's `<video>` source through the signed-in page (CDP port 9333; the bridge's `download-track.mjs` no longer finds the button, which is now labelled "ดาวน์โหลดเพลง"), cut with `ffmpeg` to `.ogg`, and list the files in `audio` with a volume each.

## 5. Finish
`npm run check`, play every ending once in both languages, add the tape to the table in `systems/INDEX.md`.
