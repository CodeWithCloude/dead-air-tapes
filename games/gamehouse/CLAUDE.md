# Tape 04: GameHouse

Approved by the user. Source of truth: StoryFlow board `gamehouse`. Do not change the plot here.

| | |
|---|---|
| Setting | USA, 1999: a rented room, and a seventies suburban house inside a console game. No place name |
| Player | "ผม", Thomas, 29, alone, buys games and never enjoys them, remembers his childhood only dimly. Nickname on the save: TOMMY |
| The angel | A demon posing as the tutorial helper: school-play robe, paper wings, wire halo, pale blank face, one hand raised. Polite, never threatens, cannot see where her house is broken. **She never smiles and has no red cheeks.** Under suspicion her face grows longer, whiter and black-eyed on the polygon body; her true form is an **analog-horror entity**: a wrongly copied photograph of a woman, burnt-out white, in the dark. **She never explains herself** (the user's order): as herself she can only repeat lines from her own tutorial, in a voice with a second, lower one under it that sticks like a scratched disc. The truth is told by Tommy's last note, handed over at the front door |
| Tommy | The real boy, nine, inside since 1979. Writes the pencil notes, hid the five things. Seen in the mirror |
| The truth | The thing lived in a dollhouse, then a board game (1978), then this disc. It kept Tommy and sent home a copy so that nobody would look for him. The copy is Thomas. He only came back to play; nobody called him. **Said in the good ending only** |
| Why glitches | Doing her lessons makes the house real. Breaking it in five places makes the front door forget to bring you back |
| Never | A clock, a suspicion meter, a smile, scars, phone calls to the mother (the user cut them), blood, jump scares, highlights beyond the shared faint ring |
| Voice | Running narration told aloud, no clipped lines |
| Art | In the house: crude polygons with photographs as textures. His room and the outside: photographs, mild look of tapes 02 and 03. She as she is: black-and-white old recording, no movie-monster detail. The rooms dim for good after the third break (`-2` pictures) |
| Sound | One sweet console tune, a step further gone for each broken place. Her voice is never a plain woman's: a lower voice says the same words under hers in every line, and where she shows herself the low voices lead and the line drags and sticks. Every line of hers is spoken in both languages (Thai: local F5 server `female_04`; English: Windows Zira) |
| Content notes | A child shut in, misled by somebody kind, distorted faces, unreality |

## Rooms
| Room | Lesson that opens the break | Break (puzzle) | Thing (key item) | Optional lesson |
|---|---|---|---|---|
| Living room | turn on the lamp | order: back to corner, menu, step, close | die, behind the wall | warm hands |
| Kitchen | sit at the table | code `2561` (fridge magnets) | spoon, drawer while all is stopped | wash hands |
| Upstairs | look at the portraits | pieces 3x3, lid of the board game | little man, behind the frame afterwards | straighten a frame |
| Bathroom | brush teeth | code `2143` (count in the mirror; `1130` gets a remark) | pencil, through the mirror | fold the towel |
| Bedroom | - | order: save, front door, pull card, put back, load; the only one that can be skipped | key, under the mattress | tidy the toys |

The places behind a break can be entered again, so no thing is lost for good. The four notes go into the tray (not key items) and can be read again there; the opened cabinet also reads the fourth one again.

## Suspicion (`level`)
After breaks 1 to 4 she asks one question: a smooth lie 0, a clumsy one +1, the truth +2. An optional lesson -1. At 4: game over, then back to before that question. Her face shows the level (`talk-0..3`, `her-0..3`). Wrong puzzle answers never count.

## Endings
| Ending | When | What |
|---|---|---|
| Good "Power Off" | all breaks, all things | he leaves with Tommy, two on one save, and wakes as one person with both memories |
| Normal "Corners" | one of the two | out, but some things at home have corners |
| Bad "Next Stage" | neither | a week of ordinary life, then she is on the sidewalk: first stage cleared |
| Game over "New Game" | suspicion 4 | the tutorial starts again and he does not know her |

## Pictures
Rooms by id; `living-dark`, `void-die`, `mirror-pencil` are the versions before something is done; `cg-freeze` is also the stopped kitchen. Names, numbers, the box title and the save screen are printed by script.

Sources and scripts (`build_gamehouse.py`, `audio_gamehouse.py`, `voices_gamehouse.py`, `prompts/`) are outside the repo, in the planning session's notes folder, `art-sources/gamehouse/`.
