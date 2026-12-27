---
name: entity-design
description: Designs an analog-horror Entity in the look the user approved for tape 13, a realistic hand-painted creature inside an ordinary old photograph, with one wrongness and one pose. Use when a tape needs a new Entity, when one looks flat, funny or generic. Not for running Gemini (`gemini-media`) or planning the whole tape (`horror-director`).
---

# Designing an Entity

Approved by the user on 2026-12-25 after many failures. Approved pictures: `art-refs/tape-13/` (not in git); prompts: `systems/prompts/tape-13.md`.

## Order
1. **Where the body comes from.** Start from one human habit or gesture and take it literally: somebody who bends over backwards for others is an arch, a prayer that never ends grows out of the fingers. No line in the game explains it.
2. **One wrongness, pushed very far.** Everything else stays human: clothes, hair, manners. Two ideas in one body cancel out.
3. **A real expression, frozen**, that does not fit the body: a receptionist's smile, tears of joy. Never a blank face.
4. **Outline test.** Filled in black it must be known at once, and unlike the others.
5. **Size against the room.** It touches the ceiling, both walls, or has to fold.
6. **One pose for the whole tape**, facing the player, in the middle or hiding; tape 13 adds one small movement in 2-3 stills (`cg` with `frames`) and an Entity that never smiles (user, 2026-12-25). Only light and distance change: a part of it that passes for furniture, outline, face in the dark, whole.
7. **A colour of its own**: old gold and violet, boiled red, bone yellow.
8. Offer about four that frighten in different ways, say which is best and which is weak, and let the user choose from **pictures**. Ask how many pictures first.

## Prompt that works
Words only, nothing attached: Gemini edits an attached picture instead of designing. One picture per design, in this order:
- `Create a picture, 4:3 landscape, filling the frame edge to edge, in the manner of the most disturbing internet analog horror art. The place is a real, ordinary old photograph: <room, about 1980, lamp>.`
- `Into that photograph a creature has been painted by hand, realistically: rich dark digital painting with real volume, light and shadow, visible dry brush strokes, scratched ink lines, cracks, grain and dirt, lit by the same light as the room, casting a shadow in it. Painterly and physical, not flat ink, not a cartoon, not a clean 3D render. It is the centre of the picture, very large, perfectly still, facing us and looking straight at the viewer.`
- The body, its wrongness, colour, size against the walls, then the face and the eyes.
- `The picture is a worn copy of a copy: grain, faded colour, murky blacks. Deeply unsettling, wrong and sad rather than gory. No blood, no wounds, no text or numbers.`

## Second approved look: the face out of the black
Approved by the user on 2026-12-27 (tape 14) with "remember this style". Offer it for a new Entity beside the painted one above. Picture: `art-refs/tape-14/entity-face-1.webp`; full prompt: `systems/prompts/tape-14.md`, `entity-face`.
- Nearly the whole frame is pure black, almost no colour. Clothes melt into it; only the face, a strip of throat and one hand show.
- A long, narrow, flat, grey-white face with a thin straight nose. Eyes: deep black holes, not level, one tiny point of light in each.
- The one wrongness is the mouth: the jaw dragged straight down onto the chest, the upper corners pulled up into the cheeks, the skin at the sides in thin cords, dim teeth in long upright strips. Here the grin is wanted.
- Painted by hand, then photographed badly: soft smeared edges, grain, crushed blacks. The first test came out sharper than the user's references: ask for more blur and less light.
- Keep it for close views, and show the whole face once, late. From far away it is only a black hooded outline.

## Check before showing
- Funny? A caricature of a man laughing is; dim the light, or lose the teeth.
- Pasted on? A face lit more than its body looks cut out: say the face is in the room's light.
- Fantasy? Too much cloth and gold turns it into an illustration: plainer clothes, dirtier print.

## Rejected by the user
White oval head on a black body; flat ink; human or sewn skin as the idea; a mother; arms along the ceiling; eyes as the only idea; a cowboy with a long face; designs drawn with code.
