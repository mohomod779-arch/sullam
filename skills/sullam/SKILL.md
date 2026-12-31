---
name: sullam
description: Turn one idea into a finished short film with sound, made entirely in code (three.js + canvas). Use for "make a video / reel / short / ad / intro / explainer", one-take 3D stories with a character, motion graphics, logo and app films, "upgrade ladder" reels (ugly version becomes beautiful step by step), product films, Arabic or English captions, voice-over timing, "make one like this video" from a reference, brand colours and fonts, and for improving a film made with this skill. Also when asked in Arabic - «سوي ريل / فيديو / إعلان / موشن / مشهد ثري دي / سلم ترقية / قصة / مثل هذا الفيديو». Not for cutting existing talking-head footage.
---

# Sullam (سُلّم)

One idea in, one finished MP4 out: picture, words, effects, music, measured checks. Everything is drawn by code, so there is no generation cost and any frame can be fixed alone.

`ENGINE` below means `node <this folder>/engine/sullam.mjs`. Speak the user's language in chat and on screen. Do not show them code or file names unless they ask.

## 0. First run
`ENGINE doctor`. If packages are missing, tell the user in one line that it downloads about 120 MB once, then run `npm install --prefix <this folder>`. If no browser is found (cloud sessions, a new Linux), run the install command that the error prints. If installs are blocked there, say so and stop; do not pretend to render. If only `webgl software` is OK, there is no usable graphics card: say renders will be slow, and use `--draft --w=432 --workers=1` until the last render.

## 1. Agree on the idea (one message, then wait)
Offer **three different ideas**, not three wordings of one. For each: the format, the first second in one sentence, what changes on screen, how it ends, length. Mark the one you would choose and why. If the user already gave an exact plan, or said to decide yourself, choose and continue.

| Format | Use when | Start from |
|---|---|---|
| **story** | an event, a character, a feeling, history, science told as a story | `--from=story` (one camera, no cuts) |
| **scenes** | a shop, food, service or offer; bold and colourful | `--from=scenes` (five grounds, real cuts, large words) |
| **motion** | an app, logo, announcement, idea with words | `--from=motion` (one shape becomes everything) |
| **ladder** | something can be seen getting better, step by step | `--from=ladder` |
| **product** | one physical product as a 3D hero | `--from=promo` |
| **explainer** | how something works, why, numbers | `--from=motion` for ideas, `--from=promo` for objects |

Read `references/formats.md` for the chosen format before writing the plan. It has the beat timings.

**Two ways to work.** Ask once if it is not clear. *Quick*: the user approves the idea, you do the rest. *Step by step*: stop for a yes after each of these: idea, script, still pictures of the hero and world, sound, final film. Use step by step for films over 40 s, for client work, and whenever the user wants control. Never redo an approved step without saying so.

**The user sent a reference** (a video file, or a link they can save as a file): `ENGINE ref <file> --dir=<p>`, open `ref/hook.jpg` and `ref/sheet.jpg`, read `ref/ref.json`. Tell the user in four lines what makes it work: hook, pace, look, sound. Take the pace, the structure and the feeling. Make a new subject, new words and the user's own brand. Never copy its characters, logo, script or music. Fast wipes, lightning and lights switching on can be counted as cuts, so check them against the picture.

**Brand.** If the user has a brand, ask for colours, font file and logo once, then set `brand` in `cues.js` (references/engine.md). Without one, choose a palette that fits the subject; do not leave the starter's cyan by habit.

## 2. Plan
Write `PLAN.md` in the project: hook, one row per beat (time, what the viewer sees, camera, words up to 4, sound), ending. Test it against these:
- **First second:** the best picture of the film or a clear contradiction, already moving. Never a title card, never a fade from black.
- **Every beat changes something visible.** If the picture could be a slide, redesign it. Panning over a still is not motion.
- **One thing per beat**, at most 4 words on screen. The picture explains, the words name.
- **Understood with sound off** by someone who knows nothing about the subject.
- **True:** never invent numbers, reviews, results or product features. If the user gave few facts, build on those; list any feature you assumed before you build, or first in the delivery message. Sample data is labelled as sample on screen.

## 3. Build
`ENGINE new <folder> --from=scenes|story|motion|ladder|promo`, then change `cues.js` (times, words, sounds) and `film.js` (picture). Read `references/engine.md` first; it lists every helper. Replace the starter's subject, palette, camera path and words. A new film must not look like the starter with new text.

Rules that keep it from breaking:
- Every frame is a pure function of `t`. No `Math.random`, `Date.now`, or state carried from the previous frame. Use `rng(seed)`.
- **People:** use `Person` from `sullam/actor.js`: a faceless storybook figure in a coat that walks, runs, sits, reaches and feels wind. It acts with posture and light, so keep it medium or wide, never a face close-up. **Animals and realistic people:** never out of balls and boxes, they look like toys; load a rigged `.glb` with a free licence (`references/engine.md`, Models). Other heroes that code draws well: robot, boat, car, tower, lamp, cup, paper, machine, planet.
- Light does more than detail: one strong sun or key, one soft fill, real contact shadow, haze for depth.
- The hero fills 55 to 85% of the frame width in feature beats, and the subject itself changes, not only its surroundings.

## 4. Look, fix, repeat (never skip)
You cannot judge a film from its code.
1. `ENGINE sheet --dir=<p> --at=...` with one time per beat. Open the image and look at it.
2. `ENGINE strip --dir=<p> --at=2.0:2.5` for each cut, impact and wipe.
3. Compare with `references/review.md`, write down the three worst faults, fix them, look again. At least two rounds. "No errors" is not "good". The last sheet must cover the whole film, opening and ending included, and be made after the last change. Older sheets are kept as `sheet_old1.jpg` and so on.
4. Then judge as a stranger: a separate agent that sees only the images and the one-line idea, if the user allows agents; otherwise go through review.md line by line yourself and say that you did.

**Voice-over.** Write `voice.txt`, one sentence per line, in the user's own dialect. Best is the user's recording: `ENGINE voice --file=<recording>`. Otherwise `ENGINE voice` uses the computer's free voice (say that it is flat and formal), or `--engine=elevenlabs` if the user already has a key. It writes `voice.js` with the time of every sentence: build the picture on those times, never the other way round. If it says times are estimated, check them.

## 5. Deliver
1. `ENGINE video --dir=<p>` builds the sound and renders. It is resumable: run the same command again after an interruption. On a slow machine give the user the printed time estimate first.
2. `ENGINE check --dir=<p>` must print `CHECK PASSED`. Fix every FAIL; explain any WARN you keep.
3. Give the user the file `out/film.mp4`, its length, and one honest sentence about the weakest part. You cannot hear: say the sound was measured, not listened to.

For a change request, edit only that beat, look at that beat, render again. Do not redesign what they already liked.
