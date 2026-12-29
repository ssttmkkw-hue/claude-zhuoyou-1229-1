// 两道检验都过的线索进入线索库；用线索库拼出 12 局 × 4 轮，交给拦截方实测
const fs=require('fs'),D=__dirname,G=require('../groups.json');const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const all=J(`${D}/all2.json`),dt=J(`${D}/dectest.json`);
const st={A:[0,0],B:[0,0],C:[0,0]};const pool={};
all.forEach((x,i)=>{if(x.hit)return;const want=G[x.g-1].indexOf(x.w)+1,ok=+dt[i+1]===want;st[x.st][0]++;if(ok){st[x.st][1]++;(pool[x.w]=pool[x.w]||[]).push(x)}});
console.log('四选一：按写法 读懂/参加：',Object.entries(st).map(([k,v])=>`${k} ${v[1]}/${v[0]}`).join('  '));
const lens=G.flat().map(w=>(pool[w]||[]).length);console.log('每个词的合格线索数：最少',Math.min(...lens),'平均',(lens.reduce((a,b)=>a+b,0)/lens.length).toFixed(1),'| 不足 4 条的词：',G.flat().filter(w=>(pool[w]||[]).length<4).map(w=>w+(pool[w]||[]).length).join(' ')||'无');
fs.writeFileSync(`${D}/pool.json`,JSON.stringify(Object.fromEntries(G.flat().map(w=>[w,(pool[w]||[]).map(x=>[x.st,x.c])]))));
let seed=99;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const codes=G.map(()=>sh([1,2,3,4]).map(om=>sh([1,2,3,4].filter(x=>x!==om))));
const games=G.map((ws,g)=>{const q=ws.map(w=>{const p=sh(pool[w]||[]);const by={A:[],B:[],C:[]};p.forEach(x=>by[x.st].push(x.c));const out=[];for(let i=0;out.length<3&&i<12;i++)for(const k of sh(['A','B','C']))if(by[k][i]!==undefined&&out.length<3)out.push(by[k][i]);return out});
  const used=[0,0,0,0];return{g:g+1,rounds:codes[g].map(c=>c.map(k=>q[k-1][used[k-1]++]||'（缺）'))}});
fs.writeFileSync(`${D}/../secret/codes_v4.json`,JSON.stringify(codes));fs.writeFileSync(`${D}/../out/enc_v4.json`,JSON.stringify({games}));
console.log('示例：',[0,2,10].map(g=>G[g].map((w,k)=>{const cs=[];codes[g].forEach((c,r)=>c.forEach((n,i)=>{if(n===k+1)cs.push(games[g].rounds[r][i])}));return w+'['+cs.join('、')+']'}).join('  ')).join('\n      '));
