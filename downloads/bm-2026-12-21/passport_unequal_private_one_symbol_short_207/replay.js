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

const rows=[];
for(let D=1;D<=8;D++){
 const S=laws(D,4),P=Array.from({length:D+1},(_,m)=>Array.from({length:3},(_,i)=>Array.from({length:4},(_,j)=>j===0?D-m:j===i+1?m:0)));
 let triples=0,segments=0,tight=0,upperChecks=0;
 for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++){
  const cost=P.map(targets=>targets.map(p=>distance(p,S[i],S[j])));
  for(let a=0;a<=D;a++)for(let b=a;b<=D;b++)for(let c=b;c<=D;c++){
   const vals=[cost[a][0],cost[b][1],cost[c][2]],worst=vals.reduce((x,y)=>cmp(x,y)>=0?x:y);
   assert(cmp(worst,[b,1])>=0);tight+=Number(cmp(worst,[b,1])===0);segments++;
  }
 }
 for(let a=0;a<=D;a++)for(let b=a;b<=D;b++)for(let c=b;c<=D;c++){
  triples++;
  const [U,V,W]=[P[a][0],P[b][1],P[c][2]];
  const mid=U.map((x,i)=>x+V[i]),third=W.map(x=>2*x);
  for(const p of [U,V,W]){
   const d=distance(p.map(x=>2*x),mid,third);
   assert(cmp(d,[2*b,1])<=0);upperChecks++;
  }
 }
 rows.push({D,triples,segments,tight,upperChecks});
}

let seed=9182387;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>15);
let mixtureChecks=0,midpointChecks=0;
for(let q=0;q<12000;q++){
 const K=3+rnd()%7,D=2+rnd()%20,a=Array.from({length:K},()=>rnd()%(D+1)).sort((x,y)=>x-y);
 const U=a.map((v,i)=>Array.from({length:K+1},(_,j)=>j===0?D-v:j===i+1?v:0));
 const mid=U[0].map((v,j)=>v+U[1][j]);
 for(let i=0;i<2;i++){assert(mid.reduce((s,v,j)=>s+Math.abs(v-2*U[i][j]),0)===2*a[1]);midpointChecks++;}
 const split=1+rnd()%(K-1),weights=a.map(()=>1+rnd()%10);
 const wl=weights.slice(0,split).reduce((s,v)=>s+v,0),wr=weights.slice(split).reduce((s,v)=>s+v,0);
 const ql=U[0].map((_,j)=>wr*U.slice(0,split).reduce((s,u,i)=>s+u[j]*weights[i],0));
 const qr=U[0].map((_,j)=>wl*U.slice(split).reduce((s,u,i)=>s+u[j]*weights[i+split],0));
 const t=ql.reduce((s,v,j)=>s+Math.abs(v-qr[j]),0);
 const privateMass=u=>u.slice(1).reduce((s,v)=>s+v,0);
 assert(t===2*Math.max(privateMass(ql),privateMass(qr)));mixtureChecks++;
}
console.log(JSON.stringify({rows,mixtureChecks,midpointChecks,example:{masses:[[1,10],[3,5],[9,10]],optimalTV:[3,10]},totals:Object.fromEntries(["triples","segments","tight","upperChecks"].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)]))},null,2));
