# Tape 03: The Lift (ลิฟต์)

Approved by the user. Source of truth: StoryFlow board `lift`. Do not change the plot here.

| | |
|---|---|
| Setting | Apartment tower in the USA, 1980s to 90s, 27 floors, one working elevator. No place name, no year on screen |
| Player | "ผม", a man three days into apartment 1904, boxes still packed. Never named or seen |
| The thing | "มัน", a demon: pure black, flat as a sheet, wide flat head, only two eyes and a mouth, on the ceiling, long grown-out limbs. Must also be seen outside the elevator doors from inside. Slow, polite, never threatens; believes "ที่นี่ดีกว่า" |
| Others | Dead tenant of 1904 (his notes only, unnamed), night guard in the lobby, writers of the rules on the walls |
| Why this elevator | The ritual needed a door that shuts in one place and opens in another. He laid a way from the elevator to 1904 with four things on four floors; the bell, last, had to be rung in the room, and his heart gave out first. So every floor leads to 1904, and the last button has no number |
| Never | A clock or any talk of a time limit; names; food in an ending; his reason for the ritual (the notes refuse to say); blood, jump scares; highlights beyond the shared faint ring |
| Voice | Flowing narration, as if told aloud. Key facts said outright (guard, five notes) |
| Art | The look of tape 02: photographs pushed into an early-90s game look. Mild in the real building, stronger on every floor down |
| Sound | One Gemini elevator tune, slower and lower per floor, none in the third floor corridor; motor, door, ding and bell made by script; only the thing speaks, in both languages (Windows voices David / Pattara, lowered) |
| Content notes | Small spaces, darkness, missing people, a death, a ritual, a distorted face |

## Floors
| Floor | Room | Ritual thing (key item) | Puzzle (opens next button, gives a note) | Rule on the wall, used at the next door |
|---|---|---|---|---|
| 15 | boxes stacked wrong | candle, fridge | code `7316`, numbers on the boxes from the top | stand still, do not close the doors |
| 11 | unpacked, photos of me | salt, second bathroom | torn photo 3x2 | do not answer |
| 8 | sizes wrong, no window | mirror, pillow | code `7628`, wrong digits on the doors | not there = above you, do not look up |
| 3 | bed on the ceiling | rope, wardrobe | order: candle, salt, mirror, rope, bell | not home until the light over the doors is on |
| no number | room and elevator are one | bell, box | panel 3x3, lights nineteen; may be left unsolved | - |

A wrong move at a door = game over, then "before that door" goes back to the `mark`.

## Endings
| Ending | When | What |
|---|---|---|
| Good "The New Lift" | all puzzles, all things | it blocks the button and argues; bell; elevator breaks, is replaced, nobody goes missing again |
| Normal "Twenty-Eight Floors" | one of the two | the button comes and it does not stop you; the building has one floor too many |
| Bad "Looking for the Button" | neither | no button; a fifth notice in the lobby |
| Game over "Doors Open" | wrong move at a door | it keeps him company |

## Pictures
`room`, `c19`, `lobby`, `lift`; `c<floor>` corridors, `r<floor>` rooms, `blank`; `cg-first/ask/above/home` at the doors, `cg-blank`, `cg-block`, `cg-good/normal/bad/over`; `photo`, `panel` (puzzles). Button numbers are printed by script.

Sources and scripts (`build_lift.py`, `sounds.py`, `music_lift.py`, `voices_lift.py`, run from the repo root) are outside the repo, in the planning session's notes folder, `art-sources/lift/`.
