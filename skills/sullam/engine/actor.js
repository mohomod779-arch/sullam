// sullam engine: a storybook person. No drawn face on purpose: coat, hat, scarf, posture and light do the acting.
import * as T from 'three';
import {lerp,clamp,smooth,noise} from './kit.js';
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o}),add=(p,g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
const limb=(len,r0,r1)=>{const P=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;P.push(new T.Vector2(r1*Math.sin(a),-len-r1*Math.cos(a)))}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;P.push(new T.Vector2(r0*Math.cos(a),r0*Math.sin(a)))}return new T.LatheGeometry(P,16)};
/** Faces +z, feet on y=0, 1.75 tall. o: {coat,hat:'cap'|'brim'|'hood'|'none',hatColor,skin,pants,scarf,hair,height,long:0..1,lantern:true} */
export class Person{
 constructor(o={}){o={coat:0x7a3b2a,hat:'brim',hatColor:0x3a2a22,skin:0xc99470,pants:0x23262e,scarf:0xd9a441,hair:0x2a1c14,height:1.75,long:.7,...o};const r=this.root=new T.Group(),k=o.height/1.75;this.body=new T.Group();this.body.scale.setScalar(k);r.add(this.body);
  const pants=M(o.pants),coat=this.coatM=M(o.coat,{side:T.DoubleSide}),skin=M(o.skin,{roughness:.6}),boot=M(0x1a1614,{roughness:.55});this.hips=new T.Group();this.body.add(this.hips);
  this.legs=[-1,1].map(s=>{const g=new T.Group();g.position.x=s*.095;this.hips.add(g);add(g,limb(.40,.095,.075),pants);const kn=new T.Group();kn.position.y=-.42;g.add(kn);add(kn,limb(.34,.076,.062),pants);const f=add(kn,new T.SphereGeometry(.085,16,12),boot,0,-.395,.05);f.scale.set(.85,.62,1.55);add(kn,new T.CylinderGeometry(.078,.075,.2,14),boot,0,-.30,0);return{g,kn}});
  this.chest=new T.Group();this.hips.add(this.chest);
  // coat: rows from shoulder to hem, moved every frame by wind and steps
  const rows=[[.60,.07,.075],[.575,.17,.10],[.52,.215,.125],[.40,.205,.14],[.20,.18,.135],[.05,.20,.15],[-.15,.235,.185],[-.18-.42*o.long,.27+.05*o.long,.225+.05*o.long]],n=28,L=22,P=[],I=[];this.L=L;this.n=n;this.B=[];
  const at=u=>{const f=u*(rows.length-1),i=Math.min(rows.length-2,f|0),q=f-i,w=q*q*(3-2*q);return[0,1,2].map(j=>lerp(rows[i][j],rows[i+1][j],j?w:q))};
  for(let i=0;i<=L;i++){const[y,a,b]=at(i/L);for(let j=0;j<=n;j++){const th=j/n*Math.PI*2,fold=1+.035*Math.sin(th*7)*smooth(.55,1,i/L);this.B.push([Math.sin(th)*a*fold,y,Math.cos(th)*b*fold,i/L,th]);P.push(0,0,0)}}for(let i=0;i<L;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;I.push(a,b,a+1,a+1,b,b+1)}
  this.cg=new T.BufferGeometry();this.cg.setAttribute('position',new T.Float32BufferAttribute(P,3));this.cg.setIndex(I);add(this.chest,this.cg,coat).frustumCulled=false;
  this.arms=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.205,.52,0);this.chest.add(g);add(g,limb(.27,.075,.062),coat);const e=new T.Group();e.position.y=-.29;g.add(e);add(e,limb(.22,.064,.056),coat);add(e,new T.SphereGeometry(.055,14,10),skin,0,-.28,0);return{g,e,s}});
  this.head=new T.Group();this.head.position.y=.62;this.chest.add(this.head);add(this.head,new T.CylinderGeometry(.055,.065,.12,14),skin,0,.02,0);const h=add(this.head,new T.SphereGeometry(.125,26,20),skin,0,.17,.01);h.scale.set(.92,1.12,1);add(this.head,new T.SphereGeometry(.022,10,8),skin,0,.155,.135);
  if(o.hat!=='hood'){const hair=add(this.head,new T.SphereGeometry(.132,24,16,0,7,0,1.75),M(o.hair),0,.185,-.012);hair.rotation.x=-.42}
  const hm=M(o.hatColor,{side:T.DoubleSide});if(o.hat==='brim'){add(this.head,new T.LatheGeometry([[.0,.135],[.09,.13],[.125,.09],[.138,.0],[.24,-.025],[.245,-.018],[.14,.012]].map(q=>new T.Vector2(...q)),30),hm,0,.225,-.005).rotation.x=-.08}
  if(o.hat==='cap'){const c=add(this.head,new T.SphereGeometry(.145,24,12,0,7,0,1.5),hm,0,.20,-.01);c.scale.y=.85;add(this.head,new T.CylinderGeometry(.09,.09,.016,20,1,false,-1.4,2.8),hm,0,.215,.09)}
  if(o.hat==='hood'){const c=add(this.head,new T.SphereGeometry(.175,26,18,Math.PI*.80,Math.PI*1.4,0,2.4),coat,0,.165,-.025);c.scale.set(.95,1.15,1.05)}
  if(o.scarf){const sm=M(o.scarf,{side:T.DoubleSide});const q=add(this.head,new T.TorusGeometry(.082,.042,10,22),sm,0,-.005,0);q.rotation.x=Math.PI/2;this.sg=new T.PlaneGeometry(.11,.62,2,16);add(this.chest,this.sg,sm).frustumCulled=false}
  if(o.lantern){const g=this.lantern=new T.Group(),brass=M(0x8a6a35,{metalness:.8,roughness:.35});this.arms[1].e.add(g);g.position.y=-.31;add(g,new T.TorusGeometry(.06,.008,8,20),brass,0,-.05,0);add(g,new T.CylinderGeometry(.03,.075,.05,16),brass,0,-.12,0);add(g,new T.CylinderGeometry(.075,.08,.03,16),brass,0,-.31,0);this.glass=add(g,new T.CylinderGeometry(.055,.055,.16,16),M(0xffd9a0,{emissive:0xffa040,emissiveIntensity:4,transparent:true,opacity:.92}),0,-.22,0);this.glass.castShadow=false;this.lamp=new T.PointLight(0xffa850,8,16,1.7);this.lamp.position.y=-.22;g.add(this.lamp)}
 }
 /** Everything is set from t and the pose. walk 0..1, phase in radians (use distance*3.6 so feet do not slide), run, lean, sit, wind [side,back],
  *  look [yaw,pitch], left/right arm [forward, out, elbow] or null = swing, light 0..1 */
 pose(t,{x=0,y=0,z=0,yaw=0,walk=0,run=0,phase=0,lean=0,sit=0,wind=[0,0],look=[0,0],left=null,right=null,light=1,breathe=1}={}){
  const s=Math.sin(phase),A=lerp(.52,.85,run)*walk*(1-sit),bob=Math.abs(Math.cos(phase))*lerp(.03,.06,run)*walk;this.root.position.set(x,y,z);this.root.rotation.y=yaw;this.hips.position.y=lerp(.86-.03*walk,.40,sit)+bob;
  this.legs.forEach((l,i)=>{const q=i?1:-1,w=s*q,b=Math.max(0,Math.cos(phase)*q);l.g.rotation.x=lerp(-w*A,-1.5,sit);l.kn.rotation.x=lerp((.12+b*lerp(.75,1.35,run))*walk,1.45,sit)});
  const br=Math.sin(t*1.7)*.008*breathe;this.chest.rotation.set(lean+.05*walk+.16*run+br,s*.10*walk,-s*.025*walk);this.head.rotation.set(look[1]-lean*.6+br,look[0]-s*.07*walk,0,'YXZ');
  this.arms.forEach(({g,e,s:q},i)=>{const p=i?right:left;if(p){g.rotation.set(-p[0],0,q*p[1]);e.rotation.x=-(p[2]??.2)}else{g.rotation.set(s*q*A*.85-.03,0,q*.10);e.rotation.x=-(.22+.95*run+.22*walk)}});
  const P=this.cg.attributes.position,W=Math.hypot(...wind);this.B.forEach(([a,b,c,u,th],i)=>{const h=smooth(.5,1,u),fl=Math.sin(t*(5+3*W)+th*2+u*5)*.03*W*h,st=s*.09*A*h*Math.sign(Math.sin(th)||1)*Math.cos(th);P.setXYZ(i,a*(1+.10*h*walk)+wind[0]*h*h*.22+fl,b+Math.abs(fl)*.6+W*h*h*.05-(sit*h*-.18),c*(1+.18*h*walk)-wind[1]*h*h*.26+st+fl*.6+sit*h*.22)});P.needsUpdate=true;this.cg.computeVertexNormals();
  if(this.sg){const Q=this.sg.attributes.position;for(let i=0;i<Q.count;i++){const v=(i/3|0)/16,c=(i%3-1)*.05,w=clamp(W+.12+walk*.25),a=t*(6+4*W)-v*7;Q.setXYZ(i,.05+c*(1-w*.3)+wind[0]*v*.42+Math.sin(a)*.05*v*w,.58-v*lerp(.52,.12,w)+Math.cos(a*.9)*.045*v*w,-.10-v*(.05+.5*w*(.35+Math.max(0,wind[1])))+c*w*.5)}Q.needsUpdate=true;this.sg.computeVertexNormals()}
  if(this.lantern){const g=this.arms[1];this.lantern.rotation.x=-(g.g.rotation.x+g.e.rotation.x)-this.chest.rotation.x+Math.sin(phase+.6)*.18*walk+wind[1]*.3;const f=light*(1+.18*(noise(t*9,3)-.5));this.lamp.intensity=8*f;this.glass.material.emissiveIntensity=.02+4*f}
 }}
