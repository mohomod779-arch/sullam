// Shop ad in five scenes. Every scene has its own ground colour and its own shot size. 120 bpm, cuts on the beat.
export const at=n=>n*.5,S={hot:0,squeeze:at(5),glass:at(11),name:at(18),call:at(23),tap:at(27)};
export const WORDS={hot:'عطشان؟',squeeze:'نعصرها\n*هسه*',glass:'باردة\n*وبالنعناع*',name:'ليمونة',sub:'محل عصير طازج',call:'اطلب عصيرك'};
export const C={yellow:'#FFC928',cream:'#FFF4D6',green:'#0E5A3C',ink:'#10291F',orange:'#FF7A1A',white:'#FFFFFF'};
export default {size:[1080,1920],fps:30,duration:16,loudness:-14,
 brand:{accent:C.orange,second:C.yellow,bg:C.ink,fg:C.white},
 music:{mood:'play',bpm:120,lift:S.glass,v:1.05},
 events:[{t:.05,s:'whoosh',v:.5},{t:.2,s:'pop',v:.6},{t:S.squeeze-.15,s:'swish',v:.7},{t:S.squeeze+.45,s:'stretch',v:.6},{t:S.squeeze+.8,s:'splash',v:.6},{t:S.squeeze+1.2,s:'pour',v:.6},{t:S.glass-.15,s:'zip',v:.6},{t:S.glass+.55,s:'ice',v:.8},{t:S.glass+.85,s:'ice',v:.8,seed:2},{t:S.glass+1.15,s:'ice',v:.8,seed:3},{t:S.glass+1.8,s:'pop',v:.6},{t:S.name-1.1,s:'reverse',v:.5},{t:S.name,s:'boom',v:.7},{t:S.name+.1,s:'chime',v:.6},{t:S.call-.1,s:'swish',v:.7},{t:S.call+.7,s:'pop',v:.6},{t:S.tap,s:'click',v:.9},{t:S.tap+.12,s:'success',v:.6}]};
