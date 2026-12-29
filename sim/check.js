const fs=require('fs'),G=require('./groups.json');
for(const v of process.argv.slice(2)){const codes=JSON.parse(fs.readFileSync(`secret/codes_${v}.json`)),E=JSON.parse(fs.readFileSync(`out/enc_${v}.json`)).games.sort((a,b)=>a.g-b.g);let bad=[],n=0,len=0;
  E.forEach((gm,g)=>gm.rounds.forEach((cl,r)=>cl.forEach((c,i)=>{n++;len+=c.length;const w=G[g][codes[g][r][i]-1];if([...w].some(ch=>c.includes(ch))||/[0-9一二三四五六七八九十两]/.test(c)&&/\d/.test(c)||c.length<2||c.length>8)bad.push(`${w}:${c}`)})));
  console.log(v,'局数',E.length,'线索',n,'平均字数',(len/n).toFixed(1),'违规',bad.length,bad.join(' '))}
