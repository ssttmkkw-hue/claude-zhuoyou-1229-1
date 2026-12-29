// 生成每个打法版本的密码和出题任务书
const fs=require('fs'),G=require('./groups.json');let seed=20261229;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rule=fs.readFileSync('rule.txt','utf8');
for(const v of process.argv.slice(2)){
  const codes=G.map(()=>sh([1,2,3,4]).map(om=>sh([1,2,3,4].filter(x=>x!==om))));   // 四轮，每个编号恰好用三次
  fs.writeFileSync(`secret/codes_${v}.json`,JSON.stringify(codes));
  const strat=fs.readFileSync(`strat_${v}.txt`,'utf8');
  let t=`${rule}\n${strat}\n你是加密者。下面有 ${G.length} 局互不相干的对局，每局你要连续出 4 轮线索。请像真的在玩一样认真对待每一局：按轮次顺序写，第 2 轮起要考虑本局前几轮已经公开的线索（对手会把同一编号的线索归到一列里找主题）。\n格式要求：每条线索 2 到 8 个汉字；不得含有对应密词里的任何一个字；不得出现数字；不要标点。\n写每条线索前在心里做完检验，但不用把思考过程写出来。\n\n`;
  G.forEach((w,g)=>{t+=`第 ${g+1} 局 密词：${w.map((x,i)=>`${i+1}.${x}`).join('  ')}\n`;codes[g].forEach((c,r)=>{t+=`  第${r+1}轮密码 ${c.join('-')}：依次给 ${c.map(k=>`${k}号「${w[k-1]}」`).join('、')} 写线索\n`});t+='\n'});
  t+=`把结果写成一个 JSON 文件，路径：${__dirname}/out/enc_${v}.json\n格式：{"games":[{"g":1,"rounds":[["线索1","线索2","线索3"],["","",""],["","",""],["","",""]]},…共 ${G.length} 局]}，每轮三条线索的顺序与该轮密码的顺序一致。\n写完文件后只回复“完成”两个字。除了写这个文件，不要读取或运行任何别的东西。\n`;
  fs.writeFileSync(`in/enc_${v}.md`,t)}
