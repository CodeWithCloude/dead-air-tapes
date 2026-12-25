# Spoken voice

**The video tool is banned** (user, 2026-12-21: too costly). **Tape 13 is the exception** (user, 2026-12-25: Gemini voices allowed; the user was told they come from the video tool and approved each test). For any other tape, do not run the steps below or `gemini-job.mjs sound`; they only record how tape 09's radio was made. A tape without another source of speech shows its lines as text.

## How tape 09's voice was made

Gemini has no speech tool, but its video tool speaks, Japanese included (first line approved by the user, 2026-12-21, tape 09's radio). Make a video, keep only its sound. The `gemini-media` skill runs all of this.

1. New chat, then `node pick-tool.mjs "สร้างวิดีโอ"` in GeminiBridge (`tools/gemini-mcp/`): the video tool must be picked again in every chat.
2. `send` one prompt with no attachment. A clip is 10 seconds: one long line, or two short ones with "a full two seconds of silence" between them so they can be cut apart.
3. Wait for the `<video>` on the page, fetch its source through the page (as `download-track.mjs` does), save the `.mp4`.
4. `ffmpeg -i clip.mp4 -vn` keeps the sound. Cut on the silences, trim, save `<name>-en.mp3` and `<name>-th.mp3` (the same file twice when the voice speaks neither) and list it in `audio.voice`.
5. Claude cannot hear: have Gemini write down what is said in the clips and compare, then the user listens.

Prompt that works: `A still close shot of <the thing that speaks>. Nobody in view, no music. From the <radio speaker> <who, how they speak>, standard <language> pronunciation. The voice says exactly this, once, in <language>: 「…」 Nothing else is said. No text or captions on screen.`

- Write the line in the language's own script; names and odd readings in kana. Commas give the pauses.
- Describe a voice in the same words every time; it still shifts a little between clips, and a radio filter hides that.
- One test line first, the user listens, then the rest. One job at a time; stop at the first "limit" answer.
- A pause in a too short line gets filled with "er": give it a longer line, or the same line twice, and keep the better take. Long numbers in kana.
- Room sound too: the music tool writes notes even when told not to; the video tool ("only the natural sound of the place, no music at all") records a place. Look at the spectrum before using it: steps and evenly spaced bars are notes.
