// 盲测结果 → 淘汰被猜中的；生成“四选一”队友测试题
const fs=require('fs'),D=__dirname,G=require('../groups.json');const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const all=J(`${D}/all.json`),bl={...J(`${D}/blind1.json`),...J(`${D}/blind2.json`)};
const near=(g,w)=>{g=String(g||'').trim();if(g.length<2)return false;if(g.includes(w)||w.includes(g))return true;return w.length>=3&&[...new Set(g)].filter(ch=>w.includes(ch)).length>=2};
const st={A:[0,0],B:[0,0],C:[0,0]};
all.forEach((x,i)=>{x.guess=bl[i+1]||[];x.hit=x.guess.some(g=>near(g,x.w));st[x.st]=st[x.st]||[0,0];st[x.st][0]++;if(!x.hit)st[x.st][1]++});
fs.writeFileSync(`${D}/all2.json`,JSON.stringify(all));
const pass=all.map((x,i)=>({...x,id:i+1})).filter(x=>!x.hit);
console.log('盲测：共',all.length,'条，局外人猜不中',pass.length,'条；按写法 通过/总数：',Object.entries(st).map(([k,v])=>`${k} ${v[1]}/${v[0]}`).join('  '));
console.log('被猜中的例子：',all.filter(x=>x.hit).slice(0,14).map(x=>`${x.w}=${x.c}`).join('  '));
fs.writeFileSync(`${D}/dectest.md`,`这是一个猜词传讯桌游的队友测试。每道题给出本队的四个密词（编号 1 到 4）和出题队友说的一句线索。队友的线索通常不是描述，而是一句很宽的话，意思是“四个密词里只有这一个配得上”。\n你扮演一位普通中国玩家，大众知识水平。请判断每句线索指的是几号密词。如果四个词里有两个以上都说得通、你拿不准，就填 0，不要硬猜。\n\n${pass.map(x=>`${x.id}. 密词：${G[x.g-1].map((w,k)=>`${k+1}${w}`).join(' ')} ｜线索：${x.c}`).join('\n')}\n\n把答案写成 JSON 文件：${D}/dectest.json\n格式：{"题号":编号,…}，例如 {"3":2,"7":0}，题号与上面一致，共 ${pass.length} 题。\n写完后只回复“完成”。只读这一个文件，不要读取或运行这个目录下别的东西。\n`);
