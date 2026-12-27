"use strict";
const full=process.argv.includes("--full");
let rng=4572026;
function rand(n){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%n}
function pop(s){let n=0;for(;s;s&=s-1)n++;return n}
function ck(x,m){if(!x)throw Error(m)}
const INF=1e6;
function build(F){
 let N=1<<F.n,labels=F.labels.reduce((s,x,i)=>s|(x<<i),0);
 const mixed=S=>Boolean((S&labels)&&(S&~labels));
 let states=Array(N),cost=Array(N).fill(INF),minimal=[],dead=[];
 for(let S=1;S<N;S++){
  let moves=F.queries.map(q=>{
   if(S&~q.allow)return null;
   let v=[];
   for(let y=0;y<F.alphabet;y++){let T=0;for(let i=0;i<F.n;i++)if((S&(1<<i))&&(q.support[i]&(1<<y)))T|=1<<i;if(T)v.push(T)}
   return v;
  });
  let common=mixed(S)&&moves.every(v=>v===null||v.includes(S));
  states[S]={mixed:mixed(S),moves,common};
  if(common)dead.push(S)
 }
 for(let S of Array.from({length:N-1},(_,i)=>i+1).sort((a,b)=>pop(a)-pop(b)||a-b)){
  if(!mixed(S)){cost[S]=0;continue}
  for(let j=0;j<F.queries.length;j++){let v=states[S].moves[j];if(!v||v.includes(S))continue;let worst=Math.max(...v.map(t=>cost[t]));if(worst<INF)cost[S]=Math.min(cost[S],F.queries[j].cost+worst)}
  if(cost[S]===INF&&Array.from({length:F.n},(_,i)=>i).every(i=>!(S&(1<<i))||cost[S^(1<<i)]<INF))minimal.push(S)
 }
 return {states,cost,dead,minimal,labels};
}
function oracle(F){
 const mem=new Map();
 function win(S,budget){
  let key=S+","+budget;if(mem.has(key))return mem.get(key);
  let worlds=Array.from({length:F.n},(_,i)=>i).filter(i=>S&(1<<i));
  if(worlds.every(i=>F.labels[i]===F.labels[worlds[0]])){mem.set(key,true);return true}
  let yes=false;
  for(let q of F.queries)if(q.cost<=budget&&worlds.every(i=>q.allow&(1<<i))){
   let ok=true;
   for(let y=0;y<F.alphabet;y++){
    let T=worlds.filter(i=>q.support[i]&(1<<y)).reduce((a,i)=>a|(1<<i),0);
    if(T&&!win(T,budget-q.cost)){ok=false;break}
   }
   if(ok){yes=true;break}
  }
  mem.set(key,yes);return yes
 }
 return {win,mem}
}
function fixed(F,S,labels){
 if(!((S&labels)&&(S&~labels)))return 0;
 let best=INF;
 for(let m=1;m<(1<<F.queries.length);m++){
  let q=F.queries.filter((_,i)=>m&(1<<i));if(q.some(x=>S&~x.allow))continue;
  let c=q.reduce((a,x)=>a+x.cost,0);if(c>=best)continue;
  let ok=true;
  for(let i=0;i<F.n;i++)if(S&(1<<i))for(let j=i+1;j<F.n;j++)if((S&(1<<j))&&F.labels[i]!==F.labels[j]&&!q.some(x=>!(x.support[i]&x.support[j])))ok=false;
  if(ok)best=c
 }
 return best
}
const stats={systems:0,states:0,mixed:0,winning:0,losing:0,dead:0,minimalObstructions:0,submaskChecks:0,budgetChecks:0,oracleStates:0,certificateChecks:0,fixedComparisons:0,adaptiveStrict:0,adaptiveOnly:0,pairSufficiencyFailures:0,unrestrictedPairs:0};
const raw=[];
function nullify(v){return v===INF?null:v}
function test(F,label,checkAll=true){
 let M=build(F),{states,cost,dead,minimal,labels}=M,N=1<<F.n,O=oracle(F),maxCost=Math.max(1,...F.queries.map(q=>q.cost));
 stats.systems++;stats.states+=N-1;
 for(let S=1;S<N;S++){
  if(!states[S].mixed)continue;
  stats.mixed++;if(cost[S]===INF)stats.losing++;else stats.winning++;
  let d=false;for(let T=S;T;T=(T-1)&S){stats.submaskChecks++;if(states[T].common)d=true}
  ck(d===(cost[S]===INF),"dead subset equivalence");
  let witness=dead.find(T=>(T&S)===T);
  if(witness!==undefined)ck(pop(witness)>=2,"mixed witness");
  if(states[S].common){
   stats.dead++;let blocked=F.queries.filter(q=>S&~q.allow),B=0;
   for(let q of blocked){let v=S&~q.allow;B|=v&-v}
   if(!(B&labels)){let v=S&labels;B|=v&-v}
   if(!(B&~labels)){let v=S&~labels;B|=v&-v}
   ck(states[B].common,"small denial certificate");
   ck(pop(B)<=Math.max(2,blocked.length+1),"size bound");stats.certificateChecks++
  }
  if(checkAll){
   let B=cost[S]===INF?maxCost*(pop(S)-1):cost[S];
   ck(O.win(S,B)===(cost[S]!==INF),"budget feasible");stats.budgetChecks++;
   if(B>0){ck(!O.win(S,B-1),"minimal budget");stats.budgetChecks++}
  }
  let f=fixed(F,S,labels);stats.fixedComparisons++;ck(cost[S]<=f,"adaptive vs fixed");
  if(cost[S]<f){if(f===INF)stats.adaptiveOnly++;else stats.adaptiveStrict++}
  if(cost[S]===INF&&pop(S)>2){
   let good=true;for(let i=0;i<F.n;i++)if(S&(1<<i))for(let j=i+1;j<F.n;j++)if((S&(1<<j))&&F.labels[i]!==F.labels[j]&&cost[(1<<i)|(1<<j)]===INF)good=false;
   if(good)stats.pairSufficiencyFailures++
  }
 }
 for(let S of minimal){stats.minimalObstructions++;ck(states[S].common,"minimal self-loop");ck(pop(S)<=Math.max(2,F.queries.length+1),"minimal bound")}
 if(F.queries.every(q=>q.allow===N-1))for(let S of minimal){stats.unrestrictedPairs++;ck(pop(S)===2,"ungated minimal pair")}
 stats.oracleStates+=O.mem.size;
 let rec={label,F,allCost:nullify(cost[N-1]),allFixed:nullify(fixed(F,N-1,labels)),minimal,deadCount:dead.length};
 if(full)raw.push({...rec,cost:cost.slice(1).map(nullify),dead});
 return rec
}
const examples=[];
for(let m=1;m<=10;m++){
 let n=m+1,all=(1<<n)-1,labels=Array(n).fill(0);labels[n-1]=1;
 let queries=Array.from({length:m},(_,j)=>({allow:all^(1<<j),cost:1,support:labels.map(x=>1<<x)}));
 let F={n,labels,alphabet:2,queries};let M=build(F);ck(M.minimal.length===1&&M.minimal[0]===all,"sharp large minimal");
 // Independent direct common-outcome proof for all immediate deletions.
 for(let j=0;j<n;j++){let S=all^(1<<j);ck(M.cost[S]<INF,"proper subset wins")}
 if(m<=5)examples.push(test(F,"sharp obstruction "+m));
 else if(full)raw.push({label:"sharp obstruction "+m,F,minimal:[all]})
}
const sharp=[];
for(let m=2;m<=5;m++){
 for(let gated of [false,true]){
  let n=2*m,all=(1<<n)-1,labels=Array.from({length:n},(_,i)=>i%2);
  let queries=[{allow:all,cost:1,support:Array.from({length:n},(_,i)=>1<<Math.floor(i/2))}];
  for(let j=0;j<m;j++)queries.push({allow:gated?3<<(2*j):all,cost:1,support:Array.from({length:n},(_,i)=>Math.floor(i/2)===j?1<<(i%2):3)});
  let F={n,labels,alphabet:Math.max(m,2),queries},M=build(F);
  let a=nullify(M.cost[all]),f=nullify(fixed(F,all,M.labels));ck(a===2&&f===(gated?null:m+1),"address adaptive");
  sharp.push({m,gated,adaptive:a,fixed:f});
  if(full)raw.push({label:"address design",F,adaptive:a,fixed:f})
 }
}
for(let k=0;k<250;k++){
 let n=3+rand(5),alphabet=2+rand(2),all=(1<<n)-1,labels=Array.from({length:n},()=>rand(2));
 labels[0]=0;labels[n-1]=1;
 let queries=Array.from({length:1+rand(6)},()=>({allow:k%4===0?all:rand(4)===0?all:rand(all+1),cost:1+rand(3),support:Array.from({length:n},()=>1+rand((1<<alphabet)-1))}));
 test({n,alphabet,labels,queries},"fixture "+k)
}
console.log(JSON.stringify({run:457,scope:"finite hypothetical null/alternative response supports, monotone lawful gates, worst-case repeated independent support choices",stats,examples,sharp,...(full?{fixtures:raw}:{})}));
