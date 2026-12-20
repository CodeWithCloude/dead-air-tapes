# dead-air-tapes

Web anthology of short analog-horror games (visual novel + point and click). One site, many tapes; each tape is one self-contained story; how many endings it has is up to the game (user, 2026-12-20).

## Start here
- Read `systems/INDEX.md` first, then only the file it points to.
- Stack: Vite + TypeScript, no framework. `npm run dev` (port 5183), `npm run build`, `npm run check`.
- Skills in `.claude/skills/`: use `visual-novel` for script, routes, saves and reader tools; `game-ui-ux` for HUD and menus.

## Rules for every tape
- One folder per game: `games/<id>/` with `CLAUDE.md`, `game.ts`, `text.ts`, `assets/`. The engine (`src/engine/`) is shared; never copy it into a game.
- **Ask before building a new tape.** Run the questions in `systems/new-game.md`, write the answers to `games/<id>/CLAUDE.md`, and only then write `game.ts`. No exceptions: no sample, demo or drafted story either. Design with the user first, build second.
- Never give characters Thai names on your own, and always ask where the story takes place (country, place) as part of the questions.
- The player is a visual novel: anime character sprite in front of the scene, name plate and text box (tapes 02 "At the Tone" and 03 "The Lift" are the exceptions: photographs reduced to a low-res, burnt-colour, early-90s game look, people and creature included; tape 04 "GameHouse" is late-90s console polygons with photographic textures; tape 05 "My Dog" is analog horror, frames from a 1997 camcorder with no sprites; tape 06 "Ajumma" is photographs again, as tapes 02 and 03; tape 07 is a 1930s hand-inked cartoon that turns into analog-horror photographs, full pictures and no sprites; tape 08 "Shoulder" is frames from a 1994 handheld camcorder, no sprites). No video-recording look in the player (no scan lines, grain, vignette or PLAY/REC overlay); tape 05's ending recording is a real video and may carry a camcorder date stamp.
- Story text reads like a novelist wrote it: natural spoken Thai, concrete detail, uneven rhythm. No AI-sounding or translated phrasing, no stock horror adjectives, no tidy three-part lists. Write running narration, as if someone is telling the story: sentences joined with connectives into paragraphs, never a stack of short clipped lines each landing like a punchline.
- The threat never confesses or explains itself (user, 2026-12-18): no villain telling its own story or motive. The truth reaches the player through what is found: notes, records, pictures, what other people left behind.
- Every important scene gets a full CG, and whoever speaks or has lines is always shown on screen (user, 2026-12-19).
- Designing any Entity's body (user, 2026-12-20): first gather real analog-horror references for its shape (search the web, show the user what was found and where from), and design from those, never from a guess alone.
- When the user sends a screenshot of a problem or a change, do not focus only on the spot they sent. It is an example, not the whole job: look at the whole screen and feature around it, find every other place with the same problem (other rooms, nights, scenes, tapes, the Thai and English rows) and fix those too, and add what the change implies should go with it (user, 2026-12-19).
- No line tells the player there is a hidden story or a truth they missed (user, 2026-12-19): no "nobody tells you what was in it", "he still did not understand all of it", "there was more I walked past". Endings, game overs and the box text say what happens, never that something is being kept back.
- A game over never just cuts off (user, 2026-12-20): every game over, on every tape, shows its own CG and a short text saying what happened to the player.
- Puzzles serve the story and must never be hard to solve (user, 2026-12-19): the answer sits close by in plain sight (same room or the next one), the prompt says what to look for, a wrong try gives a nudge, and no puzzle needs outside knowledge, guessing or a long search.
- Every clickable spot shows one clear, pulsing ring at its centre, on every tape and only while exploring (user, 2026-12-20; this replaces the old no-highlight rule). Nothing else marks items: no glow, outline or sparkle.
- Do not use StoryFlow (user, 2026-12-20: it wastes tokens). The plan of a tape lives in `games/<id>/CLAUDE.md`: the user's answers, then the story, kept short. Do not invent plot the plan already decides.
- Proposals never go against what the user chose (user, 2026-12-20): an option the user turned down must not come back as a hint, a picture, an ending or a detail (tape 07: the user turned down "the tortoise was once a hare", yet the plan hinted it). Before handing a plan over, check every proposal in it against the chosen answers; when a word like "realistic" could mean two things, ask, do not guess.
- Art and audio are made with GeminiBridge (MCP `gemini`). On an error or no image, press ↻ up to 3 times in the same chat before opening a new one.
- Never draw very important pictures with code (user, 2026-12-20): make them with GeminiBridge.
- Never fix or change a picture with code either (user, 2026-12-20): a picture that is wrong goes back to GeminiBridge, with the good picture of the same car, person or place attached as the reference.
- Look at every generated picture before it goes into a game (user, 2026-12-20; tape 08 shipped with pictures nobody had opened): no black bars, frame or broken strip at the edges, and the car, person and place must be the same ones as in the other pictures and as the script says (hood open or shut, where the car stands, who is driving).
- Core loop is fixed: collect items, solve puzzles to move on, beat the clock (tapes 03 "The Lift", 04 "GameHouse", 05 "My Dog", 06 "Ajumma", 07 and 08 "Shoulder" have no clock at all, by the user's choice; tape 07 has no items either; in tape 05 a day ends once its repair is done).
- The clock never moves while a mini-game (any puzzle) is open, and wrong answers never cost time. Quick-time events (tape 05) and timed choices (tape 06) are timed on purpose: the rule is about puzzles (user, 2026-12-18).
- Every tape carries a difficulty label: tapes 01 to 04 and 07 easy, tapes 05, 06 and 08 normal.
- Endings are not fixed at four (user, 2026-12-20): a tape may have as many as its story needs; ask the user how many as part of the questions. Where a tape uses the usual set, the engine judges it, never the game script:
  - good = every puzzle solved **and** every key item found
  - normal = one of the two
  - bad = neither
  - game over = a deadline's condition was not met in time (in tape 03, a wrong move in front of the thing; in tape 04, the angel's suspicion reaching 4; in tape 05, the third missed quick-time event; in tape 06, staring at or walking up to what is not there, or being seen with the bag; in tape 07, a third wrong way, a third missed clap, leaving the ring, or passing Samuel; in tape 08, falling for one of its deceptions)
  - a tape with one ending (tape 07, `oneEnding`) has that ending and game over, with no tally
  - a tape with routes (tape 05) has good, normal and bad per route, judged the same way on that run's own items and puzzles
- Two languages: write Thai first, add the English row in the same table (`text.ts`, or `src/i18n.ts` for the interface). English is the default; the switch is saved in prefs. Numbers and names go through `{placeholders}`. Logic never reads text off the screen.
- `npm run check` must pass before finishing: it proves text coverage and that every ending is reachable (on every route).

## Web quality bar
- Hand-built look: VHS rental shelf. No stock gradients, glass cards, emoji icons or filler sections. Every element on a page has a job.
- Keyboard and touch both work; targets are 44px; `prefers-reduced-motion` is honoured; no hard flashing.
- Docs change in the same turn as the code (`systems/`, `todo.md`, `roadmap.md`).
