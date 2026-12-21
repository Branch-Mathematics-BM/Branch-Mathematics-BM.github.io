"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const sum=a=>a.reduce((s,x)=>s+x,0),marg=a=>a[2]+a[3];
let seed=584275291;
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>13);
function law(D,k){let x=[0,D];for(let i=1;i<k;i++)x.push(random()%(D+1));x.sort((a,b)=>a-b);return x.slice(1).map((v,i)=>v-x[i]);}
const tally={triples:24000,nonzeroSpan:0,projectionIdentities:0,signedProjectionCases:0,boundSplits:0};
for(let j=0;j<tally.triples;j++){
 const D=2*(1+random()%40),R=random()%(D-1)+1,W=1+random()%80;
 const V=[law(D,4),law(D,4),law(D,4)].sort((a,b)=>marg(a)-marg(b)),g=law(W,3);
 const lo=marg(V[0]),hi=marg(V[2]),S=hi-lo;
 if(!S)continue;tally.nonzeroSpan++;
 const step=V[2].map((x,i)=>x-V[0][i]),project=(a,w)=>a.map((x,i)=>S*x+(R*w-marg(a))*step[i]);
 const Y=V.map(x=>project(x,1)),Q=V[0].map((_,i)=>sum(V.map((v,j)=>v[i]*g[j]))),P=project(Q,W);
 assert(Y.every(v=>sum(v)===D*S&&marg(v)===R*S));
 const U=Y[1].map((x,i)=>x-Y[0][i]),Z=Y[2].map((x,i)=>x-Y[0][i]);
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)assert(U[a]*Z[b]===U[b]*Z[a]);
 assert(P.every((x,i)=>x===sum(Y.map((v,j)=>v[i]*g[j]))));
 assert(sum(P.map((x,i)=>Math.abs(x-S*Q[i])))<=2*D*Math.abs(R*W-marg(Q)));
 assert(D*W*Math.max(Math.abs(hi-R),Math.abs(lo-R))<= D*(W*S+Math.abs(marg(Q)-R*W)));
 tally.projectionIdentities++;tally.signedProjectionCases+=Number(P.some(x=>x<0));
}
const examples=[];
for(let n=2;n<=100;n++){
 const den=n*(n+1);
 // h=1/n, eta=1/[n(n+1)].
 for(let s=0;s<=den;s++){
  // min(s/den+eta, eta/(s/den)) <= 1/n.
  const first=(s+1)*n<=den,second=s>0&&n<=s;
  assert(first||second);tally.boundSplits++;
 }
 if([4,5,10,20,100].includes(n))examples.push({eta:[1,den],h:[1,n],balancedLower:[Math.max(0,n-4),4*n]});
}
console.log(JSON.stringify({tally,examples},null,2));
