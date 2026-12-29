/* 只收两字词和三字词：同一局两队的密词字数必须一致 */
const WORDS='火山 钢笔 蛋糕 鲸鱼 城堡 吉他 雨伞 灯塔 月亮 沙漠 冰箱 熊猫 火车 钥匙 镜子 蜡烛 地图 王冠 蜜蜂 雪人 风筝 面具 剪刀 枕头 彩虹 森林 岛屿 瀑布 闪电 恐龙 海盗 忍者 医生 厨师 侦探 国王 小丑 牛仔 钢琴 唱片 电影 相机 电话 电视 报纸 邮票 信封 硬币 钱包 银行 监狱 医院 学校 剧院 寺庙 地铁 飞机 潜艇 火箭 帆船 斑马 狮子 老虎 猴子 企鹅 章鱼 鲨鱼 蝴蝶 蜘蛛 凤凰 天使 幽灵 巫师 宝藏 骑士 咖啡 啤酒 葡萄 西瓜 柠檬 辣椒 火锅 面包 牛奶 蜂蜜 雪花 冰山 太阳 星星 黑洞 地球 台风 地震 春天 冬天 夜晚 生日 婚礼 礼物 气球 烟花 足球 篮球 拳击 游泳 滑雪 象棋 扑克 骰子 拼图 积木 时钟 沙漏 日历 眼镜 帽子 手套 围巾 领带 戒指 项链 口红 香水 肥皂 毛巾 窗户 楼梯 电梯 屋顶 花园 隧道 港口 机场 超市 网络 病毒 锤子 梯子 绳子 樱花 竹子 蘑菇 南瓜 鸡蛋 筷子 灯笼 乌龟 兔子 自行车 望远镜 指南针 机器人 宇航员 魔术师 图书馆 博物馆 金字塔 红绿灯 长颈鹿 独角兽 吸血鬼 巧克力 冰淇淋 爆米花 高跟鞋 仙人掌 猫头鹰 万花筒 跷跷板 旋转门 摩天轮 过山车 热气球 降落伞 救护车 消防员 洗衣机 打火机 游泳池 健身房 动物园 电影院 火车站 便利店 停车场 荧光棒 口香糖 棉花糖 方便面 臭豆腐 糖葫芦 小笼包 圣诞树 稻草人 木乃伊 美人鱼 外星人 北极熊 萤火虫 向日葵 蒲公英 猕猴桃 麦克风 遥控器 保险箱 身份证 垃圾桶 温度计 不倒翁 中国结 红领巾 太极拳 广场舞 四合院 兵马俑'.split(' ');
/* 精选题组：词和每个词的线索库都经过内部实测（局外人盲猜不中、队友四选一读得懂） */
/*SETS*/const SETS=[{"w":["月亮","灯笼","镜子","西瓜"],"p":[["不怕贼惦记","大得离谱","数它离得远","论辈分它最大","不用花钱","唯一进不了屋的","不食人间烟火","不用人打理","唯一弄不坏的","没人造也没人种"],["一年忙不了几天","压扁了好收","只有它能手工做","风一吹就晃悠","现在少见了","数它最怕淋雨","轻飘飘","唯一能点着的","唯一成对出现的"],["有话当面说","搬家得小心包","唯一天天要用的","专跟你反着来","家家都有","唯一没颜色的","常年在屋里","脏了得擦"],["一松手就滚","论斤卖","只有它不沾光","一刀两断","地里长的","只有它挂不住","过了季就贵","唯一能吃的","放久了会坏"]]},{"w":["火锅","地铁","婚礼","熊猫"],"p":[["凉了就没意思","得自己动手","唯一分口味的","唯一能吃的"],["一条道走到黑","得认准方向","数它跑得快","从不等人","越修越多","只有它是机器","认卡不认人","有人天天靠它","数它最长"],["欠的人情迟早还","只有它讲究穿","开头不代表结局","数它最费钱","说好的不许反悔"],["靠脸吃饭","基本吃素","唯一活的","一辈子不着急","只许看不许摸","只有它喜欢清静","老家在山里","唯一要人喂的","毛茸茸"]]},{"w":["红包","闹钟","高考","外卖"],"p":[["面子全在里头","有来有往","唯一能存起来的","说句好话才给","外头都一个颜色","只有它是白拿的","有厚有薄"],["周末它也放假","大半天都闲着","数它用得最久","好心没好报","只有它算个机器"],["多少人的心病","别人替不了","只有它摸不着","过了就回不去","只有它要跟人比","不相信眼泪","数它事儿最大","有钱也使不上劲"],["省下的是工夫","经过陌生人的手","只有它会洒","当妈的都不赞成","凉了就差点意思","唯一能吃的","村里不太好使","数它出现得最晚","得先付钱"]]},{"w":["麻将","厨房","奶茶","口罩"],"p":[["亲兄弟明算账","要动脑子","只有它是一堆","各怀鬼胎","老少都能上手","唯一能玩的","屁股最受罪","只有它讲规则"],["添油加醋","家里都有一个","只有它进得去人","得经常收拾","只有它不能送人","数它个头最大"],["哄人挺好使","有冷有热","只有它要现做","先捅一下才行","常常要排队","唯一能喝的","甜蜜的负担","只有它搁不住"],["专跟嘴过不去","脏了就得换","只有它没滋没味","风头已经过了","保平安用的","只有它是软的","遮遮掩掩","数它最轻","唯一能戴的"]]},{"w":["快递","老板","电梯","咖啡"],"p":[["磕着碰着是常事","装什么的都有","只有它论件","越重越贵","数它经手的人多","偶尔会弄丢"],["翻脸比翻书快","不是谁都能当","唯一会喘气的","站着说话不腰疼","只有它往外掏钱","数它最难伺候"],["忙一天还在原地","用它不花钱","只有它是机器","是个铁家伙","数它最听话","数它最重"],["给人加油的","原本长在树上","只有它越用越少","端着就像在忙","黑乎乎的","只有它闻着香","谈事的由头","冷热都行","唯一进得了嘴的"]]},{"w":["春晚","象棋","澡堂","蚊子"],"p":[["想上去可不容易","隔着屏幕看","数它来得最稀","场面很大","只有它摸不着","只有它是演的","数它最花哨"],["输了嘴上不服","多半是木头的","数它最安静","坐得住才行","得有个对手","只有它能装盒","旁观者清","少一个都不行","只有它是玩的"],["云里雾里","得换拖鞋","只有它能走进去","脱胎换骨","老式的不多了","数它最暖和","去一趟轻一截","里头不让拍照","只有它要收钱","数它最解乏"],["留个纪念再走","爱往水边凑","只有它没人要","嘴巴特别毒","活不了多久","只有它没文化","偷偷摸摸","数量数不清","数它最小","唯一活的"]]},{"w":["孙悟空","红绿灯","火车站","冰淇淋"],"p":[["谁也不怕","世上没有","唯一要吃饭的","不服管","会说话","街上见不着","出身不一般","是个男的","唯一长腿的","坐不住"],["翻来覆去那几样","挂得高","数它最不挣钱","从不请假","哪儿的都一样","没人特意找它","铁面无私","靠电活着","没人给它拍照","天天见"],["进门先排队","有厕所","唯一能躲雨的","没人当它是家","不是天天去","数它最大","来去匆匆","数它最吵"],["命短","甜的","数它最小","冬天少见","数它最便宜","拿在手上","唯一能吃的","女生喜欢","唯一会脏手的"]]},{"w":["广场舞","充电宝","过山车","美人鱼"],"p":[["比上班准时","天黑才有","只有它自己出力","是个活动","只有它得凑人","得排整齐","唯一不要钱的","对身体好","数它最接地气"],["救急的","家里有","数它最实用","吃饱才干活","方的","数它最小","年轻人离不开","只有它不会动","会发烫","唯一买得起的"],["花钱买罪受","得排队","只有它是铁打的","得绑着","得坐着","家里放不下","跑半天还在原地","要买票","数它最快"],["为爱吃苦","长头发","只有它不用电","光听说没见过","小女孩喜欢","只有它有爹妈","用不着鞋","住在水里","唯一会哭的","两头不靠"]]},{"w":["班主任","方便面","游泳池","压岁钱"],"p":[["不在也像在","有手机号","只有它夸过我","爱告状","是个人","唯一会老的","见了绕着走","会生气","数它嗓门大","多年以后才懂"],["谁都会做","闻着香","数它最不值钱","嘴上说不吃","咸的","只有它随时有","图省事","唯一能吃的","只有它进厨房"],["下去就不想上来","蓝的","数它最凉快","不会的别乱来","唯一能进去的","藏不住肉","只有它搬不走","脚不着地","数它最大"],["有来有往","有多有少","唯一白来的","嘴甜的多拿","能存银行","只有它带喜气","数了又数","只有它越多越好","还没捂热"]]},{"w":["理发店","萤火虫","糖葫芦","电风扇"],"p":[["后悔也晚了","晚上关门","只有它不分季节","按次收钱","唯一要房租的","有老板","数它最大","有椅子"],["成群才好看","不好抓","唯一不要钱的","天亮就下班","越来越少","唯一会生娃的","挑地方住","活不长","只有它不是造的","小时候追过"],["靠吆喝","红的","只有它属于冬天","街上买的","只有它会掉渣","酸的","唯一能吃的","北方多"],["被新人抢了饭碗","家里有","数它最耐用","小孩别伸手","只有它是机器","爱落灰","只有它带说明书","用着省钱"]]},{"w":["出租车","幼儿园","温度计","葫芦娃"],"p":[["认路","坐不了几个","只有它会堵","脾气看师傅","在马路上","数它最快","铁的","唯一有轮子的"],["大家都待过","按月收钱","数它最大","名额难抢","小区边上有","只有它挑年龄","学的都忘了","有保安","唯一有院子的","家长比孩子急"],["管查不管治","玻璃的","数它最安静","高了就坏事","放抽屉里","只有它进药箱","请假靠它","不常用","不说谎","细长的"],["是个孝顺的","有自己的歌","只有它长不大","各有各的本事","光着脚","只有它是编的","本是同根生","是男孩","只有它有仇家","电视上的"]]},{"w":["菜市场","身份证","稻草人","小龙虾"],"p":[["空手进满手出","不用门票","数它最大","卖的东西杂","数它老板多","唯一能逛的","数它最吵"],["不给外人看","上头有号","只有它没重样的","藏着老家","会到期","唯一能揣兜的","暴露年龄"],["白干活","手工做的","只有它穿衣服","空架子","怕火","数它最孤单","老站着"],["遇事往后退","带壳的","数它腿多","费纸巾","泥里长大","只有它分公母","红的","只有它会长大","有养的有野的","只有它下得了锅"]]}];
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
/* AI 角色：八位特工，各有性格、说话的样子和出题口味。背后是同一个 AI，区别在人设 */
const CAST=[
  {id:'ying',n:'夜莺',tag:'文艺派',d:'爱借半句诗词老歌，话里总有弦外之音',v:'说话文气，爱引半句诗词、歌词或老话，喜欢一语双关，慢条斯理',c:'偏爱借半句和双关，线索听着像半句诗或歌词',say:{think:['容我斟酌一句','这句得有点余味'],read:['让我品一品','字里行间有东西']}},
  {id:'hu',n:'灰狐',tag:'老狐狸',d:'最爱设套嫁祸，把对手往沟里带',v:'老谋深算，爱设套，说话慢悠悠，喜欢反问“你再想想？”，总怀疑别人话里有诈',c:'偏爱嫁祸，借对手的误会下套',say:{think:['给他们挖个坑','这回换个套路'],read:['这话里有文章','别急，看看有没有诈']}},
  {id:'bao',n:'雪豹',tag:'急性子',d:'凭第一感觉拍板，嫌别人想太多',v:'急性子，凭直觉，说话短促干脆，嫌别人磨叽，口头禅是“就它了”',c:'偏爱最短最宽的大白话',say:{think:['马上好，别催','三秒，就三秒'],read:['一眼就有了','这还用想？']}},
  {id:'zhen',n:'银针',tag:'逻辑控',d:'一二三摆证据，专挑推理漏洞',v:'讲逻辑，爱用排除法，一条条摆证据，喜欢挑别人推理里的漏洞，有点较真',c:'偏爱对比和否定，让队友用排除法锁定',say:{think:['逐个代入检验中','排除法，稳一点'],read:['先排除不可能的','证据链我理一下']}},
  {id:'ya',n:'渡鸦',tag:'毒舌',d:'冷面吐槽，损对手也损队友，眼光却毒',v:'毒舌，冷面吐槽，损对手的线索也损自己队友，但判断很准，话不多',c:'偏爱吐槽和反话',say:{think:['写个让他们头疼的','别看了，你猜不到'],read:['这也叫线索？行吧','我倒要看看多高明']}},
  {id:'tao',n:'黑桃',tag:'赌徒',d:'爱押冷门，翻车了也嘴硬',v:'自信爆棚，爱冒险押冷门，说话夸张，翻车了也嘴硬，爱说“信我，这把稳”',c:'偏爱大胆的说法，宁可险一点也要让对手摸不着头脑',say:{think:['这把玩个大的','信我，稳的'],read:['闭眼都能对上','押上了，别拦我']}},
  {id:'ge',n:'白鸽',tag:'捧场王',d:'先夸再说，爱打圆场，偶尔一语中的',v:'乐天热情，先夸人再说想法，爱打圆场，语气活泼，偶尔冒出一句特别准的话',c:'偏爱生活里的大白话，亲切好懂',say:{think:['等等哦，马上就好','我想个可爱点的'],read:['哇，这条有意思','让我好好看看呀']}},
  {id:'she',n:'海蛇',tag:'阴谋论',d:'总觉得线索有诈，一想就想到第五层',v:'多疑，总觉得对手在演戏、线索里有诈，喜欢说“太明显了，肯定是陷阱”，常常想到第五层',c:'偏爱表面像别的东西的说法，让对手自己绕进去',say:{think:['不能让他们看穿','得藏深一点'],read:['太明显了，有诈','他到底想让我怎么想']}}];
const CASTBY=Object.fromEntries(CAST.map(c=>[c.id,c])),DEF={R:['ying','hu','bao','zhen'],B:['ya','tao','ge','she']};
const castOf=s=>s&&s.ai?CASTBY[s.ch]||CAST.find(c=>c.n===s.n)||null:null;
const persona=s=>{const c=castOf(s);return c?`你的人设：${c.tag}。${c.v}。说话要带着这个性格，但不要自我介绍，也不要每句都刻意表演。`:''};
const quip=(s,k)=>{const c=castOf(s);return c?c.say[k][S.round%2]:''};
const soloName=()=>{try{return localStorage.getItem(NAME)||'玩家'}catch(e){return'玩家'}};
/* 给空座位安排一位还没上场的特工 */
function fillAI(seats){
  const used=new Set();['R','B'].forEach(T=>seats[T].forEach(x=>{const c=castOf(x);if(c)used.add(c.id)}));
  ['R','B'].forEach(T=>seats[T].forEach((x,i)=>{if(x&&x.ai&&!x.n){const id=DEF[T].concat(DEF[OPP[T]]).find(k=>!used.has(k));used.add(id);seats[T][i]={n:CASTBY[id].n,ai:true,ch:id}}}));
  return seats}
function mkSeats(size,old,room){const n=size/2,mk=T=>Array.from({length:n},(_,i)=>(old&&old[T]&&old[T][i])||(!room&&T==='R'&&i===0?{n:soloName(),ai:false}:{ai:true}));return fillAI({R:mk('R'),B:mk('B')})}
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
const lsGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* 精选题组：词和线索库都经过内测。头两局一定用，之后四成概率用，最近用过的先不出 */
function setTeam(T,i){const g=SETS[i],ord=shuffle([0,1,2,3]);S.words[T]=ord.map(k=>g.w[k]);S.study[T]={danger:[],set:1,words:ord.map(k=>({pool:g.p[k].slice()}))}}
function pickSet(len,ex){
  let used=lsGet('jiema4-sets',[]);const pool=SETS.map((_,i)=>i).filter(i=>SETS[i].w[0].length===len&&!ex.some(w=>SETS[i].w.includes(w)));
  let fr=pool.filter(i=>!used.includes(i));if(!fr.length){used=used.filter(i=>!pool.includes(i));fr=pool}
  const i=shuffle(fr)[0];if(i==null)return null;lsSet('jiema4-sets',used.concat(i).slice(-SETS.length+2));return i}
function deal(){
  const len=Math.random()<.5?2:3;S.study={};
  if(Math.random()<(lsGet('jiema4-n',0)<2?1:.4)){const a=pickSet(len,[]),b=a==null?null:pickSet(len,SETS[a].w);
    if(b!=null){setTeam('R',a);setTeam('B',b);return}}
  S.study={};S.words.R=pick4([],len);S.words.B=pick4(S.words.R,len)}
function reroll(){
  const len=S.words.B[0].length,ex=S.words.B.concat(S.words.R);delete S.study.R;
  const i=S.study.B&&S.study.B.set?pickSet(len,ex):null;
  if(i!=null)setTeam('R',i);else S.words.R=pick4(ex,len)}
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
function beginPlay(){lsSet('jiema4-n',lsGet('jiema4-n',0)+1);S.stage='play';S.round=1;S.turn='R';go('encrypt');prewarm('B',1)}

function go(step){
  S.step=step;S.err=null;S.st='';$('#toast').textContent='';if(['chat','talk','note'].includes(sheet)){sheet=null;renderSheet()}
  if(step==='encrypt'){const x=preOf(S.turn);S.cur={code:x?x.code.slice():randCode(),clues:null,dec:null,int:null}}
  if(step==='reveal')settle();
  boardTab=null;save();render();toStage();runAI();
  if(step==='reveal'){aiBanter();if(!ended()&&S.round<S.opts.max)prewarm(S.turn,S.round+1)}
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

【核心】队友做的是“四选一”：他看着本队四个密词，只要知道你指的是哪一个。对手做的是“大海捞针”：他不知道密词，只能把同一编号下的线索攒起来猜。所以好线索不是描述密词，而是一句很宽的话：世上成百上千的东西都配得上它，但本队四个密词里只有目标配得上。
示范（密词：美人鱼、停车场、游泳池、温度计）：
  温度计：家里有 ／ 心里有数 ／ 怕摔 ／ 数它最小
  美人鱼：世上没有 ／ 上不了岸 ／ 一半一半
  停车场：来晚没位置 ／ 按小时算钱
  游泳池：得换衣服 ／ 有深有浅

【两条硬标准，系统会逐条实测】
一、盲猜不中：把这句话单独拿给不知道任何背景的局外人，问“这说的是什么”，他连猜三次都猜不到密词。
二、四选一必中：看着本队四个密词的普通中国玩家，一眼就知道只有目标词配得上；把另外三个词逐个代入，都明显配不上，有一个“勉强也行”就换。

【实测教训】内部对打时，下面这些线索都很生动，却让对手第二轮就全部截获，因为单独一条就等于报出了密词：闹钟＝“天天挨巴掌”；西瓜＝“敲敲才放心”；温度计＝“夹在腋下”“水银柱”；美人鱼＝“化成泡沫”；出租车＝“打表计价”。凡是只有这个密词才有的动作、部件、典故、名场面，都是描述，一律不用。生动不等于高明，宽才高明。

【三种写法】轮着用，同一轮的三条线索写法各不相同：
A 宽属性：一句大白话的判断。在哪儿、大小、真假、死活、花不花钱、谁用、什么时候、怕什么、能不能吃。
B 话里有话：拟人、反话、双关、借半句俗语或歌词，像牌桌上随口一句有态度的话，对手只读得到字面那层。温度计＝“心里有数”；美人鱼＝“上不了岸”。这是最有戏耍对手乐趣的写法，但照样要过盲猜。
C 对比或否定：用四个密词之间的相对关系，或说它不是什么。“数它最小”“唯一会唱的”“进不去人”。

【还要注意】
1. 列交集：对手会把同一编号下的全部线索合起来猜。同一个密词每次换一个新角度，新旧线索之间不能有语义关联，合起来仍然圈不出密词。“家里有”之后接“怕摔”很好，接“发烧才找”就把范围缩死了。
2. 嫁祸：从对手的截获记录和讨论里找出他们的误解，让线索表面贴近另一列在对手眼中的主题，把他们引到错误的编号；前提是队友看着真实密词不会错。例：对手以为 1 号是“扑克”（其实不是），你给 2 号“礼物”写“精美扑克”，对手对到 1 号，队友知道只有礼物配得上“精美”。
3. 不绕不偏：那层意思必须是普通中国人看着四个词一拍大腿就懂的，不靠冷知识，不绕两步。素材用中国人从小就熟的东西。
4. 第一轮就要讲究：一列的第一条线索给对手定下第一印象，用最宽的。`;

function riskNote(T,r){const O=OPP[T],a=[];
  if(!canIntercept(r,T))a.push('本次对手不能拦截，但这些线索会进入公开历史，仍然不要太直白。');
  if(S.tok[T].b>=1)a.push('本队已有1个失败标记，再失败就输：优先保证队友能猜对，可以稍直接。');
  if(S.tok[O].w>=1)a.push('对手已有1个拦截标记，再被截获就输：更要避开历史主题。');
  return a.join('\n');}

/* 高难度：开局研究本队四个密词（只给本队加密者看） */
/* 局外人盲测：只给线索，不给任何背景，让 AI 猜每句话说的是什么。猜得中密词的线索就是“描述”，不能用 */
async function aiBlind(list){
  if(!list.length)return[];
  const p=`下面每一句话都在说某一样东西（可能是物品、地点、人物、动物、食物、活动、节日等任何名词）。你不知道任何背景。请对每一句话，写出你觉得它最可能在说的 3 样东西，按可能性从高到低。\n${list.map((x,i)=>`${i+1}. ${x}`).join('\n')}\n只回复 JSON：{"g":[["答案","答案","答案"],…]}，顺序和数量与上面一致，共 ${list.length} 项。`;
  const o=parseObj(await askText(p,'default')),g=Array.isArray(o?.g)?o.g:[];
  return list.map((_,i)=>(Array.isArray(g[i])?g[i]:[]).map(String))}
const nearWord=(g,w)=>{g=String(g||'').trim();if(g.length<2)return false;if(g.includes(w)||w.includes(g))return true;return w.length>=3&&[...new Set(g)].filter(ch=>w.includes(ch)).length>=2};
const blindHit=(gs,w)=>(gs||[]).some(g=>nearWord(g,w));
/* 开局研究：给每个密词写一批候选线索，逐条盲测，只留下局外人猜不中的，整局出题都从这个线索库里挑 */
async function aiStudy(T){const gid=S.gid,w=S.words[T];
  const p=`${RULE}\n\n${STRAT}\n\n你是${TN[T]}的加密者。开局先为本队四个密词准备线索库，对手看不到。\n密词：${kwText(T)}\n请给每个密词写 12 条候选线索：A 宽属性、B 话里有话、C 对比或否定各 4 条。每条都要过两条硬标准（盲猜不中、四选一必中）。同一个密词的 12 条来自尽量不同的角度，彼此没有语义关联。每条 2 到 7 个汉字，不含该密词里的字，不含数字和标点。\n另外列出危险区：四个词之间有哪些共同联想，出题时要避开。\n只回复 JSON：{"danger":["…"],"words":[{"no":1,"c":["…共12条"]},{"no":2,"c":[]},{"no":3,"c":[]},{"no":4,"c":[]}]}`;
  for(let i=0;i<2;i++){
    let o=null;try{o=parseObj(await askText(p,'complex'))}catch(e){if(e?.code==='rate_limited')throw e}
    if(S.gid!==gid)return;
    if(o&&Array.isArray(o.words)){
      const arr=(x,n)=>(Array.isArray(x)?x:[]).map(v=>String(Array.isArray(v)?v[v.length-1]:v).replace(/[0-9０-９，。、！？\s]/g,'').slice(0,10)).filter(Boolean).slice(0,n);
      const cand=[0,1,2,3].map(k=>{const x=o.words.find(y=>+y?.no===k+1)||o.words[k]||{};return arr(x.c||x.splits,12).filter(c=>c.length>=2&&![...w[k]].some(ch=>c.includes(ch)))});
      let gs=[];const flat=cand.flat();
      try{gs=await aiBlind(flat)}catch(e){if(e?.code==='rate_limited')throw e}
      if(S.gid!==gid)return;
      let j=0;const words=cand.map((cs,k)=>{const pool=[],out=[];cs.forEach(c=>{(gs.length&&blindHit(gs[j],w[k])?out:pool).push(c);j++});return{pool,out}});
      S.study=S.study||{};S.study[T]={danger:arr(o.danger,6),words};
      save();return;
    }
  }
}
function studyText(T){const st=(S.study||{})[T];if(!st)return'';
  const used=k=>S.hist[T][k].map(h=>h.t);
  return (st.danger&&st.danger.length?[`危险区：${st.danger.join('；')}`]:[]).concat(st.words.map((x,i)=>{const pool=(x.pool||x.splits||[]).filter(c=>!used(i).includes(c));
    return `${i+1}号「${S.words[T][i]}」可用：${pool.join('、')||'（用完了，照同样的宽度新写）'}${x.out&&x.out.length?`｜被局外人一猜就中、不能用的反例：${x.out.slice(0,4).join('、')}`:''}`})).join('\n')}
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
    if(high()&&!(S.study||{})[T]){setStatus('先给四个密词备一批线索，请局外人盲测…');await aiStudy(T)}
    setStatus(attempt?'上一版太难懂，换个思路重写…':deep()?`构思 ${nSets} 套线索方案…`:'构思线索…');
    const p=`${RULE}\n\n${STRAT}\n\n你是${TN[T]}的加密者。\n本队密词：${kwText(T)}\n本次密码：${c.join('-')}，依次为 ${c.map(k=>`${k}号「${w[k-1]}」`).join('、')} 写线索。\n本队历史线索（对手也能看到）：\n${histText(T,true)}\n${S.study?.[T]?'你的线索库（只有你知道；里面每一条都已经通过局外人盲测）：\n'+studyText(T)+'\n优先从线索库里选；也可以照同样的宽度新写，新写的会再做盲测。同一个密词的新旧线索之间不要有语义关联，合起来仍然圈不出密词。\n':''}${persona(S.seats[T][(rd-1)%S.seats[T].length])?'你的出题口味：'+castOf(S.seats[T][(rd-1)%S.seats[T].length]).c+'（在两条硬标准之内体现出来）。\n':''}对手过去截获你们的记录（他们是当着全桌讨论的，你都听到了；话里可能有真有假）：\n${oppRecord(T)}\n当前第${rd}轮；本队 拦截${S.tok[T].w} 失败${S.tok[T].b}；对手 拦截${S.tok[O].w} 失败${S.tok[O].b}。\n${riskNote(T,rd)}\n${feedback}\n格式：每条线索 2 到 8 个汉字；不得含有对应密词里的字；不得出现数字。\n思考步骤：①站在对手角度看每一列历史线索，他们会以为每个编号是什么？哪些列已经暴露，哪些列他们理解错了（参考对手猜错的编号和讨论里的说法）。②给每个目标密词从线索库里挑，或照同样的宽度新写，再看它和本列历史线索合起来会不会圈出密词；已暴露的列尤其要换到毫不相干的角度。③能设陷阱就设：借对手的误解，让线索把他们引到错误的编号，同时确认队友看四个真实密词时只会对到目标。④每条线索做三次检验：盲猜检验（单独这一句，局外人猜不猜得到密词）；队友检验（只看四个真实密词，另外三个代入是否都明显不成立）；对手检验（只看历史各列加这条线索，能否对上正确编号、能否猜出密词）。\n然后给出${deep()?` ${nSets} 套不同的完整方案（每套 3 条，按密码顺序）：第 1 套求稳，三条都从线索库里选；第 2 套至少一条用「话里有话」的写法；第 3 套至少一条带嫁祸陷阱，没有可利用的误会就再换一组角度${nSets>3?'；第 4 套最大胆，怎么让对手摸不着头脑怎么来':''}`:' 1 套方案（3 条，按密码顺序）'}。同一套里三条线索的写法和角度各不相同。\n只回复 JSON：{"oppView":["1号：对手以为是…","2号：…","3号：…","4号：…"],"sets":[{"clues":["","",""],"idea":"一句话说明每条为什么只有目标密词对得上","trick":"这套给对手设的陷阱，没有就留空"},{"clues":["","",""],"idea":"","trick":""},{"clues":["","",""],"idea":"","trick":""}]}`;
    let sets=[];
    for(let i=0;i<2&&!sets.length;i++){
      const t=await askText(p,deep()?'complex':'default'),o=parseObj(t);
      const raw=Array.isArray(o?.sets)?o.sets:[{clues:parseClues(t,o),idea:''}];
      if(Array.isArray(o?.oppView))oppView=o.oppView.map(String).join('；').slice(0,240);
      sets=raw.map(x=>({clues:validSet(x?.clues,T,c),idea:[x?.idea,x?.trick?'陷阱：'+x.trick:''].filter(Boolean).join('；').slice(0,200)})).filter(x=>x.clues).slice(0,nSets);
    }
    if(!sets.length)continue;
    if(!deep())return{clues:sets[0].clues,note:sets[0].idea||'—'};
    /* 线索库以外新写的线索，先请局外人盲猜一遍 */
    const lib=new Set(((S.study||{})[T]?.words||[]).flatMap(x=>x.pool||[])),fresh=[...new Set(sets.flatMap(x=>x.clues))].filter(x=>!lib.has(x)),bl={};
    if(fresh.length){setStatus('请局外人盲猜新写的线索…');try{const g=await aiBlind(fresh);fresh.forEach((x,i)=>{bl[x]=g[i]})}catch(e){if(e?.code==='rate_limited')throw e}}
    const hitsOf=x=>x.clues.filter((cl,j)=>blindHit(bl[cl],w[c[j]-1]));
    setStatus(oppSim?'让模拟队友和模拟对手试猜…':'让模拟队友试猜…');
    const same=g=>!!g&&g.code.join()===c.join(),part=g=>g?g.code.filter((n,i)=>n===c[i]).length:0;
    const sims=await Promise.all(sets.map(async x=>{
      const[tm,op]=await Promise.all([aiGuess(T,true,x.clues,'default',true).catch(()=>null),oppSim?aiGuess(T,false,x.clues).catch(()=>null):null]);
      const expo=op&&op.words?c.filter(k=>{const g=String(op.words[k-1]||''),r=w[k-1];return g&&(g.includes(r)||r.includes(g))}).length:0;
      const bh=hitsOf(x);
      return{...x,bh,tmNull:!tm,tm:same(tm),op:op?same(op):null,opPart:part(op),expo,unk:tm?tm.unk:0,score:-bh.length*1.6-(tm?tm.unk:0)*.8+(same(tm)?3:part(tm)*.5)-(same(op)?2:part(op)*.4)-expo*(high()?.9:.6)+(op&&!part(op)?.3:0)};
    }));
    const best=sims.concat(top||[]).reduce((a,b)=>b.score>a.score?b:a);top=best;
    if((best.tm&&best.unk<2&&!best.bh.length)||attempt===1||sims.every(x=>x.tmNull)){
      const sim=best.tmNull?'模拟未完成':`${best.bh.length?`盲测：${best.bh.join('、')} 被局外人猜中；`:fresh.length?'盲测通过；':''}模拟：队友${best.tm?'猜对':'猜错'}${best.unk?`，有 ${best.unk} 条偏冷门`:''}${best.op===null?'':`，对手${best.op?'也猜中了':`猜对 ${best.opPart}/3 位`}${best.expo?`，被猜出 ${best.expo} 个密词`:''}`}`;
      return{clues:best.clues,note:`${oppView?'对手视角：'+oppView+'｜':''}${best.idea||'—'}（${sim}）`};
    }
    const exposed=[...new Set(sims.flatMap(x=>x.bh))];
    feedback=(exposed.length?`上一轮这些线索单独拿给局外人就被猜出了密词，属于描述，不能再用：${exposed.join('、')}。换成宽得多的说法，或者直接用线索库里的。`:'')+(best.tm&&best.unk<2?'':'上一轮这些方案，普通中国玩家猜不对，或者有两条以上要靠冷门知识才懂，这次每条都要让队友一眼四选一：'+sims.map(x=>x.clues.join('、')).join('；'));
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
const TALK='这是朋友聚会的轻松游戏，大家坐一桌，你们的讨论对手全听得见，不用避讳，可以开玩笑、互相抬杠、调侃对手出的线索。不要复述别人说过的话，每次开口都要带来点新东西：一个新读法、一个疑点，或者一个大胆的反转（比如“这条会不会是故意演给我们看的？”）。像朋友聊天一样说话：口语、简洁，不超过120字，不用标题和列表符号，提到线索就直接说线索本身。最后单独一行写：提议：x,x,x（三个不同编号，按线索顺序）';

/* 全 AI 的一方拦截：两人讨论，过程显示在页面上 */
async function aiDebate(T){
  const O=OPP[T],g=group('intercept'),a=S.seats[O][g.idx[0]],b=S.seats[O][g.idx[1%g.idx.length]],c=S.cur,ctx=interceptCtx(T,O);c.talk=[];
  const say=async(who,alt,instr)=>{
    c.talk.push({who:who.n+'（AI）',team:O,i:S.seats[O].indexOf(who),ai:1,alt,text:'',p:1});const i=c.talk.length-1;render();
    const tr=c.talk.slice(0,i).map(m=>`${m.who}：${m.text}`).join('\n');
    const r=await sample(`${ctx}\n\n${tr?'讨论记录：\n'+tr+'\n\n':''}你是 ${who.n}。${persona(who)}${instr}\n${TALK}`,{cache:false,modelTier:deep()?'complex':'default',onText:streamTo(c,'talk',i)});
    if(S.cur!==c)throw new Error('stale');
    c.talk[i].text=String(r?.text??'').trim()||'（没说话）';delete c.talk[i].p;save();render();return c.talk[i].text;
  };
  if(!deep())return parseCode(await say(a,false,'说说你对每个编号历史线索的判断，以及本次三条线索各对应哪个编号。'),null)||randCode();
  setStatus(`${a.n} 先说想法…`);
  await say(a,false,'你先开口：说说你对每个编号历史线索主题的猜测，再说本次三条线索各对应哪个编号，有几成把握。');
  setStatus(`${b.n} 在回应…`);
  await say(b,true,`回应 ${a.n}：别只说同意。挑出你觉得最可疑的一条，给一个不一样的读法，或者指出 ${a.n} 推理里的漏洞；确实都同意的话，就补一条 ${a.n} 没想到的证据。`);
  setStatus(`${a.n} 拍板…`);
  const t=await say(a,false,`听完 ${b.n} 的意见，拍板最终答案，一两句说明为什么。`);
  return parseCode(t,null)||randCode();
}

/* 有真人参与的讨论：别人（真人或 AI）最近一次给出的提议 */
function suggest(step){
  const M=me(),l=((S.cur||{})[tkey(step)]||[]).filter(m=>m.text&&!m.p&&!(M&&!m.ai&&m.team===M.T&&m.i===M.i));if(!l.length)return null;
  const m=l[l.length-1],c=parseCode(m.text,null);return c?{code:c,who:m.who.replace('（AI）','')}:null}
/* 揭晓后，两队各一位 AI 说一句现场反应。提示里不含任何密词，所以不会说漏 */
async function aiBanter(){
  if(!isHost()||!sample||sampleState!=='ok'||S.step!=='reveal')return;
  const c=S.cur,T=S.turn,O=OPP[T],dg=group('decode');if(!c||c.react)return;
  const pk=(TT,pref)=>{const ss=S.seats[TT],i=pref.concat([...ss.keys()]).find(k=>ss[k]&&ss[k].ai);return i==null?null:{team:TT,i,s:ss[i]}};
  const A=pk(T,[dg.i,encI(T)]),B=pk(O,c.int?[group('intercept').i]:[]);if(!A&&!B)return;
  const role=(x,k)=>x?`角色${k}：${TN[x.team]}的 ${x.s.n}。${persona(x.s)||'性格随和。'}`:'';
  const p=`这是朋友聚会的猜词传讯桌游，刚揭晓了一次传讯的结果。请为下面的角色各写一句现场反应，像牌桌上的朋友：得意、懊恼、调侃对方、嘴硬都可以。\n${TN[T]}这次的三条线索：${c.clues.join('、')}；真实密码 ${c.code.join('-')}。\n${TN[T]}的队友猜 ${c.dec.join('-')}，${c.okDec?'读懂了':'猜错了，记一次失误'}。\n${c.int?`${TN[O]}拦截猜 ${c.int.join('-')}，${c.okInt?'截中了，记一次截获':'没截中'}。`:`${TN[O]}这次不能拦截，只能旁听。`}\n比分：${['R','B'].map(t=>`${TN[t]} 截获${S.tok[t].w} 失误${S.tok[t].b}`).join('；')}（先截获两次的赢，先失误两次的输）。\n${role(A,'甲')}\n${role(B,'乙')}\n要求：每句不超过 14 个字，口语，有性格，可以点名某条线索的原话来调侃；不要解释规则，不要猜测或说出任何密词。只回复 JSON：{${A?'"a":"甲的话"':''}${A&&B?',':''}${B?'"b":"乙的话"':''}}`;
  try{
    const o=parseObj(await askText(p,'default'))||{};if(S.cur!==c||S.step!=='reveal')return;
    const all=S.words.R.concat(S.words.B),ok=t=>{t=String(t||'').trim().replace(/^[“"]|[”"]$/g,'').slice(0,22);return t&&!all.some(x=>t.includes(x))?t:''};
    c.react=[[A,ok(o.a)],[B,ok(o.b)]].filter(([x,t])=>x&&t).map(([x,t])=>({team:x.team,i:x.i,who:x.s.n,text:t}));
    save();render();
  }catch(e){}
}
/* 组里的 AI 应要求发言，几个 AI 轮流说 */
async function aiSay(step,ask){
  const T=S.turn,g=group(step),c=S.cur,key=tkey(step);if(!g.ais.length||!sample||talkBusy()||S.step!==step)return;
  c[key]=c[key]||[];
  const mate=S.seats[g.team][g.ais[c[key].filter(m=>m.ai).length%g.ais.length]],hn=g.hs.map(i=>S.seats[g.team][i].n).join('、');
  const tr=c[key].map(m=>`${m.who}：${m.text}`).join('\n');
  c[key].push({who:mate.n+'（AI）',team:g.team,i:S.seats[g.team].indexOf(mate),ai:1,text:'',p:1});const i=c[key].length-1;
  save();render();
  try{
    const r=await sample(`${step==='decode'?decodeCtx(T):interceptCtx(T,g.team)}\n${ask||''}\n\n${tr?'讨论记录：\n'+tr+'\n\n':''}你是 ${mate.n}，正在和真人队友 ${hn} 商量。${persona(mate)}${tr?'回应队友最新说的话，可以反驳，也可以被说服。':'先给出你的分析。'}\n${TALK}`,{cache:false,modelTier:deep()?'complex':'default',onText:streamTo(c,key,i)});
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
