// Run 301: exact weighted shared-budget low-run receiver.
const INF=Infinity,assert=(v,m)=>{if(!v)throw Error(m)};
const S={fixtures:0,contracts:0,rawAssignments:0,matrixComparisons:0,splitComparisons:0,independentBudgetFalseClear:0,impossibleCreate:0,impossibleSuppress:0,minimumCostChecks:0,budgetChecks:0,greedyWitness:null,poolingWitness:null};
function createCost(y,w,k){
 if(k>y.length)return INF;
 let s=0,bad=0,best=INF;
 for(let i=0;i<y.length;i++){
  if(!y[i]){if(w[i]===INF)bad++;else s+=w[i]}
  if(i>=k&&!y[i-k]){if(w[i-k]===INF)bad--;else s-=w[i-k]}
  if(i>=k-1&&!bad)best=Math.min(best,s);
 }return best;
}
function suppressCost(y,w,k){
 // Vertices -1 (start) and n (end) are virtual high readings.
 let q=[[-1,0]],head=0,z=0;
 for(let i=0;i<=y.length;i++){
  while(head<q.length&&q[head][0]<i-k)head++;
  let cost=i===y.length||!y[i]?0:w[i];
  z=(head<q.length?q[head][1]:INF)+cost;
  if(z<INF){while(q.length>head&&q[q.length-1][1]>=z)q.pop();q.push([i,z])}
 }return z;
}
function brute(y,w,k){
 let out=[INF,INF];
 for(let mask=0;mask<2**y.length;mask++){
  let c=0,r=0,a=0;
  for(let i=0;i<y.length;i++){
   let low=(mask>>i)&1;if(low!==y[i])c+=w[i];
   r=low?r+1:0;if(r>=k)a=1;
  }out[a]=Math.min(out[a],c);S.rawAssignments++;
 }return out;
}
function matrix(y,w,k){
 let out=Array.from({length:k+1},()=>Array(k+1).fill(INF));
 for(let start=0;start<=k;start++){
  let d=Array(k+1).fill(INF);d[start]=0;
  for(let i=0;i<y.length;i++){
   let e=Array(k+1).fill(INF),l=y[i]?0:w[i],h=y[i]?w[i]:0;
   for(let r=0;r<=k;r++){
    let toL=Math.min(r+1,k),toH=r===k?k:0;
    e[toL]=Math.min(e[toL],d[r]+l);
    e[toH]=Math.min(e[toH],d[r]+h);
   }d=e;
  }out[start]=d;
 }return out;
}
function join(A,B){
 let n=A.length,C=Array.from({length:n},()=>Array(n).fill(INF));
 for(let i=0;i<n;i++)for(let h=0;h<n;h++)if(A[i][h]<INF)for(let j=0;j<n;j++)C[i][j]=Math.min(C[i][j],A[i][h]+B[h][j]);
 return C;
}
function run(y,w,allSplits){
 S.fixtures++;
 for(let k=1;k<=y.length+1;k++){
  S.contracts++;
  let a=suppressCost(y,w,k),b=createCost(y,w,k),raw=brute(y,w,k);
  assert(a===raw[0]&&b===raw[1],"raw");S.minimumCostChecks+=2;
  if(a===INF)S.impossibleSuppress++;if(b===INF)S.impossibleCreate++;
  let M=matrix(y,w,k),x=Math.min(...M[0].slice(0,k)),z=M[0][k];
  assert(x===a&&z===b,"matrix");S.matrixComparisons+=2;
  const cuts=allSplits?Array.from({length:y.length+1},(_,i)=>i):[Math.floor(y.length/2)];
  for(let p of cuts){
   let N=join(matrix(y.slice(0,p),w.slice(0,p),k),matrix(y.slice(p),w.slice(p),k));
   for(let i=0;i<=k;i++)for(let j=0;j<=k;j++){assert(M[i][j]===N[i][j],"split");S.splitComparisons++}
  }
  for(let budget=0;budget<=6;budget++){
   let status=(b<=budget?1:0)+(a<=budget?2:0);
   let ref=(raw[1]<=budget?1:0)+(raw[0]<=budget?2:0);
   assert(status===ref&&status!==0,"budget");S.budgetChecks++;
   let p=Math.floor(y.length/2);
   if(p>0&&p<y.length&&!y[p]&&suppressCost(y.slice(0,p),w.slice(0,p),k)<=budget&&suppressCost(y.slice(p),w.slice(p),k)<=budget&&a>budget)S.independentBudgetFalseClear++;
  }
 }
}
const choices=[[0,1],[0,3],[0,INF],[1,1],[1,3],[1,INF]];
function gen(y,w,n){if(!n){run(y,w,true);return}for(let [b,c] of choices)gen([...y,b],[...w,c],n-1)}
for(let n=0;n<=5;n++)gen([],[],n);
let seed=301;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let t=0;t<256;t++){
 let n=6+rnd(7),y=[],w=[];
 for(let i=0;i<n;i++){y.push(rnd(17)%2);let c=rnd(11);w.push(c===10?INF:c)}
 run(y,w,false);
}
let g=[1,1,1,1],gw=[1,100,1,100];
S.greedyWitness={low:g,flipCosts:gw,k:2,rightmostCost:200,optimal:suppressCost(g,gw,2)};
let p=[1,1,0,1,1],pw=[1,1,INF,1,1];
S.poolingWitness={low:p,flipCosts:pw.map(x=>x===INF?"forbidden":x),k:2,budget:1,localCosts:[suppressCost(p.slice(0,2),pw.slice(0,2),2),suppressCost(p.slice(3),pw.slice(3),2)],globalCost:suppressCost(p,pw,2)};
assert(S.greedyWitness.optimal===2&&S.poolingWitness.globalCost===2,"witness");
console.log(JSON.stringify(S,null,2));
