"use strict";
const full=process.argv.includes("--full");let seed=4582026;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function pop(s){let n=0;for(;s;s&=s-1)n++;return n}
function ck(x,m){if(!x)throw Error(m)}
const INF=1e6;
function view(F,S){
 let target=0;for(let i=0;i<F.n;i++)if(S&(1<<i))target|=1<<F.target[i];
 let moves=F.queries.map(q=>{
  if(S&~q.allow)return null;
  let z=[];for(let y=0;y<F.alphabet;y++){let T=0;for(let i=0;i<F.n;i++)if((S&(1<<i))&&(q.support[i]&(1<<y)))T|=1<<i;if(T)z.push([y,T])}
  return z
 });
 return {target,moves,key:JSON.stringify([target,moves.map(m=>m===null?null:m.map(p=>p[0]))])}
}
const counts={systems:0,states:0,candidateChecks:0,classes:0,naiveClasses:0,compressionSystems:0,naiveFalseSplitSystems:0,pairs:0,productVisits:0,orientedChecks:0,orientedVisits:0,deterministicPairs:0,transitionChecks:0,costChecks:0,budgetChecks:0,refinementRounds:0};
function compile(F){
 let N=1<<F.n,V=Array(N),K=Array(N),C=[],NID=Array(N),naive=new Map(),byView=new Map();
 for(let s=1;s<N;s++)V[s]=view(F,s);
 const order=Array.from({length:N-1},(_,i)=>i+1).sort((a,b)=>pop(a)-pop(b)||a-b);
 function row(s,id,ids){return V[s].moves.map(m=>m===null?null:m.map(([a,t])=>[a,t===s?id:ids[t]]))}
 for(let s of order){
  let v=V[s],cand=byView.get(v.key)||[],matched=[];
  for(let id of cand){counts.candidateChecks++;if(JSON.stringify(row(s,id,K))===C[id].rowKey)matched.push(id)}
  ck(matched.length<=1,"multiple candidate classes");
  if(matched.length)K[s]=matched[0];
  else {let id=C.length,R=row(s,id,K);K[s]=id;C.push({key:v.key,target:v.target,row:R,rowKey:JSON.stringify(R),rep:s});cand.push(id);byView.set(v.key,cand)}
  let nk=JSON.stringify([v.key,row(s,"SELF",NID)]);if(!naive.has(nk))naive.set(nk,naive.size);NID[s]=naive.get(nk)
 }
 return {V,K,C,NID,naiveCount:naive.size,order}
}
function bfs(F,S,T,V,orientation=-1){
 let Q=[[S,T,0]],seen=new Set([S+","+T]);let visits=0;
 for(let j=0;j<Q.length;j++){
  let [s,t,d]=Q[j];visits++;let a=V?V[s]:view(F,s),b=V?V[t]:view(F,t);
  if(a.key!==b.key)return [d,visits];
  for(let i=0;i<a.moves.length;i++){
   let l=a.moves[i],r=b.moves[i];if(l===null)continue;
   for(let k=0;k<l.length;k++){
    let ss=l[k][1],tt=r[k][1];
    if(orientation===0&&ss===s||orientation===1&&tt===t)continue;
    let key=ss+","+tt;if(!seen.has(key)){seen.add(key);Q.push([ss,tt,d+1])}
   }
  }
 }
 return [-1,visits]
}
function values(F,M){
 const {V,K,C,order}=M, N=V.length;
 let raw=Array(N).fill(INF),cv=Array(C.length).fill(INF);
 for(let s of order){
  if(pop(V[s].target)===1){raw[s]=0;continue}
  for(let j=0;j<F.queries.length;j++){
   let v=V[s].moves[j];if(!v||v.some(x=>x[1]===s))continue;
   let z=Math.max(...v.map(x=>raw[x[1]]));if(z<INF)raw[s]=Math.min(raw[s],F.queries[j].cost+z)
  }
 }
 for(let id=0;id<C.length;id++){
  let c=C[id];if(pop(c.target)===1){cv[id]=0;continue}
  for(let j=0;j<F.queries.length;j++){
   let v=c.row[j];if(!v||v.some(x=>x[1]===id))continue;
   ck(v.every(x=>x[1]<id),"nonself class order");
   let z=Math.max(...v.map(x=>cv[x[1]]));if(z<INF)cv[id]=Math.min(cv[id],F.queries[j].cost+z)
  }
 }
 for(let s of order){ck(raw[s]===cv[K[s]],"cost quotient");counts.costChecks++}
 return {raw,cv}
}
function directBudget(F,S,b,memo){
 let key=S+","+b;if(memo.has(key))return memo.get(key);
 let W=Array.from({length:F.n},(_,i)=>i).filter(i=>S&(1<<i)),yes=false;
 if(W.every(i=>F.target[i]===F.target[W[0]]))yes=true;
 else for(let q of F.queries)if(q.cost<=b&&W.every(i=>q.allow&(1<<i))){
  let okay=true;for(let y=0;y<F.alphabet;y++){
   let T=W.filter(i=>q.support[i]&(1<<y)).reduce((s,i)=>s|(1<<i),0);
   if(T&&!directBudget(F,T,b-q.cost,memo)){okay=false;break}
  }if(okay){yes=true;break}
 }
 memo.set(key,yes);return yes
}
let results=[],hist={},naiveFalse=0,maxDepth=0;
function test(F,label,checkBudget){
 const M=compile(F),{V,K,C,NID,naiveCount}=M,N=V.length;
 counts.systems++;counts.states+=N-1;counts.classes+=C.length;counts.naiveClasses+=naiveCount;
 if(C.length<N-1)counts.compressionSystems++;if(naiveCount>C.length)counts.naiveFalseSplitSystems++;
 function part(keys){let r=new Map();return keys.map((x,i)=>{if(!i)return -1;if(!r.has(x))r.set(x,r.size);return r.get(x)})}
 let P=part(Array.from({length:N},(_,s)=>s?V[s].key:null));
 for(;;){let Q=part(Array.from({length:N},(_,s)=>s?JSON.stringify([P[s],V[s].moves.map(m=>m===null?null:m.map(([y,t])=>[y,P[t]]))]):null));counts.refinementRounds++;if(Q.every((x,i)=>x===P[i]))break;P=Q}
 for(let s=1;s<N;s++){
  let row=V[s].moves.map(m=>m===null?null:m.map(([y,t])=>[y,K[t]]));
  ck(JSON.stringify(row)===C[K[s]].rowKey,"representative transition");counts.transitionChecks+=F.queries.length
 }
 let local={pairs:0,merges:0,falseSplits:0,maxDepth:0},pd=[];
 const deterministic=F.queries.every(q=>q.support.every(x=>pop(x)===1));
 for(let s=1;s<N;s++)for(let t=s+1;t<N;t++){
  let [d,visits]=bfs(F,s,t,V);counts.pairs++;local.pairs++;counts.productVisits+=visits;
  ck((K[s]===K[t])===(d===-1),"bottom-up vs product");
  ck((P[s]===P[t])===(d===-1),"refinement vs product");
  if(d===-1){local.merges++;if(NID[s]!==NID[t]){naiveFalse++;local.falseSplits++}}
  else {
   ck(NID[s]!==NID[t],"naive false merge");
   let [d0,v0]=bfs(F,s,t,V,0),[d1,v1]=bfs(F,s,t,V,1);
   counts.orientedChecks++;counts.orientedVisits+=v0+v1;
   let m=Math.min(d0<0?INF:d0,d1<0?INF:d1);ck(m===d,"one-sided depth");
   ck(d<=Math.max(pop(s),pop(t))-1,"depth bound");
   if(deterministic){ck(d<=Math.min(pop(s),pop(t))-1,"deterministic depth");counts.deterministicPairs++}
   local.maxDepth=Math.max(local.maxDepth,d);maxDepth=Math.max(maxDepth,d)
  }
  hist[d]=(hist[d]||0)+1;if(full)pd.push([s,t,d])
 }
 let vals=values(F,M);
 if(checkBudget){
  let memo=new Map(),cmax=Math.max(1,...F.queries.map(q=>q.cost));
  for(let s=1;s<N;s++){let c=vals.raw[s],b=c===INF?cmax*(pop(s)-1):c;
   ck(directBudget(F,s,b,memo)===(c!==INF),"budget feasible");counts.budgetChecks++;
   if(b>0){ck(!directBudget(F,s,b-1,memo),"budget optimum");counts.budgetChecks++}
  }
 }
 let rec={label,F,classes:C.length,naiveCount,states:N-1,local};if(full)results.push({...rec,receipts:K.slice(1),cost:vals.raw.slice(1).map(x=>x===INF?null:x),pairDistances:pd});return rec
}
const examples=[test({n:2,alphabet:2,target:[0,0],queries:[{allow:3,cost:1,support:[3,1]}]},"self-loop vs smaller equivalent state",true)];
ck(examples[0].classes===2&&examples[0].naiveCount===3,"naive loop marker counterexample");
for(let k=0;k<190;k++){
 let n=3+rand(5),all=(1<<n)-1,alphabet=2+rand(2),target=Array.from({length:n},()=>rand(3));
 let queries=Array.from({length:1+rand(5)},()=>({allow:rand(4)===0?all:1+rand(all),cost:1+rand(3),support:Array.from({length:n},()=>k%5===0?1<<rand(alphabet):1+rand((1<<alphabet)-1))}));
 test({n,alphabet,target,queries},"fixture "+k,k<100)
}
const sharp=[];
for(let m=1;m<=12;m++){
 let n=m+1,a=0,b=1,all=(1<<n)-1,S=1,T=all^1;
 let F={n,alphabet:2,target:Array(n).fill(0),queries:[]};
 for(let j=2;j<n;j++)F.queries.push({allow:all,cost:1,support:Array.from({length:n},(_,i)=>i===j?1:3)});
 F.queries.push({allow:1<<b,cost:1,support:Array(n).fill(1)});
 let [d,visits]=bfs(F,S,T,null),[d0]=bfs(F,S,T,null,0),[d1]=bfs(F,S,T,null,1);
 ck(d===m-1&&d1===d&&d0===(m===1?0:-1),"sharp one-sided depth");
 sharp.push({m,small:1,large:m,depth:d,visits});
 if(full)results.push({label:"sharp asymmetric depth "+m,F,S,T,depth:d,visits})
}
console.log(JSON.stringify({run:458,scope:"fixed finite set-valued response supports, monotone admissibility, target support and stable continuation; not security or observational physics",counts,hist,naiveFalse,maxDepth,examples,sharp,...(full?{fixtures:results}:{})}));
