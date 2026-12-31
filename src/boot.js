/* ---------- 启动 ---------- */
/* 旧存档整理：早期版本的共用设备流程、旧的默认难度、旧的讨论和草稿字段 */
function migrate(){
  delete S.cover;delete S.deal;S.study=S.study||{};S.first=S.first||'R';S.st=S.st||'';
  if(!S.mp){const all=S.seats.R.concat(S.seats.B),h=all.find(x=>!x.ai);all.forEach(x=>x.ai=x!==h)}
  S.opts.size=S.seats.R.length*2;
  if(!S.mp){const leg=x=>/^[RB][1-4]$/.test(x.n);if(S.seats.R.concat(S.seats.B).some(leg)){const keep=T=>S.seats[T].map(x=>leg(x)?(x.ai?null:{...x,n:soloName()}):x);S.seats=mkSeats(S.opts.size,{R:keep('R'),B:keep('B')})}}
  if(S.opts.mv!==2){if(S.opts.ai!=='quick')S.opts.ai='high';S.opts.mv=2}
  if(S.stage==='deal'&&new Set(S.words.R.concat(S.words.B).map(w=>w.length)).size>1)deal();
  const c=S.cur;if(!c)return;
  /* 旧存档：解密、拦截还是前后两步 */
  if(S.step==='decode'||S.step==='intercept')S.step='guess';if(typeof c.sub==='string')delete c.sub;if(S.mp)delete c.due;
  if(c.chat){if(!(c.talk&&c.talk.length))c.talk=c.chat;delete c.chat}
  ['talk','dtalk'].forEach(k=>{if(c[k])c[k]=c[k].filter(m=>m.text).map(m=>{delete m.p;if(m.i==null){m.ai=/（AI）$/.test(m.who)?1:0;m.i=seatIdx(m.team,m.who)}return m})});
  if(c.draft||c.pd||c.pi){
    if(S.stage==='play'){L={k:stepKey(),draft:c.draft||['','',''],pick:(c.pd||c.pi)||[0,0,0],chat:c.chatDraft||''};saveLoc()}
    delete c.draft;delete c.pd;delete c.pi;delete c.chatDraft}
}
function loadSolo(d){
  S=null;
  if(d&&d.v===1&&!d.mp)S=d;
  else{try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.v===1&&!x.mp)S=x}catch(e){}}
  if(!S)S=fresh();
  migrate();
}
function start(d){loadSolo(d);render();runAI()}
window.claude?.hot?.snapshot?.(()=>S&&!S.mp?S:null);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??null);
const use=window.claude?.use;
if(use){Promise.resolve().then(()=>use('sample')).then(s=>{sample=s;sampleState=s?'ok':'none';if(S){render();runAI()}},()=>{sampleState='none';if(S){render();runAI()}})}
/* 没有 Claude 环境时先问问是不是连着游戏服务器，由 wsBoot 定结果 */
netBoot();
