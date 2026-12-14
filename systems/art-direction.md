# Art direction

**Idea:** a video rental shelf after closing time. The site is the shelf, a tape's page is the back of its box, the player is the tape running in a camcorder.

| Thing | Rule |
|---|---|
| Colour | Near-black `#0b0c0e`, paper `#e6dfcc` for stickers and primary buttons, one red `#c8371f` (REC, warnings), phosphor `#a9c4b3` (broadcast voice, found endings). Tokens in `src/styles/base.css` |
| Type | Chakra Petch for titles and labels, IBM Plex Sans Thai for reading, VT323 for anything the camera burns in (clock, PLAY, tape numbers) |
| Card | Sleeve (3:4 cover, scan lines) on a paper rental sticker with a red top edge. Four dots = endings found. Hover lifts the tape off the shelf |
| Picture | Always 4:3. Scan lines, grain, a slow tracking band and a vignette are CSS layers over the art |
| Light | Until the light item is held the picture is dim; afterwards a soft circle follows the pointer |
| Voice | Plain, short, second person. The horror is in what is noticed, not in adjectives. No jump scares |
| Motion | Slow and small. Nothing flashes hard. All of it stops under `prefers-reduced-motion` |

Avoid: gradients as decoration, glass panels, rounded pill buttons, emoji, glitch effects on body text.
