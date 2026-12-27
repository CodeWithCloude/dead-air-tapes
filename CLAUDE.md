# dead-air-tapes

Web anthology of short analog-horror games (visual novel + point and click). One site, many tapes; each tape is one self-contained story.

## Start here
- Read `systems/INDEX.md` first, then only the file it points to.
- Stack: Vite + TypeScript, no framework. `npm run dev` (port 5183), `npm run build`, `npm run check`.
- Skills in `.claude/skills/`: `horror-director` to plan a tape and judge ideas; `entity-design` to design an Entity; `visual-novel` for script, routes, saves and reader tools; `game-ui-ux` for HUD and menus; `gemini-media` to make pictures, voice and room sound; `play-tape` to play a tape through before calling it finished.

## Rules for every tape
- One folder per game: `games/<id>/` with `CLAUDE.md`, `game.ts`, `text.ts`, `assets/`. The engine (`src/engine/`) is shared; never copy it into a game.
- **Ask before building a new tape** (`systems/new-game.md`): answers into `games/<id>/CLAUDE.md` first, then `game.ts`. No sample, demo or drafted story. Always ask where the story takes place.
- **Synopsis first** (user, 2026-12-27, every tape): send the user a short synopsis in chat, start to ending, and wait for the yes before writing the script, making pictures or voices; the same again whenever the story changes. Say which parts are your own idea (length, number of nights, names).
- The plan of a tape lives in `games/<id>/CLAUDE.md`, kept short. No StoryFlow. Do not invent plot the plan already decides.
- Questions to the user go out as a poll with options to pick (AskUserQuestion), never as a list of text to answer by typing.
- Tape 09 is the quality bar (user, 2026-12-21). New tapes match it in script, pictures, sound and testing; what that means: `systems/new-game.md`, "The bar".
- We are the makers; the player does the interpreting. Place things and leave them: no line, character, note, menu or box text points at the twist, says what the threat is doing, or voices the question the player should be asking.
- Read `systems/prompts/story-text.md` before writing a line and again after.
- **Ask before generating pictures** (user, 2026-12-24: it wastes tokens): say how many and why, wait for the yes. A character who stands in several rooms is one cut-out placed by the engine (hotspot `art` + `light`), never a new picture per room.
- **Designing something new: never attach a picture to Gemini**, words only. It edits the attached picture instead of making a new one (user, 2026-12-25).
- **Criticise your own work before handing it over** (user, 2026-12-28): play it, write down what is weak in order of importance, fix what can be fixed without the user, and only then send it, saying what is still not good.
- Look at every picture before it goes in. Sound cannot be heard by Claude: say so and send the user a sample.
- Never say something works when only a script checked it: say what was played and what was not.
- Commit and push only when the user says so; a push goes live, so check the site after it. A missing asset stops the whole shelf: no push without `npm run check`.
- Proposals never go against what the user chose; when a word could mean two things, ask.
- New design: say the interpretation first, make one test picture, wait for the user's yes, then make the set.
- Game rules (loop, puzzles, clock, endings, game over): `systems/game-rules.md`.
- Story text: `systems/prompts/story-text.md`.
- Pictures and sound are made with GeminiBridge, never with code. Prompts: `systems/prompts/` (rules, each tape's look, Entities, each tape's own prompts).
- **Never generate a video with Gemini**, for sound or anything else (user, 2026-12-21: it costs too much). Small sounds and room sound are synthesized; music may come from Gemini's music tool.
- Spoken voice: never Windows voices, never the video tool; see `systems/prompts/voice.md`. One test line first, or text only.
- A screenshot from the user is an example, not the whole job: fix every other place with the same problem.
- Two languages: Thai first, English row in the same table; English is the default. Logic never reads text off the screen.
- `npm run check` must pass before finishing.

## Web quality bar
- Hand-built look: VHS rental shelf. No stock gradients, glass cards, emoji icons or filler sections. Every element on a page has a job.
- Keyboard and touch both work; targets are 44px; `prefers-reduced-motion` is honoured; no hard flashing.
- Docs change in the same turn as the code (`systems/`, `todo.md`, `roadmap.md`).
