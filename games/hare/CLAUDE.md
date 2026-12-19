# Tape 07: The Hare and the Tortoise / กระต่ายกับเต่า

Designed with the user on the StoryFlow board `the-hare-and-the-tortoise` (cards `chosen` = the user's decisions, `proposal` = accepted drafts). Do not change the plot here.

| | |
|---|---|
| Theme | The fable retold with the tortoise as an Entity. Bright like a fable and a children's song until the tortoise finds the hare asleep; then the hare wakes, panics and runs in a loop, the world fades, a ring of spectators sings, and he asks the tortoise to run with him |
| Player | The hare, for the whole tape. Narrated in the third person like a fable read aloud. Young, boastful, kind to the crowd; talks fast when happy, cannot finish a sentence when scared |
| Others | Tortoise (the Entity: never speaks, never explains itself or the ring, same pace all game), owl (judge, the only one who speaks to the hare in the ring), frog (trumpet), boar (song banner), squirrel (carrot) |
| Setting | A fairy-tale meadow, no country, no year. Nobody has a name; they are called by their kind |
| Shape | Four parts, one engine night each, no clock: the race / the loop (three times back to the same oak) / the ring / running slowly beside the tortoise until it vanishes at the finish |
| Endings | Every ending: the tortoise is gone and the hare who crosses alone is an Entity. They differ in how much hare is left. Good: cartoon again, medal, hat, watch, song, but a shell-shaped shadow, and next morning he crawls up beside a new hare. Normal: half cartoon, remembers only the song, ears flat for good. Bad: real dusk, crawling at the tortoise's pace with a plated back, the film burns white |
| Game over | Running on ahead of the tortoise in part 4 (the oak again, a hare asleep under it, the bright tune starts over); lowering the hands or missing a third clap in the ring |
| Difficulty | Normal. Content notes: distorted bodies, sudden loud sounds, timed choices |
| Art | Three world stages. 1: original 1930s rubber-hose cartoon (white gloves, pie eyes, watercolour), general era style only, no existing character. 2: the same cartoon faded to sepia, lines doubled, scratches and dust (drawn into the picture by `faded()` in `build_hare.py`, stronger every loop). 3: photographs at dusk with a light tape look. The ring (part 3) is half and half |
| Sound | Part 1: the bright instrumental tune. Part 2: the same tune worn further each loop (`m-worn1..3`, the third one a single dragging note). Part 3: the ring's song, slow, voices and claps only, with words, in the reader's language (`m-ritual-en/th`). Part 4: wind and the shell dragging on one beat (`m-wind`, made by script). The opening chorus is a voice line (`song-en/th.mp3`) |

## Song (board card "เพลง")
Morning: กระต่ายกระโดดไวไว / เต่าคลานไปช้าช้า / ใครแวะนอนใต้ต้นไม้ / ตื่นมาเส้นชัยไม่รอ. In the ring the last line becomes ตื่นมาเส้นชัยยังรอ. English rows in `text-race.ts` (`in.song`) and `text-box.ts` (`song.c1..4`).

## Key items (the hare's own things) and puzzles
| Item | Where | Lost if |
|---|---|---|
| Carrot | squirrel, part 1 | eaten on the spot; in part 4 it is a dry root |
| Straw hat | in the grass when he wakes, part 2 | he follows the tracks without picking it up |
| Pocket watch | in the stream, first loop (hands run backwards) | he leaves the stream without it |
| Red neckerchief | on a thorn in the bramble path | he walks through |
| White glove | dropped holding the owl's hand; on the ground after the song | he goes to the tortoise without it |

| Puzzle | Kind | Clue | The rough way past |
|---|---|---|---|
| `stones` (part 1) | code `12457` | numbers painted on the stones; the frogs (3, 6) have green spots | leap across, land on a frog |
| `signs` (loop 1) | order | the course map (`map.webp`, drawn by `map.py`, no words) | follow the sign |
| `tracks` (loop 2) | pieces 3x3 | the trail picture, with a stone, dandelion, twig and puddle | push through the brambles |
| `song` (part 3) | order | the boar's picture banner (`cg-banner`), also seen at the start | hum along |
| `planks` (part 4) | code `135` | the muddy footprints on planks 1, 3, 5 (counted from this bank) (numbers printed by script) | wade across |

The clapping is not a puzzle: six timed choices (3 s), a miss is a late bar, the third miss or lowering the hands is game over.

## Pictures
Scenes: `start-1`, `stream-1` (= `stones`, numbers printed), `stream-2` / `-nowatch`, `stream-4`, `oak-1`, `oak-2a` / `-nohat`, `oak-2b`, `oak-2c`, `bush-2` / `-noscarf`, `ring-2`, `ring-3` / `-noglove`, `hill-4`, `finish-4`.
Events: `cg-sing`, `cg-flag`, `cg-banner`, `map`, `cg-sleep` (also the run-ahead game over), `cg-come`, `cg-tracks`, `cg-watch`, `cg-oak3`, `cg-ring`, `cg-center`, `cg-hand`, `cg-clap1..3`, `cg-turn`, `cg-ask`, `over-clap`, `cg-run`, `cg-reflect`, `planks`, `cg-shell`; endings `end-good`, `end-normal`, `end-bad`.
Sprites (cut from green): `hare-1/2/3` (one per stage), `owl-1/2`, `frog-1`, `boar-1`, `squirrel-1`, `tortoise-1` (standing in the start scene only; it never speaks).
Sources and scripts (`run.mjs`, `mkprompts.py`, `build_hare.py`, `map.py`, `audio_hare.py`, `src/`) are outside the repo, in the session notes folder, `art-sources/hare/`.
