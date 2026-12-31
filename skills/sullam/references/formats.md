# Formats

## Hooks (first second)
Pick one: finished beauty that suddenly breaks · impossible scale (tiny next to huge) · something about to happen (falling, filling, about to touch) · a wrong object in a normal place · a question the picture asks by itself. Then keep a promise open until the last fifth of the film.

## Ladder (22 to 45 s)
The same shot gets better one named upgrade at a time.
1. **0 to 2 s** the finished result, moving, best angle.
2. **Break** with an impact: back to grey boxes. This contrast is the joke and the hook.
3. **6 to 10 upgrades**, 1.8 to 3 s each: wipe, name (1 to 3 words), a matching sound, then about a second to enjoy it. Order by visual jump: water or ground, sky, light and shadow, place, life, hero, motion, particles, lens. Alternate big and small jumps.
4. Each step answers the fault the viewer is already seeing ("the sea is flat" then water).
5. **The hero itself keeps upgrading.** It gets at least three of the steps and the first of them before 30% of the film: cubes, then smooth clay shape, then real materials and colour, then its lights or moving parts, then dust and speed. Never leave the hero as two grey boxes while only the scenery improves: that is what the viewer came to see.
   - Cubes that fly in and build the object, then a glowing frame that passes over it and leaves the real one behind, are ready in `sullam/blocks.js`. The build takes 1.2 to 2 s. Give the early steps a designed place too (deep blue or dark studio with a faint grid and a soft shadow), not a dead grey plane.
   - The most beautiful angle comes at about 80%, with one real action: a jump, a drift, a door opening, a pour.
6. **End** on the full scene with one call, moving in a way that can loop to the first frame.
One world, one hero, one continuous camera path for all levels. Both sides of a wipe use the same camera. Write a level as switches (`on(3)`), never as separate scenes. Change the shot size at least three times (wide, close on a detail, low angle): the camera is one path but not one distance. The hero stays 55 to 85% of the frame width.

Works for anything with stages: a game, a room, a car, a shop front, a logo, a plate of food, a city.

## Story (20 to 100 s)
Starter: `story`, one continuous camera. No cuts is the default because the viewer never gets a moment to leave.
- **The camera is one path** (`CAM`, read by `keys()`) and it always looks at a subject (`aimAt()`: boat, person, tower), handing over slowly from one to the next. Do not type target coordinates by hand: the hero leaves the frame between keys. Keep the camera 3.5 m or more from a moving person's path. Look at one frame per second of a one-take film, not only at the key moments. Change shot size by moving: far, close, over the shoulder, up, away. Hide jumps in place or time by passing behind a wall, through a window, into dark, or by turning to the sky.
- The world has real sizes: person 1.75, door 2, house 6, ship 20+. Something large and something tiny in the same picture gives scale.
- Light tells the feeling and changes with it: write the two or three light states first, then move between them.
- True events: check date, place and names in at least two sources, write them in PLAN.md, and never invent a quote. Say what is imagined.
- With narration: voice first, then `voice.js` gives the times. 2.2 to 2.6 words per second. Without narration, the rules below.

**Without words**
- One want, one obstacle, one turn, one cost. The viewer must be able to say each in five words.
- Everyday situation, clear emotion. The turn comes from something planted earlier, not luck.
- 6 to 10 shots: where we are, want, try, worse, lowest point (hold still for 0.6 s and cut the music), turn, payoff, last look.
- Feelings through distance, speed, light, tilt and posture; avoid faces unless the model has real ones.
- Change shot size every cut. Keep movement in the same screen direction across a cut.
- Write the scene list as `SCENES=[{at,to,draw}]` in one world, cameras per scene.

## Scenes: shop, service and offer ads (12 to 25 s)
Starter: `scenes`. The default for a small business: bold, readable, full of colour.
- **4 to 6 scenes, 2 to 3.5 s each. Every scene gets its own ground colour** from the brand palette (dark, light, accent, deep second colour). The same background for more than 4 s feels like one slide.
- **A different cut each time**, chosen by what is on screen: `iris` out of the round thing the eye is on, `wave` (with a `color` band) for a reveal on a beat, `slats` or `steps` only for hard-edged subjects such as tech and sport, `push` for the next topic, `zoom` through a card or a window. 0.45 to 0.6 s. Never the same kind twice in a row.
- **The first second moves a lot:** something opens, falls or arrives large at once. One object that only turns or swells slowly was the most common complaint in blind tests.
- **Words are large:** `fit:` makes a line fill the width, `enter:'slam'` lands it. One scene shows the name alone, as large as the screen allows.
- **Fill the frame.** Product 55 to 85% of the width, or cropped on purpose. If the lower third is empty in two scenes, make the subject bigger or move it down.
- Change the size between scenes: extreme close, medium action, full product, name, product with button.
- Show the product being made or used in one physical action (squeezed, poured, wrapped, opened), then finished.
- The last scene: name, product, one `button()` with a press. Leave a clear gap between every text and the button.

## Motion (12 to 40 s)
Starter: `motion`. For an idea, an app or a service with nothing to photograph. The dot is born in the first frame and is still there in the last one.
- **One object lives through the film** and becomes each next thing (ball, bar, phone, badge, line, logo). No fades between scenes: every change is a transformation with a cause.
- Moves have weight: squash on impact, overshoot, follow-through, a small wait before a big move. Nothing moves at constant speed except things that turn.
- Words are part of the picture: they get hit, pushed, typed, uncovered. Up to 4 at once.
- 2 to 4 seconds per idea, change on the beat. 100 to 128 bpm.
- Real screenshots for a real app. Charts only with the user's real data; otherwise label them as an illustration on screen.
- 3D and flat shapes mix well: `s.paint(s.render3d(...))` first, shapes on top.

## Product (15 to 35 s)
Hook with the viewer's problem (0 to 3 s), the problem felt (3 to 6), the thing itself large and lit (6 to 11), how it works in one physical action such as opening, x-ray, passing through (11 to 17), one proof (17 to 22), call (last 4 s). Real screenshots for real software; do not redraw someone's interface from memory. Real numbers and real features only. Keep the brand's own colours and type.

## Explainer (25 to 60 s)
- One question, answered. Start with the surprising part of the answer.
- Turn each abstract idea into a physical thing with weight: pressure is a filling tank, risk is a leaning tower, compounding is a growing stack.
- New focus every 3 to 5 s, same object carried from beat to beat so nothing needs re-explaining.
- With narration: get the voice file first, measure each sentence, then set the cues from it. Pauses over 0.25 s between sentences feel dead.

## Pace
Fast in, hold, fast out. Never slower than one visible change every 2.5 s, never faster than the eye can read (0.35 s per word plus 0.4 s). If there is a beat, cuts land on it: `at(n)=n*60/bpm`.
