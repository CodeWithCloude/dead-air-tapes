# Game rules

- Core loop: collect items, solve puzzles to move on, beat the clock. A tape may drop the clock, or the items, by the user's choice (which tape has what: `systems/INDEX.md`).
- Puzzles serve the story and are never hard: the answer sits close by in plain sight (same room or the next one), the prompt says what to look for, a wrong try gives a nudge, and none needs outside knowledge, guessing or a long search.
- The clock never moves while a puzzle is open, and wrong answers never cost time. Quick-time events and timed choices are timed on purpose.
- Every clickable spot shows one clear, pulsing ring at its centre, only while exploring. Nothing else marks items: no glow, outline or sparkle.
- Every important scene gets a full CG, and whoever speaks is shown on screen.
- Every tape carries a difficulty label: easy, normal or story.
- From tape 09 on every tape is a story tape (user, 2026-12-21): label `story`, `oneEnding` (one ending, or a game over), and the rest as before: puzzles, choices, items, exploring, game overs each with their own scene. The telling comes first.
- Every game over shows its own CG and a short text of what happened (`systems/engine.md`).

## Endings
A tape has as many as its story needs; ask the user how many. Where a tape uses the usual set, the engine judges it, never the game script:
- good = every puzzle solved and every key item found
- normal = one of the two
- bad = neither
- game over = a deadline missed, or the tape's own wrong move
- one ending (`oneEnding`): that ending and game over, no tally
- routes: good, normal and bad per route, judged on that run's own items and puzzles
