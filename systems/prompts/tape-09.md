# Tape 09 Water: prompts

Look approved by the user on `living-1` (2026-12-21).

How the look is made: Gemini draws a clean photograph first, whatever the prompt says. The look comes only from a second message in the same chat: "Keep this exact picture … make it look like a scanned photograph shown in an early-1990s PC adventure game: lower resolution with visible soft pixels, slight colour banding, faded warm colours, a little burnt orange in the highlights, shadows a bit crushed and violet". Sending a finished picture to a new chat with that line gives back a near copy.

| Piece | Words |
|---|---|
| Place | a small wooden two-storey family house in a rural Japanese river town in autumn 1986: tatami, sliding paper doors, a kotatsu, a transistor radio on a low shelf |
| Look | a real photograph turned into an early-1990s computer game picture, lightly: slightly low resolution, soft pixel blur, faded warm colours, blacks a little crushed; fills the frame; no text, numbers or people unless asked |
| Light by day | days 1 to 4 overcast daylight / days 5 and 6 greyer, curtains drawn, damp / day 7 dim, wet sheen on surfaces |
| Kenji | a Japanese man in his forties, thin, unshaven, grey cardigan over a white shirt |
| Yui | a seven-year-old Japanese girl with a bob haircut, flushed with fever, pale yellow pyjamas |
| Mrs Sato | a Japanese woman in her sixties, grey hair in a bun, flowered apron |
| Mori | a Japanese man in his thirties, water-plant work jacket |
| Changed, stage 1 (Sato days 2 to 4) | still a person; hair and face soaking wet, water dripping from the chin; eyes two round dark discs with almost no white; mouth a flat closed line (ref 4). Approved test: `cg-sato-cup`, attach it for her. Gemini does not draw extra finger joints, so the script does not mention them |
| Changed, stage 2 (Mori day 5 on, the river) | arms and legs stretched long like cables, fingertips touching the ground, neck too long (ref 1 to 3); a human face with a mouth too wide on small teeth; soaked clothes |
| Kenji changed (ending `end-417`) | so tall his neck is bent sideways against the ceiling, stiff, one arm level with a glass; "his head moved during a long exposure: the face is smeared into a pale streak, two dark round holes for eyes, one long dark oval for a mouth" (ref 5). Asking for a "smile" gave a cheerful man |

| Base picture (attach it) | For |
|---|---|
| `living-1` | `living-2/3`, `cg-notebook`, `cg-photo`, `cg-radio-last`, `radio` |
| each room's `-1` | that room's later days |
| `cg-sato`, then `cg-sato-cup` | Mrs Sato, before and after she changes; `cg-sato-cup` also for Yui in `over-fake` |
| `genkan-1` | `hold-1/2/3`, `cg-knock`, `over-mori` |

A later day of the same scene is an edit of its base: "keep the room, framing and every object; change only the light and the damp".
