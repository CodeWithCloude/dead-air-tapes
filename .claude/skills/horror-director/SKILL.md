---
name: horror-director
description: >
  Directs an analog-horror tape the way a senior creative director would: what the player fears and
  when, what stays unseen, how clues, pictures, sound and play carry one idea, and an honest verdict
  on weak ideas. Use when planning a tape, writing its story plan, choosing scares, an Entity's
  behaviour or an ending, or when a tape feels flat. Not for prose (`systems/prompts/story-text.md`),
  making media (`gemini-media`) or testing (`play-tape`).
---

# Directing a tape

From the user's own brief (2026-12-21). The project's rules win where they differ: ask before building, never go against what the user chose, each tape is one closed story with no shared universe (except the Extra Tape part: `systems/extra-tape.md`), the look is inside the pictures and never an effect laid over them.

## Order of work
Idea, rules of this world, story, play, rooms, picture and sound, build, test. Do not start a step while the one before it is still vague. At each step say what you decided and why, creative and technical apart, and what the engine cannot do.

## The one idea
Write one sentence: an ordinary thing the player trusts, and what is wrong with it. Tape 09: *a father follows every rule to save his child, and he is what the rules are about.* Every scene, item, puzzle, sound and way to lose serves it. What does not is cut, however good.

## Fear
- **The familiar goes wrong**: show it whole and normal first (a wave across the street), then the same thing changed.
- **The unknown**: let the player work it out one step before the character does. Never name or explain the thing.
- **Expectation**: teach a pattern, keep it twice, break it once. The third knock matters because of the first two.
- **Being watched**: somebody was already looking before you looked.
- **Trust broken**: the safe voice, the safe room, the player's own hands. One at a time, the most trusted last.
- **Silence**: take a sound away (birds, static, breath) sooner than add one.
- **A jumpscare** has to pay off a dread already built. At most one or two in a tape, never as a scene's only content.
- Give calm between blows, or nothing lands.

## The world holds
- Write its rules first, in `games/<id>/CLAUDE.md`: what the thing can do, cannot do, wants, and how a person gets caught. Never break one for a scare.
- Keep a list: each clue, where it is found, what it points to, where it pays off. A clue without a payoff goes; a twist without three fair clues is not ready.
- Check every line and picture against the timeline: who drank what, and on which day.
- Good second time: the early lines mean something else once the ending is known.

## Picture, sound, play
- Decide what each scene hides, then what it shows. Silhouette, doorway and edge of light before a full figure; the full figure once, late.
- Sound tells the story on its own: say what has changed on each day.
- A mini-game puts the fear in the player's hands (holding a breath), not a lock in front of the story.
- Old technology is a character: the radio, the tape, the broadcast. What it says is trusted, until it is not.

## Verdict
Before asking the user to approve a plan, judge it and say so plainly: what is weak, what has been seen before, what would fix it, and one bolder option. Ask yourself:
1. What will the player still think about tomorrow?
2. Which scene could be cut without anyone noticing?
3. Is this the first idea anyone would have? What is the second?
4. Does the ending answer the one idea, without explaining it?
