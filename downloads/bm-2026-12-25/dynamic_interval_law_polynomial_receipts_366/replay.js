"use strict";
let seed=366,rand=n=>Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n);
function assert(c,m){if(!c)throw Error(m)}
function ring(K){
 let pairs=[],idx=Array.from({length:K+1},()=>Array(K+1).fill(-1));
 for(let d=0;d<=K;d++)for(let a=0;a<=d;a++){idx[a][d-a]=pairs.length;pairs.push([a,d-a])}
 let m=pairs.length,zero=()=>Array(m).fill(0n),one=()=>{let v=zero();v[0]=1n;return v};
 let links=pairs.map(([a,b])=>pairs.map(([c,d],j)=>a+b+c+d<=K?[j,idx[a+c][b+d]]:null).filter(Boolean));
 let pred=[0,1].map(g=>pairs.map(([a,b])=>g?(a?idx[a-1][b]:-1):(b?idx[a][b-1]:-1)));
 let counts={mul:0,add:0};
 function mul(a,b){let z=zero();for(let i=0;i<m;i++)if(a[i]!==0n)for(const [j,k] of links[i])if(b[j]!==0n){z[k]+=a[i]*b[j];counts.mul++}return z}
 function add(a,b){counts.add+=m;return a.map((x,i)=>x+b[i])}
 function factor(g,w){let z=one();z[idx[g][1-g]]=w;return z}
 function inv(g,w){let z=one(),p=1n;for(let d=1;d<=K;d++){p*= -w;z[idx[g*d][(1-g)*d]]=p}return z}
 function insert(a,g,w){for(let i=m-1;i>0;i--){let p=pred[g][i];if(w!==0n&&p>=0&&a[p]!==0n){a[i]+=w*a[p];counts.mul++}}}
 function remove(a,g,w){for(let i=1;i<m;i++){let p=pred[g][i];if(w!==0n&&p>=0&&a[p]!==0n){a[i]-=w*a[p];counts.mul++}}}
 function accumulate(C,P,g,w){for(let i=1;i<m;i++){let p=pred[g][i];if(w!==0n&&p>=0&&P[p]!==0n){C[i]+=w*P[p];counts.mul++}}}
 const equal=(a,b)=>a.every((x,i)=>x===b[i]);
 return {K,pairs,idx,m,zero,one,counts,mul,add,factor,inv,insert,remove,accumulate,equal}
}
function events(rows){return rows.flatMap((r,id)=>[{id,x:r.l,start:true},{id,x:r.u,start:false}]).sort((a,b)=>a.x-b.x||Number(b.start)-Number(a.start)||a.id-b.id)}
function tree(R,rows){
 let es=events(rows),n=1;while(n<es.length)n*=2;
 let U={M:R.one(),C:R.zero(),T:R.one()},tr=Array(2*n).fill(U),pos=rows.map(()=>[]);
 function leaf(e){
  const {g,w}=rows[e.id],F=R.factor(g,w);
  if(e.start)return {M:F,C:R.zero(),T:F};
  let M=R.inv(g,w),C=M.map((x,i)=>(i===0?1n:0n)-x);
  return {M,C,T:R.one()}
 }
 function join(a,b){return {M:R.mul(a.M,b.M),C:R.add(a.C,R.mul(a.M,b.C)),T:R.mul(a.T,b.T)}}
 for(let i=0;i<es.length;i++){tr[n+i]=leaf(es[i]);pos[es[i].id].push(i)}
 for(let i=n-1;i;i--)tr[i]=join(tr[2*i],tr[2*i+1]);
 function update(id,g,w){rows[id].g=g;rows[id].w=w;let pending=new Set();
  for(let i of pos[id]){tr[n+i]=leaf(es[i]);pending.add((n+i)>>1)}
  while(pending.size){let next=new Set();for(let i of pending)if(i){tr[i]=join(tr[2*i],tr[2*i+1]);if(i>1)next.add(i>>1)}pending=next}
 }
 return {get root(){return tr[1]},update,es}
}
function sweep(R,rows,es){
 let P=R.one(),C=R.zero(),T=R.one();
 for(const e of es){let {g,w}=rows[e.id];if(e.start){R.insert(P,g,w);R.insert(T,g,w)}else{R.remove(P,g,w);R.accumulate(C,P,g,w)}}
 assert(R.equal(P,R.one()),"sweep closed");return {C,T}
}
function brute(R,rows){
 let T=R.one(),C=R.zero(),masks=0;
 function f(at,a,b,w,l,u){
  if(a+b){let j=R.idx[a][b];T[j]+=w;if(l<=u)C[j]+=w;masks++}
  if(a+b===R.K)return;
  for(let i=at;i<rows.length;i++){let r=rows[i];f(i+1,a+r.g,b+1-r.g,w*r.w,Math.max(l,r.l),Math.min(u,r.u))}
 }
 f(0,0,0,1n,-Infinity,Infinity);return {C,T,masks}
}
function make(n,span){return Array.from({length:n},()=>{let l=rand(span);return {l,u:l+rand(1+span/4|0),g:rand(2),w:BigInt(rand(10))}})}
function check(R,root,ref){assert(R.equal(root.M,R.one()),"tree closed");assert(R.equal(root.C,ref.C)&&R.equal(root.T,ref.T),"receipt comparison")}
let stats={families:0,updates:0,brute_masks:0,coefficient_checks:0,sweep_replays:0,group_changes:0,zero_weight_updates:0},full=typeof process!=="undefined"&&process.argv.includes("--full"),records=[];
for(let f=0;f<140;f++){
 let n=3+rand(10),K=1+rand(Math.min(5,n)),R=ring(K),rows=make(n,12),t=tree(R,rows),rec=full?{K,initial:rows.map(r=>({...r,w:String(r.w)})),steps:[]}:null;stats.families++;
 for(let s=0;s<=20;s++){
  let update=null;
  if(s){let id=rand(n),g=rand(2),w=BigInt(rand(13));stats.group_changes+=Number(g!==rows[id].g);stats.zero_weight_updates+=Number(w===0n);t.update(id,g,w);stats.updates++;update={id,g,w:String(w)}}
  let b=brute(R,rows),d=sweep(R,rows,t.es);check(R,t.root,b);check(R,t.root,d);
  stats.brute_masks+=b.masks;stats.coefficient_checks+=5*R.m;stats.sweep_replays++;
  if(full)rec.steps.push({update,C:t.root.C.map(String),T:t.root.T.map(String)})
 }
 if(full)records.push(rec)
}
let work=[],largeRecords=[];
for(let n of [128,1024,4096])for(let K of [2,4,6]){
 let rows=make(n,128),R=ring(K),t=tree(R,rows),build=R.counts.mul,treeProducts=0,sweepProducts=0,improved=0,maxTree=0,rec=full?{n,K,initial:rows.map(r=>({...r,w:String(r.w)})),steps:[]}:null;
 for(let s=0;s<12;s++){
  let id=rand(n),g=rand(2),w=BigInt(rand(13)),p=R.counts.mul;t.update(id,g,w);let u=R.counts.mul-p;p=R.counts.mul;
  let d=sweep(R,rows,t.es);let v=R.counts.mul-p;check(R,t.root,d);
  treeProducts+=u;sweepProducts+=v;improved+=Number(u<v);maxTree=Math.max(maxTree,u);if(full)rec.steps.push({id,g,w:String(w),tree_products:u,sweep_products:v,C:t.root.C.map(String),T:t.root.T.map(String)})
 }
 if(full)largeRecords.push(rec);
 work.push({n,K,updates:12,build_products:build,tree_update_products:treeProducts,fresh_sweep_products:sweepProducts,strictly_cheaper_updates:improved,max_tree_update_products:maxTree})
}
// Invalid unmatched/reversed endpoints can cancel M without producing a valid receipt.
let R=ring(2),F=R.factor(1,1n),I=R.inv(1,1n);
assert(R.equal(R.mul(I,F),R.one()),"reversed M");
let reverse=I.map((x,i)=>(i===0?1n:0n)-x);
assert(reverse[R.idx[2][0]]===-1n,"reversed negative coefficient");
console.log(JSON.stringify({scope:"Synthetic dynamic interval-law polynomial receipt; exact BigInt",stats,work,reversed_event_counterexample:reverse.map(String),...(full?{records,largeRecords}: {})}));
