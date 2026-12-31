// Motion design: one dot lives through the whole film and becomes everything else. 120 bpm, cuts on the beat.
export const at=n=>n*.5,S={hook:0,type:at(5),app:at(11),work:at(18),grow:at(25),call:at(33)};
export const WORDS={idea:'فكرة',small:'*صغيرة*',typed:'محل قهوة بالحي',app:'تصير *تطبيق*',work:'والطلبات *توصل*',grow:'وتكبر *وياك*',sample:'رسم توضيحي',brand:'اسم مشروعك',call:'ابدي *اليوم*'};
const keysfx=[...WORDS.typed].map((_,i)=>({t:S.type+.55+i/9,s:'key',v:.6,pan:i%2?.15:-.15}));
export default {size:[1080,1920],fps:30,duration:20,loudness:-14,
 brand:{accent:'#35D6E8',second:'#7DD3FC',bg:'#060A14',fg:'#ffffff'}, // your colours; add font:'./assets/Name.ttf' and logo:'./assets/logo.png'
 music:{mood:'play',bpm:120,lift:S.app,v:1.05},
 events:[{t:.28,s:'bounce',v:.8},{t:1.0,s:'bounce',v:.6,pitch:1.15},{t:1.5,s:'bounce',v:.45,pitch:1.3},{t:S.type,s:'stretch',v:.7},...keysfx,{t:S.app-.12,s:'whoosh',v:.6},{t:S.app,s:'hit',v:.7},{t:S.app+.9,s:'pop',v:.5},{t:S.app+1.1,s:'pop',v:.5,pitch:1.1},{t:S.app+1.3,s:'pop',v:.5,pitch:1.2},{t:S.app+2.4,s:'click',v:.9},{t:S.app+2.5,s:'success',v:.6},
  {t:S.work,s:'swish',v:.7},...[0,1,2,3].map(i=>({t:S.work+.5+i*.5,s:'notify',v:.45,pitch:1+i*.08})),{t:S.grow,s:'zip',v:.6},{t:S.grow+.3,s:'powerup',v:.5},{t:S.grow+2.5,s:'coin',v:.5},{t:S.call-1.1,s:'reverse',v:.6},{t:S.call,s:'boom',v:.7},{t:S.call+.1,s:'chime',v:.6},{t:S.call+1.5,s:'pop',v:.7}]};
