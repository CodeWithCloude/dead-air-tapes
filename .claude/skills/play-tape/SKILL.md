---
name: play-tape
description: >
  Plays a tape in the browser pane from the first line to its ending with real clicks and keys, and
  looks at what the check script cannot see: mini-games, game over cards, crops, phone size, which
  recording plays. Use before calling a tape finished, or after changing the player, a puzzle or
  pictures. Not for reachability or missing text (`npm run check` does that).
---

# Play a tape through

1. `npm run check`, then `preview_start` with `dead-air-tapes`. Port taken: somebody's server is running; open its address, never stop it. After a server restart, load the page again or old code keeps running.
2. In `javascript_tool`: `const { default: P } = await import('/.claude/skills/play-tape/drive.js?' + Date.now()); P.keep('<id>')`. `keep` puts the player's own save, progress and settings aside; end with `P.restore()`. After a reload run the import again.
3. Open `#/play/<id>/new` and go: `P.read()` reads on to the next stop, `P.go('Spot', 'Spot')` clicks spots by name, `P.pick('part of the option')` answers. While a computer screen is up `go` clicks its icons and links too. Each returns where it stopped: `EXPLORE`, `SCREEN`, `CHOICE`, `PUZZLE`, `END` or `STUCK`.
4. At each new mini-game take a screenshot a second later (an earlier one shows the last frame), play it wrong once, then right. Think through: let go under the pause menu, Space without a click first, time to read every option.
5. Every game over: `P.over('<id>', night)`. The card's picture shows heads and hands (crop per picture in `player.css`), the text says what happened, "back" works.
6. Phone: `resize_window` mobile, `P.at({ night, scene, queue })` to jump, in Thai and English. Nothing timed may need scrolling; the longest line fits its box.
7. Sound: `P.heard(async () => { ... })` lists the recordings fetched while it runs.
8. Read a day of the script aloud in your head against `systems/prompts/story-text.md`: clipped lines come back when nobody looks.

Report what was played and what was only checked by script.
