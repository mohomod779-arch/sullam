// Five scenes, five grounds, four different cuts. Change WORDS and C in cues.js, then redraw the product (slice, glass) as the user's own.
import {clamp,lerp,smooth,spring,outCubic,inOut,rng} from 'sullam/kit.js';
import {scenes,ground,button,burst} from 'sullam/motion.js';
import {S,WORDS,C} from './cues.js';
const X=505; // centre of the area reel buttons do not cover, in a 1080 x 1920 drawing
const slice=(g,x,y,r,rot,juice=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.shadowColor='rgba(90,50,0,.28)';g.shadowBlur=r*.16;g.shadowOffsetY=r*.06;g.fillStyle='#F2A900';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowColor='transparent';g.fillStyle='#FFF7DC';g.beginPath();g.arc(0,0,r*.92,0,7);g.fill();
 for(let i=0;i<9;i++){g.save();g.rotate(i*Math.PI*2/9);const q=g.createRadialGradient(0,0,r*.1,0,0,r*.86);q.addColorStop(0,'#FFE98A');q.addColorStop(.75,'#FFD23A');q.addColorStop(1,'#FFBE14');g.fillStyle=q;g.beginPath();g.moveTo(r*.05,0);g.arc(0,0,r*.84*juice,-.29,.29);g.closePath();g.lineJoin='round';g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=r*.012;for(let j=0;j<5;j++){const a=-.2+j*.1;g.beginPath();g.moveTo(Math.cos(a)*r*(.36+.08*(j%2)),Math.sin(a)*r*.4);g.lineTo(Math.cos(a)*r*.74,Math.sin(a)*r*.74);g.stroke()}g.restore()}g.restore()};
const mint=(g,x,y,l,a)=>{g.save();g.translate(x,y);g.rotate(a);const q=g.createLinearGradient(0,-l*.3,0,l*.3);q.addColorStop(0,'#7BD88F');q.addColorStop(1,'#2E9B57');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(l*.3,-l*.42,l*.8,-l*.34,l,0);g.bezierCurveTo(l*.8,l*.34,l*.3,l*.42,0,0);g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=l*.022;g.beginPath();g.moveTo(l*.06,0);g.lineTo(l*.9,0);for(let i=1;i<5;i++){g.moveTo(l*i*.17,0);g.lineTo(l*(i*.17+.12),-l*.17);g.moveTo(l*i*.17,0);g.lineTo(l*(i*.17+.12),l*.17)}g.stroke();g.restore()};
/** Glass of lemonade. fill 0..1, ice: number that has landed (may be a fraction), top: garnish 0..1 */
const glass=(g,t,x,y,z,fill,ice=0,top=0,edge='rgba(255,255,255,.9)')=>{g.save();g.translate(x,y);g.scale(z,z);const w0=210,w1=160,h=640,side=v=>lerp(w1,w0,v);
 const body=()=>{g.beginPath();g.moveTo(-w0,-h/2);g.lineTo(-w1,h/2-40);g.quadraticCurveTo(-w1+4,h/2,-w1+50,h/2);g.lineTo(w1-50,h/2);g.quadraticCurveTo(w1-4,h/2,w1,h/2-40);g.lineTo(w0,-h/2);g.closePath()};
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(20,h/2+16,w1*1.35,26,0,0,7);g.fill();if(top>0){g.save();g.translate(150,-h/2-6);g.scale(top,top);slice(g,0,0,130,.3+Math.sin(t*1.6)*.05);g.restore();g.strokeStyle=C.orange;g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(-40,h/2-90);g.lineTo(-150*top-20,-h/2-190*top);g.stroke()}
 g.save();body();g.clip();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-w0,-h/2,2*w0,h);const yy=lerp(h/2,-h/2+70,fill),q=g.createLinearGradient(0,yy,0,h/2);q.addColorStop(0,'#FFE36B');q.addColorStop(1,'#FFB300');g.fillStyle=q;g.beginPath();g.moveTo(-w0,h);for(let i=0;i<=24;i++){const a=-w0+i*w0/12;g.lineTo(a,yy+Math.sin(a*.022+t*5)*10*(fill<1?1:.45))}g.lineTo(w0,h);g.fill();
 [[-88,-150,.3],[62,-105,-.25],[-18,10,.7]].forEach(([a,b,ro],i)=>{const u=clamp((ice-i));if(u<=0)return;const e=spring(u*.6,{freq:2,damp:.45});g.save();g.translate(a,lerp(-h,b+Math.sin(t*2+i*2)*7,e));g.rotate(ro+(1-e)*2);g.fillStyle='rgba(255,255,255,.55)';g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=7;g.beginPath();g.roundRect(-58,-58,116,116,24);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.roundRect(-38,-38,34,14,7);g.fill();g.restore()});
 const r=rng(5);for(let i=0;i<22;i++){const a=(r()-.5)*2*w1,sp=60+r()*90,b=h/2-((t*sp+r()*h)%(h*Math.max(.05,fill)));g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(a,b,3+r()*7,0,7);g.fill()}g.restore();
 body();g.strokeStyle=edge;g.lineWidth=11;g.lineJoin='round';g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(-side(.86)+22,-h/2+60);g.lineTo(-side(.86)+54,-h/2+60);g.lineTo(-side(.2)+44,h/2-120);g.lineTo(-side(.2)+22,h/2-120);g.fill();
 if(top>0){mint(g,-30,-h/2+30,150*top,-1.9+Math.sin(t*1.8)*.05);mint(g,-20,-h/2+34,170*top,-1.15-Math.sin(t*1.5)*.05);mint(g,-30,-h/2+40,130*top,-2.6)}g.restore()};
const drops=(g,t,from,x,y,n,col,seed)=>{const a=t-from;if(a<0||a>1.3)return;const r=rng(seed);g.fillStyle=col;for(let i=0;i<n;i++){const d=-Math.PI*(.08+.84*r()),v=500+r()*900,px=x+Math.cos(d)*v*a,py=y+Math.sin(d)*v*a+1500*a*a,z=(9+r()*26)*(1-a/1.4);g.beginPath();g.arc(px,py,Math.max(0,z),0,7);g.fill()}};
export default {
 setup(){return{}},
 draw(s,t){const{g,k}=s;s.begin(t,C.yellow);const px=f=>{g.save();g.scale(k,k);f();g.restore()};
 scenes(s,t,[
  // 1. close: the slice fills the frame from the first picture
  {at:0,draw:()=>{ground(s,'#F7A600',C.yellow,{y:.55});const e=spring(t+.18,{freq:1.3,damp:.5}),b=1+.018*Math.sin(t*6.28);px(()=>{g.fillStyle='rgba(255,255,255,.16)';g.save();g.translate(X,1130);g.rotate(t*.12);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.arc(0,0,1700,-.12,.12);g.fill()}g.restore();slice(g,X,1190,lerp(330,560,e)*b,t*.45)});
   s.text(WORDS.hot,{at:-1,y:.235,size:200,fit:300,color:C.ink,flat:true})}},
  // 2. the slice is squeezed; the iris opens from its centre
  {at:S.squeeze,cut:'iris',x:.4675,y:.62,color:C.orange,draw:()=>{ground(s,C.cream,'#FFFFFF');const a=t-S.squeeze,sq=Math.sin(clamp((a-.45)/.9)*Math.PI),r=235;px(()=>{const f=inOut((a-.85)/1.7);glass(g,t,X,1470,.92,f*.74,0,0,'rgba(16,41,31,.55)');if(a>.8&&a<2.7){g.fillStyle='#FFC928';const top=1000,w=26*Math.sin(clamp((a-.8)/1.9)*Math.PI)+5;g.beginPath();g.roundRect(X-w,top,w*2,lerp(40,lerp(640,330,f),outCubic((a-.8)/.3)),w);g.fill()}
    g.save();g.translate(X,955+30*sq);g.scale(1+.22*sq,1-.34*sq);slice(g,0,0,r*spring(a+.1,{freq:1.8,damp:.55}),a*.5+.6*sq,1-.12*sq);g.restore();drops(g,t,S.squeeze+.8,X,1050,30,'#FFC928',4)});
   s.text(WORDS.squeeze,{at:S.squeeze+.18,y:.192,size:170,fit:188,color:C.ink,enter:'slam',flat:true})}},
  // 3. wide change of colour: ice falls in, garnish lands
  {at:S.glass,cut:'wave',dir:'up',color:C.yellow,draw:()=>{ground(s,C.green,'#1C8A5C',{y:.62});const a=t-S.glass;px(()=>{const r=rng(8);for(let i=0;i<9;i++){const x=r()*1080,y=(r()*2100+t*(40+r()*70))%2100-90;mint(g,x,y,60+r()*70,r()*6+t*.4)}glass(g,t,X,1270,1.22+.02*Math.sin(t*3),.86,clamp((a-.5)/.3)+clamp((a-.8)/.3)+clamp((a-1.1)/.3)+(a>1.4?.001:0),spring(a-1.7,{freq:2,damp:.5}));drops(g,t,S.glass+.6,X,860,16,'#FFE36B',6);drops(g,t,S.glass+1.2,X,860,16,'#FFE36B',9)});
   s.text(WORDS.glass,{at:S.glass+.2,y:.188,size:150,fit:180,enter:'slam',accent:C.yellow,flat:true})}},
  // 4. the name alone, as large as the screen allows
  {at:S.name,cut:'push',dir:1,draw:()=>{ground(s,'#E85D00',C.orange);const a=t-S.name;px(()=>{for(const[x,y,r,d]of[[130,1560,330,1],[930,380,270,-1],[980,1720,190,1],[60,520,150,-1]])slice(g,x,y,r*spring(a+.6,{freq:1.4,damp:.5}),t*.5*d)});burst(s,t,S.name+.12,{x:.4675,y:.46,n:46,cols:[C.yellow,C.white,C.cream],power:.75,life:1.4});
   s.text(WORDS.name,{at:S.name+.12,y:.485,size:230,fit:330,enter:'slam'});s.text(WORDS.sub,{at:S.name+.6,y:.602,size:76,color:C.cream})}},
  // 5. product, name, one action
  {at:S.call,cut:'wave',dir:1,color:C.yellow,draw:()=>{ground(s,'#FFE9A8',C.cream,{y:.45});const a=t-S.call;px(()=>{g.fillStyle='rgba(255,201,40,.22)';g.save();g.translate(X,900);g.rotate(t*.1);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.arc(0,0,1700,-.12,.12);g.fill()}g.restore();const e=spring(a+.1,{freq:1.5,damp:.55}),hop=Math.sin(clamp((t-S.tap)/.5)*Math.PI);g.save();g.translate(X,1010-hop*36);g.rotate(Math.sin(t*2)*.018);glass(g,t,0,0,.98*e,.86,3,1,'rgba(16,41,31,.5)');g.restore()});burst(s,t,S.tap+.05,{x:.4675,y:.76,n:34,cols:[C.orange,C.yellow,C.green],power:.6,life:1.2});
   s.text(WORDS.name,{at:S.call+.3,y:.213,size:200,fit:228,color:C.ink,flat:true});button(s,WORDS.call,t,{at:S.call+.7,tap:S.tap,y:.757,size:88,color:C.ink,fg:C.white})}}
 ])}
};
