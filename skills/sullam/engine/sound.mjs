// sullam sound: synthesises effects, ambience and a simple score from cues.js. No samples, so nothing to license.
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import {rng,smooth,clamp} from './kit.js';import {MORE} from './sfx.mjs';
export const SR=48000,TAU=Math.PI*2;
// state variable filter over white noise; f may be a function of time
export const nz=(len,f,q,r,mode='b')=>{const n=len*SR|0,o=new Float32Array(n);let lo=0,ba=0;for(let i=0;i<n;i++){const t=i/SR,c=clamp(2*Math.sin(Math.PI*Math.min(typeof f==='function'?f(t):f,SR/7)/SR),0,.9),x=r()*2-1,hi=x-lo-q*ba;ba+=c*hi;lo+=c*ba;o[i]=mode==='l'?lo:mode==='h'?hi:ba}return o};
export const mul=(a,e)=>{for(let i=0;i<a.length;i++)a[i]*=e(i/SR);return a};
export const tone=(len,f,e,h=[1])=>{const n=len*SR|0,o=new Float32Array(n);let p=0;for(let i=0;i<n;i++){const t=i/SR;p+=TAU*(typeof f==='function'?f(t):f)/SR;let v=0;for(let k=0;k<h.length;k++)v+=h[k]*Math.sin(p*(k+1));o[i]=v*e(t)}return o};
export const sum=(...L)=>{const o=new Float32Array(Math.max(...L.map(a=>a.length)));for(const a of L)for(let i=0;i<a.length;i++)o[i]+=a[i];return o};
const ex=k=>t=>Math.exp(-t*k)*Math.min(1,t*400);
export const SFX={
 whoosh:r=>mul(nz(.7,t=>300+2600*Math.sin(Math.PI*clamp(t/.7))**2,.5,r),t=>Math.sin(Math.PI*clamp(t/.7))**2*1.0),
 swish:r=>mul(nz(.32,t=>900+4200*clamp(t/.32),.6,r),t=>Math.sin(Math.PI*clamp(t/.32))**1.5*.6),
 hit:r=>sum(tone(.9,t=>46+95*Math.exp(-t*26),t=>Math.exp(-t*5.5)*1.0),mul(nz(.16,1700,.8,r),t=>Math.exp(-t*38)*.7)),
 sub:r=>tone(1.6,t=>34+30*Math.exp(-t*5),t=>Math.exp(-t*2.3)*Math.min(1,t*60)*1.0),
 pop:r=>tone(.14,t=>420+520*Math.exp(-t*40),t=>Math.exp(-t*34)*Math.min(1,t*900)*.7),
 tick:r=>sum(tone(.05,2300,ex(110)),mul(nz(.03,5200,.7,r),t=>Math.exp(-t*160)*.5)),
 chime:r=>sum(...[1,2.76,5.4].map((m,i)=>tone(1.6,880*m,t=>Math.exp(-t*(3+i*3))*Math.min(1,t*500)*.32/(i+1)))),
 rise:r=>sum(mul(nz(1.6,t=>250+5200*(t/1.6)**2,.45,r),t=>(t/1.6)**2.4*(1-smooth(1.55,1.6,t))*.7),tone(1.6,t=>110*2**(t/1.6*2),t=>(t/1.6)**3*(1-smooth(1.55,1.6,t))*.22,[1,.4,.2])),
 splash:r=>sum(mul(nz(1.1,t=>2600-1300*t,.9,r),t=>Math.exp(-t*4.2)*Math.min(1,t*90)*.9),mul(nz(.5,320,.8,r,'l'),t=>Math.exp(-t*8)*1.0)),
 drop:r=>tone(.16,t=>520+2600*t,t=>Math.exp(-t*26)*Math.min(1,t*500)*.5),
 rumble:r=>mul(nz(1.8,90,.9,r,'l'),t=>Math.sin(Math.PI*clamp(t/1.8))**.7*2.6),
 sparkle:r=>{const o=new Float32Array(1.3*SR);for(let k=0;k<11;k++){const f=1568*2**([0,2,4,7,9,12,14][r()*7|0]/12),a=(k*.055+r()*.03)*SR|0,s=tone(.5,f,t=>Math.exp(-t*9)*Math.min(1,t*600)*.12);for(let i=0;i<s.length&&a+i<o.length;i++)o[a+i]+=s[i]}return o},
 wood:r=>sum(tone(.16,t=>240+90*Math.exp(-t*60),ex(32),[1,.5,.3]),mul(nz(.05,1300,.6,r),t=>Math.exp(-t*90)*.6)),
 metal:r=>sum(...[523,1187,1789,2954].map((f,i)=>tone(1.1,f,t=>Math.exp(-t*(4+i*2))*Math.min(1,t*900)*.22))),
 type:r=>mul(nz(.045,2600+r()*1400,.6,r),t=>Math.exp(-t*95)*.8),
 thunder:r=>mul(nz(2.8,t=>260*Math.exp(-t*.9)+60,.8,r,'l'),t=>Math.min(1,t*30)*Math.exp(-t*1.3)*(1+.5*Math.sin(t*17)*Math.exp(-t))*3)};
Object.assign(SFX,MORE);
export const BED={ // looping ambience: [filter centre, damping, mode, slow swell rate, depth, gain]
 sea:[[520,.9,'l',.13,.55,.55],[2600,.8,'b',.21,.6,.10]],wind:[[380,.35,'b',.17,.6,.40],[900,.3,'b',.29,.7,.12]],rain:[[4200,.9,'b',.1,.1,.22],[900,.9,'l',.1,.1,.18]],room:[[180,.9,'l',.1,.1,.30]],city:[[210,.8,'l',.09,.35,.55],[700,.7,'b',.15,.4,.06]],fire:[[600,.9,'l',.9,.5,.35],[3000,.8,'b',2.1,.8,.06]],snowstorm:[[620,.3,'b',.21,.7,.55],[2100,.45,'b',.37,.8,.16]],night:[[4300,.12,'b',6.5,1,.035],[260,.8,'l',.08,.4,.22]],underwater:[[150,.8,'l',.12,.6,.9],[420,.4,'b',.31,.8,.10]],machine:[[95,.35,'l',3.1,.35,.6],[1200,.8,'b',6.2,.7,.05]],forest:[[2400,.7,'b',.16,.6,.10],[420,.6,'b',.11,.4,.18]]};
const N=m=>440*2**((m-69)/12),CH={hope:[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]],calm:[[50,57,62,66],[47,54,62,66],[43,55,59,66],[45,57,61,64]],tense:[[50,53,57,62],[50,53,58,62],[48,52,55,60],[49,52,57,61]],play:[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]],epic:[[50,57,62,65],[46,53,58,65],[53,57,60,65],[48,55,60,64]]};
export async function build(c,dir,out,ff){const D=c.duration,n=Math.ceil(D*SR),L=new Float32Array(n),R=new Float32Array(n);
 const put=(a,t,v=1,p=0)=>{const i0=Math.round(t*SR),l=v*Math.cos((p+1)*Math.PI/4)*1.414,r=v*Math.sin((p+1)*Math.PI/4)*1.414;for(let i=Math.max(0,-i0);i<a.length&&i0+i<n;i++){L[i0+i]+=a[i]*l;R[i0+i]+=a[i]*r}};
 (c.ambience||[]).forEach((b,j)=>{const B=BED[b.s];if(!B)throw new Error(`unknown ambience "${b.s}". Known: ${Object.keys(BED).join(', ')}`);const a=b.from??0,z=b.to??D;for(let ch=0;ch<2;ch++)B.forEach(([f,q,m,w,d,g],k)=>{const s=nz(z-a,f,q,rng(100*j+10*k+ch+1),m),o=ch?R:L,i0=a*SR|0;for(let i=0;i<s.length&&i0+i<n;i++){const t=i/SR;o[i0+i]+=s[i]*g*(b.v??1)*(1-d+d*(.5+.5*Math.sin(TAU*w*t+ch+k)))*smooth(0,b.fade??.4,t)*(1-smooth(z-a-(b.fade??.4),z-a,t))}})});
 (c.events||[]).forEach((e,i)=>{if(e.file)return;const f=SFX[e.s];if(!f)throw new Error(`unknown sound "${e.s}". Known: ${Object.keys(SFX).join(', ')}`);let a=f(rng((e.seed??i)*31+7));if(e.pitch){const o=new Float32Array(a.length/e.pitch|0);for(let k=0;k<o.length;k++){const x=k*e.pitch,j=x|0;o[k]=a[j]+((a[j+1]||0)-a[j])*(x-j)}a=o}put(a,e.t,(e.v??1)*.5,e.pan??0)});
 const M=c.music;if(M&&M.mood){const ch=CH[M.mood];if(!ch)throw new Error(`unknown music mood "${M.mood}". Known: ${Object.keys(CH).join(', ')}`);const bpm=M.bpm||96,b=60/bpm,bar=4*b,ml=new Float32Array(n),r=rng(5),lift=M.lift??D*.6,add=(a,t,v)=>{const i0=t*SR|0;for(let i=0;i<a.length&&i0+i<n;i++)ml[i0+i]+=a[i]*v};
  for(let k=0,t=M.from??0;t<D;k++,t+=bar){const q=ch[k%4],big=t>=lift-.01;q.forEach((m,i)=>{for(const dt of[-.6,.6])add(tone(bar*1.12,N(m)+dt,x=>Math.sin(Math.PI*clamp(x/(bar*1.12)))**.6,[1,.35,.16,.07]),t,.030)});add(tone(bar,N(q[0]-12),x=>Math.min(1,x*8)*Math.exp(-x*.8),[1,.3]),t,.15);for(let s=0;s<(big?8:4);s++){const m=q[[0,2,1,3,2,3,1,2][s]]+(big?12:0);add(tone(.9,N(m),x=>Math.exp(-x*5.5)*Math.min(1,x*300),[1,.32,.12,.05]),t+s*(big?b/2:b),.085)}if(big&&M.drums!==false)for(let s=0;s<4;s++){if(s%2===0)add(tone(.4,x=>45+80*Math.exp(-x*30),x=>Math.exp(-x*9)),t+s*b,.30);add(mul(nz(.06,7000,.6,r),x=>Math.exp(-x*70)),t+s*b+b/2,.07)}}
  const d1=Math.round(.31*SR),d2=Math.round(.43*SR),v=M.v??1;for(let i=0;i<n;i++){const t=i/SR,g=v*(M.cut!=null&&t>M.cut[0]&&t<M.cut[1]?0.05:1)*(1-smooth(D-.5,D,t));L[i]+=(ml[i]+(i>d1?ml[i-d1]*.22:0))*g;R[i]+=(ml[i]+(i>d2?ml[i-d2]*.22:0))*g}}
 // tiny room so dry synthesis does not sound like a test tone
 for(const ch of[L,R])for(const[dl,g]of[[.029,.16],[.043,.12],[.071,.07]]){const d=dl*SR|0;for(let i=n-1;i>=d;i--)ch[i]+=ch[i-d]*g}
 let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]));const g=pk>0?.8/pk:1,buf=Buffer.alloc(44+n*4);buf.write('RIFF',0);buf.writeUInt32LE(36+n*4,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(SR,24);buf.writeUInt32LE(SR*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(n*4,40);for(let i=0;i<n;i++){buf.writeInt16LE(clamp(L[i]*g,-1,1)*32767|0,44+i*4);buf.writeInt16LE(clamp(R[i]*g,-1,1)*32767|0,46+i*4)}
 const raw=path.join(out,'synth.wav');fs.writeFileSync(raw,buf);
 // optional files: voice (ducks everything else), music track, single effects
 const inp=['-i',raw],ix=[],files=(c.events||[]).filter(e=>e.file);let fc='',base='[0:a]',k=1;const add=f=>{inp.push('-i',path.resolve(dir,f));return k++};
 if(M&&M.file){const i=add(M.file);fc+=`[${i}:a]atrim=${M.start??0},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,volume=${M.v??.5},afade=t=out:st=${D-.6}:d=.6[mu];`;ix.push('[mu]')}
 files.forEach((e,j)=>{const i=add(e.file);fc+=`[${i}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${e.v??1},adelay=${Math.round(e.t*1000)}:all=1[f${j}];`;ix.push(`[f${j}]`)});
 fc+=`${base}${ix.join('')}amix=inputs=${1+ix.length}:normalize=0:duration=first[bed];`;let last='[bed]';if(c.voice){const i=add(c.voice.file||c.voice);fc+=`[${i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round((c.voice.at??0)*1000)}:all=1,apad,atrim=0:${D},asplit[v1][v2];[bed][v1]sidechaincompress=threshold=.03:ratio=6:attack=40:release=350[du];[du][v2]amix=inputs=2:normalize=0:duration=first[mx];`;last='[mx]'}
 const T=c.loudness??-14,f1=path.join(out,'mix.wav'),fin=path.join(out,'sound.wav'),go=a=>{const q=spawnSync(ff,a,{encoding:'utf8',maxBuffer:1<<27});if(q.status!==0)throw new Error('ffmpeg: '+q.stderr.slice(-600));return q.stderr};
 go(['-y','-v','error',...inp,'-filter_complex',fc+`${last}highpass=f=28,atrim=0:${D}[o]`,'-map','[o]','-ar','48000',f1]);const j=JSON.parse(go(['-i',f1,'-af',`loudnorm=I=${T}:TP=-1.5:LRA=11:print_format=json`,'-f','null','-']).match(/\{[^{}]*"input_i"[^{}]*\}/)[0]);
 go(['-y','-v','error','-i',f1,'-af',`loudnorm=I=${T}:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}`,'-ar','48000','-ac','2',fin]);fs.rmSync(raw);fs.rmSync(f1);console.log(`${fin}  ${D} s, ${(c.events||[]).length} effects`)}
