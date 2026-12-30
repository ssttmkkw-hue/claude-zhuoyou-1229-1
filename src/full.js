/* ---------- 全屏 ----------
   参考 notes 里的微信全屏经验：安卓微信、安卓浏览器可以盖住标题栏；必须在点击里申请；先全屏再锁竖屏，锁不了就算了。
   iPhone 不支持网页全屏，按钮不出现；在别的网页里嵌着、不让全屏时也不出现。 */
const FSKEY='jiema4-full',fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
const fsReq=()=>{const d=document.documentElement;return d.requestFullscreen||d.webkitRequestFullscreen};
const fsCan=()=>!!(fsReq()&&(document.fullscreenEnabled||document.webkitFullscreenEnabled));
const fsTouch=()=>matchMedia('(pointer:coarse)').matches;
async function fsOn(){if(!fsCan()||fsEl())return;
  try{await fsReq().call(document.documentElement,{navigationUI:'hide'})}catch(e){return}
  try{await screen.orientation.lock('portrait')}catch(e){}}
async function fsOff(){try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}
/* 手机上开局、进房间时顺手进全屏；在菜单里关过就不再自动进 */
const fsAuto=()=>fsTouch()&&lsGet(FSKEY,1)&&fsOn();
/* 被返回手势退出来以后，横幅上出现一个恢复按钮 */
const fsBtn=()=>fsTouch()&&fsCan()&&!fsEl()&&lsGet(FSKEY,1)?`<button type="button" class="ib fs" data-act="full" aria-label="全屏">${ic('full')}</button>`:'';
const fsRow=row=>fsCan()?row('data-act="full"','','full',fsEl()?'退出全屏':'全屏'):'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act;
  if(a==='full'){const on=!fsEl();lsSet(FSKEY,on?1:0);on?fsOn():fsOff();if(sheet==='menu'){sheet=null;renderSheet()}return}
  if(['start','watch','go','mk-room','join-room','sit','mp-start'].includes(a))fsAuto()},true);
['fullscreenchange','webkitfullscreenchange'].forEach(t=>document.addEventListener(t,()=>{kbFit();if(S)render();if(sheet==='menu')renderSheet()}));
/* 全屏时有些手机的键盘会直接盖在页面上，不会把页面顶上去：自己把页面收到键盘上方 */
let kbH=0,kbSeen=false;
const isText=e=>!!e&&(e.tagName==='TEXTAREA'||(e.tagName==='INPUT'&&!/^(checkbox|radio|range|button)$/.test(e.type)));
function kbFit(guess){const app=$('#app'),e=document.activeElement,vv=window.visualViewport;if(!app)return;
  if(!fsEl()||!fsTouch()||!isText(e)||!vv){app.style.height='';app.classList.remove('kb');return}
  if(vv.height<kbH-100)kbSeen=true;
  const h=vv.height<innerHeight-100?vv.height:guess&&!kbSeen?innerHeight*.56:0;
  app.style.height=h?Math.round(h)+'px':'';app.classList.toggle('kb',!!h);if(h)e.scrollIntoView({block:'nearest'})}
document.addEventListener('focusin',e=>{if(!isText(e.target))return;if(!kbH||!kbSeen)kbH=Math.max(kbH,innerHeight);setTimeout(()=>kbFit(true),600)});
document.addEventListener('focusout',()=>setTimeout(kbFit,120));
window.visualViewport?.addEventListener('resize',()=>kbFit(!kbSeen));

