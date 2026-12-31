// sullam engine: maths and motion helpers. Everything here is a pure function, so any frame can be rendered alone.
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const smooth=(a,b,t)=>{const k=clamp((t-a)/(b-a));return k*k*(3-2*k)};
export const window01=(t,a,b,f=.25)=>smooth(a,a+f,t)*(1-smooth(b-f,b,t));
export const outExpo=k=>k>=1?1:k<=0?0:1-2**(-10*k);
export const outCubic=k=>1-(1-clamp(k))**3;
export const inCubic=k=>clamp(k)**3;
export const inOut=k=>{k=clamp(k);return k<.5?4*k*k*k:1-(-2*k+2)**3/2};
/** Damped spring from 0 to 1, with overshoot. age in seconds. */
export const spring=(age,{freq=2.6,damp=.42}={})=>{if(age<=0)return 0;const w=2*Math.PI*freq,d=w*Math.sqrt(1-damp*damp);return 1-Math.exp(-damp*w*age)*(Math.cos(d*age)+damp*w/d*Math.sin(d*age))};
/** Seeded random. Never use Math.random in a film: parallel workers would disagree. */
export const rng=(seed=1)=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const h2=(x,y)=>{let a=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;a=Math.imul(a^a>>>13,1274126177);return((a^a>>>16)>>>0)/4294967296};
export const noise=(x,y=0)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(h2(i,j),h2(i+1,j),f),lerp(h2(i,j+1),h2(i+1,j+1),f),g)};
export const fbm=(x,y,n=5)=>{let a=.5,s=0;for(let i=0;i<n;i++){s+=a*noise(x,y);x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s};
export const ridge=(x,y,n=5)=>{let a=.5,s=0,w=1;for(let i=0;i<n;i++){let r=1-Math.abs(2*noise(x,y)-1);r*=r;s+=a*r*w;w=clamp(r*1.7);x=x*2.07+13;y=y*2.07+31;a*=.5}return s};
/** Smooth curve through [time, value | [values]] keys (monotone in time, no jumps in speed). */
export const keys=(K,t)=>{const v=i=>Array.isArray(K[i][1])?K[i][1]:[K[i][1]],n=K.length,one=!Array.isArray(K[0][1]);let r;
 if(t<=K[0][0])r=v(0);else if(t>=K[n-1][0])r=v(n-1);else{let i=0;while(t>=K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;
  const slope=(j,c)=>j<=0||j>=n-1?0:(v(j+1)[c]-v(j-1)[c])/(K[j+1][0]-K[j-1][0]);
  r=v(i).map((a,c)=>(2*u3-3*u2+1)*a+(u3-2*u2+u)*h*slope(i,c)+(3*u2-2*u3)*v(i+1)[c]+(u3-u2)*h*slope(i+1,c))}
 return one?r[0]:r};
/** Hand-held drift: small, slow, never repeating inside a reel. */
export const drift=(t,amp=1,seed=0)=>[(noise(t*.55+seed,1.3)-.5)*2*amp,(noise(t*.62+seed,7.9)-.5)*2*amp];
/** Camera shake after an impact. */
export const shake=(t,at,amp=1,len=.45)=>{const a=t-at;if(a<0||a>len)return[0,0];const e=(1-a/len)**2*amp;return[Math.sin(a*71)*e,Math.cos(a*59+1)*e]};
