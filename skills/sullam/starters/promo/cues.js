// Product / idea film: hook, problem, the thing itself, one proof, call. Cuts sit on the beat (bpm 112).
const B=60/112,at=n=>+(n*B).toFixed(3);
export const S={hook:0,mess:at(6),hero:at(12),look:at(22),proof:at(32),end:at(42)};
export default {size:[1080,1920],fps:30,duration:at(50),loudness:-14,
 music:{mood:'play',bpm:112,lift:S.hero,v:1.1},
 events:[{t:.05,s:'hit',v:.7},{t:at(1),s:'tick',v:.6},{t:at(2),s:'tick',v:.6},{t:S.mess,s:'whoosh',v:.6},...[0,1,2,3,4,5,6].map(i=>({t:S.mess+.25+i*B/2,s:'pop',v:.6,pitch:1-i*.05,pan:i%2?-.5:.5})),
  {t:S.hero-1.6,s:'rise',v:.6},{t:S.hero,s:'sub',v:.9},{t:S.hero,s:'sparkle',v:.6},{t:S.look,s:'swish',v:.7},{t:S.look+at(4),s:'swish',v:.6},{t:S.proof,s:'hit',v:.6},{t:S.proof+at(2),s:'rise',v:.35},{t:S.proof+at(5),s:'chime',v:.8},{t:S.end,s:'hit',v:.8},{t:S.end+at(3),s:'pop',v:.8}]};
