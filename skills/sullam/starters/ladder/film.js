// Upgrade ladder: one shot, one hero, one camera move. Level n means "the first n upgrades are on".
import {T,World,std,mesh,loft,lump,seaHeight} from 'sullam/world.js';
import {clamp,lerp,smooth,keys,drift,shake,rng,fbm,ridge} from 'sullam/kit.js';
import {STEPS,BREAK,END,WIPE} from './cues.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),ISLE=[34,-62];
const land=(x,z)=>{const a=(x-ISLE[0])/36,b=(z-ISLE[1])/27,d=Math.sqrt(a*a+b*b)+(fbm(x*.05+9,z*.05)-.47)*.55,h=1-smooth(.12,1.02,d);
 const q=Math.hypot(x+95,z+150)/62+(fbm(x*.03,z*.03+4)-.47)*.6,far=(1-smooth(.1,1,q))*(18+30*ridge(x*.018,z*.018));
 return Math.max(-9+h*(12+17*ridge(x*.035+2,z*.035)+3*fbm(x*.2,z*.2)),-9+far*1.35)};

function woodTexture(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),r=rng(3);
 for(let i=0;i<14;i++){const v=lerp(.78,1.08,r());x.fillStyle=`rgb(${150*v|0},${88*v|0},${44*v|0})`;x.fillRect(0,i*37,512,37);
  for(let k=0;k<60;k++){x.fillStyle=`rgba(${r()<.5?'50,22,6':'235,170,105'},${.05+.10*r()})`;x.fillRect(r()*512,i*37+r()*35,60+200*r(),1+r()*1.4)}
  x.fillStyle='rgba(28,12,4,.8)';x.fillRect(0,i*37,512,2)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}

// A triangle of cloth. Its belly is moved every frame from the stored flat shape.
function sail(A,B,C){const n=18,p=[],ix=[],u=[],id={};let c=0;
 for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){id[i+'_'+j]=c++;const a=i/n,b=j/n,q=A.clone().multiplyScalar(1-a-b).addScaledVector(B,a).addScaledVector(C,b);p.push(q.x,q.y,q.z);u.push(a,b)}
 for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){ix.push(id[i+'_'+j],id[(i+1)+'_'+j],id[i+'_'+(j+1)]);if(j<n-i-1)ix.push(id[(i+1)+'_'+j],id[(i+1)+'_'+(j+1)],id[i+'_'+(j+1)])}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);G.computeVertexNormals();G.userData={base:p.slice(),u};return G}

function buildBoat(boat,st){ // lofted from cross sections, bow is -z
 const rings=[];for(let i=0;i<=22;i++){const u=i/22,z=lerp(-2.75,2.35,u),bw=Math.pow(Math.sin(Math.PI*clamp(u*.61+.0004)),.62)*.95,sh=.72+.34*(1-u)**2.4+.08*u,kl=lerp(-.02,-.42,smooth(0,.4,u))+.16*smooth(.7,1,u),r=[];
  for(let j=0;j<=20;j++){const a=-1+j/10,k=Math.abs(a);r.push([Math.sign(a)*bw*Math.pow(k,.55),kl+(sh-kl)*Math.pow(k,2.1),z])}rings.push(r)}
 const G=loft(rings,{cap:false}),pp=G.attributes.position,uv=[];for(let i=0;i<pp.count;i++)uv.push(pp.getZ(i)*.32,pp.getY(i)*.62);G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const wood=new T.MeshStandardMaterial({map:woodTexture(),roughness:.48,side:T.DoubleSide}),dark=std(0x3b2010),cream=std(0xe9dcc0,{roughness:.6}),rope=std(0x2a2018,{roughness:.9});
 boat.add(mesh(G,wood));for(const j of[0,20])boat.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rings.map(r=>V(...r[j]))),60,.05,8),cream));
 boat.add(mesh(new T.ExtrudeGeometry(new T.Shape(rings[22].map(p=>new T.Vector2(p[0],p[1]))),{depth:.06,bevelEnabled:false}),wood,0,0,2.3));
 for(const z of[-1.1,.35,1.5])boat.add(mesh(new T.BoxGeometry(z<-1?1.35:1.75,.06,.34),wood,0,.46,z));
 boat.add(mesh(new T.BoxGeometry(.95,.05,3),dark,0,.2,.35),mesh(new T.CylinderGeometry(.045,.075,6.1,12),wood,0,3.2,-.75));
 const boom=mesh(new T.CylinderGeometry(.035,.045,3.1,10),wood,0,1.35,1.5);boom.rotation.x=Math.PI/2;st.rig=new T.Group();st.rig.position.z=-.75;st.rig.add(boom);boat.add(st.rig);
 const line=(a,b)=>boat.add(mesh(new T.TubeGeometry(new T.LineCurve3(a,b),1,.012,5),rope));line(V(0,6.15,-.75),V(0,1.05,-2.7));line(V(0,5.6,-.75),V(.92,.8,-.3));line(V(0,5.6,-.75),V(-.92,.8,-.3));
 const cloth=c=>new T.MeshPhysicalMaterial({color:c,roughness:.85,side:T.DoubleSide,sheen:.4,emissive:c,emissiveIntensity:.13}); // a little glow = sun through cloth
 st.main=mesh(sail(V(0,1.45,.08),V(0,6,.06),V(0,1.45,3)),cloth(0xf6ead2));st.jib=mesh(sail(V(0,1.15,-2.62),V(0,5.7,-.82),V(0,1.25,-.55)),cloth(0xd8583a));st.rig.add(st.main);boat.add(st.jib);
 st.flag=mesh(new T.PlaneGeometry(.8,.34,16,3),new T.MeshStandardMaterial({color:0x35d6e8,side:T.DoubleSide,roughness:.8}),0,6.35,-.35);st.flag.rotation.y=Math.PI/2;st.flag.geometry.userData.base=[...st.flag.geometry.attributes.position.array];boat.add(st.flag)}

function dressIsland(s,w,trees,lamp){const S=w.scene,r=rng(11),plants=[],rocks=[],leaf=std(0x5b7d33,{roughness:.9}),bark=std(0x4a3524,{roughness:.95}),m=new T.Matrix4();
 for(let i=0;i<5200;i++){const x=(r()-.5)*400,z=(r()-.5)*400,y=land(x,z);if(y<1.6)continue;const slope=Math.hypot(land(x+1,z)-y,land(x,z+1)-y);if(slope<.95&&fbm(x*.045+3,z*.045)>.4&&y<30)plants.push([x,y-.2,z,lerp(.75,1.7,r())*(1+Math.max(0,-z-100)*.004),r()*6]);else if(r()<.09)rocks.push([x,y,z,lerp(.4,1.5,r()),r()*6])}
 for(const[x,z,k]of[[-27,17,2.1],[-23,21,1.3],[-31,12,1.1],[-19,24,.9]])rocks.push([ISLE[0]+x,-.3,ISLE[1]+z,k,x]);
 const before=S.children.length;for(const[x,y,z,q,k]of[[0,2.3,0,1.05,1],[.7,1.9,.25,.72,2],[-.6,2,-.3,.78,3],[.1,2.95,.15,.66,4],[-.2,1.75,.65,.6,5]])w.scatter(lump(q,.42,s.draft?1:3,k).applyMatrix4(m.makeTranslation(x,y,z)),leaf,plants,{tint:.26,seed:20});
 w.scatter(new T.CylinderGeometry(.1,.2,1.9,7).translate(0,.9,0),bark,plants);w.scatter(lump(1,.55,2,8),std(0x75695e,{roughness:.95,flatShading:true}),rocks,{tint:.2});S.children.slice(before).forEach(o=>trees.add(o));
 const x=ISLE[0]-13,z=ISLE[1]+7,white=std(0xf4efe6,{roughness:.55}),red=std(0xc2402c,{roughness:.5});lamp.position.set(x,land(x,z)-.6,z);
 for(let i=0;i<6;i++)lamp.add(mesh(new T.CylinderGeometry(lerp(1.5,2.1,(5-i)/6),lerp(1.5,2.1,(6-i)/6),2.2,28),i%2?red:white,0,1.1+i*2.2,0));
 lamp.add(mesh(new T.CylinderGeometry(2.1,1.9,.35,28),std(0x333333),0,13.4,0),mesh(new T.CylinderGeometry(1.05,1.05,1.7,20),std(0xffe6b0,{emissive:0xffc766,emissiveIntensity:3.2}),0,14.4,0),mesh(new T.ConeGeometry(1.6,1.4,28),red,0,15.95,0));
 const roof=mesh(new T.CylinderGeometry(.01,2.9,1.7,4),red,4,3.4,1);roof.rotation.y=Math.PI/4;lamp.add(mesh(new T.BoxGeometry(4.2,2.8,3.4),white,4,1.2,1),roof)}

export default {
 setup(s){const w=new World(s,'golden'),S=w.scene,grp=()=>{const o=new T.Group();S.add(o);return o},st={w,plain:grp(),boat0:grp(),boat:grp(),land0:grp(),trees:grp(),lamp:grp()};
  w.addSea({amp:1,land,size:420});st.land=w.addLand(land,{size:420,n:360,sandTo:1.2,grass:0x64843a});
  // level 0: what a first try looks like
  const flat=c=>new T.MeshLambertMaterial({color:c,flatShading:true}),sea0=new T.Mesh(new T.PlaneGeometry(4000,4000),new T.MeshBasicMaterial({color:0x3d6fd8}));sea0.rotation.x=-Math.PI/2;st.plain.add(sea0);
  const sail0=new T.Mesh(new T.ConeGeometry(1.7,4.4,4),flat(0xffffff));sail0.scale.z=.08;sail0.position.set(0,3.3,.6);sail0.rotation.y=Math.PI/2+.5;st.boat0.add(mesh(new T.BoxGeometry(1.7,.8,4.6),flat(0xc9c9c9),0,.35,0),mesh(new T.BoxGeometry(.14,5.4,.14),flat(0x8d8d8d),0,3,-.2),sail0);
  st.land0.add(mesh(new T.ConeGeometry(26,17,6),flat(0x55a04a),ISLE[0],4,ISLE[1]),mesh(new T.ConeGeometry(60,44,5),flat(0x4b8f45),-95,12,-150));
  buildBoat(st.boat,st);dressIsland(s,w,st.trees,st.lamp);
  st.path=t=>V(Math.sin(t*.16)*3.2,0,18-t*3.1);st.head=t=>{const a=st.path(t-.1),b=st.path(t+.1);return Math.atan2(-(b.x-a.x),-(b.z-a.z))};
  // spray at the bow: every drop knows its own birth time, so any frame can be drawn alone
  const drops=(from,to,n,seed)=>w.spray(n,(i,r)=>{const at=from+i/n*(to-from),p=st.path(at),h=st.head(at),sd=i%2?1:-1,a=.45+.55*Math.sin(at*2.1)**2,x=sd*(.34+.25*r()),z=-2.15+.9*r();
   return{at,p:[p.x+Math.cos(h)*x+Math.sin(h)*z,.18+.15*r(),p.z-Math.sin(h)*x+Math.cos(h)*z],v:[sd*(1+1.9*r())*a,(1.2+2.6*r()**1.6)*a,-1.9*r()+.4],life:.5+.6*r(),size:.007+.03*r()**5}},{opacity:.62,soft:.9,color:0xfff1dc,seed});
  st.drops=[drops(-1,BREAK+.2,6000,3),drops(STEPS[7].at-1,28,20000,9)];
  st.sky0=new T.Color(0x9fb4c8);st.fog=S.fog;w.shadowBox(16);return st},

 level(s,t,n,st){const w=st.w,S=w.scene,on=k=>n>=k,p=st.path(t),h=st.head(t),ride=on(1)?1:0,wind=on(7)?1:0,U=w.sea.material.uniforms;
  st.plain.visible=!on(1);w.sea.visible=on(1);w.sky.visible=on(2);S.background=on(2)?null:st.sky0;S.fog=on(2)?st.fog:null;S.environmentIntensity=on(3)?.75:0;
  w.sun.castShadow=on(3);w.sun.intensity=on(3)?w.m.power:1.4;w.fill.intensity=on(3)?.35:2;
  st.land.visible=on(4);st.land0.visible=!on(4);st.trees.visible=st.lamp.visible=on(5);st.boat.visible=on(6);st.boat0.visible=!on(6);st.drops.forEach(d=>{d.visible=on(8);d.seek(t)});U.wake.value.set(p.x,p.z,h,on(8)?1:0);
  const H=(x,z)=>seaHeight(p.x+x,p.z+z,t),y=(H(0,-2)+H(0,2)+H(1,0)+H(-1,0))/4,pitch=Math.atan2(H(0,-2)-H(0,2),4),roll=Math.atan2(H(1,0)-H(-1,0),2);
  for(const b of[st.boat,st.boat0]){b.position.set(p.x,y*ride-.2,p.z);b.rotation.set(pitch*.8*ride,h,roll*.55*ride+wind*(.13+.03*Math.sin(t*1.4)),'YXZ')}
  st.rig.rotation.y=wind*.42;
  for(const[m,k]of[[st.main,.62],[st.jib,.42]]){const G=m.geometry,{base:B,u}=G.userData,P=G.attributes.position;for(let i=0;i<P.count;i++){const a=u[i*2],b=u[i*2+1],belly=27*a*b*(1-a-b)+2.2*b*(1-a-b);P.setX(i,B[i*3]+wind*k*belly*(1+.1*Math.sin(t*5+b*7+a*4))+(1-wind)*.05*Math.sin(a*9+b*5+t)*b)}P.needsUpdate=true;G.computeVertexNormals()}
  {const G=st.flag.geometry,B=G.userData.base,P=G.attributes.position;for(let i=0;i<P.count;i++){const u=(B[i*3]+.4)/.8;P.setZ(i,wind*Math.sin(u*7-t*13)*.1*u);P.setY(i,B[i*3+1]-(1-wind)*u*.45)}P.needsUpdate=true;G.computeVertexNormals()}
  // one camera for every level, so only the upgrade changes
  const c=keys([[0,[6.2,1.3,-10.4,40]],[BREAK,[8.6,1.9,-6.6,42]],[4,[8.4,2.8,8.8,44]],[10.7,[-2.6,3.4,12.6,46]],[15,[-6.4,2.3,9.6,44]],[17.4,[-9.8,1.8,3.6,43]],[19.6,[-7.6,1.1,-7.2,42]],[21.8,[4.2,1.4,-12.6,42]],[END+.4,[-5.6,2.4,11.4,44]],[28,[-7.4,5,16.5,46]]],t),d=drift(t,.1),k=shake(t,BREAK,.16),f=smooth(-2,8,c[2]);
  w.cam.position.set(p.x+c[0]+d[0]+k[0],Math.max(.75,c[1]+d[1]+y*.35),p.z+c[2]+k[1]);w.cam.lookAt(p.x+f*(c[0]<0?1.5:.3),2.9+y*.3,p.z-f*1);w.cam.fov=c[3]*1.12;w.cam.updateProjectionMatrix();
  w.update(t,V(p.x,2,p.z));U.fogD.value=on(2)?w.m.haze:0;
  return s.render3d(S,w.cam,on(9)?{bloom:.34,threshold:1,exposure:.98,contrast:1.12,saturation:1.14,vignette:.36,warm:.045}:on(3)?{bloom:0,exposure:.86,contrast:1,saturation:.95,vignette:0,grain:0,warm:0}:{raw:true})},

 draw(s,t,st){s.begin(t);const N=STEPS.length,n=t<BREAK?N:STEPS.filter(q=>t>=q.at+WIPE).length,cur=t<BREAK?-1:STEPS.findIndex(q=>t>=q.at&&t<q.at+WIPE);
  s.paint(this.level(s,t,n,st));if(cur>=0)s.wipe(this.level(s,t,cur+1,st),smooth(0,1,(t-STEPS[cur].at)/WIPE),{dir:cur%2?-1:1});
  s.text('كل هذا *كود*',{at:-1,out:BREAK-.25,y:.18,size:104});
  s.text('شنو يخليه *حقيقي*؟',{at:BREAK+.35,out:STEPS[0].at-.15,y:.18,size:84});
  STEPS.forEach((q,i)=>s.text(q.name,{at:q.at+.12,out:(STEPS[i+1]?.at??END)-.15,y:.18,size:92,pace:.05}));
  if(t>STEPS[0].at&&t<END)s.steps(STEPS.filter(q=>t>=q.at+.2).length,N);
  s.text('سويها *إنت*',{at:END+.25,y:.18,size:108})}
};
