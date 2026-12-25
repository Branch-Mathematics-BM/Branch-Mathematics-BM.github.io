"use strict";
let seed=367,rand=n=>Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n);
const assert=(c,m)=>{if(!c)throw Error(m)};
const dot=(a,b,q)=>a.reduce((s,x,i)=>(s+x*b[i])%q,0);
const bits=(s,n)=>Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1);
const values=(d,q)=>Array.from({length:q**d},(_,i)=>Array.from({length:d},(_,j)=>Math.floor(i/q**j)%q));
function rank(A,d,q){
 A=A.map(a=>a.slice());let r=0;
 for(let j=0;j<d&&r<A.length;j++){let p=A.findIndex((a,i)=>i>=r&&a[j]);if(p<0)continue;
  [A[r],A[p]]=[A[p],A[r]];let inv=1;while((inv*A[r][j])%q!==1)inv++;
  for(let k=j;k<d;k++)A[r][k]=A[r][k]*inv%q;
  for(let i=r+1;i<A.length;i++){let c=A[i][j];for(let k=j;k<d;k++)A[i][k]=(A[i][k]-c*A[r][k]+q*q)%q}r++;
 }return r
}
function supports(G,L,d,q){let M=new Map(),directions=0;for(const v of values(d,q)){if(!L.some(l=>dot(l,v,q)))continue;
 if(v.find(x=>x)!==1)continue;directions++;
 let m=0;G.forEach((a,i)=>{if(dot(a,v,q))m|=1<<i});M.set(m,v)
 }let masks=[...M.keys()].sort((a,b)=>a-b),minimal=masks.filter(m=>!masks.some(s=>s!==m&&(s&m)===s));return {M,masks,minimal,directions}
}
function frontier(S,w,v,E){
 const z=E+1,INF=1e9;let a=Array(z*z).fill(INF);a[0]=0;
 for(const i of S){
  let b=Array(z*z).fill(INF);
  for(let p=0;p<=E;p++)for(let q=0;q<=E;q++){let x=a[p*z+q];if(x===INF)continue;
   b[p*z+q]=Math.min(b[p*z+q],x+v[i]);
   if(p+w[i]<=E)b[(p+w[i])*z+q]=Math.min(b[(p+w[i])*z+q],x);
   if(q+w[i]<=E)b[p*z+q+w[i]]=Math.min(b[p*z+q+w[i]],x)
  }a=b
 }return a
}
function dp(S,w,v,E){return Math.min(...frontier(S,w,v,E))}
function merge(a,b,E){const z=E+1,INF=1e9,c=Array(z*z).fill(INF);for(let i=0;i<a.length;i++)if(a[i]<INF)for(let j=0;j<b.length;j++)if(b[j]<INF){let p=Math.floor(i/z)+Math.floor(j/z),q=i%z+j%z;if(p<=E&&q<=E)c[p*z+q]=Math.min(c[p*z+q],a[i]+b[j])}return c}
function brute(S,w,v,E){
 let best=1e9,nodes=0;
 function f(j,a,b,c){if(a>E||b>E)return;nodes++;if(j===S.length){best=Math.min(best,c);return}let i=S[j];f(j+1,a+w[i],b,c);f(j+1,a,b+w[i],c);f(j+1,a,b,c+v[i])}
 f(0,0,0,0);return {best,nodes}
}
function pooled(S,w,v,E){let best=1e9;for(let e=0;e<2**S.length;e++){let a=0,b=0;S.forEach((i,j)=>{if(e>>j&1)a+=v[i];else b+=w[i]});if(b<=2*E)best=Math.min(best,a)}return best}
function direct(G,L,q,d,w,v,E,D){
 let n=G.length,worlds=values(d,q).map(x=>({word:G.map(a=>dot(a,x,q)),target:L.map(a=>dot(a,x,q)).join(",")})),obs=values(n,q+1),ambiguous=0,unique=0,invalid=0;
 for(const y of obs){let er=y.reduce((c,z,i)=>c+(z===q?v[i]:0),0);if(er>D)continue;
  let targets=new Set();for(const x of worlds){let err=y.reduce((c,z,i)=>c+(z!==q&&z!==x.word[i]?w[i]:0),0);if(err<=E)targets.add(x.target)}
  if(targets.size>1)ambiguous++;else if(targets.size===1)unique++;else invalid++
 }return {ambiguous,unique,invalid}
}
let stats={families:0,projective_directions:0,distinct_supports:0,minimal_supports:0,rank_masks:0,dp_support_checks:0,ternary_assignment_nodes:0,global_contracts:0,pooled_false_ambiguities:0,unit_checks:0,merge_cells:0,merge_contracts:0,direct_contracts:0,direct_observations:0},example=null,full=typeof process!=="undefined"&&process.argv.includes("--full"),records=[];
for(let t=0;t<420;t++){
 let q=t%2?3:2,d=1+rand(4),n=3+rand(6),G=Array.from({length:n},()=>values(d,q)[rand(q**d)]),L=Array.from({length:1+rand(2)},()=>values(d,q)[rand(q**d)]);
 if(!L.some(l=>l.some(Boolean)))L[0][0]=1;
 let w=Array.from({length:n},()=>1+rand(7)),v=Array.from({length:n},()=>1+rand(7)),{M,masks,minimal,directions}=supports(G,L,d,q);
 stats.families++;stats.projective_directions+=directions;stats.distinct_supports+=masks.length;stats.minimal_supports+=minimal.length;
 for(let S=0;S<2**n;S++){let kept=G.filter((_,i)=>!(S>>i&1)),bad=rank(kept,d,q)!==rank([...kept,...L],d,q);assert(bad===minimal.some(m=>(m&S)===m),"rank witness");stats.rank_masks++}
 let rec={q,d,n,G,L,w,v,masks,minimal,contracts:[]};
 for(let E=0;E<=10;E+=2){
  let min=1e9,all=1e9,pool=1e9,table=[];
  for(const m of masks){let S=bits(m,n),c=dp(S,w,v,E),b=brute(S,w,v,E);assert(c===b.best,"packing DP");stats.dp_support_checks++;stats.ternary_assignment_nodes+=b.nodes;all=Math.min(all,c);
   if(minimal.includes(m)){min=Math.min(min,c);pool=Math.min(pool,pooled(S,w,v,E));table.push({mask:m,min_erasure:c})}
  }
  assert(min===all&&pool<=min,"antichain");
  for(let D=0;D<=10;D+=2){stats.global_contracts++;if(pool<=D&&min>D){stats.pooled_false_ambiguities++;if(!example)example={q,d,n,G,L,w,v,E,D,min_erasure:min,pooled_min_erasure:pool,minimal}}}
  let S=bits(minimal[0],n),F=frontier(S,w,v,E),H=merge(frontier(S.filter((_,i)=>i%2===0),w,v,E),frontier(S.filter((_,i)=>i%2===1),w,v,E),E);
  assert(F.every((x,i)=>x===H[i]),"frontier graft");stats.merge_cells+=F.length;stats.merge_contracts++;
  let ones=Array(n).fill(1),unit=Math.min(...minimal.map(m=>dp(bits(m,n),ones,ones,E))),md=Math.min(...minimal.map(m=>bits(m,n).length));assert(unit===Math.max(0,md-2*E),"unit rule");stats.unit_checks++;
  rec.contracts.push({E,min_erasure:min,pooled_min_erasure:pool,table})
 }
 if(full)records.push(rec)
}
let directCases=[];
for(let t=0;t<96;t++){
 let q=t%2?3:2,d=1+rand(3),n=2+rand(4),G=Array.from({length:n},()=>values(d,q)[rand(q**d)]),L=[values(d,q)[1+rand(q**d-1)]],w=Array.from({length:n},()=>1+rand(5)),v=Array.from({length:n},()=>1+rand(5)),E=rand(7),D=rand(7),{minimal}=supports(G,L,d,q);
 let cert=Math.min(...minimal.map(m=>dp(bits(m,n),w,v,E))),r=direct(G,L,q,d,w,v,E,D);
 assert((cert<=D)===(r.ambiguous>0),"direct received words");
 stats.direct_contracts++;stats.direct_observations+=r.ambiguous+r.unique+r.invalid;
 if(full)directCases.push({q,d,n,G,L,w,v,E,D,cert,...r})
}
let explicit={weights:[3,3,3],E:5,D:0,exact_min_erasure:dp([0,1,2],[3,3,3],[1,1,1],5),pooled_min_erasure:pooled([0,1,2],[3,3,3],[1,1,1],5)};
assert(explicit.exact_min_erasure===1&&explicit.pooled_min_erasure===0,"weighted repetition counterexample");
let local=direct([[1],[1]],[[1]],2,1,[1,1],[1,1],1,0);assert(local.ambiguous===2&&local.unique===2,"global vs local");
console.log(JSON.stringify({scope:"Synthetic finite-field target-specific weighted mixed-error recovery",stats,example,explicit,local,...(full?{records,directCases}: {})}));
