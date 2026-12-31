// Product film: a studio, one object built in code, big words. Swap build() for your product (or load a .glb) and the words in WORDS.
import {T} from 'sullam/stage.js';
import {std,mesh,loft} from 'sullam/world.js';
import {clamp,lerp,smooth,keys,drift,shake,rng,spring,outCubic,outExpo} from 'sullam/kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {S} from './cues.js';
const B=60/112;
const WORDS={hook:['قهوتك','تبرد','*بسرعة؟*'],mess:'عشر دقايق و*خلصت*',hero:'كوب *يحفظها*',look1:'جدارين\nوبينهن *فراغ*',look2:'الحرارة\n*ما تطلع*',proof:'بعد *ساعة*',cold:'كوب عادي',warm:'هذا الكوب',end:'خلّيها *حارة*',note:'مثال تجريبي: بدّل الأرقام بأرقامك'};

function studio(s){ // big soft lights on a dark curved floor: the reflections do most of the work
 const S3=new T.Scene();S3.background=new T.Color(0x0a1420);const es=new T.Scene();es.background=new T.Color(0x05080e);
 const panel=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,1,0);es.add(m)};
 panel(0xfff0dc,9,3,7,-6,3,3);panel(0x9fdcff,6,2,7,6,3,-2);panel(0xffffff,5,6,3,0,8,0);panel(0x35d6e8,3,5,1,0,1,-8);
 S3.environment=new T.PMREMGenerator(s.gl).fromScene(es,.02).texture;S3.environmentIntensity=1.7;
 const key=new T.SpotLight(0xfff0dd,420,40,.5,.8);key.position.set(-5,9,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=6;key.shadow.bias=-.0003;S3.add(key,key.target);
 const pts=[];for(let i=0;i<=30;i++){const a=i/30;pts.push(new T.Vector2(a<.5?a*22:11+Math.sin((a-.5)*Math.PI)*5,a<.5?0:(1-Math.cos((a-.5)*Math.PI))*7))}
 const fl=new T.Mesh(new T.LatheGeometry(pts,64),new T.MeshStandardMaterial({color:0x14283c,roughness:.42,metalness:.1,side:T.DoubleSide}));fl.receiveShadow=true;S3.add(fl);return S3}

function build(color=0x1b4a5c,stripe=0x35d6e8){ // a double wall cup: body, inner wall, lid, band. `open` slides the shell away to show the gap
 const g=new T.Group(),ring=(r0,r1,h,n=64)=>new T.LatheGeometry([[0,0],[r0*.9,0],[r0*.97,.02],[r0,.07],[r1,h]].map(p=>new T.Vector2(...p)),n);
 const shell=mesh(ring(.60,.80,2.15),new T.MeshPhysicalMaterial({color,roughness:.32,metalness:.35,clearcoat:.7,clearcoatRoughness:.18,side:T.DoubleSide}));
 const inner=mesh(ring(.50,.70,2.06),new T.MeshStandardMaterial({color:0xcfd6da,roughness:.22,metalness:1,side:T.DoubleSide,transparent:true}),0,.07,0),coffee=mesh(new T.CylinderGeometry(.655,.655,.02,64),std(0x2a1207,{roughness:.12}),0,1.88,0);
 const glow=mesh(new T.CylinderGeometry(.62,.47,1.75,48),new T.MeshStandardMaterial({color:0xff7a30,emissive:0xff5a18,emissiveIntensity:0,transparent:true,opacity:0,depthWrite:false}),0,.99,0);glow.castShadow=false;
 const lid=new T.Group();lid.add(mesh(new T.CylinderGeometry(.83,.85,.2,64),std(0x101418,{roughness:.35}),0,.1,0),mesh(new T.CylinderGeometry(.66,.82,.12,64),std(0x101418,{roughness:.3}),0,.26,0),mesh(new T.BoxGeometry(.3,.07,.16),std(0x35d6e8,{roughness:.3,emissive:0x35d6e8,emissiveIntensity:.35}),0,.34,.42));lid.position.y=2.13;
 const band=mesh(new T.CylinderGeometry(.735,.695,.42,64,1,true),new T.MeshStandardMaterial({color:stripe,roughness:.55}),0,1.1,0);
 g.add(inner,coffee,glow,shell,lid,band);return{g,shell,inner,lid,band,glow}}

function iceSet(){ // seven cubes that push up out of the coffee, one per `pop` in cues.js
 const r=rng(11),m=new T.MeshPhysicalMaterial({color:0x3f8fb8,roughness:.16,transparent:true,opacity:.72,clearcoat:.6,envMapIntensity:.45,emissive:0x0d4a70,emissiveIntensity:.35}),g=new T.Group();
 g.cubes=Array.from({length:7},(_,i)=>{const a=i*2.4,d=i?.40:0,q=mesh(new RoundedBoxGeometry(.3,.3,.3,3,.05),m,Math.cos(a)*d,0,Math.sin(a)*d);q.rotation.set(r()*.7-.35,r()*3,r()*.7-.35);g.add(q);return q});return g}

export default {
 setup(s){const sc=studio(s),cup=build(),plain=build(0x8d959c,0x6d757c),ice=iceSet();plain.lid.visible=false;sc.add(cup.g,plain.g,ice);const heat=new T.PointLight(0xff7a30,0,4);sc.add(heat);const cam=new T.PerspectiveCamera(32,s.W/s.H,.1,100),r=rng(5);
  const steam=[];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);const tx=new T.CanvasTexture(c);for(let i=0;i<26;i++){const q=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));sc.add(q);steam.push([q,r(),r(),r()])}
  return{sc,cup,plain,ice,heat,cam,steam}},


 cup3d(s,t,st,{pos,look,open=0,lid=0,warm=0,spin=0,steam=0,fov=32,x=0,heat=0,rival=false,ice=()=>0,iceX=0,exposure=1.3}){const{cup,cam,plain}=st;cup.g.position.x=x;plain.g.visible=rival;plain.g.position.x=-x;st.heat.position.set(x,2.5,.2);st.heat.intensity=heat*9;st.ice.position.x=iceX;st.ice.cubes.forEach((q,i)=>{const e=ice(i);q.visible=e>.01;q.position.y=1.62+.32*e+Math.sin(t*2+i)*.012});cup.g.rotation.y=spin;cup.lid.position.y=2.13+lid*1.1;cup.lid.rotation.z=lid*.25;cup.shell.position.x=open*-1.9;cup.shell.position.y=open*.12;cup.shell.rotation.z=open*.10;cup.band.position.x=open*-1.9;cup.band.position.y=1.1+open*.12;cup.band.rotation.z=open*.10;cup.glow.material.opacity=warm*.9;cup.glow.material.emissiveIntensity=warm*2.4;cup.glow.visible=warm>.01;cup.inner.material.opacity=1-.72*warm;
  st.steam.forEach(([q,a,b,c])=>{const u=(t*.28+a)%1;q.position.set(x+(b-.5)*.7+Math.sin(u*5+c*6)*.2*u,2.1+u*2.2,(c-.5)*.5);q.scale.setScalar(.5+u*1.3);q.material.opacity=steam*.16*Math.sin(Math.PI*u)});
  const d=drift(t,.03);cam.fov=fov;cam.position.set(pos[0]+d[0],pos[1]+d[1],pos[2]);cam.lookAt(...look);s.paint(s.render3d(st.sc,cam,{bloom:.3,threshold:1,exposure,vignette:.32,contrast:1.1}))},

 draw(s,t,st){const g=s.g,W=s.W,H=s.H,k=s.k;s.begin(t);
  if(t<S.mess){ // hook: one word per beat over a cup seen from above
   const u=t/S.mess;this.cup3d(s,t,st,{pos:[lerp(1.6,.5,outCubic(u)),lerp(6.6,5.2,outCubic(u)),lerp(3.4,2.4,u)],look:[0,1.7,.1],lid:3.5,steam:1-smooth(.2,.9,u),spin:u*.6,fov:36});const step=S.mess/6;
   WORDS.hook.forEach((w,i)=>s.text(w,{at:i?i*step-.02:-1,out:S.mess-.25,y:.17+i*.085,size:i===2?138:112}));
  }else if(t<S.hero){ // problem, as a thing that happens: ice breaks through the coffee, one cube per pop
   const a=t-S.mess,D=S.hero-S.mess,[dx,dy]=shake(t,S.mess,.05);this.cup3d(s,t,st,{pos:[lerp(-1.5,-.7,outCubic(a/D))+dx,lerp(4.0,3.6,a/D)+dy,lerp(3.0,2.5,outCubic(a/D))],look:[0,1.8,0],lid:3.5,spin:-.3+a*.12,fov:38,exposure:lerp(1.3,.95,smooth(0,D,a)),ice:i=>spring(t-S.mess-.25-i*B/2,{freq:2.2,damp:.4})});
   s.text(WORDS.mess,{at:S.mess+.1,out:S.hero-.2,y:.2,size:92});
  }else if(t<S.look){ // the thing itself, big
   const a=t-S.hero,e=spring(a,{freq:1.1,damp:.6});this.cup3d(s,t,st,{pos:[lerp(3.4,-1.2,smooth(0,S.look-S.hero,a)),lerp(1.1,2.3,smooth(0,5,a)),lerp(6.0,7.6,outCubic(a/1.2))],look:[0,1.42,0],lid:1-e,spin:a*.5,fov:34});s.text(WORDS.hero,{at:S.hero+.12,out:S.look-.2,y:.18,size:120});
  }else if(t<S.proof){ // how it works: the shell slides off, heat glows inside
   const a=t-S.look,D=S.proof-S.look,o=smooth(.15,1.1,a)*(1-smooth(D-.7,D,a)),w=smooth(D*.42,D*.62,a);this.cup3d(s,t,st,{pos:[lerp(1.6,.2,smooth(0,D,a)),lerp(2.5,1.9,smooth(0,D,a)),10.8],look:[-.95*o,1.3,0],open:o,warm:w*(.85+.15*Math.sin(t*6)),spin:.6+a*.12,lid:.0,fov:36});
   s.text(WORDS.look1,{at:S.look+.15,out:S.look+D*.42-.1,y:.17,size:96});s.text(WORDS.look2,{at:S.look+D*.44,out:S.proof-.2,y:.17,size:96});
  }else if(t<S.end){ // proof: both cups after the same hour, one steams, one is iced over. Replace the numbers with measured ones
   const a=t-S.proof,D=S.end-S.proof;this.cup3d(s,t,st,{pos:[lerp(.9,-.5,smooth(0,D,a)),lerp(4.6,4.1,smooth(0,D,a)),lerp(11.4,10.6,outCubic(a/D))],look:[0,1.55,0],x:1.02,rival:true,lid:3.5,steam:.7*smooth(.5,1.6,a),heat:smooth(.5,1.4,a),iceX:-1.02,ice:i=>spring(a-.35-i*.07,{freq:2.2,damp:.45}),spin:.2,fov:36});
   [[.70,WORDS.warm,'71°','#FFB27A'],[.26,WORDS.cold,'24°','#9fd8ff']].forEach(([x,name,num,color],i)=>{s.text(num,{at:S.proof+1.1-i*.5,out:S.end-.15,x,y:.345,size:100,maxW:.4,color});s.text(name,{at:S.proof+.3+i*.3,out:S.end-.15,x,y:.70,size:50,maxW:.4})});
   s.text(WORDS.proof,{at:S.proof+.05,out:S.end-.15,y:.18,size:112});s.text(WORDS.note,{at:S.proof+.4,out:S.end-.15,y:.24,size:34,color:'#c3d2de'});
  }else{const a=t-S.end;this.cup3d(s,t,st,{pos:[lerp(-2.6,0,outCubic(a/2.5)),1.9,lerp(6.4,8.2,outCubic(a/1.5))],look:[0,1.5,0],spin:.3+a*.35,steam:.0,fov:34});s.text(WORDS.end,{at:S.end+.08,y:.18,size:124})}
  // cuts: a short light sweep instead of a hard jump
  for(const c of Object.values(S).slice(1)){const q=(t-c+.10)/.26;if(q>0&&q<1){const e=Math.sin(Math.PI*q),x=lerp(-.3,1.3,q)*W,G=g.createLinearGradient(x-W*.4,0,x+W*.4,0);G.addColorStop(0,'rgba(53,214,232,0)');G.addColorStop(.5,`rgba(210,248,255,${.85*e})`);G.addColorStop(1,'rgba(53,214,232,0)');g.fillStyle=G;g.fillRect(0,0,W,H)}}}
};
