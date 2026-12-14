# Starting a new tape

## 1. Ask first
Ask the user these before writing anything, and save the answers in `games/<id>/CLAUDE.md`:

1. **Theme**: what kind of fear (being watched, the wrong house, a broadcast, a missing person)?
2. **Characters**: who is the player, who else appears, who or what is the threat?
3. **Setting**: where and when (year, place, how many rooms)?
4. **Story shape**: opening, the twist, and one sentence for each of the four endings.
5. **Art**: camera type (camcorder, CCTV, photo), palette, how real or drawn, references.
6. **Sound**: room tone, key cues, any voice.
7. **Items**: how many key items, and which one is a tool (light, key).
8. **Puzzles**: how many, and where each clue is found.
9. **Time**: clock start and end, each deadline and what must be done by then.
10. **Content notes** to show before play.

## 2. Read the story
`read_flow` on the StoryFlow project. Card types map like this:

| StoryFlow card | Becomes |
|---|---|
| location | a scene (`scenes[]`), one picture each |
| item | an item; key items count towards the ending |
| story | `say` lines in a hotspot rule or the intro |
| choice | a `choice` step |
| character | a speaker (`who`) |
| ending | text of good / normal / bad / game over |
| note | rules for the designer, not shown in game |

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
- Bump `rev` when ids change after release.

## 4. Art and sound (GeminiBridge)
- Scene pictures 4:3 (1600x1200), cover 3:4 (900x1200). Dark, low saturation; the player adds scan lines, grain and the flashlight itself, so do not bake those in.
- Keep clickable objects readable in silhouette, then measure their boxes for `at`.
- Save as `.webp` in `assets/` and point `art` / `cover` at the file names.

## 5. Finish
`npm run check`, play every ending once in both languages, add the tape to the table in `systems/INDEX.md`.
