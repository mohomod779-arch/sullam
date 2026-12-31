# Engine

A project is `cues.js` (data: size, fps, duration, events, music) and `film.js`:
```js
export default { async setup(s){ return st }, draw(s,t,st){ s.begin(t); /* paint everything for time t */ } }
```
`setup` runs once. `draw` may be called for any `t` in any order, twice, or in parallel.

## Stage `s` (sullam/stage.js)
- `s.W s.H s.k s.g` size, scale (1 at 1080 wide), 2D context. Multiply pixel sizes by `s.k`.
- `s.render3d(scene,cam,look)` returns a canvas; `s.paint(canvas,alpha)` puts it on the frame. look: `exposure .7-1.6, bloom 0-.6, threshold, contrast, saturation, vignette, grain, warm, raw:true` (no grading, for "ugly" levels).
- `s.wipe(canvas,k,{dir,color,slant})` reveals a second render behind a bright slanted edge.
- `s.text('words *accent*',{at,out,y,size,x,color,accent,plate,maxW,pace})` word by word, Arabic and English, wraps itself. `at:-1` = already there on frame 0. `fit:260` grows the line to the full width, up to that size; `enter:'slam'` lands it hard; `flat:true` removes the shadow on light grounds; `\n` breaks the line. Keep `y` between .13 and .74 in 9:16. Two texts on screen: different `y`, and the checker tests for overlap.
- `s.steps(done,total)` progress dots.

## Motion (sullam/kit.js)
`keys([[t,[x,y,z,fov]],...],t)` smooth camera path · `spring(age,{freq,damp})` · `smooth(a,b,t)` · `window01(t,a,b)` · `outExpo outCubic inOut` · `drift(t,amp)` hand-held · `shake(t,at,amp)` · `rng(seed)` · `noise fbm ridge`.

## World (sullam/world.js)
```js
const w=new World(s,'golden')            // golden | noon | dusk | storm | night, or your own object like MOODS
w.addSea({amp:1,land:heightFn,size:400}) // reflections, glitter, depth colour, shore foam
w.addLand(heightFn,{size,n,sand,grass,rock,snow,snowAt})
w.scatter(geometry,material,[[x,y,z,scale,rotY],...])
w.spray(n,(i,r)=>({at,p:[x,y,z],v:[x,y,z],life,size}),{color,opacity,gravity,add,soft}) // then .seek(t)
const hero=await w.glb('./assets/x.glb',{size:3,clip:0}); hero.seek(t); hero.clips // names and lengths
w.shadowBox(16); w.cam.position.set(...); w.cam.lookAt(...); w.update(t,focus); s.render3d(w.scene,w.cam,{...})
```
`seaHeight(x,z,t)` is the same sea in JS, so things can float on it. Wake behind a boat: uniform `wake` = (x, z, heading, strength). Helpers: `mesh(geo,mat,x,y,z)`, `std(color,opts)`, `loft(rings)` for hulls and bottles, `lump(r,rough,detail,seed)` for rocks and leaves. World code draws land and sea; for a studio with an object see `starters/promo/film.js` (`studio()`).

Metal and glass need something to reflect: keep `scene.environment`. Under 60 particles look like snowballs; use thousands of small ones.

## Cubes and scan (sullam/blocks.js)
```js
const B=new Blocks(realCar,{cell:.1,from:3,order:'up'}); parent.add(B.mesh)   // cubes on the surface of a finished group, in its own colours
B.seek(k)                                                                    // 0 scattered in the air, 1 built. B.count: 1500 to 6000 looks right
const S=new Scan(s,parent,clayCar,realCar,{axis:'z',dir:1})                  // S.seek(0..1): a glowing frame passes and the look changes behind it
```
Build the object once with a `clay` switch for its materials, so both looks have the same shape. Hide the cubes when the clay look appears (same frame, with a hit). `Scan` sets `.visible` on both looks and works while the parent moves and turns. Chain scans for more colours: one `Scan` per pair, and seek only the active one.

## People (sullam/actor.js)
```js
const k=new Person({coat:0xd6a02c,hat:'hood',scarf:0xb8412c,pants:0x1d222b,hair:0x2a1c14,skin:0xc99470,height:1.75,long:.8,lantern:true}) // hat: hood brim cap none; scarf:null for none
scene.add(k.root)
k.pose(t,{x,y,z,yaw,walk:0..1,run:0..1,phase:distance*3.7,lean,sit:0..1,wind:[side,back],look:[yaw,pitch],left:[forward,out,elbow],right:null,light:1})
```
Faces +z, feet on y=0. `phase` must come from the distance walked, not from time, or the feet slide. An arm set to `null` swings by itself. Different height, coat length and colour make different people; a child is `height:1.15`.

## Motion design (sullam/motion.js)
`morph([[t,{x,y,w,h,r,rot,color,alpha,ease}],...],t)` one shape through its life (x w h r in parts of width, y in parts of height) · `shape(s,q,{glow,stroke,squash,clip})` · `typed(text,t,at,cps)` · `draw(s,ICONS.cup,k,{x,y,size,width,color})` line drawing, any 24x24 SVG path works · `ICONS` cup check heart bolt star cart bag pin play bell chat clock user home lock gift · `burst` `ripple` `curve` `bars` `phone(s,{x,y,w,rot,tilt},(g,w,h)=>...)` `aurora(s,t,colours)` `mix(a,b,k)`.

## Scenes and cuts (sullam/motion.js)
```js
scenes(s,t,[{at:0,draw:(t,age)=>{...}},{at:2.5,cut:'iris',x:.47,y:.6,draw},{at:5,cut:'wave',dir:'up',color:'#FFC928',draw},{at:8,cut:'push',dir:'up',draw},{at:11,cut:'wave',dir:1,draw}])
ground(s,'#0E5A3C','#1C8A5C',{y:.6})                       // scene colour with light in the middle
button(s,'Order now',t,{at,tap,x,y,size,color,fg})          // arrives, gets pressed at `tap`
```
Cuts: `wave iris zoom push slats steps`, `dur` .55. The shape of the cut belongs to the subject: `wave` and `iris` for flowers, food, beauty, people; `slats` and `steps` (hard corners) only for tech, sport and games. In blind tests hard stepped cuts on a flower shop were called broken every time. `color` sends a band of colour ahead of the new scene. Words fade out before the edge arrives and come in after it, so an edge never slices a headline. A cut is half done at its `at`. Each `draw` paints a whole frame, ground first, and does not call `s.begin`. During the first .3 s of a scene its subject is already large: start its spring early (`spring(age+.5)`), or the cut opens on an empty screen.

## Brand
`cues.js`: `brand:{accent:'#35D6E8',second:'#7DD3FC',bg:'#060A14',fg:'#ffffff',font:'./assets/Name.ttf'}`. Captions, wipes, dots and backgrounds follow it; read it in film.js as `s.brand`. Logo: load `./assets/logo.png` in `setup` and draw it; never redraw a logo from memory. An Arabic font must contain joined Arabic letters: look at one still.

## Models
Rigged animals, people, cars: use a real `.glb`. Free sources: Poly Pizza, Quaternius, Kenney (mostly CC0), Khronos sample assets, Sketchfab downloads (often CC BY). Read the licence on the model's own page, keep the file in `assets/`, and add author + link + licence to `CREDITS.md` in the project. No file with an unclear licence. Check facing (hero may need `rotation.y`), feet on the ground, and `hero.clips` before planning motion.

## Stronger effects, optional
For clouds you fly through, FFT ocean, snow, fire, planets, grass: github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills (28 skills, MIT, by Scott Sun). Ask the user before downloading (about 80 MB). Read its router skill, copy only the effect you need into the project with its notice. For anything you publish avoid `wet-puddle-rain`, `deformable-sand`, `simulated-tearable-denim` (GPL-3.0) and `gpu-computed-grass`, `refractive-window-rain` (part of their source has no visible licence). It targets newer three.js/WebGPU in places: test one still first.

## Sound (`cues.js`)
```js
export default {size:[1080,1920],fps:30,duration:20,loudness:-14,
 ambience:[{s:'sea',v:.8,from:0,to:12}],            // sea wind rain room city fire forest snowstorm night underwater machine
 music:{mood:'hope',bpm:100,lift:12,cut:[9,9.8]},   // hope calm tense play epic, or {file:'./assets/song.mp3',v:.5}
 voice:{file:'./assets/voice.mp3',at:.2},           // lowers everything else while speaking
 events:[{t:2,s:'hit',v:.8,pan:-.3,pitch:1.1},{t:5,file:'./assets/door.wav'}]}
```
93 effects in 6 groups: run `ENGINE sfx` for the list, `ENGINE sfx --demo=door,gull` to write a file the user can listen to. `seed:2` gives another take of the same sound, `pitch` its size. Voices of animals and machines are imitations: for a close, important sound a real recording with a free licence is better (`file:`). `rise` lasts 1.6 s: start it 1.6 s before its hit. Every visible impact has a sound on the same frame; about half the cuts stay silent. The built-in music is a simple synthesised bed; for release a licensed track usually sounds better, say so.

## Speed
Graphics card: usually well under a second per frame, `--workers=3`. No card: `--draft --w=432 --workers=1`. `--blur=4` adds motion blur at four times the cost, for final renders of fast films. `s.draft` is true in draft mode: lower detail there.
