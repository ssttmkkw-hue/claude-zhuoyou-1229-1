// 逐轮发题：node next.js <试卷名> [答卷后缀]；交了这一轮才给下一轮
const {fs,D}=require('./lib.js');const [job,suf]=process.argv.slice(2),tag=job+(suf?'_'+suf:'');const Q=JSON.parse(fs.readFileSync(`${D}/job_${job}.json`,'utf8'));
const ap=r=>`${D}/ans_${tag}_r${r}.json`,read=r=>{try{return JSON.parse(fs.readFileSync(ap(r),'utf8'))}catch(e){return null}};const ok=c=>Array.isArray(c)&&c.length===3&&c.every(n=>[1,2,3,4].includes(n))&&new Set(c).size===3;
let r=2;for(;r<=4;r++){const a=read(r);if(!a)break;const bad=Q.map((_,i)=>i+1).filter(i=>!ok((a[i]||{}).code));if(bad.length){console.log(`第 ${r} 轮这些局的格式不对：${bad.join(',')}。请修正 ${ap(r)} 后再运行本命令。`);process.exit(0)}}
if(r>4){console.log('全部完成。请只回复“完成”。');process.exit(0)}
let t='';if(r===2)t+=`${fs.readFileSync(`${D}/../rule.txt`,'utf8').trim()}\n\n你是拦截方。下面有 ${Q.length} 局互不相干的对局，你看不到对方的密词。每一局你已经看过对方第 1 轮的线索和揭晓的密码，现在从第 2 轮开始拦截。\n对方加密者是高手：线索很少直接描述密词，常用很宽的话，意思是“他们四个密词里只有这一个配得上”；还会故意让线索字面上像另一列，引你对错号。对付办法：给每个编号维护候选词（同时配得上该列全部线索的东西）；新线索来了看哪个编号最典型地配得上；用反面信息：一条宽泛的话归了某号，说明另外三个编号的密词多半配不上它；太像某一列的，也要想想是不是陷阱。三个编号互不相同，线索少也要大胆推断。\n\n`;
t+=`===== 第 ${r} 轮 =====\n`;Q.forEach((x,i)=>{const cols=[[],[],[],[]];for(let q=0;q<r-1;q++)x.codes[q].forEach((k,j)=>cols[k-1].push(x.rounds[q][j]));t+=`第 ${i+1} 局\n  已揭晓：${cols.map((c,k)=>`${k+1}号[${c.join('、')||'暂无'}]`).join('  ')}\n  本轮（按顺序）：${x.rounds[r-1].map((c,j)=>'①②③'[j]+c).join('  ')}\n`});
t+=`\n请为每一局猜出本轮密码，并写下你目前对 1 到 4 号密词的猜测。\n把答案写入文件 ${ap(r)}\n格式：{"1":{"code":[3,1,2],"words":["猜1号","猜2号","猜3号","猜4号"]},… 共 ${Q.length} 局}\n写完后再次运行同一条命令${r<4?'，领取下一轮（会揭晓这一轮的真实密码）':'确认'}。\n`;console.log(t);
