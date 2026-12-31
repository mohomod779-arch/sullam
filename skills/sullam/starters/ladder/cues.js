// Timing, words and sound. Change this file first; film.js reads the same numbers, so picture and sound stay together.
export const STEPS=[ // one upgrade each: when it lands, its name, its sound
 {at:4.4,name:'ماي حقيقي',sfx:'splash'},
 {at:6.5,name:'سما وشمس',sfx:'chime'},
 {at:8.6,name:'ظل وإضاءة',sfx:'hit'},
 {at:10.7,name:'أرض وصخور',sfx:'rumble'},
 {at:12.8,name:'شجر وفنار',sfx:'pop'},
 {at:14.9,name:'مركب من خشب',sfx:'wood'},
 {at:17.0,name:'شراع بيه هوا',sfx:'swish'},
 {at:19.1,name:'رذاذ وأثر',sfx:'splash'},
 {at:21.2,name:'عدسة سينما',sfx:'sparkle'}];
export const BREAK=2.0,END=23.6,WIPE=.55;
export default {size:[1080,1920],fps:30,duration:28,loudness:-14,
 ambience:[{s:'sea',v:.8},{s:'wind',v:.55,from:16.8}],
 music:{mood:'hope',bpm:100,lift:19.2,v:1.0},
 events:[{t:1.25,s:'rise',v:.45},{t:BREAK,s:'hit',v:.8},{t:BREAK+.12,s:'wood',v:.7},
  ...STEPS.flatMap((s,i)=>[{t:s.at-.12,s:'whoosh',v:.5,pan:i%2?-.4:.4},{t:s.at+.3,s:s.sfx,v:.7,pitch:1+i*.03}]),
  {t:END-1.2,s:'rise',v:.6},{t:END,s:'sub',v:.8},{t:END+.05,s:'sparkle',v:.6}]};
