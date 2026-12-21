"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function distance(P,A,B){
 let best=null;
 function probe(t,d){
  const z=[A.reduce((s,x,i)=>s+Math.abs((x-P[i])*d+(B[i]-x)*t),0),d];
  if(!best||cmp(z,best)<0)best=z;
 }
 probe(0,1);probe(1,1);
 for(let i=0;i<P.length;i++){
  const f=B[i]-A[i];if(f===0)continue;
  const t=(P[i]-A[i])*Math.sign(f),d=Math.abs(f);
  if(t>0&&t<d)probe(t,d);
 }
 return best;
}
function laws(D,n){
 const out=[];
 function visit(left,row){
  if(row.length===n-1){out.push(row.concat(left));return;}
  for(let v=0;v<=left;v++)visit(left-v,row.concat(v));
 }
 visit(D,[]);return out;
}

function fits(a,D,d){
 if(!a.length)return true;
 const lo=Math.max(0,Math.max(...a)-d),hi=Math.min(D,Math.min(...a)+d);
 if(lo>hi)return false;
 const t=Math.max(lo,Math.min(hi,Math.max(Math.min(...a),d)));
 return a.reduce((z,x)=>z+Math.max(0,x-d,t-d),0)<=t;
}
function groupable(a,D,q){
 // q[0]/q[1] is L1 in raw mass units.
 const scale=2*q[1],d=q[0];
 for(let mask=0;mask<(1<<(a.length-1));mask++){
  const X=[],Y=[];for(let j=0;j<a.length;j++)(((mask>>j)&1)?X:Y).push(a[j]*scale);
  if(fits(X,D*scale,d)&&fits(Y,D*scale,d))return true;
 }return false;
}
const results=[];
for(const [K,D] of [[4,4],[4,5],[4,6],[4,7],[5,4],[5,5]]){
 const S=laws(D,K+1),P=Array.from({length:D},(_,i)=>Array.from({length:K},(_,j)=>Array.from({length:K+1},(_,k)=>k===0?D-i-1:k===j+1?i+1:0)));
 const contracts=[];
 function enumerate(a,m){if(a.length===K){contracts.push(a);return;}for(let j=m;j<=D;j++)enumerate(a.concat(j),j);}
 enumerate([],1);
 const best=contracts.map(()=>null),wit=contracts.map(()=>null);let segments=0;
 for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++){
  const U=P.map(row=>row.map(p=>distance(p,S[i],S[j])));
  for(let v=0;v<contracts.length;v++){
   const a=contracts[v],z=a.map((m,k)=>U[m-1][k]).reduce((u,v)=>cmp(u,v)>=0?u:v);
   if(!best[v]||cmp(z,best[v])<0){best[v]=z;wit[v]=[S[i],S[j]];}
   segments++;
  }
 }
 const strict=contracts.flatMap((a,i)=>!groupable(a,D,best[i])?[{a,best:best[i],symbols:wit[i]}]:[]);
 results.push({K,D,contracts:contracts.length,segments,strictCount:strict.length,examples:strict.slice(0,3)});
}

const S=[0,0,0,3,4],T=[4,0,2,1,0],X=[T.map(x=>2*x),T.map(x=>2*x),S.map((x,i)=>x+T[i]),S.map(x=>2*x)];
const masses=[1,5,5,7];
const loss=X.map((x,i)=>{
 const p=Array.from({length:5},(_,j)=>j===0?14-2*masses[i]:j===i+1?2*masses[i]:0);
 return x.reduce((s,v,k)=>s+Math.abs(v-p[k]),0);
});
assert(loss.every(x=>x===12));
assert(!groupable(masses,7,[6,1])&&groupable(masses,7,[20,3]));
console.log(JSON.stringify({results,totalSegments:results.reduce((a,r)=>a+r.segments,0),witness:{masses,S,T,X,loss,randomizedTV:[3,7],deterministicTV:[10,21]}},null,2));
