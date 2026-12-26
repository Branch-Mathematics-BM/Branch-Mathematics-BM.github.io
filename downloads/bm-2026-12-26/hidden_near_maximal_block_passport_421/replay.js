"use strict";
function check(v,m){if(!v)throw Error(m)}
function comb2(n){return n*(n-1)/2}
function collisionMin(N,q){let a=Math.floor(N/q),b=N%q;return q*comb2(a)+b*a}
function setup(p,r,poly){
 const q=p**r,vec=Array.from({length:q},(_,x)=>Array.from({length:r},(_,i)=>Math.floor(x/p**i)%p)),enc=v=>v.reduce((a,b,i)=>a+b*p**i,0);
 const add=vec.map(a=>vec.map(b=>enc(a.map((x,i)=>(x+b[i])%p))));
 const sub=vec.map(a=>vec.map(b=>enc(a.map((x,i)=>(x-b[i]+p)%p))));
 const sc=Array.from({length:p},(_,k)=>vec.map(a=>enc(a.map(x=>k*x%p))));
 const direction=vec.map((v,x)=>{if(!x)return 0;return Math.min(...sc.slice(1).map(a=>a[x]))});
 const beta=vec.map(v=>enc(v.map((_,i)=>((i?v[i-1]:0)+v[r-1]*poly[i])%p)));
 return {p,r,q,vec,add,sub,sc,direction,beta};
}
function digits(x,q,m){let w=[];for(let i=0;i<m;i++){w.push(x%q);x=Math.floor(x/q)}return w}
function code(w,q){return w.reduceRight((s,x)=>s*q+x,0)}
function runs(w,d){let last=0,r=0;for(let x of w)if(x){let z=d[x];if(z!==last)r++;last=z}return r}
function agreements(w,S){let n=w.filter(x=>!x).length;for(let i=1;i<w.length;i++)for(let k=1;k<S.p;k++)if(w[i]===S.sc[k][w[i-1]])n++;return n}
function cutOK(w,d,i,j){let first=0;for(let k=0;k<w.length;k++){if(k&&k!==i&&k!==j)first=0;if(w[k]){let z=d[w[k]];if(first&&first!==z)return false;first=z}}return true}
function direct(w,d){for(let i=1;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(cutOK(w,d,i,j))return true;return false}
let systems=[],wordChecks=0,cutChecks=0,goodChecks=0,agreementViolations=0,cosetPairs=0,cosetClasses=0;
for(const [p,r,poly,maxM] of [[2,2,[1,1],8],[2,3,[1,1,0],6],[3,2,[2,0],5],[5,2,[3,0],4]]){
 const S=setup(p,r,poly),q=S.q;
 const cases=[];
 for(let m=3;m<=maxM;m++){
  let N=q**m,good=0,confusable=0,extra=0;
  for(let x=0;x<N;x++){let w=digits(x,q,m),rn=runs(w,S.direction),a=agreements(w,S),d=direct(w,S.direction);wordChecks++;cutChecks++;
   check(d===(rn<=m-2),"cut oracle");
   if(!d){check(a<=1,"agreement");good++;goodChecks++}else {confusable++;if(a<=1)extra++}
  }
  const D=p*(m-1)+1;
  let bound=q;
  while(D*collisionMin(bound+1,q)<=comb2(bound+1)) {bound++;if(bound>N){bound=N;break}}
  if(p===2&&r===2&&m>=6)check(bound===4,"long bound");
  cases.push({m,N,good,confusable,agreementOnlyFalseAccepts:extra,D,agreementCardinalityUpper:bound});
 }
 let coded=[];
 // q-word alternating code, verify every distinct symbol pair and every hidden cut for multiple lengths.
 for(let m of [3,4,5,maxM,Math.floor((comb2(q+1)-1)/p)+2]){
   const C=Array.from({length:q},(_,x)=>Array.from({length:m},(_,i)=>i%2?S.beta[x]:x));
   for(let a=0;a<q;a++)for(let b=a+1;b<q;b++){const w=C[a].map((x,i)=>S.sub[x][C[b][i]]);check(runs(w,S.direction)===m,"alternating witness");check(!direct(w,S.direction),"hidden cut code");cosetPairs++}
   coded.push({m,q,D:p*(m-1)+1,longExact:p*(m-1)+1>comb2(q+1),receiptBitsIfBinary: p===2?r*(m-1):null});
 }
 systems.push({p,r,q,poly,cases,coded});
}
const S=setup(2,2,[1,1]);let finite=[];
for(let m=3;m<=5;m++){
 const N=4**m,G=new Uint8Array(N),V=[];
 for(let x=1;x<N;x++){if(runs(digits(x,4,m),S.direction)>=m-1){G[x]=1;V.push(x)}}
 let target=m===5?5:8,best=[0],nodes=0,pairTests=0,pruned=0,found=false;
 function dfs(C,V){nodes++;if(C.length>best.length)best=C.slice();if(C.length===target){found=true;return}if(C.length+V.length<target){pruned++;return}for(let j=0;j<V.length;j++){if(C.length+V.length-j<target){pruned++;break}let x=V[j],next=[];for(let k=j+1;k<V.length;k++){pairTests++;if(G[x^V[k]])next.push(V[k])}dfs([...C,x],next);if(found)return}}
 dfs([0],V);
 check(found,"finite clique"); if(m===5)check(9*collisionMin(6,4)>comb2(6),"no six clique");
 const witness=m===3?[0,6,24,30,35,37,59,61]:m===4?[0,25,97,120,142,151,239,246]:[0,code([1,2,1,2,1],4),code([2,3,2,3,2],4),code([3,1,3,1,3],4)];
 const W=new Set(witness);
 for(let a of witness)for(let b of witness){check(W.has(a^b),"subspace");if(a!==b)check(G[a^b],"witness distance")}
 // Verify coset coloring independent: each input appears in precisely one coset; no confusable pair shares a coset.
 const seen=new Uint8Array(N);let classes=0;
 for(let x=0;x<N;x++)if(!seen[x]){classes++;for(let w of witness){let y=x^w;check(!seen[y],"disjoint coset");seen[y]=1}for(let a of witness)for(let b of witness)if(a!==b){check(G[a^b],"coset good");cosetPairs++}}
 check(seen.every(x=>x===1),"cover");
 cosetClasses+=classes;
 finite.push({m,N,good:V.length,target,found,nodes,pairTests,pruned,independentSetWitness:best,witness,classes});
}
// Check exact minimum equality collision count by independent enumeration of q-bin multiplicities.
let distributions=0;
for(let q=2;q<=6;q++)for(let N=0;N<=14;N++){
 let min=Infinity;
 function rec(i,n,c){if(i===q-1){distributions++;min=Math.min(min,c+comb2(n));return}for(let x=0;x<=n;x++)rec(i+1,n-x,c+comb2(x))}
 rec(0,N,0);check(min===collisionMin(N,q),"balanced collision");
}
console.log(JSON.stringify({run:421,systems,finite,checks:{wordChecks,cutOracleComparisons:cutChecks,goodAgreementChecks:goodChecks,cosetPairs,cosetClasses,collisionDistributions:distributions}}));
