# Tape 06: Ajumma / ป้า

Approved by the user (2026-12-19). Source of truth: StoryFlow board `ajumma`. Do not change the plot here.

| | |
|---|---|
| Setting | A four-storey red-brick rental walk-up in Bongcheon-dong, Gwanak-gu, Seoul, 25 to 29 November 1996 |
| Player | "ผม", Kim Jae-hoon, 27, night shift at a printing shop. Narrator only: hands and shadow, never his face until the ID photo in the file |
| ป้า | Park Soon-ja, 61, room 301. An ordinary, very nosy neighbour with bad knees who cannot sleep. She never does anything unnatural. Called only "ป้า" / "Ajumma" in play |
| In the bags | Lee Eun-jung, 25, seamstress, his girlfriend and the real tenant of 302. **Never named or hinted before the file**, except ป้า's line on night 5 about the box "given in the summer" |
| Others | A patrolman (night 4 only), the landlord of 101 (seen only in the file) |
| Cover story | The 1995 district rubbish-bag rule: black bags are banned and fined, and ป้า opens every bag. The narrator never lies; he only never says what is in the bags |
| Truth | Told only by the ending file, in short document language |
| Never | A clock; a picture or description of the killing or the dismemberment; an opened bag, blood, smell; his face; ป้า doing anything impossible while real; highlights beyond the shared faint ring; telling the player whether an answer passed |
| Voice | Running narration, flat and exact about small things. His answers to ป้า are told, not spoken; ป้า and the patrolman speak only over a picture of them |
| Art | Photographs with the tape look (as tapes 02, 03, 05). The same woman in every picture. The real one always looks ordinary. The one from his head is distorted a little more each night (user, 2026-12-19): a plain shadow on night 1, neck and arms slightly too long on 2, an eye far too large in the peephole on 3, four figures too tall and thin on 4, a stalk of a neck and hands flat on the floor on 5, and a fully wrong face on the losing-his-mind picture |
| Content notes | Being watched and questioned, a figure staring at the camera, timed choices, a death and violence between partners reported in file language. No blood, no body |

## Rules of this tape
- 5 nights, no clock. One bag a night: take it from the balcony, corridor, stairs, ground floor, alley, lot. Dropping the bag ends the night; night 5 ends the tape.
- Two kinds of ป้า. The real one is always heard first (keys, slippers, a door, a knife on garlic) and must be answered. The one from his head makes no sound: look away. The tape never states this rule.
- Hallucinations and "do not be seen with the bag" moments are timed choices (`within`); an empty bar means he stood staring. Nights 1, 2 and 4 give one more, shorter chance. Game over (losing his mind, or being seen) goes back to the start of that night.
- Key items are the five traces, one from each night on until put away: pink slippers (corridor, 1), yellow toothbrush (bathroom, 2), pager (drawer, 3), receipt (jacket, 4), keys with the doll (hooks, 5). Put away = "not found" in the file; left = an exhibit with a photo.
- Ten puzzles: five obstacles that must be solved to go on, and ป้า's five questions (`talk` puzzles, one try, no feedback).
- Good = he is never found, normal = summoned once and gone, bad = ป้า calls the police and he is arrested. Engine judging is unchanged.

## Nights
| Night | Not there (timed) | ป้า asks | Answers that pass | Obstacle |
|---|---|---|---|---|
| 1 | a shadow crossing the end of the corridor | "New here?" | just moved in (story `new`) / been here a while (story `old`); a nod fails | gate code `1983`, the year on the stone above the gate |
| 2 | ป้า facing the wall on the landing | "Living on your own?" | `new`: alone, with the slippers put away, or alone and "the last tenant left them"; `old`: with my girlfriend | order `route`: past neither the grocery nor the dog |
| 3 | her eye in the peephole (before any bag) | "What fell on Saturday night?" | a cupboard (always); "I was out" only for `new` | mailbox code `486` (pager screen; the sticker gives 4, 8 and a curve) |
| 4 | ป้า in all four windows opposite | "Where did yesterday's bag go?" | up the hill only: she watched him from her window | order `fuse`, after hiding the bag from the patrolman's torch (timed) |
| 5 | ป้า sitting in his room, back turned | "Give me back the kimchi box from the summer" | `old` (or no story): "I'll wash it"; `new`: "which box?" | order `tie`, after standing in front of the torn bag while ป้า passes (timed) |

## Pictures
Rooms: `room` / `room-k1` (keys gone), `bath` / `bath-one`, `balcony-5` to `balcony-0`, `corridor-s` / `corridor` (slippers gone), `front` / `front-dark`, `alley`, `lot` / `lot-exc`, `building`.
The pictures of the one from his head (`cg-landing`, `cg-peep`, `cg-windows`, `cg-room-aunt`, `over-mind`) are built from the distorted `src/x-*` edits. `cg-peep` and `over-mind` each have `-l` and `-r` frames: the same still with the eyes rolled left and right, looped while the picture is up (user, 2026-12-19: the eye rolling belongs to the big close-ups of the one from his head, not to a passing moment with the real woman).
Events: `cg-shadow`, `cg-ask1/2/3/5`, `cg-landing`, `cg-peep`, `cg-kimchi`, `cg-windows`, `cg-stairs4`, `cg-beam`, `cg-patrol`, `cg-room-aunt`, `cg-stairs5`, `cg-dump`, `cg-plaque` (year printed by script), `map` (the alleys of the `route` puzzle, drawn by `map.py` with no words; added after the user found the puzzle too hard without it, 2026-12-19), `tr-<trace>` (the close look at each trace), `over-mind`, `over-cop`, `over-aunt`.
File: `rep-lot`, `rep-her`, `rep-id`, `rep-aunt`, `rep-landlord`, `ex-<trace>` (the same close-ups as police photographs). The file's text is real text on screen, in both languages.
Sources and scripts (`gen.mjs`, `build_ajumma.py`, `prompts/`, `src/`) are outside the repo, in the session notes folder, `art-sources/ajumma/`. Every picture of ป้า was made with `src/ajumma-1.webp` attached as the reference. No recorded sound yet (engine synth).
