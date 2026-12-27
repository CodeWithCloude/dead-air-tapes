# Index

| Need | Read |
|---|---|
| How the site and engine are built, which file does what | `systems/engine.md` |
| Starting a new tape: questions to ask, the plan, file format, GeminiBridge steps | `systems/new-game.md` |
| Look of the site and player | `systems/art-direction.md` |
| Game rules: loop, puzzles, clock, endings, game over | `systems/game-rules.md` |
| How story text is written | `systems/prompts/story-text.md` |
| Picture prompts: rules, attaching, checking | `systems/prompts/picture-rules.md` |
| Picture look of each tape | `systems/prompts/looks.md` |
| Entity references and traits | `systems/prompts/entity.md` |
| Spoken voice from Gemini: steps and prompt | `systems/prompts/voice.md` |
| The prompts one tape was made with | `systems/prompts/tape-<no>.md` |
| Mirror World: the Extra tapes, which share one world | `systems/extra-tape.md` |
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
| 05 | `games/my-dog` | My Dog / หมาของผม | Built from the user's answers: 7 days without a clock, two routes drawn at random (0/2 on the box), 7 scenes, 6 of 9 evidence items and 5 of 8 puzzles a run, random visits with three quick-time events, an ending recording per route. Difficulty: normal |
| 06 | `games/ajumma` | Ajumma / ป้า | Built from the user's answers: 5 nights without a clock, 7 scenes, 5 traces (key items), 10 puzzles (5 obstacles, 5 one-try questions), timed choices, endings as a file to scroll (newspaper cutting, then police summary) that changes with every trace and answer. Difficulty: normal. No recorded sound yet |
| 07 | `games/hare` | The Hare and the Tortoise / กระต่ายกับเต่า | Built from the user's answers: 4 parts (race, loop, ritual, walk out), no clock, no items, 6 scenes, 3 puzzles (the way by the map, clapping back, walking beside), one ending and four game overs. Cartoon turning to analog-horror photographs. A bright tune that wears out, a ritual song sung in both languages. Difficulty: easy |
| 08 | `games/shoulder` | Shoulder / ไหล่ทาง | Built from the user's answers: 4 stretches of one evening (evening, dusk, dark, late) without a clock, 6 scenes, 5 items, 5 puzzles, 5 deceptions that end the run, each game over with its own picture and text, 3 endings. Camcorder frames, no sprites. 40 pictures. Getting into the truck plays a ride before the game over. Difficulty: normal. No music: evening birds, night insects that stop when it is near, Wade and the radio spoken in both languages |

| 09 | `games/water` | Water / น้ำ | Story tape (one ending or a game over). Script and rules written from the user's answers: 7 days without a clock, 9 scenes, 6 items, 6 puzzles (two radio dials, boiling order, holding your breath, house number, looking after Yui), 5 game overs. 45 pictures. No music: the house by the river, birds gone and water dripping from day 5; the radio speaks Japanese (Gemini), subtitled in both languages |
| 10 | `games/website` | Website / เว็บไซต์ | Story tape, being built: 5 nights without a clock, 8 rooms and a clickable computer, 5 items, 6 puzzles (two codes, spot the difference, holding your breath in the closet or under the bed, and under the table), 4 game overs, three threats typed in the chat that change the house; the player is led to a wrong answer until night 4 (`games/website/CLAUDE.md`, "สองชั้น"). Final pictures, house sound synthesized, one recorded voice line |
| 11 | `games/a-normal-day` | A Normal Day / วันธรรมดา | Story tape: 5 nights without a clock, 5 rooms, 2 items, 10 hold-and-let-go mini-games and faces to name, 4 game overs; prompts in `systems/prompts/tape-11.md` |
| 12 | `games/stand-here` | Stand Here / ยืนตรงนี้ | Story tape, built and played start to end: one night in three rounds, 8 rooms, 6 items, 5 puzzles, 4 game overs |
| 13 | `games/the-tree` | The Tree / คืนเดียว | Extra Tape 01. Story tape, built and played start to end in both languages, live: one night in five parts and the day after, 6 scenes, 5 items, 4 puzzles, 4 game overs, one demon in 3 frames, 8 spoken lines in both languages. |
| 14 | `games/the-wall` | The Wall / กำแพง | Extra Tape 02. Story tape: built and played start to end, live: one night in five watches and the morning, off Tasmania in a world that went flat, 5 scenes, 5 items, 8 puzzles, 6 game overs |

## Scripts
| Command | Job |
|---|---|
| `npm run dev` | Dev server on port 5183 |
| `npm run build` | Type check, then static build to `dist/` (relative paths, ready for GitHub Pages) |
| `npm run check` | Text coverage in both languages, structure, and a walk of every game state proving every ending is reachable (however many the tape has) |
