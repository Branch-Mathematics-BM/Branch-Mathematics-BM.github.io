// Run 302: exact two nested threshold alert costs and reachable states.
const I=Infinity,assert=(v,m)=>{if(!v)throw Error(m)};
const S={durationPairs:0,reachableStates:0,cartesianStates:0,stateDistinguishingChecks:0,fixtures:0,contracts:0,rawAssignments:0,jointCostChecks:0,budgetChecks:0,transferEntryChecks:0,independentPairFalseFeasible:0,examples:[]};
function step(a,b,c,k,l){
 return [a===k?k:c===0?a+1:0,b===l?l:c<2?b+1:0];
}
function build(k,l){
 let Q=[];
 for(let a=0;a<=k;a++)for(let b=0;b<=l;b++)
  if((a<k&&b<l&&a<=b)||(a===k&&b<l&&k<l)||(a<k&&b===l)||(a===k&&b===l))Q.push([a,b]);
 let idx=new Map(Q.map((v,i)=>[v.join(","),i]));
 let T=Q.map(([a,b])=>[0,1,2].map(c=>idx.get(step(a,b,c,k,l).join(","))));
 assert(T.every(x=>x.every(i=>i!==undefined)),"closure");
 let flags=Q.map(([a,b])=>2*(a===k)+(b===l));
 return {Q,T,flags,start:idx.get("0,0"),k,l};
}
function validate(k,l){
 let X=build(k,l),{Q,T,start,flags}=X,seen=new Set([start]),q=[start];
 for(let p=0;p<q.length;p++)for(let j of T[q[p]])if(!seen.has(j)){seen.add(j);q.push(j)}
 let count=k+1+(k<l?l:0);for(let b=0;b<l;b++)count+=Math.min(k,b+1);
 assert(seen.size===count&&Q.length===count,"state formula");
 S.durationPairs++;S.reachableStates+=count;S.cartesianStates+=(k+1)*(l+1);
 for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
  let [a,b]=Q[i],[c,d]=Q[j],u=i,v=j;
  if(flags[u]===flags[v]){
   let sym=a!==c?0:1,rep=a!==c?k-Math.max(a,c):l-Math.max(b,d);
   while(rep--){u=T[u][sym];v=T[v][sym]}
  }
  assert(flags[u]!==flags[v],"distinguish");S.stateDistinguishingChecks++;
 }
}
for(let k=1;k<=12;k++)for(let l=1;l<=12;l++)validate(k,l);
function evolve(X,costs,start){
 let d=Array(X.Q.length).fill(I);d[start]=0;
 for(let cost of costs){
  let e=Array(d.length).fill(I);
  for(let i=0;i<d.length;i++)if(d[i]!==I)for(let c=0;c<3;c++){
   let j=X.T[i][c];e[j]=Math.min(e[j],d[i]+cost[c]);
  }d=e;
 }return d;
}
function outcomes(X,d){
 let out=[I,I,I,I];
 for(let i=0;i<d.length;i++)out[X.flags[i]]=Math.min(out[X.flags[i]],d[i]);return out;
}
function histogram(costs){
 let n=costs.length,H=Array.from({length:n+1},()=>Array(n+1).fill(I));
 function rec(i,a,b,A,B,w){
  if(i===n){H[A][B]=Math.min(H[A][B],w);S.rawAssignments++;return}
  for(let c=0;c<3;c++){
   let r=c===0?a+1:0,s=c<2?b+1:0;
   rec(i+1,r,s,Math.max(A,r),Math.max(B,s),w+costs[i][c]);
  }
 }rec(0,0,0,0,0,0);return H;
}
function fromHist(H,k,l){
 let out=[I,I,I,I];
 for(let a=0;a<H.length;a++)for(let b=0;b<H.length;b++){
  let f=2*(a>=k)+(b>=l);out[f]=Math.min(out[f],H[a][b]);
 }return out;
}
function checkTransfer(X,costs,p){
 let A=X.Q.map((_,i)=>evolve(X,costs.slice(0,p),i)),B=X.Q.map((_,i)=>evolve(X,costs.slice(p),i));
 for(let i=0;i<X.Q.length;i++){
  let D=evolve(X,costs,i),E=Array(D.length).fill(I);
  for(let h=0;h<D.length;h++)if(A[i][h]!==I)for(let j=0;j<D.length;j++)E[j]=Math.min(E[j],A[i][h]+B[h][j]);
  for(let j=0;j<D.length;j++){assert(D[j]===E[j],"transfer");S.transferEntryChecks++}
 }
}
function run(costs){
 S.fixtures++;let n=costs.length,H=histogram(costs);
 for(let k=1;k<=n+1;k++)for(let l=1;l<=n+1;l++){
  let X=build(k,l),a=outcomes(X,evolve(X,costs,X.start)),b=fromHist(H,k,l);
  S.contracts++;for(let f=0;f<4;f++){assert(a[f]===b[f],"joint");S.jointCostChecks++}
  let ma=[Math.min(a[0],a[1]),Math.min(a[2],a[3])],mb=[Math.min(a[0],a[2]),Math.min(a[1],a[3])];
  for(let budget=0;budget<=5;budget++)for(let f=0;f<4;f++){
   assert((a[f]<=budget)===(b[f]<=budget),"budget");S.budgetChecks++;
   if(ma[f>>1]<=budget&&mb[f&1]<=budget&&a[f]>budget)S.independentPairFalseFeasible++;
  }
 }
 let k=1+(S.fixtures%(n+1)),l=1+((S.fixtures*7)%(n+1));
 checkTransfer(build(k,l),costs,Math.floor(n/2));
}
const types=[[0,1,3],[3,0,1],[1,3,0],[0,I,2],[I,2,0]];
function gen(a,n){if(!n){run(a);return}for(let v of types)gen([...a,v],n-1)}
for(let n=0;n<=4;n++)gen([],n);
let seed=302;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let t=0;t<220;t++){
 let n=5+rnd(4),a=[];
 for(let i=0;i<n;i++){let c=Array.from({length:3},()=>{let z=rnd(8);return z===7?I:z});c[rnd(3)]=0;a.push(c)}
 run(a);
}
function joint(costs,k,l){let X=build(k,l);return outcomes(X,evolve(X,costs,X.start)).map(v=>v===I?"impossible":v)}
S.examples.push({k:1,l:1,costsA:[[0,7,2]],costsB:[[0,2,2]],outcomesA:joint([[0,7,2]],1,1),outcomesB:joint([[0,2,2]],1,1),budget:2,identicalMarginalCosts:{narrow:[2,0],broad:[2,0]}});
S.examples.push({k:1,l:2,costs:[[1,0,1],[1,0,1]],outcomes:joint([[1,0,1],[1,0,1]],1,2),budget:1});
console.log(JSON.stringify(S,null,2));
