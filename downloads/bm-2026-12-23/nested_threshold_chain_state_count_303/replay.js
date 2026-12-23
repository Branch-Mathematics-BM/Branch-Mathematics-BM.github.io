// Run 303: arbitrary nested threshold state count via range-add DP.
const assert=(v,m)=>{if(!v)throw Error(m)};
const S={durationChains:0,reachableStates:0,cartesianStates:0,explicitStatesChecked:0,distinguishingChecks:0,transferClosureChecks:0,equalDurationChecks:0,weightedFixtures:0,rawAssignments:0,weightedOutcomeChecks:0,largeExamples:[]};
function count(d){
 let K=Math.max(0,...d),H=K+1,L=K+2,grid=()=>Array.from({length:L},()=>Array(L).fill(0n)),A=grid();A[H][H]=1n;
 for(let i=d.length-1;i>=0;i--){
  let x=d[i],B=grid(),delta=grid();
  for(let D=1;D<=H;D++)for(let R=0;R<=H;R++)if(A[D][R]){
   let z=A[D][R];
   if(x<D)B[D][R]+=z;
   let D2=Math.min(D,x),hi=Math.min(x-1,R);
   delta[D2][0]+=z;delta[D2][hi+1]-=z;
  }
  for(let D=1;D<=H;D++){
   let z=0n;for(let R=0;R<=H;R++){z+=delta[D][R];B[D][R]+=z}
  }A=B;
 }
 return A.reduce((s,row)=>s+row.reduce((x,y)=>x+y,0n),0n);
}
function step(a,c,d){return a.map((v,j)=>v===d[j]?v:c<=j?v+1:0)}
function flags(a,d){let f=0;for(let j=0;j<d.length;j++)if(a[j]===d[j])f|=1<<j;return f}
function valid(a,d){
 for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){
  if(a[i]===d[i]&&a[j]<d[j]&&d[i]>=d[j])return false;
  if(a[i]<d[i]&&a[j]<d[j]&&a[i]>a[j])return false;
 }return true;
}
function reachable(d){
 let m=d.length,start=Array(m).fill(0),Q=[start],idx=new Map([[start.join(","),0]]),T=[];
 for(let i=0;i<Q.length;i++){
  let row=[];
  for(let c=0;c<=m;c++){
   let b=step(Q[i],c,d),key=b.join(",");
   if(!idx.has(key)){idx.set(key,Q.length);Q.push(b)}
   row.push(idx.get(key));S.transferClosureChecks++;
  }T.push(row);
 }
 return {Q,T,idx,F:Q.map(a=>flags(a,d))};
}
let seed=303;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function distinguish(d,X,i,j){
 if(i===j)return;let u=i,v=j;
 if(X.F[u]===X.F[v]){
  let k=X.Q[u].findIndex((a,k)=>a!==X.Q[v][k]),length=d[k]-Math.max(X.Q[u][k],X.Q[v][k]);
  assert(k>=0&&length>0,"witness");
  while(length--){u=X.T[u][k];v=X.T[v][k]}
 }
 assert(X.F[u]!==X.F[v],"distinguish");S.distinguishingChecks++;
}
function test(d){
 let X=reachable(d),C=0,total=0;
 function rec(a,i){
  if(i===d.length){let b=valid(a,d);C+=b;total++;assert(b===X.idx.has(a.join(",")),"characterization");return}
  for(let j=0;j<=d[i];j++)rec([...a,j],i+1);
 }rec([],0);
 assert(BigInt(C)===count(d)&&C===X.Q.length,"count");
 S.durationChains++;S.reachableStates+=C;S.cartesianStates+=total;S.explicitStatesChecked+=total;
 if(d.length<=3)for(let i=0;i<C;i++)for(let j=i+1;j<C;j++)distinguish(d,X,i,j);
 else for(let p=0;p<200;p++)distinguish(d,X,rnd(C),rnd(C));
}
function gen(a,m,K){if(!m){test(a);return}for(let x=1;x<=K;x++)gen([...a,x],m-1,K)}
for(let m=1;m<=4;m++)gen([],m,4);
gen([],5,3);
for(let i=0;i<44;i++){let m=5+rnd(2),d=Array.from({length:m},()=>1+rnd(4));test(d)}
function choose(n,k){let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
for(let m=1;m<=30;m++)for(let K=1;K<=15;K++){
 assert(count(Array(m).fill(K))===choose(K+m,m),"equal");S.equalDurationChecks++;
}
function verifyCosts(d,cost){
 let m=d.length,X=reachable(d),A=Array(X.Q.length).fill(Infinity);A[0]=0;
 for(let row of cost){let B=Array(A.length).fill(Infinity);for(let i=0;i<A.length;i++)if(A[i]<Infinity)for(let c=0;c<=m;c++){let j=X.T[i][c];B[j]=Math.min(B[j],A[i]+row[c])}A=B}
 let v=Array(2**m).fill(Infinity);for(let i=0;i<A.length;i++)v[X.F[i]]=Math.min(v[X.F[i]],A[i]);
 let w=Array(2**m).fill(Infinity);
 function raw(i,r,L,z){
  if(i===cost.length){let f=0;for(let j=0;j<m;j++)if(L[j]>=d[j])f|=1<<j;w[f]=Math.min(w[f],z);S.rawAssignments++;return}
  for(let c=0;c<=m;c++){let rr=r.map((x,j)=>c<=j?x+1:0);raw(i+1,rr,L.map((x,j)=>Math.max(x,rr[j])),z+cost[i][c])}
 }raw(0,Array(m).fill(0),Array(m).fill(0),0);
 for(let f=0;f<v.length;f++){assert(v[f]===w[f],"weighted");S.weightedOutcomeChecks++}S.weightedFixtures++;
}
for(let t=0;t<180;t++){
 let m=3+rnd(2),n=1+rnd(5),d=Array.from({length:m},()=>1+rnd(n+1)),a=[];
 for(let i=0;i<n;i++){let row=Array.from({length:m+1},()=>{let c=rnd(7);return c===6?Infinity:c});row[rnd(m+1)]=0;a.push(row)}
 verifyCosts(d,a);
}
for(let d of [Array(20).fill(4),Array.from({length:18},(_,i)=>i+1),Array.from({length:18},(_,i)=>18-i),Array.from({length:40},(_,i)=>1+i%5)]){
 S.largeExamples.push({durations:d,reachable:count(d).toString(),cartesian:d.reduce((x,y)=>x*BigInt(y+1),1n).toString()});
}
console.log(JSON.stringify(S,null,2));
