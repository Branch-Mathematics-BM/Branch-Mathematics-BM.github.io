"use strict";
const assert=x=>{if(!x)throw Error("Mismatch");};
const sum=a=>a.reduce((s,v)=>s+v,0);
function robust(B,D,d){
 const lo=Math.max(0,Math.max(...B.map(v=>v[1]))-d);
 const hi=Math.min(D,Math.min(...B.map(v=>v[0]))+d);
 if(lo>hi)return null;
 const beta=Math.max(Math.min(...B.map(v=>v[1])),d);
 const t=Math.max(lo,Math.min(hi,beta));
 const q=B.map(v=>Math.max(0,v[1]-d,t-d)),need=sum(q);
 if(need>t)return null;
 q[0]+=t-need;return [D-t,...q];
}
function laws(D,n){
 const out=[];function gen(left,a){if(a.length===n-1){out.push(a.concat(left));return;}for(let k=0;k<=left;k++)gen(left-k,a.concat(k));}
 gen(D,[]);return out;
}
const target=(i,a,k,D)=>Array.from({length:k+1},(_,j)=>j===0?D-a:j===i+1?a:0);
const tv=(p,q)=>sum(p.map((v,j)=>Math.abs(v-q[j])))/2;
let seed=947077;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>13);
const tally={cases:3200,decoderComparisons:0,thresholds:0,verifiedWitnesses:0,endpointChecks:0};
for(let x=0;x<tally.cases;x++){
 const K=1+rnd()%4,D=1+rnd()%8;
 const B=Array.from({length:K},()=>{const a=rnd()%(D+1),b=rnd()%(D+1);return [Math.min(a,b),Math.max(a,b)];});
 const P=B.map(([l,h],i)=>Array.from({length:h-l+1},(_,j)=>target(i,l+j,K,D)));
 let best=Infinity;
 for(const Q of laws(D,K+1)){
  let worst=0;
  for(const row of P){
   const vals=row.map(p=>tv(p,Q)),v=Math.max(...vals);
   assert(v===Math.max(vals[0],vals.at(-1)));tally.endpointChecks++;worst=Math.max(worst,v);
  }
  best=Math.min(best,worst);tally.decoderComparisons++;
 }
 for(let d=0;d<=D;d++){
  const q=robust(B,D,d);assert(Boolean(q)===(d>=best));tally.thresholds++;
  if(q){assert(P.flat().every(p=>tv(p,q)<=d));tally.verifiedWitnesses++;}
 }
}
const B=[[58,62],[58,62]],nominal=[[60,60],[60,60]],D=100;
assert(robust(nominal,D,30)&&!robust(B,D,30));
const q=robust(B,D,31);assert(q.join()==="38,31,31");
console.log(JSON.stringify({tally,example:{B,nominal,D,nominalRadius:30,robustRadius:31,q}},null,2));
