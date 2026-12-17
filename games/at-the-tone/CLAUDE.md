# Tape 02: At the Tone (เมื่อสิ้นเสียงสัญญาณ)

Approved by the user. Source of truth: StoryFlow board `at-the-tone` (hidden truth, tells, art card). Do not change the plot here.

| | |
|---|---|
| Setting | Telephone exchange, small US town, night of Sunday 26 October 1986. Clocks go back, so 1:00 to 2:00 happens twice. No town name |
| Player | "ผม", night technician, six years on nights. Narrates the whole tape |
| Co-worker | "พี่เขา", man in his fifties, unnamed. The player's safe place, and the same thing as the voice on the line. Knows only what went through a telephone; never gives a wrong hint; avoids 1:51; stays kind to the end. No line may say what he is |
| Others | Time lady on the line (mixes other people's voices in hour two), the old man who calls nightly, the 1967 operator (photo, card, book only), the real co-worker outside (grumpy) |
| Never | Him and the line speaking at once; threats, transformations, jump scares, blood; names for anyone; highlighted items |
| Voice | Flowing narration with joined sentences, as if told aloud. No clipped punch lines |
| Art | User's choice: photographs pushed into an early-90s game look (low resolution, crushed blacks, burnt orange skin, violet shadows, hard sharpening). Mild in hour one, strong in hour two. All of it is inside the pictures, nothing is added by the player. Every pose of the co-worker is edited from one base photo. Hour two: same poses, eyes very slightly wider apart, smile identical, wearing the player's navy jacket |
| Music | None, by the user's choice. Each room has its own ambience instead, `a-<room>-1` / `-2` (the scene's `music` slot); hour two is the same room slower, lower and duller. Booth only `-2` |
| Sound | Room sound recorded with Gemini, synth phone bell. What comes down the wire is spoken in both languages (`v-*.mp3`, beep included; user approved publishing the Windows voices, knowing Microsoft's terms on recordings are unclear). Only the line speaks, never him. `v-last` is the only place 1:51 is said |
| Text box | Near-black with burnt orange edge and name plate (`theme` in `game.ts`) |

## Pictures
| Files | What |
|---|---|
| `<room>-1`, `<room>-2` | rooms, hour one / hour two (`booth` only `-2`) |
| `him-smile/cup/side-1,-2` | co-worker while talking |
| `him-sit-1,-2` | him in his chair, a rectangle cut from the same room picture |
| `late-<room>` | him standing in each room after the booth call, cut the same way |
| `door-late`, `cg-door` | the shape behind the glass |
| `photo-1`, `her-1,-2` | staff photo (puzzle), close on her each hour |

Source photographs and the scripts (`look.py`, `build_art.py` for pictures; `voices.py`, `tts.ps1` for voices, made with the voices installed in Windows: Zira, David, Mark, and Pattara, who is a man, so the Thai time lady is his voice reshaped; `grab.mjs`, `ambience.py` for the room sound, from Gemini chat `73fe66e6472f4218`; it writes notes into most tracks, so check each one's spectrogram) are kept outside the repo in the planning session's notes folder, `art-sources/`.

## Time
Two hours, 15 real minutes each, on the engine's `nights`. Break room clock stands still in hour one only (`still`). Hour one ends when time runs out or at the master clock (after the old man's call). Hour two running out = game over.

## Solution
| Item | Where | When |
|---|---|---|
| Test handset | locker, break room | any |
| 1967 time card | behind the card rack, hall | any |
| Staff photograph | torn photo puzzle | any |
| Duty book | desk, old operator room | any |
| Tape of calls | call order puzzle | hour 2 |
| Her reel | booth drawer | hour 2 |
| Front door key | key cabinet, break room | hour 2 |

| Puzzle | Kind | Answer | Clue |
|---|---|---|---|
| Time machine cabinet | code | `0143` | poster in the hall, 555-0143 |
| Torn photo | pieces 3x2 | - | wastebasket |
| Calls | order | tells time, repeats, asks about dinner, a man answers | dates on the complaints |
| Booth door | code | `2247` | clock-in time on the 1967 card |
| Booth drawer | code | `0151` | handset in the switch room skips 1:51 |

## Beats and flags
- Intro choice `hello` / `thanks` / neither: he echoes it on first talk in hour two.
- `walked` (looked at something) opens the sit-down with him, then the old man's call: `warned` / `chance`, paid off at the break room phone in hour two.
- Script in the booth: the real one phones, `call`. From then he stands in every room; knocking at the front door. Door needs the key; walking to it calls the ending.

- Told outright since the user found it unclear: why the clocks go back (co-worker, intro), that the 1967 operator vanished (duty book), that the voice stopped being hers (after the calls), and that he and the line never talk at once (first knock). What the thing is stays unsaid.

## Endings
Good "The Correct Time", normal "Please Hang Up", bad "At the Tone", game over "The Extra Hour". Having every item implies every puzzle, so normal is always "all puzzles, an item missed".
