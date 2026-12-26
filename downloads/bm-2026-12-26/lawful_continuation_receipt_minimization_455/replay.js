"use strict";
const full=process.argv.includes("--full");
let rng=4552026;
function rand(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}
function pop(s){let n=0;for(;s;s&=s-1)n++;return n}
function check(x,msg){if(!x)throw Error(msg)}
function view(F,S){
 const val=F.target.filter((_,i)=>S&(1<<i)),lo=Math.min(...val),hi=Math.max(...val);
 let terminal=F.mode==="range"?[lo,hi]:Number(hi-lo<=2*F.tol);
 let moves=F.queries.map(q=>{
  if(S&~q.allow)return null;
  let z={};
  for(let i=0;i<F.n;i++)if(S&(1<<i)){let k=q.value[i];z[k]=(z[k]||0)|(1<<i)}
  return Object.entries(z).map(([v,t])=>[Number(v),t]);
 });
 return {terminal,moves,key:JSON.stringify([terminal,moves.map(m=>m===null?null:m.map(x=>x[0]))])};
}
function model(F){
 let N=1<<F.n,V=Array(N),K=Array(N),intern=new Map(),stateSig=Array(N);
 for(let s=1;s<N;s++)V[s]=view(F,s);
 // cardinality order means each informative successor is already compiled.
 for(let s of Array.from({length:N-1},(_,i)=>i+1).sort((a,b)=>pop(a)-pop(b)||a-b)){
  const v=V[s];
  let sig=JSON.stringify([v.key,v.moves.map(m=>m===null?null:m.length===1?"SELF":m.map(([a,t])=>[a,K[t]]))]);
  if(!intern.has(sig))intern.set(sig,intern.size);
  K[s]=intern.get(sig);stateSig[s]=sig;
 }
 return {V,K,classes:intern.size,stateSig};
}
// independent forward synchronous product search, shortest distinguishing transcript.
function bfs(F,S,T){
 const queue=[[S,T,0]],seen=new Set([S+","+T]);let expanded=0;
 for(let j=0;j<queue.length;j++){
  let [s,t,d]=queue[j];expanded++;
  // direct scanning, no compiled signatures or precomputed transition states.
  let output=x=>{
   let low=Infinity,high=-Infinity;
   for(let i=0;i<F.n;i++)if(x&(1<<i)){low=Math.min(low,F.target[i]);high=Math.max(high,F.target[i])}
   return F.mode==="range"?low+","+high:String(high-low<=2*F.tol)
  };
  if(output(s)!==output(t))return [d,expanded];
  for(const q of F.queries){
   let legal=x=>{for(let i=0;i<F.n;i++)if((x&(1<<i))&&!(q.allow&(1<<i)))return false;return true};
   let a=legal(s),b=legal(t);if(a!==b)return [d,expanded];if(!a)continue;
   let z=new Map();
   for(let v=0;v<=2;v++){
    let ss=0,tt=0;
    for(let i=0;i<F.n;i++)if(q.value[i]===v){if(s&(1<<i))ss|=1<<i;if(t&(1<<i))tt|=1<<i}
    if(Boolean(ss)!==Boolean(tt))return [d,expanded];
    if(ss&&tt)z.set(v,[ss,tt])
   }
   for(let [ss,tt] of z.values()){let key=ss+","+tt;if(!seen.has(key)){seen.add(key);queue.push([ss,tt,d+1])}}
  }
 }
 return [-1,expanded]
}
let counter={systems:0,states:0,pairs:0,productVisits:0,mergedPairs:0,oneShotFalseMerge:0,transitionChecks:0,strictCompressionSystems:0,refinementRounds:0};
let histogram={},raw=[],maxDepth=-1;
function test(F,label){
 let M=model(F),{V,K,classes}=M,N=1<<F.n;
 counter.systems++;counter.states+=N-1;if(classes<N-1)counter.strictCompressionSystems++;
 // Independent iterative Moore partition refinement on explicit transition rows.
 function part(keys){let m=new Map();return keys.map((k,i)=>{if(i===0)return -1;if(!m.has(k))m.set(k,m.size);return m.get(k)})}
 let P=part(Array.from({length:N},(_,s)=>s?V[s].key:null)),rounds=0;
 for(;;){
  let Q=part(Array.from({length:N},(_,s)=>s?JSON.stringify([P[s],V[s].moves.map(m=>m===null?null:m.map(([a,t])=>[a,P[t]]))]):null));
  rounds++;if(Q.every((x,i)=>x===P[i]))break;
  P=Q;check(rounds<N,"refinement termination")
 }
 counter.refinementRounds+=rounds;
 let rep=new Map();for(let s=1;s<N;s++){
  let signature=JSON.stringify([V[s].key,V[s].moves.map(m=>m===null?null:m.map(([a,t])=>[a,K[t]]))]);
  if(rep.has(K[s]))check(rep.get(K[s])===signature,"code transition closure");else rep.set(K[s],signature);
  counter.transitionChecks+=F.queries.length;
 }
 check(rep.size===classes,"code size");
 let pd=[],local={merged:0,staticFailures:0,maxDepth:0};
 for(let s=1;s<N;s++)for(let t=s+1;t<N;t++){
  let [d,visits]=bfs(F,s,t);counter.pairs++;counter.productVisits+=visits;
  check((K[s]===K[t])===(d===-1),"compiled quotient");
  check((P[s]===P[t])===(d===-1),"partition refinement");
  if(d>=0){check(d<=Math.min(pop(s),pop(t))-1,"depth bound");maxDepth=Math.max(d,maxDepth);local.maxDepth=Math.max(local.maxDepth,d)}
  else{counter.mergedPairs++;local.merged++}
  if(d>0&&V[s].key===V[t].key){counter.oneShotFalseMerge++;local.staticFailures++}
  histogram[d]=(histogram[d]||0)+1;if(full)pd.push([s,t,d]);
 }
 const info={label,F,states:N-1,classes,codeBits:Math.ceil(Math.log2(classes)),rounds,local};
 if(full)raw.push({...info,receipts:K.slice(1),pairDistances:pd});
 return info
}
const clone={n:3,target:[2,2,2],mode:"range",tol:0,queries:[{allow:7,value:[0,0,0]}]};
const noMerge={n:5,target:[0,0,0,0,0],mode:"tolerance",tol:0,queries:Array.from({length:5},(_,i)=>({allow:31,value:Array.from({length:5},(_,j)=>Number(i===j))}))};
const examples=[test(clone,"duplicate worlds"),test(noMerge,"all subset receipts distinct")];
check(examples[0].classes===1,"compression");check(examples[1].classes===31,"full code");
for(let k=0;k<220;k++){
 let n=3+rand(5),m=1+rand(7),queries=[];
 for(let j=0;j<m;j++)queries.push({allow:rand(4)===0?(1<<n)-1:1+rand((1<<n)-1),value:Array.from({length:n},()=>rand(3))});
 test({n,queries,target:Array.from({length:n},()=>rand(5)),mode:k%2?"range":"tolerance",tol:rand(3)},"fixture "+k)
}
const sharp=[];
for(let m=1;m<=13;m++){
 let n=m+1,s=(1<<m)-1,t=(s&~(1<<(m-1)))|(1<<m),all=(1<<n)-1;
 let F={n,target:Array(n).fill(0),mode:"tolerance",tol:0,queries:[]};
 for(let j=0;j<m-1;j++)F.queries.push({allow:all,value:Array.from({length:n},(_,i)=>Number(i===j))});
 F.queries.push({allow:1<<(m-1),value:Array(n).fill(0)});
 let [d,visits]=bfs(F,s,t);check(d===m-1,"sharp depth");
 if(m>1)check(view(F,s).key===view(F,t).key,"shared static view");
 sharp.push({m,s,t,depth:d,visits});
 if(full)raw.push({label:"sharp depth "+m,F,s,t,depth:d,visits})
}
console.log(JSON.stringify({run:455,scope:"finite static lawful acquisition and deterministic continuation; no security or physical inference",counter,histogram,maxDepth,examples,sharp,...(full?{fixtures:raw}:{})}));
