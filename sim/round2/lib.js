const fs=require('fs');const D=__dirname;const J=f=>JSON.parse(fs.readFileSync(`${D}/${f}`,'utf8')),W=(f,x)=>fs.writeFileSync(`${D}/${f}`,typeof x==='string'?x:JSON.stringify(x));
const rng=seed=>()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const near=(g,w)=>{g=String(g||'').trim();if(g.length<2)return false;if(g.includes(w)||w.includes(g))return true;return w.length>=3&&[...new Set(g)].filter(ch=>w.includes(ch)).length>=2};
module.exports={fs,D,J,W,rng,shuf,near,G:J('groups.json')};
