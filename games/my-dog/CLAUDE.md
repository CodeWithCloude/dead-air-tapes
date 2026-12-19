# Tape 05: My Dog

Approved by the user. Source of truth: StoryFlow board `my-dog`. Do not change the plot here.

| | |
|---|---|
| Setting | A remote farmhouse in the USA, 1997. No place name |
| Player | "ผม", Jonathan, a city man who moved to the farm alone with his dog. Never seen. Carries a tape camcorder; he promised his sister footage |
| Duke | Brown short-haired mutt, red nylon collar. Five habits: turns twice before lying down, waits at the door at six with the leash, never enters the barn, never walks past the crawl-space hatch, leans in when hugged. Gone after day 3; the tape never shows what became of him |
| Route A | The one that wants to be the dog. Copies Duke's habits, overdoes them, gets irritated whenever Jonathan flinches. Nests in the barn. Body: long neck, extra joint, long body, six legs; on day 7 the face of some wild animal |
| Route B | The one that wants to be Jonathan. Ignores dog habits, watches his hands, copies him a day late. Nests under the bedroom floor. Body: limbs stretching to a person's but always on all fours; on day 7 a long pale human face like tape 04's |
| Others | The neighbour four miles off (two visits, will not enter the yard), the sister (never seen) |
| Truth | Both escaped from a lab. **The tape never says so**: no papers, tags or talk. The barn and the crawl space can be searched and hold only a small nest |
| Never | A clock; the thing speaking or explaining itself; a body, blood or harm to an animal on screen; highlights beyond the shared faint ring; scan lines or REC over the player; the previous owners (cut by the user) |
| Voice | Running narration told aloud, no clipped lines |
| Art | Analog horror: frames from a 1997 camcorder, low resolution, burnt colour, crushed blacks. Days 1 to 3 are daylight and mild; from day 4 the house is dark with one lamp |
| Content notes | A pet that does not come back, an animal's body and a face out of shape, the lead dies in every ending, isolation. No blood, no body shown, no harm to an animal on screen |

## Rules of this tape
- 7 days, no clock. A day ends in bed, and the bed only takes him once that day's repair is done.
- Days 1 and 4 have a plain repair (find the part). The other five are puzzles: fix it properly (solve) or patch it roughly (skips the puzzle, still lets him sleep, counts as unsolved).
- The route is drawn on the night of day 3. After a good ending the next run gets the route not yet finished that way; otherwise it is random. The box counts routes finished good: 0/2.
- From day 4 every room entered and every search can bring it; more searches that day, more often. A sign comes first; leaving the room avoids it. Otherwise one of three quick-time events. Three misses in the whole run: game over, back to that morning with one miss left. The bedroom is safe until day 6.
- Key items are evidence, six a run, none behind a puzzle.
- Every ending opens with that route's recording (Gemini video, English muttering, captions in both languages, a date stamp), then says who played the tape. Good: it stays shut in at the farm. Normal: it is gone, nobody knows where. Bad: it reaches town.

## Days
| Day | Repair | Puzzle | Evidence |
|---|---|---|---|
| 1 | porch light (bulb in the boxes) | - | Duke's fur from the brush (boxes, any day) |
| 2 | fuse box | order `fuse` | |
| 3 | wire fence (tools in the padlocked barn) | code `4172`, the lot number on the corner post | leash in the yard |
| 4 | back door latch (screws in the drawer) | - | fur of the one that came back (dog bed) |
| 5 | A: back door screen / B: phone line | pieces 3x3 `screen` / order `phone` | A: claw in the screen / B: spoon under the table |
| 6 | A: dog house / B: bedroom door knob | order `kennel` / pieces 3x2 `knob` | A: bitten board / B: shirt on the bed |
| 7 | A: barn door latch / B: crawl-space hatch | code `0915` (receipt in the bin) / code `3147` (marks on the kitchen door frame) | A: food bowl / B: answering machine tape |

## Pictures
Rooms by id, each `-d` (day), `-n` (dark) and `-n2` (darker, days 6 and 7); `cg-duke`, `cg-back-a/b`, `it-a7`, `it-b7` (last night); `cg-man2`, `cg-man5` (the neighbour), `cg-gone` (day 3: the torn fence and the leash, also the yard itself until the leash is taken); `screen`, `knob` (puzzles).
The same rooms with Duke or the thing in them, made by asking Gemini to add the animal to the empty room: `porch/living/kitchen/bedroom-duke` (days 1 and 2), `living-it4`, `porch-a5`, `kitchen-torn` (A day 5 until the screen is mended), `yard-a6`, `kitchen-a7`, `kitchen-b5`, `bedroom-b6`, `kitchen-b7`. A `pet(...)` hotspot sits on the animal. The same files are the event pictures of each morning's narration.
**Every line is read over the place it talks about** (user, 2026-12-18): a morning's narration switches picture with `at(...)` / `cg(...)`; a line never describes something the picture on screen contradicts. A quick-time event only happens where its picture fits (`WHERE` in `game.ts`: under the table only in the kitchen, at a door only in rooms with one; the timed press anywhere).
Its visits: `qte-<route>-<tap|hold|mash>-<1|2>`, one camera angle per kind of event (his hand held out; from under the table or behind the door; the door being held), `1` for days 4 and 5, `2` after. Each kind has its own lines (`meet/won/lost.<route>.<kind>`).
Endings: `end-<route>-<kind>` shows who has the tape now; `tape-a.mp4`, `tape-b.mp4` are the recordings (640x480, date burnt in top left, a camcorder cut between days). Dates and numbers are printed by script.

Every shot of both recordings is a Gemini clip made from that day's still. Ask for the whole animal to stay in frame with its proportions as drawn, or the video turns it back into an ordinary dog. `cut_tape.py` can also move a still like a hand-held camera where a clip is missing.

Sources and scripts (`build_mydog.py`, `cut_tape.py`, `gen.mjs`, `vid.mjs`, `prompts/`, `video/`) are outside the repo, in the session notes folder, `art-sources/my-dog/`. The sign has one synth cue for both routes; the room tone is the engine's synth.
