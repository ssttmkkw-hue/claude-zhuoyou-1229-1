// 逐轮发题：交了这一轮的答案才给下一轮，保证拦截方看不到未来的线索
// 用法：node next.js int v2      或      node next.js dec all
const fs=require('fs'),G=require('./groups.json'),[role,v]=process.argv.slice(2);
const rule=fs.readFileSync(__dirname+'/rule.txt','utf8').trim();
const load=x=>({codes:JSON.parse(fs.readFileSync(`${__dirname}/secret/codes_${x}.json`)),enc:JSON.parse(fs.readFileSync(`${__dirname}/out/enc_${x}.json`)).games.sort((a,b)=>a.g-b.g)});
const ansP=r=>`${__dirname}/ans/${role}_${v}_r${r}.json`;
const read=r=>{try{return JSON.parse(fs.readFileSync(ansP(r),'utf8'))}catch(e){return null}};
const okCode=c=>Array.isArray(c)&&c.length===3&&c.every(n=>[1,2,3,4].includes(n))&&new Set(c).size===3;
if(role==='int'){
  const D=load(v),N=G.length;
  let r=2;for(;r<=4;r++){const a=read(r);if(!a)break;const bad=G.map((_,g)=>g+1).filter(g=>!okCode((a[g]||{}).code));if(bad.length){console.log(`第 ${r} 轮答案文件里这些局的格式不对：${bad.join(',')}。请修正 ${ansP(r)} 后再运行本命令。`);process.exit(0)}}
  if(r>4){console.log('全部完成，不需要再做任何事。请只回复“完成”。');process.exit(0)}
  let t='';
  if(r===2)t+=`${rule}\n\n你是拦截方。下面有 ${N} 局互不相干的对局，你看不到对方的密词。每一局你都已经看过对方第 1 轮的线索和揭晓的密码（第 1 轮不拦截），现在从第 2 轮开始拦截。\n对方加密者是高手：线索很少直接描述密词，会故意换角度，也常用很宽的话当线索，这种线索的意思是“他们四个密词里只有这一个配得上”。对付办法：给每个编号维护候选词（同时配得上该列全部线索的东西）；新线索来了，看哪个编号最典型地配得上；还可以用反面信息：一条宽泛的话归了某个编号，说明另外三个编号的密词多半配不上它。线索少的时候也要大胆推断，三个编号互不相同。\n\n`;
  t+=`===== 第 ${r} 轮 =====\n`;
  G.forEach((_,g)=>{const cols=[[],[],[],[]];for(let q=0;q<r-1;q++)D.codes[g][q].forEach((k,i)=>cols[k-1].push(D.enc[g].rounds[q][i]));
    t+=`第 ${g+1} 局\n  已揭晓的历史线索：${cols.map((c,k)=>`${k+1}号[${c.join('、')||'暂无'}]`).join('  ')}\n  本轮三条线索（按顺序）：${D.enc[g].rounds[r-1].map((c,i)=>`①②③`[i]+c).join('  ')}\n`});
  t+=`\n请为每一局猜出本轮密码（三条线索依次对应的编号），并${r===4?'给出你对 1 到 4 号密词的最终猜测':'写下你目前对 1 到 4 号密词的猜测'}。\n把答案写入文件 ${ansP(r)}\n格式：{"1":{"code":[3,1,2],"words":["猜1号","猜2号","猜3号","猜4号"]},"2":{…},… 共 ${N} 局}\n${r<4?'写完后再次运行同一条命令，领取下一轮（会揭晓这一轮的真实密码）。':'写完后再次运行同一条命令确认。'}\n`;
  console.log(t);
}else if(role==='dec'){
  const vs=v==='all'?['v1','v2','v3']:[v],df=v==='all'?'dec':'dec_'+v;let t=`${rule}\n\n你是解密者，下面有 ${G.length*vs.length} 局互不相干的对局。每局给出本队四个密词，以及加密队友连续 4 轮的线索（每轮三条，按顺序）。请判断每轮三条线索各对应几号密词，三个编号互不相同。\n你扮演一位普通中国玩家，大众知识水平，熟悉中文俗语、课本、国产影视和日常生活，对外国历史、文学细节和专业冷知识不了解。如果某条线索要靠这类知识才说得通，就当作自己不知道，只凭字面和常识去猜。\n队友的线索很少直接描述密词。常见的是一句很宽的话，意思是“本队四个密词里只有这一个配得上”，所以要把线索逐个套到四个密词上做四选一；也可能是侧面联想。按轮次顺序判断，判断第 k 轮时可以参考前面各轮自己的判断，但不要用后面的轮次倒推。\n另外给每一局的线索打两个分（1 到 5 分）：fun 表示这些线索有没有意思、是不是话里有话让人会心一笑；clear 表示作为队友读起来是否顺、不费解。\n\n`;
  let id=0;const key=[];
  vs.forEach(x=>{const D=load(x);G.forEach((w,g)=>{id++;key.push([x,g]);t+=`第 ${id} 局 密词：${w.map((s,i)=>`${i+1}.${s}`).join('  ')}\n${D.enc[g].rounds.map((cl,r)=>`  第${r+1}轮：${cl.map((c,i)=>'①②③'[i]+c).join('  ')}`).join('\n')}\n`})});
  fs.writeFileSync(`${__dirname}/secret/${df==='dec'?'deckey':'deckey_'+v}.json`,JSON.stringify(key));
  t+=`\n把答案写入文件 ${__dirname}/ans/${df}.json\n格式：{"1":{"codes":[[3,1,2],[1,4,2],[2,3,4],[4,1,3]],"fun":3,"clear":4},"2":{…},… 共 ${id} 局}\n写完后只回复“完成”。除了运行给你的这条命令和写这个文件，不要读取或运行别的东西。\n`;
  console.log(t);
}
