// 把候选线索打乱、去掉密词，生成盲测题；之后按盲测结果过滤
const fs=require('fs'),D=__dirname;const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const all=[];for(const k of [1,2])J(`${D}/cand${k}.json`).groups.forEach(g=>g.words.forEach(w=>w.c.forEach(([st,c])=>all.push({g:g.g,w:w.w,st,c}))));
const bad=all.filter(x=>[...x.w].some(ch=>x.c.includes(ch))||/\d/.test(x.c)||x.c.length<2||x.c.length>8);
const ok=all.filter(x=>!bad.includes(x));
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const sh=ok.map(x=>[rnd(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
fs.writeFileSync(`${D}/all.json`,JSON.stringify(sh));
const n=Math.ceil(sh.length/2);
[0,1].forEach(k=>{const part=sh.slice(k*n,(k+1)*n);
  fs.writeFileSync(`${D}/blind${k+1}.md`,`下面有 ${part.length} 句话，每一句都在说某一样东西（可能是物品、地点、人物、动物、食物、活动、节日、职业等任何名词）。你不知道任何背景，各句之间也没有关系。\n请对每一句话，写出你觉得它最可能在说的 3 样东西，按可能性从高到低。要认真猜，尽量猜具体的名词。\n\n${part.map((x,i)=>`${k*n+i+1}. ${x.c}`).join('\n')}\n\n把答案写成 JSON 文件：${D}/blind${k+1}.json\n格式：{"${k*n+1}":["答案","答案","答案"],"${k*n+2}":[…],…}，编号与上面一致。\n写完后只回复“完成”。只读这一个文件，不要读取或运行这个目录下别的东西。\n`)});
console.log('候选',all.length,'格式违规',bad.length,bad.map(x=>x.w+':'+x.c).join(' '),'进入盲测',sh.length);
