// Run 306: varying positive survival via multiplicative difference constraints.
const assert=(v,m)=>{if(!v)throw Error(m)};
const S={fixtures:0,shiftContracts:0,zeroContradictions:0,cycleInfeasible:0,feasible:0,constantOnlyLost:0,independentLineageFalseFeasible:0,simplePathChecks:0,simpleCycleChecks:0,sharpRatioChecks:0,witnessLineageChecks:0,examples:[]};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function r(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g]}
const one=r(1),zero=r(0),mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]),div=(a,b)=>r(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0};
const fmt=a=>a.map(String);
function chains(A,s){
 let C=[],T=A.length,n=A[0].length;
 for(let t=0;t<T;t++)for(let j=0;j<n;j++)if(t===0||j<s){
  let a=[];for(let p=t,q=j;p<T&&q<n;p++,q+=s)a.push([p,...A[p][q]]);C.push(a)
 }return C;
}
function graph(T,C){
 let E=Array.from({length:T},()=>Array(T).fill(null)),bad=false;
 function edge(i,j,x){if(!E[i][j]||cmp(x,E[i][j])<0)E[i][j]=x}
 for(let t=0;t<T-1;t++){edge(t,t+1,one);edge(t+1,t,r(4))}
 for(let a of C)for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
  let [u,L,U]=a[i],[v,l,z]=a[j];
  if(l>0){if(U===0)bad=true;else edge(v,u,r(U,l))}
  if(L>0){if(z===0)bad=true;else edge(u,v,r(z,L))}
 }return {E,bad};
}
function floyd(G){
 if(G.bad)return null;
 let A=G.E.map(a=>a.slice());
 for(let i=0;i<A.length;i++)A[i][i]=A[i][i]&&cmp(A[i][i],one)<0?A[i][i]:one;
 for(let k=0;k<A.length;k++){
  for(let i=0;i<A.length;i++)if(A[i][k])for(let j=0;j<A.length;j++)if(A[k][j]){
   let z=mul(A[i][k],A[k][j]);if(!A[i][j]||cmp(z,A[i][j])<0)A[i][j]=z;
  }
  if(A.some((a,i)=>cmp(a[i],one)<0))return null;
 }return A;
}
function reference(G){
 if(G.bad)return null;let E=G.E,T=E.length,non=false,all=[];
 for(let start=0;start<T;start++){
  let best=Array(T).fill(null);best[start]=one;
  function dfs(i,seen,z){
   for(let j=0;j<T;j++)if(E[i][j]){
    let a=mul(z,E[i][j]);
    if(j===start){S.simpleCycleChecks++;if(cmp(a,one)<0)non=true;continue}
    if(seen&(1<<j))continue;
    S.simplePathChecks++;if(!best[j]||cmp(a,best[j])<0)best[j]=a;
    dfs(j,seen|(1<<j),a);
   }
  }dfs(start,1<<start,one);all.push(best);
 }return non?null:all;
}
function verifyWitness(C,D,start){
 let P=D[start].map(z=>div(z,D[start][0]));assert(cmp(P[0],one)===0,"normalize");
 for(let t=1;t<P.length;t++){
  let alpha=div(P[t],P[t-1]);assert(cmp(alpha,r(1,4))>=0&&cmp(alpha,one)<=0,"rate");
 }
 for(let a of C){
  let L=zero,U=null,base=P[a[0][0]];
  for(let [t,l,u] of a){
   let fac=div(base,P[t]),lo=mul(r(l),fac),hi=mul(r(u),fac);
   if(cmp(lo,L)>0)L=lo;if(!U||cmp(hi,U)<0)U=hi;
  }
  assert(cmp(L,U)<=0,"lineage");
  for(let [t,l,u] of a){let z=mul(L,div(P[t],base));assert(cmp(z,r(l))>=0&&cmp(z,r(u))<=0,"forward");S.witnessLineageChecks++}
 }return P;
}
function constant(G){
 if(G.bad)return false;
 let L={v:r(1,4),d:1},U={v:one,d:1};
 function pc(a,b){let x=a.v,y=b.v;return cmp([x[0]**BigInt(b.d),x[1]**BigInt(b.d)],[y[0]**BigInt(a.d),y[1]**BigInt(a.d)])}
 for(let i=0;i<G.E.length;i++)for(let j=0;j<G.E.length;j++)if(G.E[i][j]){
  let v=G.E[i][j];
  if(j>i){let q={v,d:j-i};if(pc(q,U)<0)U=q}
  if(j<i){let q={v:div(one,v),d:i-j};if(pc(q,L)>0)L=q}
 }return pc(L,U)<=0;
}
function run(A){
 S.fixtures++;
 for(let s=0;s<A[0].length;s++){
  S.shiftContracts++;let C=chains(A,s),G=graph(A.length,C),D=floyd(G),R=reference(G);
  assert(!!D===!!R,"feasibility");
  if(!D){
   if(G.bad)S.zeroContradictions++;else S.cycleInfeasible++;
   if(C.every(a=>floyd(graph(A.length,[a]))))S.independentLineageFalseFeasible++;
   assert(!constant(G),"constant subset");continue;
  }
  S.feasible++;if(!constant(G))S.constantOnlyLost++;
  for(let i=0;i<A.length;i++){
   let P=verifyWitness(C,D,i);
   for(let j=0;j<A.length;j++){
    assert(cmp(D[i][j],R[i][j])===0,"distance");
    assert(cmp(div(P[j],P[i]),D[i][j])===0,"sharp upper");
    S.sharpRatioChecks++;
   }
  }
 }
}
const types=[[0,2],[1,1],[2,3]];
function gen(a,n){if(!n){run([a.slice(0,2),a.slice(2,4),a.slice(4,6)]);return}for(let b of types)gen([...a,b],n-1)}
gen([],6);
let seed=306;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let z=0;z<1200;z++){
 let T=3+rnd(3),n=2+rnd(4),A=[];
 for(let t=0;t<T;t++){let a=[];for(let i=0;i<n;i++){let l=rnd(7);a.push([l,l+rnd(5)])}A.push(a)}
 run(A);
}
let A=[[[8,8]],[[4,4]],[[1,1]]],C=chains(A,0),G=graph(3,C),D=floyd(G);
S.examples.push({kind:"variable survival fits, constant fails",intervals:A,feasible:!!D,constant:constant(G),transitionSurvivals:[fmt(D[0][1]),fmt(D[1][2])]});
let B=[[[4,4],[4,4],[0,16]],[[0,8],[3,3],[4,4]],[[1,1],[0,8],[3,3]]],K=chains(B,0);
S.examples.push({kind:"each pair of lineages feasible but global cycle impossible",intervals:B,all:!!floyd(graph(3,K)),omit:K.map((_,i)=>!!floyd(graph(3,K.filter((_,j)=>j!==i)))),cycleProduct:["4","9"]});
assert(S.examples[0].feasible&&!S.examples[0].constant&&!S.examples[1].all&&S.examples[1].omit.every(Boolean),"examples");
console.log(JSON.stringify(S,null,2));
