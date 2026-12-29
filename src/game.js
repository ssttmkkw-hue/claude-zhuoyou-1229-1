/* 只收两字词和三字词：同一局两队的密词字数必须一致 */
const WORDS='火山 钢笔 蛋糕 鲸鱼 城堡 吉他 雨伞 灯塔 月亮 沙漠 冰箱 熊猫 火车 钥匙 镜子 蜡烛 地图 王冠 蜜蜂 雪人 风筝 面具 剪刀 枕头 彩虹 森林 岛屿 瀑布 闪电 恐龙 海盗 忍者 医生 厨师 侦探 国王 小丑 牛仔 钢琴 喇叭 唱片 电影 相机 电话 电视 报纸 邮票 信封 硬币 钱包 银行 监狱 医院 学校 剧院 寺庙 地铁 飞机 潜艇 火箭 帆船 轮胎 斑马 狮子 老虎 猴子 企鹅 章鱼 鲨鱼 蝴蝶 蜘蛛 凤凰 天使 幽灵 巫师 宝藏 盾牌 骑士 盔甲 咖啡 啤酒 葡萄 西瓜 柠檬 辣椒 饺子 火锅 面包 汉堡 寿司 牛奶 蜂蜜 雪花 冰山 太阳 星星 黑洞 地球 台风 地震 春天 冬天 夜晚 生日 婚礼 礼物 气球 烟花 足球 篮球 拳击 游泳 滑雪 象棋 扑克 骰子 拼图 积木 时钟 沙漏 日历 眼镜 帽子 手套 围巾 领带 戒指 项链 口红 香水 牙刷 肥皂 毛巾 浴缸 窗户 楼梯 电梯 屋顶 花园 隧道 港口 机场 超市 网络 病毒 密码 电池 磁铁 齿轮 螺丝 锤子 梯子 绳子 樱花 竹子 蘑菇 南瓜 鸡蛋 筷子 灯笼 乌龟 兔子 自行车 望远镜 指南针 机器人 宇航员 魔术师 图书馆 博物馆 金字塔 红绿灯 长颈鹿 独角兽 吸血鬼 巧克力 冰淇淋 爆米花 高跟鞋 仙人掌 猫头鹰 万花筒 跷跷板 旋转门 摩天轮 过山车 热气球 降落伞 救护车 消防员 洗衣机 吹风机 吸尘器 电风扇 微波炉 计算器 打火机 游泳池 健身房 动物园 电影院 火车站 便利店 停车场 荧光棒 橡皮筋 口香糖 棉花糖 方便面 臭豆腐 糖葫芦 小笼包 圣诞树 稻草人 木乃伊 美人鱼 外星人 啄木鸟 北极熊 萤火虫 向日葵 蒲公英 猕猴桃 麦克风 遥控器 保险箱 身份证 垃圾桶 温度计 听诊器 显微镜 登山包 救生圈 不倒翁 中国结 红领巾 太极拳 广场舞 四合院 兵马俑'.split(' ');
const TN={R:'红队',B:'蓝队'},OPP={R:'B',B:'R'};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='jiema4-save',ROOMSAVE='jiema4-roomsave',DRAFT='jiema4-draft',ROOM='jiema4-room',NAME='jiema4-name';
let S,sample=null,sampleState='wait',busy=false,armReset=false,armKick=null,boardTab=null,sheet=null,mpSize=4;
/* 多人房间用到的连接状态（实现在后面的「多人房间」一节） */
let db=null,usr=null,rm=null,myUid=null,canWrite=null,net='wait',R=null;
const toStage=()=>{const p=$('.pane');if(p)p.scrollTop=0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* 座位：每队 2、3 或 4 人。单人时只有红队第一个座位是真人；房间里的空位都由 AI 补上 */
const AINAMES={R:['夜莺','灰狐','雪豹','银针'],B:['渡鸦','黑桃','白鸽','海蛇']};
function mkSeats(size,old,room){const n=size/2,mk=T=>Array.from({length:n},(_,i)=>(old&&old[T]&&old[T][i])||(room?{n:AINAMES[T][i],ai:true}:{n:T+(i+1),ai:!(T==='R'&&i===0)}));return{R:mk('R'),B:mk('B')}}
function fresh(seats,opts){
  opts=opts||{first:'both',end:'round',max:8,ai:'high',mv:2,size:4};
  return{v:1,stage:'setup',seats:seats||mkSeats(opts.size||4),opts,
  words:{R:[],B:[]},tok:{R:{w:0,b:0},B:{w:0,b:0}},hist:{R:[[],[],[],[]],B:[[],[],[],[]]},
  log:[],round:1,turn:'R',step:null,cur:null,win:null,err:null,st:'',study:{},gid:Math.random().toString(36).slice(2)}}

const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick4=(ex,len)=>shuffle(WORDS.filter(w=>w.length===len&&!ex.includes(w))).slice(0,4);
const randCode=()=>shuffle([1,2,3,4]).slice(0,3);
const okCode=x=>Array.isArray(x)&&x.length===3&&x.every(n=>[1,2,3,4].includes(n))&&new Set(x).size===3?x.slice():null;
/* 加密者按轮次在队内轮换 */
const encI=T=>(S.round-1)%S.seats[T].length;
const encOf=T=>S.seats[T][encI(T)];
/* 一次猜测由谁商量、谁拍板。解密：本队除加密者以外的人；拦截：对方全队。组里有真人就由真人拍板，没有就交给 AI */
function group(step){
  const T=S.turn,GT=step==='decode'?T:OPP[T],n=S.seats[GT].length,from=step==='decode'?encI(T)+1:S.round-1;
  const idx=Array.from({length:n},(_,k)=>(from+k)%n).filter(i=>step!=='decode'||i!==encI(T));
  const hs=idx.filter(i=>!S.seats[GT][i].ai),ais=idx.filter(i=>S.seats[GT][i].ai),i=hs.length?hs[0]:idx[0];
  return{team:GT,idx,hs,ais,i,human:hs.length>0,seat:S.seats[GT][i]}}
const tkey=step=>step==='decode'?'dtalk':'talk';
const humans=T=>S.seats[T].some(s=>!s.ai);
const watching=()=>!S.mp&&!humans('R')&&!humans('B');
const isHost=()=>!S.mp||!!(R&&R.host);
const seatOf=uid=>{for(const T of['R','B']){const i=S.seats[T].findIndex(s=>s.uid===uid);if(i>=0)return{T,i}}return null};
/* 我坐在哪：单人时是红队第一个座位，房间里按账号找 */
const me=()=>S.mp?(myUid?seatOf(myUid):null):(S.seats.R[0].ai?null:{T:'R',i:0});
const isMe=s=>S.mp?!!s.uid&&s.uid===myUid:!s.ai;
const canSee=T=>S.stage==='over'||watching()||(me()||{}).T===T;
const names=T=>S.seats[T].map(s=>s.n).join('、');
const tag=s=>esc(s.n)+(s.ai?'（AI）':isMe(s)?'（你）':'');
function canIntercept(r=S.round,T=S.turn){if(r>1)return true;const f=S.opts.first;return f==='none'||(f==='red'&&T==='B')}
function save(){
  if(S.mp&&!isHost())return;
  try{localStorage.setItem(S.mp?ROOMSAVE:KEY,JSON.stringify(S))}catch(e){}
  if(S.mp)pushState();
}
/* 没提交的草稿（线索、选号、聊天输入）只存在本机，不进对局状态 */
let L={k:''};
const stepKey=()=>[S.gid,S.stage,S.round,S.turn,S.step].join('|');
function loc(){const k=stepKey();if(L.k!==k){let o=null;try{o=JSON.parse(localStorage.getItem(DRAFT))}catch(e){}
  L=o&&o.k===k&&Array.isArray(o.draft)&&Array.isArray(o.pick)?o:{k,draft:['','',''],pick:[0,0,0],chat:''}}return L}
const saveLoc=()=>{try{localStorage.setItem(DRAFT,JSON.stringify(L))}catch(e){}};

/* ---------- flow ---------- */
/* 每局随机定两字或三字，八个密词字数全一样，字数不会泄露信息 */
function deal(){const len=Math.random()<.5?2:3;S.words.R=pick4([],len);S.words.B=pick4(S.words.R,len)}
function startGame(){
  ['R','B'].forEach(T=>S.seats[T].forEach((s,i)=>s.n=String(s.n||'').trim()||T+(i+1)));
  if(sampleState!=='ok'){S.err='还没连上 AI，暂时不能开局。';return render()}
  deal();S.err=null;
  if(watching())return beginPlay();
  S.stage='deal';save();render();toStage();
}
/* 提前出题：一队的上一次传讯揭晓后（或刚开局时），它下一次的线索已经不依赖别的信息，
   趁别人行动时先在后台生成，轮到它时直接用，减少等待。只存在内存里，刷新后照常现场生成。 */
const PRE={};
const preOf=T=>{const x=PRE[T];return x&&x.gid===S.gid&&x.r===S.round&&encOf(T).ai?x:null};
function prewarm(T,r){
  if(!isHost()||sampleState!=='ok'||!sample)return;
  const e=S.seats[T][(r-1)%S.seats[T].length];if(!e||!e.ai)return;
  const gid=S.gid,x={gid,r,code:randCode(),st:''};
  const front=()=>S.gid===gid&&S.stage==='play'&&S.step==='encrypt'&&S.turn===T&&S.round===r;
  x.p=aiEncrypt(T,{code:x.code,round:r,status:m=>{x.st=m;if(front())setStatus(m)}}).catch(()=>null);
  PRE[T]=x;
}
function beginPlay(){S.stage='play';S.round=1;S.turn='R';go('encrypt');prewarm('B',1)}

function go(step){
  S.step=step;S.err=null;S.st='';$('#toast').textContent='';if(['chat','talk','note'].includes(sheet)){sheet=null;renderSheet()}
  if(step==='encrypt'){const x=preOf(S.turn);S.cur={code:x?x.code.slice():randCode(),clues:null,dec:null,int:null}}
  if(step==='reveal')settle();
  boardTab=null;save();render();toStage();runAI();
  if(step==='reveal'&&!ended()&&S.round<S.opts.max)prewarm(S.turn,S.round+1);
}
function afterEncrypt(){go('decode')}
function afterDecode(){go(canIntercept()?'intercept':'reveal')}

function settle(){
  const T=S.turn,O=OPP[T],c=S.cur,same=(a,b)=>!!a&&!!b&&a.join()===b.join();
  c.okDec=same(c.dec,c.code);c.okInt=c.int?same(c.int,c.code):null;
  if(!c.okDec)S.tok[T].b++;if(c.okInt)S.tok[O].w++;
  c.code.forEach((k,i)=>S.hist[T][k-1].push({r:S.round,t:c.clues[i]}));
  S.log.push({r:S.round,team:T,enc:encOf(T).n,dec:group('decode').seat.n,code:c.code,clues:c.clues,dg:c.dec,ig:c.int,okDec:c.okDec,okInt:c.okInt,note:c.note||'',talk:c.talk||[],dtalk:c.dtalk||[],tok:JSON.parse(JSON.stringify(S.tok))});
}
const ended=()=>['R','B'].some(t=>S.tok[t].w>=2||S.tok[t].b>=2);
function next(){
  if(S.opts.end==='now'&&ended())return finish();
  if(S.turn==='R'){S.turn='B';return go('encrypt')}
  if(ended()||S.round>=S.opts.max)return finish();
  S.round++;S.turn='R';go('encrypt');
}
function finish(){
  const t=S.tok,rw=t.R.w>=2||t.B.b>=2,bw=t.B.w>=2||t.R.b>=2;
  let w=rw&&!bw?'R':bw&&!rw?'B':null,why;
  if(w)why=t[w].w>=2?`${TN[w]}成功拦截 2 次`:`${TN[OPP[w]]}传讯失误 2 次`;
  else{const sr=t.R.w-t.R.b,sb=t.B.w-t.B.b;w=sr>sb?'R':sb>sr?'B':'draw';
    why=`${rw&&bw?'双方同时达成结束条件':`已打满 ${S.opts.max} 轮`}，按（白 − 黑）比较：红队 ${sr}，蓝队 ${sb}`}
  S.stage='over';S.step=null;S.win={w,why};save();render();
}

/* ---------- AI ---------- */
const RULE='这是一个两队对抗的猜词传讯游戏。每队有4个编号密词（1-4），整局不变。每次传讯，加密者拿到一个三位密码（1-4 中不重复的三个数字），按顺序给对应编号的密词各写一条线索。队友知道密词，要猜出密码；对手看不到密词，只能根据该队所有公开的历史线索（按编号归档）去截获密码。队友猜错，本队得1个失败标记；对手猜中，对手得1个拦截标记。先拿2个拦截标记获胜，先拿2个失败标记落败。';
const kwText=T=>S.words[T].map((x,i)=>`${i+1}.${x}`).join('  ');
const histText=(T,w)=>[0,1,2,3].map(k=>`${k+1}号${w?'「'+S.words[T][k]+'」':''}：${S.hist[T][k].map(h=>h.t).join('、')||'（暂无）'}`).join('\n');
const clueText=cl=>cl.map((c,i)=>`第${i+1}条：${c}`).join('\n');
const setStatus=m=>{S.st=m;if(S.mp)pushState(1);render()};

/* 高手出题思路：写进加密者的提示 */
const STRAT=`出线索的诀窍（高手思路）：

【核心】队友做的是“四选一”：他看着本队四个密词，只要知道你指的是哪一个。对手做的是“大海捞针”：他不知道密词，只能把同一编号下的线索放在一起找共同主题。所以最好的线索不是描述密词，而是一句很宽的判断：世上成千上万的东西都满足它，但本队四个密词里只有目标满足。信息量只够四选一，对手几乎读不到东西。
示范：密词是 美人鱼、停车场、游泳池、温度计。给“温度计”写线索，高手说“家里有”：队友一看，另外三样一般人家里都没有，立刻锁定；对手听到“家里有”，什么也猜不出来。反过来“量体温”“水银柱”是在描述，一出口这一列就暴露了。同理：美人鱼＝“世上没有”，游泳池＝“要换衣服”，停车场＝“司机才去”。

【话术库】按优先顺序用：
A. 宽属性：一句大白话的判断。可用的维度很多：在哪儿（家里有、露天的、城里才有）；大小轻重（能揣兜里、比人大、搬不动）；真假（世上没有、只在故事里）；死活（会喘气、不会动）；材质（玻璃的、水泥的）；花费（要买票、不要钱）；时间（夏天才去、天天用、半夜也开）；谁会用（小孩喜欢、司机才去、病人用）；感觉（湿的、凉的、有响声）；动作（能握住、能跳进去、要排队）；多少（每家一个、一城没几个）；天然还是人造；能不能吃；人能不能进去；怕什么（怕摔、怕晒）。
B. 对比：直接用四个密词之间的相对关系，如“个头最小”“最花钱”“唯一活的”“数它最吵”。
C. 否定：说它“不是什么”“没有什么”，如“不沾水”“进不去人”“不用花钱”。否定句给对手的信息最少。
D. 侧面联想：具体场景或细节、人物、典故、诗句俗语的一部分、谐音双关、固定搭配。有味道，但容易让一列聚出主题，当调味用，全局大约三成，并且优先放在还没暴露的列上。
E. 嫁祸：借对手的误解或另一列在对手眼中的主题设陷阱（见第 6 条）。

【检验，每条线索都要过】
1. 三词代入：把线索逐个套到本队另外三个密词上，每一个都必须“明显不成立”。有一个“勉强也说得通”就换。例：给温度计写“有水”不行，游泳池和美人鱼都沾水；写“家里有”可以。以普通人的常识和最典型的情况为准。
2. 宽度：单看这条线索，陌生人应该能想到几十种完全不同的东西。如果只能想到三五种，那就是在描述，太窄。
3. 列交集：对手会把同一编号下的全部线索合起来猜。同一个密词每次换一个新维度，而且新旧线索之间不能有语义关联，合起来仍然圈不出密词。例：“家里有”之后接“怕摔”很好，接“发烧才找”就把范围缩死了。越靠后越要挑宽的。
4. 不绕不偏：队友是普通人，线索的判断必须是一眼能下结论的常识，不能是冷知识，不能绕两步。
5. 防错位：线索别正好像另一个编号历史线索的主题，除非那是你有意给对手设的陷阱，并且队友看真实密词时不会错。

6. 利用信息差设陷阱（高手招）：从对手的截获记录和讨论里找出他们的误解。例如对手一直以为 1 号是“扑克”（其实不是），而你要给 2 号“礼物”写线索，就写“精美扑克”：对手会把它对到 1 号，队友看着四个真实密词，知道只有“礼物”配得上“精美”的包装，能锁定 2 号。宽属性也能嫁祸：对手以为 3 号是夏天的东西，你给别的编号写一句也带“夏天”味道、但队友按真实密词只会对到目标的判断。
7. 第一轮就要讲究：一列的第一条线索给对手定下第一印象，第一轮优先用最宽的属性或否定；直白说法留到危急时救急。
8. 玩家是普通中国人。用到侧面联想时，大约七成线索用中国人从小就熟的东西，多用中文本身的妙处：成语、歇后语、俗语、谐音双关、一词多义、拆字、课文古诗、四大名著和民间故事、国产影视综艺、春晚小品、老歌童谣、网络流行语、节日习俗、生活经验；大约三成可以用外国的，但要在中国也家喻户晓（如泰坦尼克、哈利波特）。这个比例不是硬规定，哪个说法更贴切、更迷惑、更精妙就用哪个。
9. 难在“转个弯”，不要难在“知识冷门”。好线索是队友看着四个词会一拍大腿“哦！”，而不是查了百科才懂。反例：用“太阳王”指高跟鞋（要知道路易十四的穿着）、用“绿野仙踪”指热气球（要记得书里的情节），多数人只能蒙。
示例（密词：鲸鱼、城堡、吉他、雨伞）
  太直白：海洋巨兽、国王住所、弦乐器、挡雨工具
  太隐晦：约拿、新天鹅、塞戈维亚、蝙蝠
  刚好（侧面联想）：喷泉、沙滩、篝火、许仙（在这四个词里只能对上一个，单独看却不好归类）
  更高明（宽属性）：会喘气、能住人、得学、用完要晾（每句都宽得没边，可四个词里各只有一个对得上；合进历史列里也聚不出主题）`;

function riskNote(T,r){const O=OPP[T],a=[];
  if(!canIntercept(r,T))a.push('本次对手不能拦截，但这些线索会进入公开历史，仍然不要太直白。');
  if(S.tok[T].b>=1)a.push('本队已有1个失败标记，再失败就输：优先保证队友能猜对，可以稍直接。');
  if(S.tok[O].w>=1)a.push('对手已有1个拦截标记，再被截获就输：更要避开历史主题。');
  return a.join('\n');}

/* 高难度：开局研究本队四个密词（只给本队加密者看） */
async function aiStudy(T){const gid=S.gid;
  const p=`${RULE}\n\n${STRAT}\n\n你是${TN[T]}的加密者。开局先研究本队四个密词，为整局出题做准备，对手看不到这份笔记。\n密词：${kwText(T)}\n请做四件事：\n1. 危险区：四个词之间有哪些共同联想（哪两个词共享什么），出题时要避开，否则队友会混淆。\n2. 独有特征：每个词有哪些只属于它、另外三个词都不沾边的属性、场景、人物、典故、搭配、声音、气味、动作。\n3. 宽属性区分表（最重要）：每个词准备 8 条“宽判断”，就是话术库里的 A 宽属性、B 对比、C 否定。每条都要：世上很多东西满足；本队另外三个词逐个代入都明显不成立；判断是普通人一眼能下结论的常识；8 条分属 8 个不同维度（在哪儿、大小、真假、死活、材质、花费、时间、谁用、感觉、动作、多少、怕什么等），彼此没有语义关联；不含该密词的字，不含数字；2 到 6 个字的大白话。按从宽到窄排序。\n4. 远联想线索：每个词准备 4 条，要求不描述词面本意（不说定义、用途、外形、类别），陌生人单看线索很难猜到这个词；但放在这四个词里，队友能靠“只有它说得通”排除出来。线索里不得含有该密词的字，不得有数字。按从隐晦到稳妥排序。\n只回复 JSON：{"danger":["…"],"words":[{"no":1,"unique":["…"],"splits":["…","…","…","…","…","…","…","…"],"ideas":["…","…","…","…"]},{"no":2,"unique":[],"splits":[],"ideas":[]},{"no":3,"unique":[],"splits":[],"ideas":[]},{"no":4,"unique":[],"splits":[],"ideas":[]}]}`;
  for(let i=0;i<2;i++){
    let o=null;try{o=parseObj(await askText(p,'complex'))}catch(e){if(e?.code==='rate_limited')throw e}
    if(S.gid!==gid)return;
    if(o&&Array.isArray(o.words)){
      const arr=x=>(Array.isArray(x)?x:[]).map(String).slice(0,8);
      S.study=S.study||{};
      S.study[T]={danger:arr(o.danger),words:[1,2,3,4].map(n=>{const x=o.words.find(y=>+y?.no===n)||o.words[n-1]||{};return{unique:arr(x.unique),splits:arr(x.splits),ideas:arr(x.ideas)}})};
      save();return;
    }
  }
}
function studyText(T){const st=(S.study||{})[T];if(!st)return'';
  return [`危险区：${st.danger.join('；')||'—'}`].concat(st.words.map((x,i)=>`${i+1}号「${S.words[T][i]}」独有：${x.unique.join('、')||'—'}｜宽属性：${(x.splits||[]).join('、')||'—'}｜远联想：${x.ideas.join('、')||'—'}`)).join('\n')}
/* 某队被截获的历史：猜了什么、对没对、怎么讨论的。讨论是当着全桌说的，所有人都听得到 */
function oppRecord(T){
  const L=S.log.filter(x=>x.team===T&&x.ig);
  if(!L.length)return'（还没有截获记录）';
  return L.map(x=>{const t=(x.talk||[]).map(m=>`${m.who}：${m.text.replace(/\s+/g,' ')}`).join(' / ').slice(0,700);
    return `第${x.r}轮：线索 ${x.clues.join('、')}；真实密码 ${x.code.join('-')}；截获方猜 ${x.ig.join('-')}（${x.okInt?'截中':'没截中'}）${t?'\n  截获方讨论：'+t:''}`}).join('\n');
}
/* AI 回答可能是 JSON、带代码块的 JSON 或纯文字：都自己解析 */
async function askText(p,tier){const r=await sample(p,{cache:false,modelTier:tier||'default'});return String(r?.text??'')}
function parseObj(t){
  t=t.replace(/```(?:json)?/gi,'');
  const g=t.match(/\{[\s\S]*\}/);
  if(g){try{return JSON.parse(g[0])}catch(e){}}
  const all=t.match(/\{[^{}]*\}/g)||[];
  for(let i=all.length-1;i>=0;i--){try{return JSON.parse(all[i])}catch(e){}}
  return null;
}
function parseCode(t,o){
  let c=(Array.isArray(o?.code)?o.code:[]).map(Number);
  if(c.length===3&&c.every(n=>n>=1&&n<=4)&&new Set(c).size===3)return c;
  const ms=[...t.matchAll(/(?:密码|提议|最终|结论|答案)[^0-9\n]{0,6}([1-4][^0-9\n]{0,3}[1-4][^0-9\n]{0,3}[1-4])/g)];
  for(const m of ms.reverse()){c=[...new Set(m[1].match(/[1-4]/g).map(Number))];if(c.length===3)return c}
  for(const l of t.trim().split('\n').reverse()){c=[...new Set((l.match(/[1-4]/g)||[]).map(Number))];if(c.length>=3)return c.slice(0,3)}
  return null;
}
function parseClues(t,o){
  if(Array.isArray(o?.clues))return o.clues.map(String);
  const q=[...t.matchAll(/["“「]([^"”」\n]{1,20})["”」]/g)].map(m=>m[1]);
  if(q.length>=3)return q.slice(-3);
  return t.split('\n').map(x=>(x.match(/线索\s*[一二三123]?\s*[：:]\s*(.+)$/)||[])[1]).filter(Boolean);
}
function validSet(cl,T,c=S.cur.code){const w=S.words[T];
  cl=(Array.isArray(cl)?cl:[]).map(x=>String(x).replace(/[0-9０-９]/g,'').trim().slice(0,20));
  return cl.length===3&&cl.every((x,j)=>x&&!x.includes(w[c[j]-1])&&!w.includes(x))?cl:null}

/* 加密：出 3 套方案 → 模拟队友和对手各猜一次 → 选队友猜得中、对手最难猜的一套 */
async function aiEncrypt(T,o={}){
  const w=S.words[T],c=o.code||S.cur.code,rd=o.round||S.round,setStatus=o.status||(m=>{S.st=m;if(S.mp)pushState(1);render()}),O=OPP[T],hasHist=S.hist[T].some(h=>h.length),oppSim=hasHist||high(),nSets=high()?4:3;
  let feedback='',oppView='',top=null;
  for(let attempt=0;attempt<2;attempt++){
    if(high()&&!(S.study||{})[T]){setStatus('先研究本队四个密词…');await aiStudy(T)}
    setStatus(attempt?'上一版太难懂，换个思路重写…':deep()?`构思 ${nSets} 套线索方案…`:'构思线索…');
    const p=`${RULE}\n\n${STRAT}\n\n你是${TN[T]}的加密者。\n本队密词：${kwText(T)}\n本次密码：${c.join('-')}，依次为 ${c.map(k=>`${k}号「${w[k-1]}」`).join('、')} 写线索。\n本队历史线索（对手也能看到）：\n${histText(T,true)}\n${high()&&S.study?.[T]?'你开局做的密词研究笔记（只有你知道）：\n'+studyText(T)+'\n优先从笔记的宽属性里挑选或改造，其次才是远联想；避开危险区，不用和本列历史线索同一维度或有语义关联的说法；第一轮就用最宽的属性。\n':''}对手过去截获你们的记录（他们是当着全桌讨论的，你都听到了；话里可能有真有假）：\n${oppRecord(T)}\n当前第${rd}轮；本队 拦截${S.tok[T].w} 失败${S.tok[T].b}；对手 拦截${S.tok[O].w} 失败${S.tok[O].b}。\n${riskNote(T,rd)}\n${feedback}\n格式：每条线索 2 到 8 个汉字；不得含有对应密词里的字；不得出现数字。\n思考步骤：①站在对手角度看每一列历史线索，他们会以为每个编号是什么？哪些列已经暴露，哪些列他们理解错了（参考对手猜错的编号和讨论里的说法）。②给每个目标密词想出几条宽属性、对比或否定的说法，逐条做三词代入和宽度检验，再看它和本列历史线索合起来会不会圈出密词；已暴露的列尤其要换到毫不相干的维度。③能设陷阱就设：借对手的误解，让线索把他们引到错误的编号，同时确认队友看四个真实密词时只会对到目标。④每条线索做两次检验：队友检验（只看四个真实密词，另外三个代入是否都明显不成立）和对手检验（只看历史各列加这条线索，能否对上正确编号、能否猜出密词）。\n然后给出${deep()?` ${nSets} 套风格不同的完整方案（每套 3 条，按密码顺序）：第 1 套三条全用宽属性、对比或否定；第 2 套以宽属性为主，其中一条带嫁祸陷阱；第 3 套宽属性和侧面联想混用${nSets>3?'；第 4 套以侧面联想为主，挑最有味道的说法':''}`:' 1 套方案（3 条，按密码顺序，以宽属性为主）'}。同一套里三条线索不要用同一个维度。\n只回复 JSON：{"oppView":["1号：对手以为是…","2号：…","3号：…","4号：…"],"sets":[{"clues":["","",""],"idea":"一句话说明每条为什么只有目标密词对得上","trick":"这套给对手设的陷阱，没有就留空"},{"clues":["","",""],"idea":"","trick":""},{"clues":["","",""],"idea":"","trick":""}]}`;
    let sets=[];
    for(let i=0;i<2&&!sets.length;i++){
      const t=await askText(p,deep()?'complex':'default'),o=parseObj(t);
      const raw=Array.isArray(o?.sets)?o.sets:[{clues:parseClues(t,o),idea:''}];
      if(Array.isArray(o?.oppView))oppView=o.oppView.map(String).join('；').slice(0,240);
      sets=raw.map(x=>({clues:validSet(x?.clues,T,c),idea:[x?.idea,x?.trick?'陷阱：'+x.trick:''].filter(Boolean).join('；').slice(0,200)})).filter(x=>x.clues).slice(0,nSets);
    }
    if(!sets.length)continue;
    if(!deep())return{clues:sets[0].clues,note:sets[0].idea||'—'};
    setStatus(oppSim?'让模拟队友和模拟对手试猜…':'让模拟队友试猜…');
    const same=g=>!!g&&g.code.join()===c.join(),part=g=>g?g.code.filter((n,i)=>n===c[i]).length:0;
    const sims=await Promise.all(sets.map(async x=>{
      const[tm,op]=await Promise.all([aiGuess(T,true,x.clues,'default',true).catch(()=>null),oppSim?aiGuess(T,false,x.clues).catch(()=>null):null]);
      const expo=op&&op.words?c.filter(k=>{const g=String(op.words[k-1]||''),r=w[k-1];return g&&(g.includes(r)||r.includes(g))}).length:0;
      return{...x,tmNull:!tm,tm:same(tm),op:op?same(op):null,opPart:part(op),expo,unk:tm?tm.unk:0,score:-(tm?tm.unk:0)*.8+(same(tm)?3:part(tm)*.5)-(same(op)?2:part(op)*.4)-expo*(high()?.9:.6)+(op&&!part(op)?.3:0)};
    }));
    const best=sims.concat(top||[]).reduce((a,b)=>b.score>a.score?b:a);top=best;
    if((best.tm&&best.unk<2)||attempt===1||sims.every(x=>x.tmNull)){
      const sim=best.tmNull?'模拟未完成':`模拟：队友${best.tm?'猜对':'猜错'}${best.unk?`，有 ${best.unk} 条偏冷门`:''}${best.op===null?'':`，对手${best.op?'也猜中了':`猜对 ${best.opPart}/3 位`}${best.expo?`，被猜出 ${best.expo} 个密词`:''}`}`;
      return{clues:best.clues,note:`${oppView?'对手视角：'+oppView+'｜':''}${best.idea||'—'}（${sim}）`};
    }
    feedback='上一轮这些方案，普通中国玩家猜不对，或者有两条以上要靠冷门知识才懂。这次每条都用一眼能下结论的宽属性，并且重新做三词代入，确保另外三个密词明显不成立：'+sims.map(x=>x.clues.join('、')).join('；');
  }
  if(top)return{clues:top.clues,note:top.idea||'—'};
  throw new Error('AI 没能给出合规线索');
}
/* folk：模拟普通中国玩家来猜，并标出哪几条是靠冷门知识才懂的 */
async function aiGuess(T,own,clues=S.cur.clues,tier='default',folk=false){
  const p=own
    ?`${RULE}\n\n你是${TN[T]}的解密者。${DECHINT}\n本队密词：${kwText(T)}\n本队历史线索：\n${histText(T,true)}\n加密队友本次的三条线索（按顺序）：\n${clueText(clues)}\n用两三句话做排除分析：把每条线索逐个套到四个密词上，哪个最典型地满足、另外三个不满足；有歧义时看哪种分配让三条都说得通。三个编号互不相同。\n${folk?'重要：你扮演一位普通中国玩家，大众知识水平，熟悉中文俗语、课本、国产影视和日常生活，对外国历史、文学细节和专业冷知识不了解。如果某条线索要靠这类知识才说得通，就当作自己不知道，只凭字面和常识去猜。known 按顺序标出三条线索各自的关联是不是大多数中国人马上能懂，懂为 true，不懂为 false。\n最后一行只输出 JSON：{"code":[3,1,2],"known":[true,true,false]}':'最后一行只输出 JSON：{"code":[3,1,2]}'}`
    :`${RULE}\n\n你在${TN[OPP[T]]}，要截获${TN[T]}的密码。你看不到他们的密词，只知道他们以往的线索按编号归档如下：\n${histText(T,false)}\n你们之前截获他们的记录：\n${oppRecord(T)}\n他们本次的三条线索（按顺序）：\n${clueText(clues)}\n先为每个编号归纳历史线索可能指向的密词或主题，再判断本次每条线索最贴近哪个编号。${INTHINT}三个编号互不相同。\n简短分析后，最后一行只输出 JSON：{"code":[3,1,2],"why":"不超过40字的理由","words":["你猜1号的密词","2号","3号","4号"]}`;
  for(let i=0;i<2;i++){
    const t=await askText(p,tier),o=parseObj(t),c=parseCode(t,o);
    if(c)return{code:c,why:String(o?.why??'').slice(0,80),words:Array.isArray(o?.words)?o.words.map(String):null,unk:Array.isArray(o?.known)?o.known.slice(0,3).filter(x=>x===false).length:0};
  }
  return{code:randCode(),why:'AI 没给出明确答案，本次随机猜测'};
}
const deep=()=>S.opts.ai!=='quick',high=()=>S.opts.ai==='high';
const talkBusy=()=>!!S.cur&&['talk','dtalk'].some(k=>(S.cur[k]||[]).some(m=>m.p));
/* 流式显示：只更新那一个气泡，不打断输入；房间里顺带把进度同步给其他人 */
function streamTo(c,key,i){return({text})=>{if(S.cur!==c||!c[key][i])return;c[key][i].text=text;if(S.mp)pushState(1);
  const el=document.getElementById(key+'-'+i),pv=$('#chatpv');
  if(el){el.textContent=text;stick()}
  if(pv)pv.textContent=c[key][i].who.replace('（AI）','')+'：'+text;else if(!el)render()}}
const DECHINT='队友的线索很少直接描述密词。常见两种：一种是很宽的判断（如“家里有”“世上没有”“个头最小”“不沾水”），单看几乎没有信息，它的意思是“本队四个密词里只有这一个满足”，所以要把线索逐个套到四个密词上做四选一，不要嫌它宽泛；另一种是侧面联想。他也可能故意让线索表面像另一列历史线索的主题来迷惑对手，所以判断时以四个真实密词为准，别被历史列的表面主题带偏。';
const INTHINT='对方加密者会故意换角度，还常用很宽的判断当线索（如“家里有”“世上没有”“个头最小”），这种线索的含义是“他们四个密词里只有这一个满足”。对付办法：给每个编号维护候选词，也就是同时满足该列全部线索的东西；新线索来了，看哪个编号的候选词最典型地满足它；还要用反面信息：一条宽判断归了某个编号，就说明另外三个编号的密词多半不满足它。历史很少时也要大胆推断。';
const interceptCtx=(T,O)=>`${RULE}\n\n你们是${TN[O]}，正在商量怎么截获${TN[T]}这次的密码。你们看不到${TN[T]}的密词，只知道他们以往的线索按编号归档如下：\n${histText(T,false)}\n你们之前截获他们的记录：\n${oppRecord(T)}\n他们本次的三条线索（按顺序）：\n${clueText(S.cur.clues)}\n当前标记：${TN[O]} 拦截${S.tok[O].w}；${TN[T]} 失败${S.tok[T].b}。${INTHINT}`;
const decodeCtx=T=>`${RULE}\n\n你们是${TN[T]}，正在一起解读本队加密者的线索。\n本队密词：${kwText(T)}\n本队历史线索：\n${histText(T,true)}\n加密队友本次的三条线索（按顺序）：\n${clueText(S.cur.clues)}\n${DECHINT}\n重要：对手就坐在旁边听着。发言里绝对不能出现任何一个密词，也不要解释密词的含义，只能用「1号」「2号」这样的编号来指代。`;
const TALK='这是朋友聚会的轻松游戏，大家坐一桌，你们的讨论对手全听得见，不用避讳，可以开玩笑、调侃对手出的线索。像朋友聊天一样说话：口语、简洁，不超过120字，不用标题和列表符号，提到线索就直接说线索本身。最后单独一行写：提议：x,x,x（三个不同编号，按线索顺序）';

/* 全 AI 的一方拦截：两人讨论，过程显示在页面上 */
async function aiDebate(T){
  const O=OPP[T],g=group('intercept'),a=S.seats[O][g.idx[0]],b=S.seats[O][g.idx[1%g.idx.length]],c=S.cur,ctx=interceptCtx(T,O);c.talk=[];
  const say=async(who,alt,instr)=>{
    c.talk.push({who:who.n+'（AI）',team:O,i:S.seats[O].indexOf(who),ai:1,alt,text:'',p:1});const i=c.talk.length-1;render();
    const tr=c.talk.slice(0,i).map(m=>`${m.who}：${m.text}`).join('\n');
    const r=await sample(`${ctx}\n\n${tr?'讨论记录：\n'+tr+'\n\n':''}你是 ${who.n}。${instr}\n${TALK}`,{cache:false,modelTier:deep()?'complex':'default',onText:streamTo(c,'talk',i)});
    if(S.cur!==c)throw new Error('stale');
    c.talk[i].text=String(r?.text??'').trim()||'（没说话）';delete c.talk[i].p;save();render();return c.talk[i].text;
  };
  if(!deep())return parseCode(await say(a,false,'说说你对每个编号历史线索的判断，以及本次三条线索各对应哪个编号。'),null)||randCode();
  setStatus(`${a.n} 先说想法…`);
  await say(a,false,'你先开口：说说你对每个编号历史线索主题的猜测，再说本次三条线索各对应哪个编号，有几成把握。');
  setStatus(`${b.n} 在回应…`);
  await say(b,true,`回应 ${a.n}：哪里同意、哪里有疑问，有没有更说得通的对应方式。可以反驳。`);
  setStatus(`${a.n} 拍板…`);
  const t=await say(a,false,`听完 ${b.n} 的意见，拍板最终答案，一两句说明为什么。`);
  return parseCode(t,null)||randCode();
}

/* 有真人参与的讨论：别人（真人或 AI）最近一次给出的提议 */
function suggest(step){
  const M=me(),l=((S.cur||{})[tkey(step)]||[]).filter(m=>m.text&&!m.p&&!(M&&!m.ai&&m.team===M.T&&m.i===M.i));if(!l.length)return null;
  const m=l[l.length-1],c=parseCode(m.text,null);return c?{code:c,who:m.who.replace('（AI）','')}:null}
/* 组里的 AI 应要求发言，几个 AI 轮流说 */
async function aiSay(step,ask){
  const T=S.turn,g=group(step),c=S.cur,key=tkey(step);if(!g.ais.length||!sample||talkBusy()||S.step!==step)return;
  c[key]=c[key]||[];
  const mate=S.seats[g.team][g.ais[c[key].filter(m=>m.ai).length%g.ais.length]],hn=g.hs.map(i=>S.seats[g.team][i].n).join('、');
  const tr=c[key].map(m=>`${m.who}：${m.text}`).join('\n');
  c[key].push({who:mate.n+'（AI）',team:g.team,i:S.seats[g.team].indexOf(mate),ai:1,text:'',p:1});const i=c[key].length-1;
  save();render();
  try{
    const r=await sample(`${step==='decode'?decodeCtx(T):interceptCtx(T,g.team)}\n${ask||''}\n\n${tr?'讨论记录：\n'+tr+'\n\n':''}你是 ${mate.n}，正在和真人队友 ${hn} 商量。${tr?'回应队友最新说的话，可以反驳，也可以被说服。':'先给出你的分析。'}\n${TALK}`,{cache:false,modelTier:deep()?'complex':'default',onText:streamTo(c,key,i)});
    if(S.cur===c)c[key][i].text=String(r?.text??'').trim()||'（没说话）';
  }catch(e){if(S.cur===c)c[key][i].text=`（${mate.n} 没能回应：${e?.code==='rate_limited'?'调用太频繁，稍等再试':e?.message||e}）`}
  if(c[key][i])delete c[key][i].p;
  if(S.cur===c){save();render()}
}
function aiTask(){
  if(S.stage!=='play')return null;
  const T=S.turn,O=OPP[T];
  if(S.step==='encrypt'&&encOf(T).ai)return{who:`${encOf(T).n} 正在写线索`,run:async()=>{const x=preOf(T);let r=null;if(x&&x.code.join()===S.cur.code.join()){if(x.st)setStatus(x.st);r=await x.p}delete PRE[T];if(!r)r=await aiEncrypt(T);return()=>{S.cur.clues=r.clues;S.cur.note=r.note;afterEncrypt()}}};
  if(S.step!=='intercept'&&S.step!=='decode')return null;
  const g=group(S.step);if(g.human)return null;
  if(S.step==='intercept')return{who:`${TN[O]}正在商量截获`,run:async()=>{const code=await aiDebate(T);return()=>{S.cur.int=code;go('reveal')}},guess:()=>{S.cur.int=randCode();go('reveal')}};
  return{who:`${g.seat.n} 正在解读线索`,run:async()=>{const r=await aiGuess(T,true,S.cur.clues,deep()?'complex':'default');return()=>{S.cur.dec=r.code;afterDecode()}},guess:()=>{S.cur.dec=randCode();afterDecode()}};
}
/* AI 只在单人或房主的设备上运行 */
async function runAI(){
  const t=aiTask();if(!t||busy||!isHost())return;
  if(sampleState==='wait')return render();
  if(sampleState==='none'){S.err='连不上 AI，对局先停在这里，进度已保存。';return render()}
  busy=true;S.err=null;S.st='';render();
  const g=S.gid,st=S.step,rd=S.round,tu=S.turn,same=()=>S.gid===g&&S.step===st&&S.round===rd&&S.turn===tu;
  let apply;
  try{apply=await t.run()}
  catch(e){busy=false;if(same()){S.err=(e?.code==='rate_limited'?'AI 调用太频繁，稍等再试。':'AI 出错了：'+(e?.message||e));save();render()}return}
  busy=false;if(same())apply();else runAI();
}

/* ---------- 玩家操作 ---------- */
/* 线索检查：通过返回三条线索，不通过返回 {i,m} */
function checkClues(raw,T){
  const c=S.cur,cl=[0,1,2].map(i=>String((raw||[])[i]??'').trim().slice(0,20));
  for(let i=0;i<3;i++){const w=S.words[T][c.code[i]-1];
    if(!cl[i])return{i,m:`第 ${i+1} 条线索还没写`};
    if(/[0-9０-９]/.test(cl[i]))return{i,m:`第 ${i+1} 条线索里有数字，不允许`};
    if(cl[i].includes(w))return{i,m:`第 ${i+1} 条直接用了密词「${w}」，换个说法`}}
  return cl}
/* 所有对局内的操作都走这里。seat 是操作人的座位；单人和房主直接执行，其他人的操作由房主收到后执行 */
function applyAct(seat,a){
  if(!seat||!a||S.stage!=='play'||a.k!==stepKey())return;
  const T=S.turn,c=S.cur,name=S.seats[seat.T][seat.i].n;
  if(a.t==='next'){if(S.step==='reveal')next();return}
  if(a.t==='encrypt'){if(S.step!=='encrypt'||seat.T!==T||seat.i!==encI(T))return;
    const cl=checkClues(a.clues,T);if(!Array.isArray(cl))return;c.clues=cl;return afterEncrypt()}
  if(S.step!=='decode'&&S.step!=='intercept')return;
  const step=S.step,g=group(step),key=tkey(step);if(g.team!==seat.T||!g.idx.includes(seat.i))return;
  if(a.t==='guess'){const code=okCode(a.code);if(!code||seat.i!==g.i)return;
    if(step==='decode'){c.dec=code;return afterDecode()}c.int=code;return go('reveal')}
  if(a.t==='say'||a.t==='ask'){
    if(a.t==='say'){const v=String(a.text||'').trim().slice(0,200);if(!v)return;(c[key]=c[key]||[]).push({who:name,team:seat.T,i:seat.i,text:v})}
    const pick=okCode(a.pick);save();render();
    if(g.ais.length&&(a.t==='ask'||g.hs.length===1))aiSay(step,pick?`${name} 目前在界面上选的是 ${pick.join(',')}。`:'');
  }
}
function act(a){const M=me();if(!M)return;a.k=stepKey();if(S.mp&&!isHost())return sendAct(a);applyAct(M,a)}

function logText(){
  const L=[`=====截码对决 ${S.seats.R.length*2}人局 对局记录=====`,`红队：${names('R')}｜蓝队：${names('B')}`];
  S.log.forEach(x=>{const O=OPP[x.team];
    L.push(`=====第${x.r}轮：${TN[x.team]}传讯=====`,`加密者：${x.enc}｜解密者：${x.dec}`,`线索：${x.clues.join(' / ')}`,`真实密码：${x.code.join(',')}`,
      `己方解密：${x.dg.join(',')} ${x.okDec?'成功':'失败'}`,`拦截猜测：${x.ig?x.ig.join(',')+(x.okInt?' 命中':' 未命中'):'— 本次不拦截'}`,
      `标记：红队 白${x.tok.R.w} 黑${x.tok.R.b}｜蓝队 白${x.tok.B.w} 黑${x.tok.B.b}`);
    (x.dtalk||[]).concat(x.talk||[]).forEach(m=>L.push(`  ${m.who}：${m.text.replace(/\n+/g,' ')}`));
    if(S.stage==='over'&&x.note)L.push(`AI 加密思路：${x.note}`)});
  if(S.stage==='over'){L.push('=====结局=====',S.win.w==='draw'?'平局':TN[S.win.w]+'获胜',S.win.why,`红队密词：${kwText('R')}`,`蓝队密词：${kwText('B')}`);
    ['R','B'].forEach(t=>{if((S.study||{})[t])L.push(`${TN[t]} AI 开局研究：`,studyText(t))})}
  else L.push('（对局进行中，密词未公开）');
  return L.join('\n');
}
