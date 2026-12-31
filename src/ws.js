/* ---------- 连接游戏服务器 ----------
   服务器跑规则和 AI，只把这个座位能看到的内容发下来。网页只负责显示和发操作。 */
let INVITE=(new URLSearchParams(location.search).get('room')||'').replace(/\D/g,'').slice(0,4),ROOMNO=INVITE;
let ws=null,wsTry=0,wsT=0,heard=0,PEND={k:'',t:0},INFO=null,sentHello=false;
const TOKEN='jiema4-token',CODE='jiema4-access',OPTS='jiema4-opts';
function token(){let t=lsGet(TOKEN,'');if(!/^[a-z0-9-]{20,60}$/.test(t)){t=(crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join(''));lsSet(TOKEN,t)}return t}
const wsSend=m=>{if(ws&&ws.readyState===1&&sentHello){ws.send(JSON.stringify(m));return true}toast('正在连接服务器，请稍等');return false};
/* 所有管理操作走这里：连着服务器就发过去，否则在本机执行 */
function cmd(a,d){
  if(REMOTE&&S.stage==='setup'){
    if(a==='opt'){command(a,d,myUid);lsSet(OPTS,S.opts);return}
    if(a==='start'||a==='watch')return wsSend({t:'solo',watch:a==='watch',n:soloName(),lk:myLook(),opts:S.opts})}
  if(REMOTE)return wsSend({t:'cmd',a,d:d||{}});if(isHost())return command(a,d,myUid)
}
function remoteHome(){dropRoom();sheet=null;S=fresh(null,S.opts);renderSheet();render()}
async function wsBoot(){
  const off=()=>{INFO=null;net='none';sampleState='none';render();runAI()};
  if(!/^https?:$/.test(location.protocol))return off();
  try{const r=await fetch('/api/info',{cache:'no-store'});INFO=r.ok?await r.json():null;if(!INFO||INFO.game!=='jiema')return off()}catch(e){return off()}
  REMOTE=true;net='wait';sampleState='wait';S=fresh(null,{...S.opts,...lsGet(OPTS,{})});S.seats=mkSeats(S.opts.size);render();wsOpen();
}
function wsOpen(){clearTimeout(wsT);heard=Date.now();
  const c=ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');
  c.onopen=()=>{c.send(JSON.stringify({t:'hello',token:token(),code:lsGet(CODE,'')}));sentHello=true};
  c.onmessage=e=>{if(c!==ws)return;heard=Date.now();let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.now)CLK=m.now-Date.now();wsMsg(m)};
  c.onclose=e=>{if(c!==ws)return;sentHello=false;if(e.code===4000){net='none';sampleState='none';toast('这局已在另一个页面打开');return render()}
    if(e.code===4001){net='code';render();return openSheet('code')}
    /* 掉线自动重连：0.8 秒起，最多 8 秒 */
    if(net==='ok'||wsTry)toast('连接断开，正在重连…');net='wait';wsT=setTimeout(wsOpen,Math.min(8000,800*2**Math.min(wsTry++,4)));render()};
}
/* 手机锁屏、切网之后，连接常常看着还在、其实已经断了，浏览器不会说。
   所以自己定时问一声；太久没回音就换一条新连接。回到页面、网络恢复时马上查一次 */
function wsRedo(){const c=ws;ws=null;wsTry=0;sentHello=false;if(net==='ok'){net='wait';toast('连接断开，正在重连…');render()}try{c&&c.close()}catch(e){}wsOpen()}
function wsCheck(ms){if(!REMOTE||!ws||(net!=='ok'&&net!=='wait'))return;
  if(ws.readyState>1)return wsRedo();if(ws.readyState!==1||!sentHello)return;
  const c=ws,t=Date.now();try{c.send('{"t":"ping"}')}catch(e){}setTimeout(()=>{if(ws===c&&heard<t)wsRedo()},ms)}
setInterval(()=>{if(!document.hidden){if(ws&&ws.readyState===0&&Date.now()-heard>12e3)return wsRedo();if(ws&&ws.readyState===1)wsCheck(6000)}},12e3);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wsCheck(2500)});
addEventListener('online',()=>wsCheck(2500));addEventListener('pageshow',e=>{if(e.persisted)wsCheck(2500)});
function wsMsg(m){
  if(m.t==='welcome'){myUid=m.uid;INFO=m.info;net='ok';wsTry=0;sampleState=INFO.models.some(x=>x.ok)?'ok':'none';$('#toast').textContent='';
    if(!m.room&&S.stage!=='setup'){remoteHome();toast('刚才的房间已经不在了，可能是服务器重启过')}if(sheet==='code'){sheet=null;renderSheet()}render();if(sheet==='mp')renderSheet();
    /* 从邀请链接进来：直接打开「多人房间」并填好房间号 */
    if(INVITE&&!m.room)openSheet('mp');INVITE='';return}
  if(m.t==='toast')return toast(m.m);
  if(m.t==='gone'){remoteHome();if(m.m)toast(m.m);return}
  if(m.t==='on'){if(R)R.on=m.on;return render()}
  if(m.t==='up'){
    const k=stepKey(),old=S,x=m.full?{}:{...S};for(const f in m.d)x[f]=m.d[f];
    const first=m.full&&(!R||R.code!==m.code);
    if(first){dropRoom();R={code:m.code,host:false,un:[],t0:Date.now(),on:m.on||null};L={k:''};if(sheet){sheet=null;renderSheet()}}
    S=x;PEND.k='';
    if(stepKey()!==k){if(['settings','cast','models','me'].includes(sheet)){sheet=null;renderSheet()}closeStale();$('#toast').textContent='';toStage()}
    else if(sheet==='models')renderSheet();
    /* 对手说话时只改那一个气泡，别整页重画 */
    if(stepKey()===k&&m.d.cur&&Object.keys(m.d).length===1&&old.cur&&typed(old.cur,S.cur))return;
    render()}
}
function typed(a,b){
  for(const key of ['talk','dtalk']){const x=a[key]||[],y=b[key]||[];if(x.length!==y.length||!y.length)continue;
    const n=y.length-1;if(x[n].text===y[n].text)continue;
    if(JSON.stringify({...a,[key]:x.slice(0,-1)})!==JSON.stringify({...b,[key]:y.slice(0,-1)})||!y[n].p)return false;
    const el=document.getElementById(key+'-'+n);if(!el)return false;const f=el.closest('.feed'),near=!f||f.scrollHeight-f.scrollTop-f.clientHeight<110;
    el.textContent=abcText(y[n].text)||'…';if(near)stick();return true}
  return false}
