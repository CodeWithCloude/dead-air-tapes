# Index

| Need | Read |
|---|---|
| How the site and engine are built, which file does what | `systems/engine.md` |
| Starting a new tape: questions to ask, file format, StoryFlow and GeminiBridge steps | `systems/new-game.md` |
| Look of the site and player | `systems/art-direction.md` |
| What is left to do | `todo.md` |
| Where the project is going | `roadmap.md` |
| One tape's own brief (theme, cast, setting, art) | `games/<id>/CLAUDE.md` |

## Tapes
| No | Folder | Title | State |
|---|---|---|---|
| 01 | `games/my-room` | My Room / ห้องของฉัน | Built from the user's answers: 3 nights, 6 scenes, 7 items, 5 puzzles. 8 event pictures. Script rewritten around the user's story answers. Sound: night tone and knock only, plus interface sounds |
| 02 | `games/at-the-tone` | At the Tone / เมื่อสิ้นเสียงสัญญาณ | Script and rules complete: 2 hours, 6 scenes, 7 items, 5 puzzles. All pictures done. No music and no ambience, spoken time line in both languages, own text box colours |
| 03 | `games/lift` | The Lift / ลิฟต์ | Built from the user's answers: 5 floors, 13 scenes, 5 items, 5 puzzles, no clock. 10 event pictures. Elevator music per floor, its voice in both languages |
| 04 | `games/gamehouse` | GameHouse | Built from the user's answers: 10 scenes, 5 items, 5 puzzles, no clock, four questions with hidden suspicion. 14 event pictures. Her face turns into an analog-horror entity with the suspicion. One tune that decays, every line of the angel spoken in both languages |

## Scripts
| Command | Job |
|---|---|
| `npm run dev` | Dev server on port 5183 |
| `npm run build` | Type check, then static build to `dist/` (relative paths, ready for GitHub Pages) |
| `npm run check` | Text coverage in both languages, structure, and a walk of every game state proving all four endings are reachable |
