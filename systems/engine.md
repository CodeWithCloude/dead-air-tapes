# Engine and site

## Pages (hash routes, `src/main.ts`)
| Route | Page | File |
|---|---|---|
| `#/` | Shelf: one card per tape | `src/hub/shelf.ts` |
| `#/tape/<id>` | Back of the box: synopsis, facts, endings found, start / continue | `src/hub/brief.ts` |
| `#/play/<id>` | Player; resumes the save if there is one | `src/engine/player.ts` |
| `#/play/<id>/new` | Player from the start | same |

## Code map
| File | Job |
|---|---|
| `src/engine/types.ts` | Data model of a game: scenes, hotspots, rules, steps, items, puzzles, nights, cast, deadlines, endings |
| `src/engine/core.ts` | Pure rules: conditions, rule picking, ending verdict, deadlines, nights (`sleep`), per-night art, clock format. No DOM |
| `src/engine/player.ts` | Stages a game as a visual novel: scene, character sprite, name plate and text box, choices, puzzles (code, pieces, order), clock, tray, pause menu, log, ending card |
| `src/engine/typewriter.ts` | Letter reveal by grapheme without re-wrapping |
| `src/engine/audio.ts` | Plays a game's recorded files (`audio.bed` loops, `audio.sfx` cues); anything missing or undecodable falls back to the built-in synth |
| `src/games.ts` | Finds every `games/*/game.ts` and resolves asset URLs |
| `src/i18n.ts` | Interface text table (en + th), `t()` for interface, `gt()` for story text |
| `src/prefs.ts` | localStorage: prefs, per-tape progress (endings, read lines), one save per tape |
| `src/hub/chrome.ts` | Shared header (language switch) and footer |
| `src/styles/` | `base.css` tokens and controls, `hub.css` shelf and brief, `player.css` player |
| `scripts/check.ts` | The check run by `npm run check` |

## How a game runs
- State = scene, items, flags, solved puzzles, clock, and `queue` (the unread script).
- Clicking a hotspot puts the first matching rule's steps on the queue. The player runs the queue until it needs input: a line (`say`), a `choice`, a `puzzle`, or `end`.
- `queue[0]` is always what is on screen, so the save resumes on the exact line.
- The clock only runs while exploring or at a keypad. Reading, the pause menu and the log stop it. A wrong code costs `penalty` in-game seconds.
- With `nights`, the clock running out plays `nights.forced`, then the next night starts at `game.start` with `nights.wake`; on the last night that is game over. `night:<n>` works in any condition, and scene `art`, hotspot `art` and `cast` can list one picture per night.
- A line whose `who` is in `cast` shows that sprite; narration in between dims it. A hotspot with `art` draws a character in the scene and hides it while the large sprite is up.
- A `{ cg: file }` step puts an event picture over the scene and hides the hotspots; it stays until the script goes quiet or a `{ cg: null }` step.
- A deadline whose `unless` is false when the clock reaches `at` gives game over. Going to bed (`end`) or the clock reaching `clock.end` asks `verdict()` for good / normal / bad.

## Reader tools
Text speed (slow / fast / instant), auto-advance, skip (only lines read before, stored across runs), log of 150 lines. Nothing outlines hotspots (rule: no item highlighting); only keyboard focus draws a box. Keys: Space / Enter next line, Esc pause, arrows change view, digits at a keypad.

## Storage keys
`dat.prefs`, `dat.progress.<id>`, `dat.save.<id>`. A save is dropped when the game's `rev` changes.

## Hosting
Public repo, GitHub Pages at https://codewithcloude.github.io/dead-air-tapes/. Every push to `main` runs `.github/workflows/pages.yml` (check, build, deploy `dist/`). Limits to stay under: 100 MB per file, about 1 GB for the repo and for the published site. Keep art as webp and audio as ogg/mp3; if one tape needs more, host its media elsewhere rather than in git.
