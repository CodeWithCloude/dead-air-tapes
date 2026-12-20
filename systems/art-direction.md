# Art direction

**Idea:** a video rental shelf after closing time. The site is the shelf, a tape's page is the back of its box, the player is a visual novel: backgrounds, a character sprite, a name plate and a text box, with no video-recording effects.

| Thing | Rule |
|---|---|
| Colour | Near-black `#0b0c0e`, paper `#e6dfcc` for stickers and primary buttons, one red `#c8371f` (REC, warnings), phosphor `#a9c4b3` (broadcast voice, found endings). Tokens in `src/styles/base.css` |
| Type | Chakra Petch for titles and labels, IBM Plex Sans Thai for reading, VT323 for keypad digits and tape numbers on the shelf |
| Card | Sleeve (3:4 cover, scan lines) on a paper rental sticker with a red top edge. One dot per ending = endings found. A boxed difficulty label (easy plain, normal inverted) sits by the length. Hover lifts the tape off the shelf |
| Picture | Always 4:3, shown clean. Night label and clock, where a tape has them, are small plain pills in the corners |
| Character | Anime visual-novel sprite (tapes 02 and 03 use photographs in an early-90s game look instead; tape 04 uses late-90s low-polygon figures with photographic textures; tape 05 has no sprites, only analog-horror frames from a 1997 camcorder: daylight for three days, then dark rooms under one lamp), centred, 86% of the stage height while talking; dimmed during narration. Text box: indigo `rgba(34,30,78,.88)` with a pale pink border and a pink name plate; a game's `theme` can replace these colours |
| Light | Until the light item is held the picture is slightly dim; afterwards a soft circle follows the pointer |
| Voice | Plain, short, second person. The horror is in what is noticed, not in adjectives. No jump scares |
| Motion | Slow and small. Nothing flashes hard. All of it stops under `prefers-reduced-motion` |

Avoid: gradients as decoration, glass panels, rounded pill buttons, emoji, glitch effects on body text.

## Entity
References: `art-refs/entity/` (seven pictures, not in git). They are a library to read from, not a template: for each tape take what fits its story and picture look.
- Realistic: a real thing photographed in the place, never a 2D drawing.
- Never attach the references to Gemini; put what is taken from them into words.

| From | Trait |
|---|---|
| ref 1 to 3 | body black and emaciated: stick neck, pole torso, limbs like cables, fingers like thin claws |
| ref 2, 3 | head too large, red-brown skin sagging like melted wax, hollow sockets with a white glint, long open mouth, bristles |
| ref 1 | a small pale mask-like face on a black body |
| ref 4 | human face out of black: eyes too round with tiny pupils, mouth too wide on small teeth |
| ref 5 | a man in a suit, face dragged sideways by blur: eyes two dark rings, mouth a long oval |
| ref 6 | a face like a bad photocopy, eyes at the wrong height and distance |
| ref 7 | long straight dark hair, hollow ringed eyes, mouth too wide, grey skin |

Prompting:
- Short prompts: only what the picture needs.
- The look of tape 07: harsh direct flash at night, heavy grain, colour almost gone, black beyond the light.
- A wrong face as plain shapes (two round black holes, a tall black hole of a mouth), never as a feeling.
- One creature, few traits.
- One test picture to the user before the set.
