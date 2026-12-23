// Run 289: exact weighted correction, full optimum-support family and per-record receipts.
const assert=(x,m)=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const unit=(d,i)=>Array.from({length:d},(_,j)=>+(j===i));
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
function constraints(rows,d,T,mask){
 let a=[];for(let i=0;i<d;i++){a.push([...unit(d,i),2]);a.push([...unit(d,i).map(x=>-x),2]);}
 for(let i=0;i<rows.length;i++)if(mask>>i&1)for(let j=i+1;j<rows.length;j++)if((mask>>j&1)&&rows[i].g===rows[j].g){
  let x=rows[i],y=rows[j],v=x.v.map((v,k)=>v-y.v[k]),b=x.y-y.y;
  a.push([...v,b+T]);a.push([...v.map(x=>-x),-b+T]);
 }return a
}
function fm(rows,d,T,mask){
 let a=constraints(rows,d,T,mask);
 for(let k=0;k<d;k++){
  let pos=a.filter(r=>r[0]>0),neg=a.filter(r=>r[0]<0),out=a.filter(r=>r[0]===0).map(r=>r.slice(1));
  for(let p of pos)for(let n of neg)out.push(p.slice(1).map((v,i)=>v*(-n[0])+n[i+1]*p[0]));
  let M=new Map();for(let r of out){
   if(r.slice(0,-1).every(x=>x===0)){if(r[r.length-1]<0)return false;continue}
   let g=r.reduce((s,v)=>gcd(s,v),0)||1;r=r.map(x=>x/g);M.set(String(r),r);
  }a=[...M.values()];
 }return true
}
function vertices(rows,d,T){
 let a=constraints(rows,d,T,(1<<rows.length)-1),map=new Map();
 function add(num,den){
  if(!den)return;if(den<0){den=-den;num=num.map(x=>-x)}
  if(num.some(x=>Math.abs(x)>2*den))return;
  let g=[...num,den].reduce((s,v)=>gcd(s,v),0)||1;num=num.map(x=>x/g);den/=g;map.set([...num,den].join(","),{num,den});
 }
 if(d===1){for(let r of a)add([r[1]],r[0]);}
 else for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
  let [x,y,c]=a[i],[u,v,w]=a[j],den=x*v-y*u;add([c*v-y*w,x*w-c*u],den);
 }
 return [...map.values()]
}
function options(rows,point,T){
 let groups=new Map();for(let i=0;i<rows.length;i++){
  let r=rows[i],v=r.y*point.den-dot(r.v,point.num);
  if(!groups.has(r.g))groups.set(r.g,[]);groups.get(r.g).push({v,w:r.w,i});
 }
 let results=[];
 for(let a of groups.values()){
  a.sort((x,y)=>x.v-y.v);
  let best=-1,opts=[],right=0,score=0,mask=0;
  for(let l=0;l<a.length;){
   while(right<a.length&&a[right].v-a[l].v<=T*point.den){score+=a[right].w;mask|=1<<a[right].i;right++}
   if(score>best){best=score;opts=[mask]}else if(score===best)opts.push(mask);
   let x=a[l].v;do{score-=a[l].w;mask&=~(1<<a[l].i);l++;}while(l<a.length&&a[l].v===x);
  }
  let union=0,inter=(1<<rows.length)-1;for(let m of opts){union|=m;inter&=m}
  results.push({best,opts,union,inter});
 }return results
}
let stats={contracts:0,vertices:0,subsetChecks:0,optimalMaskChecks:0,ambiguousContracts:0,forcedDeletionContracts:0,forcedKeepContracts:0,localIndependentSlopeUnderstatesCost:0,pooledMarginalsLoseJointFamily:0,branchOracleCalls:0,branchFeasibilitySolves:0,branchStates:0,firstAmbiguity:null,firstLocalSlopeError:null,firstJointLoss:null};
function run(rows,d,T){
 stats.contracts++;let n=rows.length,all=(1<<n)-1,total=rows.reduce((s,r)=>s+r.w,0),points=vertices(rows,d,T);
 let best=-1,family=new Set(),possible=0,forced=all,groupScores=new Map();stats.vertices+=points.length;
 for(let p of points){
  let os=options(rows,p,T),v=os.reduce((s,x)=>s+x.best,0);
  let groups=[...new Set(rows.map(r=>r.g))];
  for(let i=0;i<os.length;i++)groupScores.set(groups[i],Math.max(groupScores.get(groups[i])||0,os[i].best));
  if(v<best)continue;
  let u=os.reduce((s,x)=>s|x.union,0),f=os.reduce((s,x)=>s|x.inter,0),masks=[0];
  for(let o of os)masks=masks.flatMap(m=>o.opts.map(x=>m|x));
  if(v>best){best=v;family=new Set(masks);possible=u;forced=f}
  else{for(let m of masks)family.add(m);possible|=u;forced&=f}
 }
 let b=-1,truth=new Set(),cache=new Map(),weights=Array(1<<n).fill(0);
 for(let m=1;m<=all;m++){let bit=m&-m,i=31-Math.clz32(bit);weights[m]=weights[m^bit]+rows[i].w;}
 for(let m=0;m<=all;m++){
  let ok=fm(rows,d,T,m);cache.set(m,ok);stats.subsetChecks++;
  if(ok){if(weights[m]>b){b=weights[m];truth=new Set([m])}else if(weights[m]===b)truth.add(m)}
 }
 assert(b===best&&truth.size===family.size&&[...truth].every(m=>family.has(m)),"full optimum family");
 stats.optimalMaskChecks+=truth.size;
 let u=0,f=all;for(let m of truth){u|=m;f&=m}
 assert(u===possible&&f===forced,"fault marginals");
 if(u!==f){stats.ambiguousContracts++;if(!stats.firstAmbiguity)stats.firstAmbiguity={rows,d,T,best,cost:total-best,family:[...truth].sort((a,b)=>a-b),possibleKeep:u,forcedKeep:f};}
 if(u!==all)stats.forcedDeletionContracts++;if(f!==0)stats.forcedKeepContracts++;
 if([...groupScores.values()].reduce((s,x)=>s+x,0)>best){stats.localIndependentSlopeUnderstatesCost++;if(!stats.firstLocalSlopeError)stats.firstLocalSlopeError={rows,d,T,cost:total-best,independent:total-[...groupScores.values()].reduce((s,x)=>s+x,0)}}
 let varied=u^f;
 if(2**pop(varied)>truth.size){stats.pooledMarginalsLoseJointFamily++;if(!stats.firstJointLoss)stats.firstJointLoss={rows,d,T,possibleKeep:u,forcedKeep:f,actualFamilies:[...truth].sort((a,b)=>a-b)};}
 // Conflict-directed exact branch with positive costs. Find irreducible raw cores by deletion.
 let incumbent=0,visited=new Set(),found=new Set();let g=new Set(rows.map(r=>r.g)).size,H=Math.min(d+g+1,2*d+2);
 let branchCache=new Map();
 function oracle(m){stats.branchOracleCalls++;if(!branchCache.has(m)){let ok=fm(rows,d,T,m);assert(ok===cache.get(m),"independent oracle");branchCache.set(m,ok);stats.branchFeasibilitySolves++;}return branchCache.get(m)}
 function branch(m){
  if(visited.has(m)||weights[m]<incumbent)return;visited.add(m);stats.branchStates++;
  if(oracle(m)){if(weights[m]>incumbent){incumbent=weights[m];found=new Set([m])}else if(weights[m]===incumbent)found.add(m);return;}
  let core=m;
  for(let i=0;i<n;i++)if((core>>i&1)&&!oracle(core^(1<<i)))core^=1<<i;
  assert(pop(core)<=H&&core!==0,"raw core width");
  let children=[];for(let i=0;i<n;i++)if(core>>i&1)children.push(m^(1<<i));
  children.sort((a,b)=>weights[b]-weights[a]);for(let q of children)branch(q)
 }
 branch(all);
 assert(incumbent===best&&found.size===truth.size&&[...truth].every(m=>found.has(m)),"branch optimum family");
}
let seed=289;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
run([{g:0,v:[0],y:0,w:1},{g:0,v:[0],y:2,w:1}],1,0);
run([{g:0,v:[0],y:0,w:2},{g:0,v:[0],y:3,w:1},{g:1,v:[0],y:0,w:1},{g:1,v:[1],y:1,w:1},{g:2,v:[0],y:0,w:1},{g:2,v:[1],y:-1,w:1}],1,0);
for(let d of [1,2])for(let q=0;q<150;q++){
 let n=4+rand(6),g=1+rand(Math.min(n,4)),T=rand(4);
 let rows=Array.from({length:n},(_,i)=>({g:i<g?i:rand(g),v:Array.from({length:d},()=>rand(5)-2),y:rand(11)-5,w:1+rand(4)}));
 run(rows,d,T)
}
console.log(JSON.stringify(stats,null,2));
