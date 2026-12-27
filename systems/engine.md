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
| `src/engine/types.ts` | Data model of a game: scenes, hotspots, rules, steps, items, puzzles, nights, cast, deadlines, endings, routes, stalker |
| `src/engine/core.ts` | Pure rules: conditions, rule picking, picture picking, ending verdict, deadlines, nights (`sleep`), per-night art, clock format, route draw, stalker chance, ending ids. No DOM |
| `src/engine/player.ts` | Stages a game as a visual novel: scene, character sprite, name plate and text box, choices, puzzles (code, pieces, order, clap, walk, tune, hold, care, spot, pose), clock, tray, pause menu, log, the stalker's sign and quick-time events, ending recording and card |
| `src/engine/desk.ts` | The computer screen of a tape: desktop, windows with pages, chat window, crash and start-up (tape 10) |
| `src/engine/spot.ts` | Spot-the-difference puzzle |
| `src/engine/scope.ts` | Telescope puzzle |
| `src/engine/sweep.ts` | Searchlight puzzle |
| `src/engine/typewriter.ts` | Letter reveal by grapheme without re-wrapping |
| `src/engine/audio.ts` | Plays a game's recorded files (`audio.bed` loops, `audio.sfx` cues; `bed: []` means silent rooms); anything missing or undecodable falls back to the built-in synth |
| `src/games.ts` | Finds every `games/*/game.ts` and resolves asset URLs |
| `src/i18n.ts` | Interface text table (en + th), `t()` for interface, `gt()` for story text |
| `src/prefs.ts` | localStorage: prefs, per-tape progress (endings, read lines), one save per tape |
| `src/hub/chrome.ts` | Shared header (language switch) and footer |
| `src/styles/` | `base.css` tokens and controls, `hub.css` shelf and brief, `player.css` player, `desk.css` computer screen and spot-the-difference |
| `scripts/check.ts` | The check run by `npm run check` |

## How a game runs
- State = scene, items, flags, solved puzzles, clock, and `queue` (the unread script).
- Clicking a hotspot puts the first matching rule's steps on the queue. The player runs the queue until it needs input: a line (`say`), a `choice`, a `puzzle`, or `end`.
- `queue[0]` is always what is on screen, so the save resumes on the exact line.
- The clock only runs while exploring. Reading, choices, puzzles of every kind, the pause menu and the log stop it, and a wrong answer costs no time.
- With `nights`, the clock running out plays `nights.forced`, then the next night starts at `game.start` with `nights.wake`; on the last night that is game over. `night:<n>` works in any condition, and scene `art`, hotspot `art` and `cast` can list one picture per night.
- `nights.forced` can be one script or a list with one per night; `nights.labels` (text ids) replace "Night {n}" on screen. An item's `desc` can also be a list, one per night.
- A scene's `still` is a condition; while it holds the clock does not run in that room (a safe room).
- `clock` can be left out: no time on screen, nothing runs, and the back of the box says so. Such a game has no deadlines. It may still have `nights` (days): they only end on a `sleep` step, and the last one ends with `{ end: true }`.
- `{ unset: flag }` takes a flag away again (tape 05 uses one `rough` flag for whichever repair is today's).
- `{ end: 'gameover' }` is a wrong move that ends the tape on the spot. `{ mark: true }` before it remembers the moment, and the game over card then offers to play on from there.
- Event and puzzle pictures of the script ahead (inside choices too) are fetched early, so none comes up late. So are the scenes every hotspot and exit here leads to (with what stands in them), speakers' sprites, the next morning, the stalker's pictures and the ending cards; a picture still loading shows black, never the one before it (`swapPicture`).
- A choice option can carry `if`; it is offered only while that holds. Every choice needs one option without it.
- `{ level: n }` moves the one hidden count of a tape (never below 0); `level:<n>` in a condition means "at least n". Nothing on screen shows it: the tape tells it through pictures and lines.
- `{ when, then, else }` runs one script or the other, judged when it comes up.
- Scene `art` and `music`, hotspot `art` and `cast` take a `Pick`: one file, a list per night (or per `level`, from 0), or a list of `{ if, file }` where the first that holds is used.
- A code puzzle's `near` gives a wrong answer its own remark. `retry` renames the button that goes back to the last `mark`. `clear` on a `cg` step also sends the speaker's sprite away; `drawn` marks a picture that already shows whoever talks, so no sprite stands over it. Walking to another scene (`go`) leaves the last speaker behind.
- A game without a `light` item is fully lit (no pointer light).
- `audio.voice` maps "who|textId" ("|textId" for narration and endings) to a recording, `<name>-en.mp3` and `<name>-th.mp3`. A new line cuts the last one off; auto-advance and endings wait for it; skip is silent.
- A scene's `music` (one file, or one per night) loops over the bed while that room is on screen; walking into another room fades it over. `audio.music` sets the volume, a scene's `bed` (0 to 1) how much of the bed is heard there.
- `theme` gives a game its own text box colours.
- Hotspot `art` with `light: { level, from }` puts one cut-out figure into the room's light: brightness, a dark far side and a shadow on the floor (tape 12). One file serves every room.
- A line whose `who` is in `cast` shows that sprite (several speaker ids with the same name give one person several poses); narration in between dims it. A hotspot with `art` draws a character in the scene and hides it while the large sprite is up.
- A `{ cg: file }` step puts an event picture over the scene and hides the hotspots; it stays until the script goes quiet or a `{ cg: null }` step.
- A deadline whose `unless` is false when the clock reaches `at` gives game over. Going to bed (`end`) or the clock reaching `clock.end` asks `verdict()` for good / normal / bad.

## Routes (tape 05)
- `routes: { ids, label, endings }`: stories that share a tape. `{ route: true }` draws one: after a good ending, a route not yet finished that way; otherwise at random (`nextRoute`). `route:<id>` works in any condition.
- An item or puzzle with `route` belongs to that run only; `tally` and `verdict` count shared things plus the run's own. Every route must have as many key items.
- Good, normal and bad come from `routes.endings[route]`; progress stores them as `a:good`. `endingIds(game)` lists every ending of a tape (4, or 7 with two routes) for the shelf dots and the box.
- `Progress.cleared` holds routes finished good; the box shows it as `label n/total`.
- An ending with `video: { file, subs }` plays that recording first (captions `[second, text id]` in the reader's language, a skip button), then the card. `art` puts a picture at the head of the card.
- `cuts: true` gives a tape scene cuts: a room fades up from black when the picture changes, and a `sleep` step opens the next day on a black card with its label before the morning's lines.

## Timed choices, one-try questions, file endings (tape 06)
- A `choice` with `within` (seconds) is timed: a bar above the options runs down while the choice is on screen (not under the pause menu or the log); empty, the `late` script plays. "Slower" in the pause menu gives 1.6 times the time. The game sets `timed: true`. The back of the box of a timed tape without a clock says so (`brief.how2timed`).
- A puzzle of kind `talk` is a question answered once in a plain `choice`; it is never opened. A `{ solve: id }` step in the answer that passes counts it as solved, with nothing on screen. Answers are remembered across nights with ordinary flags, and a `{ when }` in front of `solve` makes an answer pass only if it fits what was said before or what has been put away.
- An ending with `report` (a list of `ReportPart`: `clip`, `head`, `p`, `item`, `photo`, `stamp`, each with an optional `if`) is a document to scroll through: the parts whose `if` holds on the final state are drawn as real text on paper (both languages), then the card's title, lines, tally and buttons at its foot. Styles: `.report*` in `player.css`.
- Puzzles help more with every wrong try, in every tape, so a player never gets stuck (user, 2026-12-19: puzzles tell the story, they must not be hard). A `code` keeps the digits that were right in place and, from the second miss on, fills in one more digit per miss; an `order` locks the cards already in place and, from the second miss on, puts one more card in place per miss (the arrows jump over locked cards); in `pieces` a tile in its right place is locked. Help lasts until the page closes and is never saved. Texts: `puzzle.kept`, `puzzle.gave`, `puzzle.keptCards`, `puzzle.gaveCard` in `src/i18n.ts`.
- `pose` (tape 11): hold a button for `ms` and let go, over one or more `rounds`; `art` is the picture at rest and while held, `blind` hides the count. A tap latches it and a second tap ends it. The slack grows after a miss; with `fail` the third miss runs those steps, without it the puzzle cannot be lost. A round with `after` is led: the picture turns by itself and the button goes down and up with it. A round with `open` ends at `ms` or wherever the player lets go.
- A `code` puzzle can carry `art` too, shown beside the keypad.
- `{lang}` in a scene's `music` file name becomes the reader's language, so a song with words follows the switch; the check looks for both files.
- An `order` puzzle can carry `art`: a picture to read the order from, shown above the cards (tape 06: a map of the alleys, drawn by script with no words on it).
- A `cg` step with `frames` shows more stills after the first, `every` ms apart (default 700), and holds on the last, or with `loop` goes round for as long as the picture is up, through lines and a timed choice alike: one small movement in a still (tape 06: the eyes of the one from his head rolling in the peephole and on the losing-his-mind picture).
- A tape without a stalker that wants "this night again" after a game over puts `{ mark: true }` first in the intro and in every `wake`.

## Clapping, walking, one ending (tape 07)
- Puzzle `clap`: each round of `rounds` (pauses in ms) is played with the `sound` cue and dots, then tapped back. Only the pauses are judged, loosely, more so after a miss. The third miss runs `fail`.
- Puzzle `walk`: the other one steps every `every` ms; the player steps with a button. Lagging costs nothing; stepping ahead is warned once, the next time runs `fail`. `art` changes as the walk goes; `steps` ends it.
- Both stop under the pause menu, the log and a hidden tab. `npm run check` walks `solved` and `fail`.
- `oneEnding: true`: `{ end: true }` is always `endings.good`, the card says "The end of the tape" with no tally, only that and game over are counted, and key items are not required. A game without items shows no tray.

## Game overs that say what happened (tape 08, rule for every tape)
- `overs: { <id>: { art, lines, title? } }` lists the ways a run goes wrong. `{ end: 'gameover', over: '<id>' }` names one: the game over card shows that picture at its head and those lines in place of `endings.gameover.lines`.
- A tape that has `overs` must name one on every game over step, and use every one it lists (`npm run check`).
- A tape with one way to lose puts the picture on the card itself: `endings.gameover.art`, with lines that say what happened (tapes 01 to 04). The check fails a tape whose game over card can come up without a picture: no `overs`, a clock that can run out, or a stalker route without a `card`.
- The stalker's last miss names its card per route: `stalker.by[route].card` is an id in `overs` (tape 05).
- Where they are: tape 01 and 02 `cg-over.webp` (made for the card); tape 03 and 04 the picture already shown as it comes (`cg-over.webp`); tape 05 `overs.a` / `overs.b`; tape 06 `mind` / `cop` / `aunt`; tape 07 `tired` / `flee` / `mistake` / `ahead`; tape 08 `voice` / `shine` / `double` / `lights` / `ride`.
- Tape 08 uses `nights` without a clock as four stretches of one evening (labels Evening, Dusk, Dark, Late); scene art lists one picture per stretch, so the light goes as the story does.

## Story tapes and their mini-games (tape 09)
- `difficulty: 'story'` with `oneEnding`: red label on the shelf, its own "how to play" line (`brief.how2story`).
- Puzzle `tune`: a dial `from` to `to` (kHz), the station at `at`; static thins out near it, "Listen" on it solves, elsewhere it says higher or lower, and each miss widens the station.
- `extra: <n>` on a game puts it on the Mirror World shelf at that place, and its box says "Extra 01" instead of its tape number.
- Puzzle `scope` (tape 14): a round telescope view over one 4:3 picture, moved by dragging, arrow keys or two buttons. Each of `finds` is a point in percent, kept in the middle for a moment; its `note` is said and its `art`, if any, replaces the picture. Points must lie between 16 and 84 across, 21 and 79 down. It cannot be lost: after 14 seconds it says which way to look.
- Puzzle `sweep` (tape 14): a searchlight turned from left to right over a dark picture, never back. Something stands at `at` (percent across) once the light has gone 21 past it; turning back shows it from `back`, drawn close. The first time is a warning, the second runs `fail`. The picture is always 4:3, so `at` can be measured on it.
- `level` also moves every list that goes by night (pictures, music) one place on: a tape with `nights` that only wants to count answers uses flags instead (tape 14).
- `hold` can last longer while a condition holds: `longer: { if, ms }`.
- `hold` with `full: true` fills the stage and has no way to step away: for the one moment a tape is built towards.
- Puzzle `hold`: keep the button (or Space) pressed for `ms` in all while `art` changes; letting go early is warned once, the next time runs `fail`. Optional text ids: `button`, `slip` (the warning) and `lines`, said one after another while it is held (tape 12).
- Puzzle `care`: rounds of `need` with `options` (first is right, shown shuffled) against a `within` bar; a wrong pick or an empty bar is a miss, the third runs `fail`.
- All three stop under the pause menu, the log and a hidden tab, and "Slower" gives them 1.6 times the time.

## The computer (tape 10)
- `game.desk` holds it as data: `icons` (each with rules, like a hotspot), `pages` (blocks `h`, `p`, `small`, `big`, `img`, `link`, `rule`, `log`; a page with a `url` is a web page with an address line and Back), the `chat` window, the `boot` lines and `leave` (getting up). All real text in both languages.
- `{ desk: '<page>' }` puts the screen up at a page, `'desktop'` shows only the icons, `null` takes it away. While it is up the room's spots are gone and every click on it runs a script; `State.desk` is the page, so a save comes back to it.
- `{ chatbox: true }` opens the chat window (`'new'`: empty, for another conversation), `{ chat: '<text id>', who }` types one line (Ethan's letter by letter, the other side as "is typing"). A `choice` while it is open sits under it. The lines stay in `State.chat`; a `log` block on a page shows the conversation as the player had it.
- `{ crash }`: `freeze` (the window leaves copies of itself), `off` (the picture shrinks away), `boot` (start-up lines and a bar), `wait` (the page stays up for a moment without words). A click or a key ends it.
- A code puzzle opened from a page looks like one of its windows. No maker's logo, wallpaper or sounds.
- Puzzle `spot`: two pictures of one room with `diffs` (a box in percent and what is said when it is found). Either picture can be tapped; arrows move a cross, Enter marks. It cannot be lost; after two wrong taps a dashed ring shows where to look. `done` names the last button (default "Lower the camera").

## The stalker (tape 05)
- `stalker`: from night `from`, every room entered and every `{ search: true }` step may bring it. Chance = `base[night]` + `perSearch` x searches that night (`heat`), up to `max`; 0 in a `safe` room until its night.
- First a sign: the route's line in the notice strip and the `sign` cue, for `warn` seconds of exploring. Walking to another room avoids it, and that walk brings no new one.
- Otherwise `{ qte: true }` (a script may stage one too) draws the kind at random: a timed press, a hold or a mash. Each kind has its own picture (its own camera angle) and `meet` / `won` / `lost` lines in `stalker.by[route].kinds`, shown before `{ qte: <kind> }` runs it; `scenes` keeps a kind to the rooms its picture fits. One button or Space / Enter. "Slower" in the pause menu gives 1.6 times the time (`prefs.qte`).
- A miss adds to `misses` (shown as "Misses left"); the last one is game over, and "this morning again" goes back to the start of that day (`sleep` marks it) with one miss left.
- Nothing else moves during a quick-time event. This is the one timed thing that is not the clock: the rule "the clock never moves in a mini-game" is about puzzles.

## What `npm run check` walks
Every state of every game. Flags that only change which lines are read are left out of the state, so a talkative game stays small enough to walk. The random parts are taken out: a `route` step is walked down every route, a quick-time event counts as a way to game over and is otherwise won, a timed choice is also walked down its `late` script, and searches change nothing. While the computer screen is up the moves are its icons, links, closing the window and getting up (`deskLinks` in `core.ts`). A `talk` puzzle needs a `solve` step somewhere and no `puzzle` step. Every ending of every route must be reachable.

## Reader tools
Text speed (slow / fast / instant), auto-advance, skip (only lines read before, stored across runs), log of 150 lines. Every hotspot shows one clear ring at its centre while exploring (`.hotspot::after` in `player.css`, still under reduced motion); keyboard focus also draws a box. Keys: Space / Enter next line, Esc pause, arrows change view, digits at a keypad.

## Storage keys
`dat.prefs` (language, text speed, sound, quick-time pace), `dat.progress.<id>` (endings, read lines, routes cleared, whether the last run was good), `dat.save.<id>`. A save is dropped when the game's `rev` changes.

## Hosting
Public repo, GitHub Pages at https://codewithcloude.github.io/dead-air-tapes/. Every push to `main` runs `.github/workflows/pages.yml` (check, build, deploy `dist/`). Limits to stay under: 100 MB per file, about 1 GB for the repo and for the published site. Keep art as webp and audio as ogg/mp3; if one tape needs more, host its media elsewhere rather than in git.
