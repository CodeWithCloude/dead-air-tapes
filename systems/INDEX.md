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
| 01 | `games/my-room` | My Room / ห้องของฉัน | Engine test sample only, built without the design step. Not a real tape: the user will restart it from the questions in `systems/new-game.md` |

## Scripts
| Command | Job |
|---|---|
| `npm run dev` | Dev server on port 5183 |
| `npm run build` | Type check, then static build to `dist/` (relative paths, ready for GitHub Pages) |
| `npm run check` | Text coverage in both languages, structure, and a walk of every game state proving all four endings are reachable |
