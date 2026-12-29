const {fs,D,J,W,G,near}=require('./lib.js');const by={},gp={};
for(const tag of process.argv.slice(2)){const Q=J(`job_${tag.split('_')[0]}.json`);const A=[2,3,4].map(r=>J(`ans_${tag}_r${r}.json`));
  Q.forEach((x,i)=>{const key=x.p,b=by[key]=by[key]||{n:0,r:[0,0,0],w:0};b.n++;const gk=x.g+'|'+x.p,o=gp[gk]=gp[gk]||{hit:0,n:0,w:0,pos:0};
    A.forEach((a,q)=>{const c=a[i+1].code,t=x.codes[q+1];o.n++;o.pos+=c.filter((v,j)=>v===t[j]).length;if(c.join()===t.join()){b.r[q]++;o.hit++}});
    G[x.g].forEach((w,k)=>{if(near((A[2][i+1].words||[])[k],w)){b.w++;o.w++}})})}
Object.entries(by).forEach(([p,b])=>console.log(['设计一','设计二','随机搭配','选出的'][p],`局数 ${b.n} 被截 第2轮 ${b.r[0]} 第3轮 ${b.r[1]} 第4轮 ${b.r[2]} 合计 ${(100*(b.r[0]+b.r[1]+b.r[2])/3/b.n).toFixed(0)}%  猜出密词 ${(b.w/b.n).toFixed(1)}/4`));W('gp.json',gp);
