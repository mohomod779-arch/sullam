// sullam engine: the stage. One 2D canvas is the final frame; 3D shots are rendered, graded and painted onto it.
import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {clamp,smooth,outCubic,spring,lerp} from './kit.js';
const GRADE={uniforms:{tDiffuse:{value:null},ex:{value:1},con:{value:1.06},sat:{value:1.08},vig:{value:.28},grain:{value:.022},seed:{value:0},warm:{value:.03},raw:{value:0}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float ex,con,sat,vig,grain,seed,warm,raw;
 vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
 vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=fit(c);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
 void main(){vec3 c=max(texture2D(tDiffuse,u).rgb,0.);if(raw>.5)c=clamp(c,0.,1.);else c=aces(c*ex*1.65);c=pow(c,vec3(1./2.2));
 if(raw<.5){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;c+=warm*vec3(.9,.25,-.7)*smoothstep(.25,.95,l)-warm*vec3(.5,.05,-.6)*(1.-smoothstep(0.,.45,l));
 vec2 q=(u-.5)*vec2(.9,1.);c*=1.-vig*smoothstep(.22,.78,dot(q,q)*2.2);c+=(h(gl_FragCoord.xy)-.5)*grain;}gl_FragColor=vec4(clamp(c,0.,1.),1.);}`};
export const SAFE={l:.055,r:.12,t:.11,b:.205}; // reel buttons and caption cover these edges in 9:16
export class Stage{
 constructor(W,H,cues,draft=false){this.draft=draft;this.brand={accent:'#35D6E8',bg:'#060A14',fg:'#ffffff',second:'#7DD3FC',...(cues.brand||{})};this.W=W;this.H=H;this.cues=cues;this.k=Math.min(W,H)/1080;this.canvas=Object.assign(document.createElement('canvas'),{width:W,height:H});this.g=this.canvas.getContext('2d',{alpha:false});this.boxes=[];
  this.gl=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true});const r=this.gl;r.setPixelRatio(1);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;
  const rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:draft?0:4});this.comp=new EffectComposer(r,rt);this.rp=new RenderPass(new T.Scene(),new T.PerspectiveCamera());this.bloom=new UnrealBloomPass(new T.Vector2(W/2,H/2),.25,.6,1.1);this.grade=new ShaderPass(GRADE);this.grade.renderToScreen=true;
  this.comp.addPass(this.rp);this.comp.addPass(this.bloom);this.comp.addPass(this.grade);
  this.portrait=H>W;}
 begin(t,bg=this.brand.bg){this.t=t;this.words=1;this.boxes=[];const g=this.g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.fillStyle=bg;g.fillRect(0,0,this.W,this.H)}
 /** Render a 3D scene through bloom + film grade. look: {exposure,bloom,threshold,contrast,saturation,vignette,grain,warm,raw} */
 render3d(scene,cam,look={}){cam.aspect=this.W/this.H;cam.updateProjectionMatrix();this.rp.scene=scene;this.rp.camera=cam;const u=this.grade.uniforms;
  this.bloom.enabled=!look.raw&&(look.bloom??.22)>0;this.bloom.strength=look.bloom??.22;this.bloom.threshold=look.threshold??1.1;
  u.ex.value=look.exposure??1;u.con.value=look.contrast??1.06;u.sat.value=look.saturation??1.08;u.vig.value=look.vignette??.28;u.grain.value=look.grain??.022;u.warm.value=look.warm??.03;u.raw.value=look.raw?1:0;u.seed.value=Math.round(this.t*30)%97;
  this.comp.render();return this.gl.domElement}
 paint(src,alpha=1){this.g.globalAlpha=alpha;this.g.drawImage(src,0,0,this.W,this.H);this.g.globalAlpha=1}
 /** Paint src only on the finished side of a slanted wipe (k 0..1), with a bright edge. */
 wipe(src,k,{color=this.brand.accent,slant=.16,dir=1}={}){const{g,W,H}=this;if(k<=0)return;if(k>=1)return this.paint(src);const s=W*slant,x=lerp(-s,W+s,k),X=v=>dir>0?v:W-v;g.save();g.beginPath();g.moveTo(X(-9),0);g.lineTo(X(x+s),0);g.lineTo(X(x-s),H);g.lineTo(X(-9),H);g.closePath();g.clip();g.drawImage(src,0,0,W,H);g.restore();
  g.save();g.globalCompositeOperation='lighter';for(const[w,a]of[[46,.10],[16,.28],[4,1]]){g.strokeStyle=color;g.globalAlpha=a;g.lineWidth=w*this.k;g.beginPath();g.moveTo(X(x+s),0);g.lineTo(X(x-s),H);g.stroke()}g.restore()}
 font(size,w=700){return`${w} ${size*this.k}px ${this.brand.font?'Brand, ':''}Sullam, "IBM Plex Sans Arabic", system-ui, sans-serif`}
 box(name,x,y,w,h){this.boxes.push({name,x:x/this.W,y:y/this.H,w:w/this.W,h:h/this.H})}
 /** Caption that arrives word by word. *word* is accented. Works for Arabic and English, wraps by itself.
  *  o: {at,out,y(0..1),size,color,accent,align:'center'|'start',plate,maxW,pace} */
 text(str,o={}){const{g,W,H,k,t}=this,at=o.at??0,out=o.out??1e9,wv=this.words??1;if(t<at||t>out+.22||wv<=.01)return;const ar=/[\u0600-\u06ff]/.test(str),sizeIn=o.size??64;let size=sizeIn,sp=size*k*.27;
  g.save();g.direction=ar?'rtl':'ltr';g.textAlign='left';g.textBaseline='alphabetic';g.font=this.font(size);
  const maxW=(o.maxW??(1-SAFE.l-SAFE.r))*W;if(o.fit){const wide=Math.max(...String(str).replaceAll('*','').split('\n').map(q=>q.split(' ').filter(Boolean).reduce((a,w)=>a+g.measureText(w).width+sp,-sp)));size=Math.min(o.fit===true?330:o.fit,size*maxW*.985/wide);sp=size*k*.27;g.font=this.font(size)}const L=[[]];let lw=0,ac=false;for(const row of String(str).split('\n')){if(L.at(-1).length){L.push([]);lw=0}for(let w of row.split(' ').filter(Boolean)){let q=w.split('*').length-1,end=false;if(q&&!ac){ac=true;q--}if(q)end=true;w=w.replaceAll('*','');const ww=g.measureText(w).width;if(lw+ww>maxW&&L.at(-1).length){L.push([]);lw=0}L.at(-1).push({w,ww,ac});lw+=ww+sp;if(end)ac=false}}
  const lh=size*k*1.32,cx=(o.x??(SAFE.l+(1-SAFE.r))/2)*W,top=(o.y??.2)*H,ex=(1-smooth(out,out+.2,t))*wv,widths=L.map(l=>l.reduce((s,w)=>s+w.ww+sp,-sp)),bw=Math.max(...widths),ap=at===-1?1:outCubic((t-at)/.28);
  if(o.plate){const p=size*k*.42;g.globalAlpha=ex*ap*(o.plateAlpha??.72);g.fillStyle=o.plate===true?this.brand.bg:o.plate;g.beginPath();g.roundRect(cx-bw/2-p,top-size*k*.98-p*.35,bw+2*p,lh*L.length+p*.75,size*k*.34);g.fill()}
  let n=0;L.forEach((l,j)=>{let x=ar?cx+widths[j]/2:cx-widths[j]/2;for(const w of l){const a=t-at-n*(o.pace??.06);n++;const e=clamp(a/.16),s=o.enter==='slam'?lerp(1.7,1,spring(a,{freq:2.6,damp:.62})):lerp(.86,1,spring(a,{freq:2.4,damp:.55}));if(e>0){g.save();g.globalAlpha=e*ex;const mx=ar?x-w.ww/2:x+w.ww/2,y=top+j*lh;g.translate(mx,y+(1-outCubic(a/.3))*size*k*.35);g.scale(s,s);g.textAlign='center';if(!o.plate&&!o.flat){g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=size*k*.22;g.shadowOffsetY=size*k*.04}g.fillStyle=w.ac?(o.accent??this.brand.accent):(o.color??this.brand.fg);g.fillText(w.w,0,0);g.restore()}x+=ar?-(w.ww+sp):w.ww+sp}});
  {const p=o.plate&&(o.plateAlpha??.72)>0?size*k*.42:0;this.box(str,cx-bw/2-p,top-size*k*.95-p*.4,bw+2*p,lh*L.length+p*.4)}g.restore()}
 /** Step counter for ladder films: a row of small dots, no words. */
 steps(n,total,y=.79){const{g,W,H,k}=this,d=26*k,x0=W*(SAFE.l+1-SAFE.r)/2-(total-1)*d/2;for(let i=0;i<total;i++){g.globalAlpha=i<n?1:.35;g.fillStyle=i<n?this.brand.accent:this.brand.fg;g.beginPath();g.arc(x0+i*d,H*y,(i===Math.ceil(n)-1?8:5)*k,0,7);g.fill()}g.globalAlpha=1}
}
export {T};
