/* ---------- 多人房间 ----------
   房主的设备保存并推进整局对局（也只有它调用 AI），把状态写进 rooms/<房间号>，所有人订阅这份状态。
   其他玩家的操作放在一个小队列里，通过「在场状态」和 acts/<自己的账号> 两条路交给房主，房主按编号去重后执行。
   两队密词都在房间状态里，只是各自的页面不显示对方的：这是朋友局，不防拆页面偷看。 */
let outQ=[],lastSent=0,actBusy=false,actDirty=false,pushing=false,pushDirty=false,pushGap=400,lastPush=0;
const myName=()=>{try{return localStorage.getItem(NAME)||''}catch(e){return''}};
const pend=()=>!!S.mp&&!isHost()&&lastSent>((S.seen||{})[myUid]||0);
const netWhy=()=>net==='wait'?'还在连接房间服务，稍等几秒再试':'这里用不了多人房间：需要登录 Claude，并在 Claude 里打开这个页面';
/* 某个账号现在是否开着这个房间。连不上「在场状态」时返回 null，表示不知道 */
function online(uid){
  if(!rm||!R)return null;
  try{if(!rm.connected())return null;return rm.peers().some(p=>{const j=p.presence&&p.presence.jm;return !!j&&j.g===R.code&&(p.by||j.u)===uid})}catch(e){return null}
}

/* 房主：把对局状态写给所有人。一次只写一笔，连续变化合并；AI 打字时放慢到一秒多一次 */
function pushState(slow){
  if(!R||!R.host||!db)return;
  pushDirty=true;pushGap=slow?Math.max(pushGap,1400):400;pump();
}
async function pump(){
  if(pushing)return;pushing=true;
  while(pushDirty&&R&&R.host){
    const wait=pushGap-(Date.now()-lastPush);if(wait>0)await sleep(wait);
    if(!R||!R.host)break;
    pushDirty=false;pushGap=400;S.rev=(S.rev||0)+1;lastPush=Date.now();
    const code=R.code;
    try{await db.doc('rooms/'+code).set({v:1,host:myUid,rev:S.rev,at:Date.now(),json:JSON.stringify(S)})}
    catch(e){if(e&&e.code==='invalid_argument'){toast('房间数据写不进去，其他人看不到最新进度');break}pushDirty=true;await sleep(2500)}
  }
  pushing=false;
}

/* 其他玩家：把操作交给房主 */
function sendAct(a){
  if(!R)return;
  a.id=lastSent=Math.max(Date.now(),lastSent+1);outQ.push(a);outQ=outQ.slice(-5);publish();render();
  const id=a.id;setTimeout(()=>{if(R&&!R.host&&((S.seen||{})[myUid]||0)<id){toast('房主还没收到，可能不在线。等房主回来会自动补上。');render()}},9000);
}
function publish(){
  if(!R)return;
  const pkt={g:R.code,u:myUid,h:R.host?1:0,q:R.host?[]:outQ};
  if(rm)rm.presence({jm:pkt}).catch(()=>{});
  if(db&&!R.host&&canWrite!==false&&outQ.length)flushActs();
}
async function flushActs(){
  if(actBusy){actDirty=true;return}actBusy=true;
  do{actDirty=false;if(!R)break;
    try{await db.doc('acts/'+myUid).set({g:R.code,q:outQ,at:Date.now()})}catch(e){if(e&&e.code==='invalid_argument')canWrite=false}
  }while(actDirty&&R&&canWrite!==false);
  actBusy=false;
}

/* 房主：收到别人的操作队列，只执行没见过的编号 */
function ingest(uid,pkt){
  if(!R||!R.host||!uid||uid===myUid||!pkt||pkt.g!==R.code||!Array.isArray(pkt.q))return;
  S.seen=S.seen||{};let last=S.seen[uid]||0,ch=false;
  for(const a of pkt.q){if(!a||typeof a.id!=='number'||a.id<=last)continue;last=S.seen[uid]=a.id;ch=true;try{remoteAct(uid,a)}catch(e){}}
  if(ch){save();render()}
}
function remoteAct(uid,a){
  if(a.t==='sit')return seatPlayer(uid,a);
  const seat=seatOf(uid);if(!seat)return;
  if(a.t==='leave')return unseat(seat);
  applyAct(seat,a);
}
function uniqName(n,uid){
  n=String(n||'').replace(/[（）()]/g,'').trim().slice(0,8)||'特工';
  const used=()=>['R','B'].some(T=>S.seats[T].some(s=>s.n===n&&s.uid!==uid));
  for(let k=2;used()&&k<20;k++)n=n.replace(/\d+$/,'')+k;return n}
/* 入座和换座只在开局前有效；开局后进来的人旁观 */
function seatPlayer(uid,a){
  const cur=seatOf(uid),nm=uniqName(a.n,uid);
  if(S.stage!=='lobby'){return}
  let T=a.T,i=a.i;const free=(T,i)=>!!(S.seats[T]&&S.seats[T][i]&&S.seats[T][i].ai);
  if(!free(T,i)){
    if(cur){S.seats[cur.T][cur.i].n=nm;return}
    const cnt=T=>S.seats[T].filter(s=>!s.ai).length;T=cnt('R')<=cnt('B')?'R':'B';i=S.seats[T].findIndex(s=>s.ai);
    if(i<0){T=OPP[T];i=S.seats[T].findIndex(s=>s.ai)}if(i<0)return}
  S.seats[T][i]={n:nm,ai:false,uid};
  if(cur)S.seats[cur.T][cur.i]={n:uniqName(AINAMES[cur.T][cur.i],null),ai:true};
}
/* 离座：座位交还给 AI，对局中由 AI 接着打 */
function unseat(seat){
  const s=S.seats[seat.T][seat.i];if(!s||s.ai)return;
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
function toLobby(){const x=fresh(S.seats,S.opts);x.stage='lobby';x.mp=S.mp;x.seen=S.seen;x.rev=S.rev;S=x;save();render()}

/* 订阅：房间状态、在场的人、别人的操作 */
function watchRoom(){
  const code=R.code;let got=false;
  const t=setTimeout(()=>{if(!got&&R&&R.code===code)toast('房间数据还没连上，网络可能不通')},10000);
  R.un.push(db.doc('rooms/'+code).onSnapshot(snap=>{
    if(!R||R.code!==code)return;
    if(!snap.exists){if(got&&!(snap.metadata&&snap.metadata.fromCache)&&!R.host)closeRoom('房间已经解散');return}
    if(!(snap.metadata&&snap.metadata.fromCache)){got=true;clearTimeout(t)}
    if(R.host)return;
    let x=null;try{x=JSON.parse(snap.data().json)}catch(e){}
    if(!x||x.v!==1||!x.mp)return;
    if(S.mp&&S.gid===x.gid&&(S.rev||0)>=(x.rev||0))return;
    const k=S.mp?stepKey():'';S=x;
    if(stepKey()!==k&&['chat','talk','note','past','settings','board-R','board-B'].includes(sheet)){sheet=null;renderSheet()}
    render();
  },()=>{clearTimeout(t);if(R&&R.code===code)closeRoom('房间连接断开了')}));
}
function watchPeers(){
  if(!rm||!R||R.peers)return;R.peers=true;const code=R.code;let was=null;
  R.un.push(rm.onPeers(ch=>{
    if(!R||R.code!==code)return;
    if(R.host)ch.peers.forEach(p=>{const j=p.presence&&p.presence.jm;if(j&&!p.isMe)ingest(p.by||j.u,j)});
    const now=S.mp?online(S.mp.host):null;
    if(S.stage==='lobby'||now!==was){was=now;render()}
  },()=>{}));
  setTimeout(()=>{if(R&&R.code===code)render()},6500);
  publish();
}
function hostListen(){
  if(!db||!R||!R.host)return;const code=R.code;
  R.un.push(db.collection('acts').where('g','==',code).onSnapshot(s=>{if(R&&R.code===code)s.docs.forEach(d=>ingest(d.id,d.data()))},()=>{}));
}
function enterRoom(code,host,x){
  dropRoom();
  S=x;R={code,host,un:[],t0:Date.now(),peers:false};outQ=[];L={k:''};
  try{localStorage.setItem(ROOM,JSON.stringify({code}))}catch(e){}
  if(host){migrate();hostListen()}
  watchRoom();watchPeers();publish();
  sheet=null;renderSheet();render();
  if(host){save();runAI()}
  setTimeout(()=>{if(R&&R.code===code)render()},6500);
}
function dropRoom(){
  if(!R)return;
  R.un.forEach(f=>{try{f()}catch(e){}});R=null;busy=false;outQ=[];
  try{localStorage.removeItem(ROOM)}catch(e){}
  if(rm)setTimeout(()=>{if(!R&&rm)rm.presence({jm:null}).catch(()=>{})},1200);
}
function closeRoom(msg){dropRoom();loadSolo();sheet=null;renderSheet();render();if(msg)toast(msg)}
function leaveRoom(){
  if(!R)return;
  if(R.host){db.doc('rooms/'+R.code).delete().catch(()=>{});try{localStorage.removeItem(ROOMSAVE)}catch(e){}}
  else if(me())sendAct({t:'leave'});
  closeRoom(R.host?'房间已解散':'已离开房间');
}
async function createRoom(size,name){
  if(net!=='ok')return toast(netWhy());
  if(sampleState!=='ok')return toast('这里连不上 AI，没法当房主');
  let code,ok=false;
  for(let k=0;k<6&&!ok;k++){
    code=String(1000+Math.floor(Math.random()*9000));
    try{const s=await db.doc('rooms/'+code).get(),d=s.exists?s.data():null;ok=!d||d.host===myUid||Date.now()-(d.at||0)>432e5}
    catch(e){return toast('连不上房间服务，稍后再试')}
  }
  if(!ok)return toast('房间号都被占了，再点一次');
  const x=fresh(mkSeats(size,null,true),{...S.opts,size});
  x.stage='lobby';x.mp={code,host:myUid};x.seen={};x.seats.R[0]={n:uniqName(name,myUid),ai:false,uid:myUid};
  try{await db.doc('rooms/'+code).set({v:1,host:myUid,rev:0,at:Date.now(),json:JSON.stringify(x)})}
  catch(e){return toast(e&&e.code==='invalid_argument'?'你在这个页面没有开房间的权限，请页面主人来开':'创建失败，稍后再试')}
  enterRoom(code,true,x);
}
async function joinRoom(code,name,quiet){
  if(net!=='ok')return quiet?null:toast(netWhy());
  let snap;try{snap=await db.doc('rooms/'+code).get()}catch(e){return quiet?null:toast('连不上房间服务，稍后再试')}
  if(!snap.exists){if(quiet){try{localStorage.removeItem(ROOM)}catch(e){}return}return toast(`没找到房间 ${code}`)}
  const d=snap.data();let x=null;try{x=JSON.parse(d.json)}catch(e){}
  if(!x||x.v!==1||!x.mp)return quiet?null:toast('房间数据读不出来');
  const host=d.host===myUid;
  if(host){let l=null;try{l=JSON.parse(localStorage.getItem(ROOMSAVE))}catch(e){}
    if(l&&l.v===1&&l.mp&&l.mp.code===code&&(l.gid!==x.gid||(l.rev||0)>=(x.rev||0)))x=l}
  enterRoom(code,host,x);
  if(!host&&!me()&&S.stage==='lobby')sendAct({t:'sit',n:name||myName()});
  else if(!host&&!me())toast('对局已经开始，你先旁观');
}
async function netBoot(){
  const use=window.claude&&window.claude.use;if(!use){net='none';return}
  const get=n=>Promise.resolve().then(()=>use(n)).catch(()=>null);
  get('room').then(x=>{rm=x;if(rm&&R)watchPeers()});
  [db,usr]=await Promise.all([get('db'),get('user')]);
  try{myUid=usr?await usr.id():null}catch(e){}
  try{canWrite=usr?await usr.can('data.write'):null}catch(e){}
  net=db&&myUid?'ok':'none';
  let r=null;try{r=JSON.parse(localStorage.getItem(ROOM))}catch(e){}
  if(net==='ok'&&r&&r.code)await joinRoom(String(r.code),myName(),true);
  if(sheet==='mp')renderSheet();
}

