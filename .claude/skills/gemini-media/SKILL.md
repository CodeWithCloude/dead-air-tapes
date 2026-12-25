---
name: gemini-media
description: >
  Makes a tape's pictures, spoken voice and room sound with GeminiBridge: a batch runner that skips
  what is done and stops at the limit, plus the checks each result needs. Use when a tape needs
  pictures, CGs, a cover, a voice line or an ambience, or when Gemini hits its limit half way.
  Not for prompt wording rules (`systems/prompts/`) or small sound effects (synthesized).
---

# Pictures and sound from Gemini

Rules and prompts: `systems/prompts/picture-rules.md`, `looks.md`, `entity.md`, `voice.md`. This is how to run them.

## Run
`gemini-job.mjs` needs GeminiBridge beside this repo (or `GEMINI_BRIDGE=<folder>`), its Chrome open (`start-gemini.ps1` there) and left open. One batch at a time, in the background.

```
node .claude/skills/gemini-media/gemini-job.mjs picture jobs.json <outdir>
node .claude/skills/gemini-media/gemini-job.mjs sound   jobs.json <outdir>   (voice or place, saved as .mp4)
node .claude/skills/gemini-media/gemini-job.mjs hear    <audio> <clips> <language>
```
- Picture job: `{ "name", "prompt", "attach": ["file"], "look": "second message" }` (`look` may be a list: a strong look often needs a second push); `attach` is relative to the jobs file. Sound job: `{ "name", "prompt" }`.
- Keep `jobs.json` and results out of the repo (scratchpad or the notes folder). Exit 3 = the limit: run the same line again later, done jobs are skipped.

## Pictures
1. Say the interpretation, make **one** test, wait for the user's yes. A new Entity gets its own test.
2. Base rooms first; later days and CGs attach their base.
3. A look (pixels, film) only sticks as `look`, a second message in the same chat. Asked in the first prompt, or on a finished picture in a new chat, it is ignored.
4. Look at every result, up to four on one sheet. Redo: wrong framing against the base (hotspots move), readable text, a face that reads as an ordinary person, a CG that shows the whole room again.
5. Describe wrongness as shapes, never as a feeling. "Smile" gives a cheerful man.
6. Save rooms and CGs 1600x1200, cover 900x1200, webp. Draw a 10% grid over each room and measure the hotspots.
7. Where script and picture disagree, change the script.

## Voice and room sound
**Do not use `sound` mode: it makes a video, and the user banned that (2026-12-21); tape 13's voice was the one exception they allowed.** Synthesize room sound; speech: `systems/prompts/voice.md`. What follows is kept for old tapes only.
1. One test line, the user listens, then the rest.
2. `hear` without giving it the script, compare line by line, redo what is wrong.
3. Pauses for cutting: `ffmpeg -i x.mp4 -vn -af "highpass=f=200,silencedetect=n=-33dB:d=0.35" -f null -`
4. A place: look at `showspectrumpic` first. Steps or evenly spaced bars are music: reject. Loop it with a crossfade of its end into its start.
5. Claude cannot hear: say so, and send the user a short sample.
