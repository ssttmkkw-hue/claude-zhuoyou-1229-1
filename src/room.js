/* ---------- 一桌的管理：座位、阵容、开局、重试 ----------
   网页（单人、artifact 房主）和服务器执行的是同一份。uid 是操作的人，权限在 allow 里判断。 */
function remoteAct(uid,a){
  if(a.t==='sit')return seatPlayer(uid,a);
  const seat=seatOf(uid);if(!seat)return;
  if(a.t==='leave')return unseat(seat);
  if(a.t==='me')return command('me',{n:a.n,lk:a.lk},uid);
  applyAct(seat,a);
}
function uniqName(n,uid){
  n=String(n||'').replace(/[（）()]/g,'').trim().slice(0,8)||'特工';
  const used=()=>['R','B'].some(T=>S.seats[T].some(s=>s.n===n&&s.uid!==uid));
  for(let k=2;used()&&k<20;k++)n=n.replace(/\d+$/,'')+k;return n}
/* 入座和换座只在开局前有效；开局后进来的人旁观 */
function seatPlayer(uid,a){
  const cur=seatOf(uid),nm=uniqName(a.n,uid);
  if(S.stage!=='lobby'){
    /* 开局后只有离开过的人能坐回自己的位置（误点离开、掉线太久被换成 AI） */
    const w=!cur&&(S.was||[]).find(x=>x.uid===uid),s=w&&S.seats[w.T][w.i];
    if(s&&s.ai&&S.stage!=='over'){S.seats[w.T][w.i]={n:uniqName(w.n,uid),ai:false,uid,lk:w.lk};S.was=S.was.filter(x=>x!==w)}
    return}
  let T=a.T,i=a.i;const free=(T,i)=>!!(S.seats[T]&&S.seats[T][i]&&S.seats[T][i].ai);
  if(!free(T,i)){
    if(cur){S.seats[cur.T][cur.i].n=nm;return}
    const cnt=T=>S.seats[T].filter(s=>!s.ai).length;T=cnt('R')<=cnt('B')?'R':'B';i=S.seats[T].findIndex(s=>s.ai);
    if(i<0){T=OPP[T];i=S.seats[T].findIndex(s=>s.ai)}if(i<0)return}
  S.seats[T][i]={n:nm,ai:false,uid,lk:okLook(a.lk!=null?a.lk:cur?S.seats[cur.T][cur.i].lk:0)};
  if(cur)S.seats[cur.T][cur.i]={n:uniqName(AINAMES[cur.T][cur.i],null),ai:true};
}
/* 离座：座位交还给 AI，对局中由 AI 接着打 */
function unseat(seat){
  const s=S.seats[seat.T][seat.i];if(!s||s.ai)return;
  if(S.stage!=='lobby'&&s.uid)S.was=(S.was||[]).filter(x=>x.uid!==s.uid&&!(x.T===seat.T&&x.i===seat.i)).concat({uid:s.uid,T:seat.T,i:seat.i,n:s.n,lk:s.lk});
  const nm=uniqName(AINAMES[seat.T][seat.i],s.uid);
  S.seats[seat.T][seat.i]={n:nm,ai:true};
  if(S.stage==='play')setTimeout(runAI,0);
}
function setSize(size){
  const n=size/2,hs=[];['R','B'].forEach(T=>S.seats[T].slice(n).forEach(s=>{if(!s.ai)hs.push(s)}));
  const seats=mkSeats(size,{R:S.seats.R.slice(0,n),B:S.seats.B.slice(0,n)},true);
  for(const h of hs){const T=['R','B'].find(T=>seats[T].some(s=>s.ai));if(!T)return toast('人比座位多，先请多出来的人离座');seats[T][seats[T].findIndex(s=>s.ai)]=h}
  S.seats=seats;S.opts.size=size;save();render();
}
const swapSeat=(a,b)=>{const x=S.seats[a.T][a.i];S.seats[a.T][a.i]=S.seats[b.T][b.i];S.seats[b.T][b.i]=x};
function toLobby(){const x=fresh(S.seats,S.opts);x.stage='lobby';x.first=S.stage==='over'?OPP[S.first||'R']:S.first||'R';x.mp=S.mp;x.seen=S.seen;x.rev=S.rev;S=x;save();render()}


/* 选模型：不指定座位就是全桌一起换；座位自己没指定时用全桌的。只有服务器版有得选 */
function setModel(m,T,i){
  if(!SERVER||!SERVER.models().includes(m))return;
  if(T==null){S.opts.model=m;['R','B'].forEach(t=>S.seats[t].forEach(s=>{delete s.m}))}
  else{const s=S.seats[T]&&S.seats[T][i];if(s&&s.ai)s.m=m}
  save();render()}
const OPTV={ai:['high','deep','quick'],first:['both','red','none'],end:['round','now'],max:[6,8,10],size:[4,6,8]};
function setOpt(k,v){
  if(!OPTV[k])return;v=k==='max'||k==='size'?+v:String(v);if(!OPTV[k].includes(v))return;
  if(k!=='ai'&&S.stage==='play')return;
  if(k==='size')return S.mp?S.stage==='lobby'&&setSize(v):resize(v);
  S.opts[k]=v;save();render()}
function resize(k){const M=solo1();if(M&&M.i>=k/2)swapSeat(M,{T:M.T,i:0});S.opts.size=k;S.seats=mkSeats(k,{R:S.seats.R.slice(0,k/2),B:S.seats.B.slice(0,k/2)});save();render()}
const allow=uid=>!S.mp||S.mp.host===uid;
function command(a,d,uid){
  d=d||{};const mp=!!S.mp,seat=S.seats[d.T]&&S.seats[d.T][d.i];
  if(!allow(uid)&&a!=='sit'&&a!=='me')return;
  switch(a){
    case'start':if(mp||S.stage!=='setup')return;{const M=solo1();if(!M||d.n)S.seats[M?M.T:'R'][M?M.i:0]={n:ownName(d.n||soloName()),ai:false,lk:okLook(d.lk!=null?d.lk:myLook())}}S.err=null;S.stage='pick';save();return render();
    case'watch':if(mp)return;{const M=solo1();if(M){S.seats[M.T][M.i]={ai:true};fillAI(S.seats)}}return startGame();
    case'go':if(mp||S.stage!=='pick')return;return startGame();
    case'myseat':{if(mp||S.stage!=='pick'||!seat||!seat.ai)return;const M=solo1();if(!M)return;swapSeat(M,{T:d.T,i:+d.i});save();return render()}
    /* 改自己的名字和形象：单人在选人页，房间里在候场时 */
    case'me':{const M=mp?seatOf(uid):solo1();if(!M||S.stage!==(mp?'lobby':'pick'))return;const s=S.seats[M.T][M.i];
      if(d.n!==undefined)s.n=mp?uniqName(d.n,uid):ownName(d.n);if(d.lk!==undefined)s.lk=okLook(d.lk);save();return render()}
    case'first':if(mp||S.stage!=='pick'||(d.T!=='R'&&d.T!=='B'))return;S.first=d.T;save();return render();
    case'psize':if(mp||S.stage!=='pick'||!OPTV.size.includes(+d.n))return;return resize(+d.n);
    case'cast':{if(S.stage!=='pick'||!seat||!seat.ai)return;const c=CASTBY[d.id],old=castOf(seat);if(!c)return;
      for(const T of ['R','B'])S.seats[T].forEach((x,i)=>{if(castOf(x)?.id===c.id)S.seats[T][i]=old?{n:old.n,ai:true,ch:old.id,m:x.m}:{ai:true,m:x.m}});
      S.seats[d.T][d.i]={n:c.n,ai:true,ch:c.id,m:seat.m};fillAI(S.seats);save();return render()}
    case'model':return S.stage==='pick'||S.stage==='lobby'||S.stage==='setup'?setModel(String(d.m),d.T,d.i):undefined;
    case'reroll':if(mp||S.stage!=='deal'||S.rr)return;S.rr=1;reroll();save();return render();
    case'dealt':if(S.stage==='deal')beginPlay();return;
    case'next':if(!mp&&S.stage==='play'&&S.step==='reveal')next();return;
    case'ff':FF=true;return;
    case'hold-go':if(HOLD)HOLD.go=true;return;
    case'hold-wait':if(HOLD&&S.cur&&S.cur.hold){S.cur.hold.pause=!S.cur.hold.pause;save();render()}return;
    case'retry':S.err=null;return runAI();
    case'guess':{const t=aiTask();if(t&&t.guess&&!busy&&S.err)t.guess();return}
    case'again':{if(S.stage!=='over')return;if(mp)return toLobby();{const f=OPP[S.first||'R'];S=fresh(S.seats,S.opts);S.first=f}return startGame()}
    case'opt':return setOpt(d.k,d.v);
    case'mp-start':if(!mp||S.stage!=='lobby')return;if(sampleState!=='ok')return toast('还没连上 AI，暂时不能开局');return startGame();
    case'sit':{if(!mp||S.stage!=='lobby'||!seat)return;
      if(seat.ai){const M=seatOf(uid);seatPlayer(uid,{T:d.T,i:d.i,n:M?S.seats[M.T][M.i].n:d.n,lk:d.lk});save();return render()}
      if(allow(uid)&&seat.uid!==uid){unseat({T:d.T,i:d.i});save();return render()}return}
    case'kick':if(mp&&seat&&!seat.ai&&seat.uid!==uid){unseat({T:d.T,i:d.i});save();render()}return;
  }
}
