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
| `src/engine/core.ts` | Pure rules: conditions, rule picking, picture picking, ending verdict, deadlines, nights (`sleep`), per-night art, clock format. No DOM |
| `src/engine/player.ts` | Stages a game as a visual novel: scene, character sprite, name plate and text box, choices, puzzles (code, pieces, order), clock, tray, pause menu, log, ending card |
| `src/engine/typewriter.ts` | Letter reveal by grapheme without re-wrapping |
| `src/engine/audio.ts` | Plays a game's recorded files (`audio.bed` loops, `audio.sfx` cues; `bed: []` means silent rooms); anything missing or undecodable falls back to the built-in synth |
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
- The clock only runs while exploring. Reading, choices, puzzles of every kind, the pause menu and the log stop it, and a wrong answer costs no time.
- With `nights`, the clock running out plays `nights.forced`, then the next night starts at `game.start` with `nights.wake`; on the last night that is game over. `night:<n>` works in any condition, and scene `art`, hotspot `art` and `cast` can list one picture per night.
- `nights.forced` can be one script or a list with one per night; `nights.labels` (text ids) replace "Night {n}" on screen. An item's `desc` can also be a list, one per night.
- A scene's `still` is a condition; while it holds the clock does not run in that room (a safe room).
- `clock` can be left out: no time on screen, nothing runs, and the back of the box says so. Such a game has no nights or deadlines.
- `{ end: 'gameover' }` is a wrong move that ends the tape on the spot. `{ mark: true }` before it remembers the moment, and the game over card then offers to play on from there.
- Event and puzzle pictures of the script ahead (inside choices too) are fetched early, so none comes up late.
- A choice option can carry `if`; it is offered only while that holds. Every choice needs one option without it.
- `{ level: n }` moves the one hidden count of a tape (never below 0); `level:<n>` in a condition means "at least n". Nothing on screen shows it: the tape tells it through pictures and lines.
- `{ when, then, else }` runs one script or the other, judged when it comes up.
- Scene `art` and `music`, hotspot `art` and `cast` take a `Pick`: one file, a list per night (or per `level`, from 0), or a list of `{ if, file }` where the first that holds is used.
- A code puzzle's `near` gives a wrong answer its own remark. `retry` renames the button that goes back to the last `mark`. `clear` on a `cg` step also sends the speaker's sprite away.
- A game without a `light` item is fully lit (no pointer light).
- `audio.voice` maps "who|textId" ("|textId" for narration and endings) to a recording, `<name>-en.mp3` and `<name>-th.mp3`. A new line cuts the last one off; auto-advance and endings wait for it; skip is silent.
- A scene's `music` (one file, or one per night) loops over the bed while that room is on screen; walking into another room fades it over. `audio.music` sets the volume, a scene's `bed` (0 to 1) how much of the bed is heard there.
- `theme` gives a game its own text box colours.
- A line whose `who` is in `cast` shows that sprite (several speaker ids with the same name give one person several poses); narration in between dims it. A hotspot with `art` draws a character in the scene and hides it while the large sprite is up.
- A `{ cg: file }` step puts an event picture over the scene and hides the hotspots; it stays until the script goes quiet or a `{ cg: null }` step.
- A deadline whose `unless` is false when the clock reaches `at` gives game over. Going to bed (`end`) or the clock reaching `clock.end` asks `verdict()` for good / normal / bad.

## What `npm run check` walks
Every state of every game. Flags that only change which lines are read are left out of the state, so a talkative game stays small enough to walk.

## Reader tools
Text speed (slow / fast / instant), auto-advance, skip (only lines read before, stored across runs), log of 150 lines. Nothing outlines hotspots (rule: no item highlighting); only keyboard focus draws a box. Keys: Space / Enter next line, Esc pause, arrows change view, digits at a keypad.

## Storage keys
`dat.prefs`, `dat.progress.<id>`, `dat.save.<id>`. A save is dropped when the game's `rev` changes.

## Hosting
Public repo, GitHub Pages at https://codewithcloude.github.io/dead-air-tapes/. Every push to `main` runs `.github/workflows/pages.yml` (check, build, deploy `dist/`). Limits to stay under: 100 MB per file, about 1 GB for the repo and for the published site. Keep art as webp and audio as ogg/mp3; if one tape needs more, host its media elsewhere rather than in git.
