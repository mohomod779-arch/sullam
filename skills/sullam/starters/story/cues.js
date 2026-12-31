// The keeper: one camera, no cuts, no words. A lamp goes out, someone runs to light a bigger one.
export const OUT=9.6,FLASH=11.6,RUN=12.6,LIT=18.2,TURN=21.2; // lantern dies, lightning shows the boat, run, tower lights, boat turns away
const steps=(a,b,g,v,s='stepgravel')=>Array.from({length:Math.floor((b-a)/g)},(_,i)=>({t:+(a+i*g).toFixed(2),s,v,pan:i%2?.1:-.1}));
export default {size:[1080,1920],fps:30,duration:27,loudness:-14,
 ambience:[{s:'sea',v:1},{s:'wind',v:1.1,from:0,to:22,fade:1.5},{s:'rain',v:.55,from:0,to:21,fade:2}],
 music:{mood:'hope',bpm:76,lift:LIT,cut:[OUT,RUN],drums:false,v:.9},
 events:[{t:.2,s:'wave',v:.8},{t:1.3,s:'shipbell',v:.4,pan:.3},{t:2.6,s:'creak',v:.5,pan:.3},{t:3.4,s:'thunder',v:.5},...steps(5.4,9.4,.56,.45),{t:7.4,s:'flap',v:.5},
  {t:OUT-.5,s:'gust',v:1},{t:OUT,s:'cloth',v:.7},{t:FLASH-.03,s:'zap',v:.35},{t:FLASH+.05,s:'thunder',v:1},{t:FLASH+.5,s:'shipbell',v:.45,pan:.4},
  ...steps(RUN,15.6,.30,.6),{t:15.9,s:'door',v:.8},{t:16.3,s:'slam',v:.5},{t:LIT-1.6,s:'rise',v:.6},{t:LIT-.5,s:'match',v:.8},{t:LIT,s:'boom',v:.9},{t:LIT+.05,s:'chime',v:.6},{t:TURN,s:'creak',v:.4},{t:TURN+1,s:'foghorn',v:.45},{t:TURN+3,s:'gull',v:.3,pan:-.4}]};
