"use strict";
const coordinates=[{"name":"irregular","uv":[[876762,0],[776371,407493],[498057,721561],[105856,870347],[-310904,819786],[-656246,581419],[-851280,209765],[-851285,-209823],[-656280,-581629],[-310904,-819786],[105552,-870430],[498108,-721699],[776334,-407451]]},{"name":"pole plus 4 orbits of 3","uv":[[0,0],[651008,298627],[-584123,414476],[-66885,-713104],[790012,611963],[-924981,378189],[134970,-990152],[253779,192610],[-293695,123474],[39916,-316084],[-334592,694960],[-434557,-637245],[769149,-57715]]},{"name":"pole plus 2 orbits of 6","uv":[[0,0],[866883,10420],[424418,755952],[-442465,745533],[-866883,-10420],[-424418,-755952],[442465,-745533],[687715,537810],[-121900,864484],[-809615,326673],[-687715,-537810],[121900,-864484],[809615,-326673]]}];

const Q=1000000n,S=1000000000n;
function point([u0,v0]){
 const u=BigInt(u0),v=BigInt(v0);
 return {c:[2n*Q*u,2n*Q*v,Q*Q-u*u-v*v],d:Q*Q+u*u+v*v};
}
function rounded(a,b){
 const X=a.c.reduce((s,x,i)=>s+x*b.c[i],0n),D=a.d*b.d;
 const N=231n*X**6n-315n*X**4n*D**2n+105n*X**2n*D**4n-5n*D**6n;
 return S*N/(16n*D**6n);
}
function pd(M,t){
 const A=M.map((r,i)=>r.map((v,j)=>i===j?v-t:v));
 let divisor=1n;
 for(let k=0;k<A.length;k++){
  const pivot=A[k][k];if(pivot<=0n)return false;
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
    const N=pivot*A[i][j]-A[i][k]*A[k][j];
    if(N%divisor)throw Error("non-exact elimination");
    A[i][j]=N/divisor;
  }
  divisor=pivot;
 }
 return true;
}
function bound({name,uv}){
 const p=uv.map(point);
 if(p.some(o=>o.c.reduce((s,x)=>s+x*x,0n)!==o.d*o.d))throw Error("not a unit probe");
 const M=p.map(a=>p.map(b=>rounded(a,b)));
 if(!pd(M,0n))throw Error("rounded singular candidate");
 let lo=0n,hi=S,calls=1;
 while(hi-lo>1n){
  const t=(lo+hi)/2n;if(pd(M,t))lo=t;else hi=t;calls++;
 }
 const n=BigInt(p.length),l=lo-n,h=hi+n;
 return {name,unitProbes:p.length,leastGainLower:Number(l)/Number(S),leastGainUpper:Number(h)/Number(S),positivityTests:calls};
}
const bounds=coordinates.map(bound);
const ringUpper=0.552622,ringCandidate=0.5514852755295387;

function residueRank(s){
 const counts=Array(s).fill(0);
 for(let m=-6;m<=6;m++)counts[(m+s*10)%s]++;
 const rings=12/s;
 return {s,rings,dimensions:counts,rankUpper:counts.reduce((z,d,r)=>z+Math.min(d,rings+Number(r===0)),0)};
}
const symmetries=[2,3,4,6,12].map(residueRank);
if(symmetries.filter(x=>x.rankUpper<13).map(x=>x.s).join()!=="4,12")throw Error("rank");
console.log(JSON.stringify({bounds,symmetries,ringUpper,ringCandidate,beatsCertifiedRing:bounds.filter(x=>x.leastGainLower>ringUpper).map(x=>x.name)}));
