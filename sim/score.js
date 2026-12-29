const fs=require('fs'),G=require('./groups.json');const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const same=(a,b)=>a&&b&&a.join()===b.join();
const out={};
for(const v of process.argv.slice(2)){const own=fs.existsSync(`ans/dec_${v.replace(/s$/,'')}.json`),dec=J(own?`ans/dec_${v.replace(/s$/,'')}.json`:'ans/dec.json'),key=J(own?`secret/deckey_${v.replace(/s$/,'')}.json`:'secret/deckey.json').map(k=>[v,k[1]]).concat(own?[]:J('secret/deckey.json'));const codes=J(`secret/codes_${v}.json`),E=J(`out/enc_${v}.json`).games.sort((a,b)=>a.g-b.g);
  const r={dec:0,decN:0,fun:0,clear:0,int:{2:0,3:0,4:0},word:0,perG:[]};
  G.forEach((w,g)=>{const id=key.findIndex(k=>k[0]===v&&k[1]===g)+1,d=dec[id];let gd=0,gi=0;
    codes[g].forEach((c,q)=>{r.decN++;if(same(d.codes[q],c)){r.dec++;gd++}});r.fun+=d.fun;r.clear+=d.clear;
    for(const q of [2,3,4]){const a=J(`ans/int_${v}_r${q}.json`)[g+1];if(same(a.code,codes[g][q-1])){r.int[q]++;gi++}}
    const fw=J(`ans/int_${v}_r4.json`)[g+1].words||[];const hit=w.filter((x,k)=>String(fw[k]||'').includes(x)||x.includes(String(fw[k]||'').trim()||'###')).length;r.word+=hit;
    r.perG.push(`${w.join('/')} 队友${gd}/4 被截${gi}/3 被猜中词${hit}/4`)});
  out[v]=r;
  console.log(`== ${v}  队友读懂 ${r.dec}/${r.decN} (${(100*r.dec/r.decN).toFixed(0)}%)  被拦截 第2轮 ${r.int[2]}/12 第3轮 ${r.int[3]}/12 第4轮 ${r.int[4]}/12 合计 ${(100*(r.int[2]+r.int[3]+r.int[4])/36).toFixed(0)}%  四轮后密词被猜中 ${r.word}/48  有趣 ${(r.fun/12).toFixed(1)} 顺口 ${(r.clear/12).toFixed(1)}`);
  if(process.env.V)console.log(r.perG.join('\n'))}
