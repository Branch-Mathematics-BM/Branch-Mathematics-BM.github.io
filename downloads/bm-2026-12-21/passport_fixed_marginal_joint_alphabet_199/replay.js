"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const sub=(a,b)=>a.slice(0,3).map((x,i)=>x-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function covers(A,B,C,P){
 const normal=cross(sub(B,A),sub(C,A));
 if(!normal.some(Boolean))return false;
 for(const x of P){
  if(dot(normal,sub(x,A))!==0)return false;
  if(dot(normal,cross(sub(B,A),sub(x,A)))<0)return false;
  if(dot(normal,cross(sub(C,B),sub(x,B)))<0)return false;
  if(dot(normal,cross(sub(A,C),sub(x,C)))<0)return false;
 }return true;
}
function laws(D){const out=[];for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let c=0;c<=D-a-b;c++)out.push([a,b,c,D-a-b-c]);return out;}
function corners(D,r){return [[D-r,0,r,0],[0,D-r,r,0],[D-r,0,0,r],[0,D-r,0,r]];}
const rows=[];
for(let D=2;D<=7;D++){
 const S=laws(D);
 for(let r=1;r<D;r++){
  const P=corners(D,r);
  let triples=0,fail4=0,fit3=0,mixtures=0;
  for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++){
   triples++;
   if(covers(S[i],S[j],S[k],P))fail4++;
   if(covers(S[i],S[j],S[k],P.slice(0,3)))fit3++;
  }
  assert(fail4===0&&fit3>0);
  for(let u=0;u<=D;u++)for(let v=0;v<=D;v++){
   const z=[(D-u)*(D-v),u*(D-v),(D-u)*v,u*v];
   const actual=P[0].map((_,i)=>P.reduce((sum,p,j)=>sum+p[i]*z[j],0));
   const wanted=[(D-r)*(D-u),(D-r)*u,r*(D-v),r*v].map(x=>x*D);
   assert(actual.every((x,j)=>x===wanted[j]));mixtures++;
  }
  rows.push({D,r,triples,fail4,fit3,mixtures});
 }
}
console.log(JSON.stringify({rows,totalDecoderTriples:rows.reduce((s,r)=>s+r.triples,0),totalMixtureChecks:rows.reduce((s,r)=>s+r.mixtures,0),example:{denominator:2,joint:corners(2,1),marginalDecoder:[[1,0],[1,2]],probabilityOfSecondSymbol:[0,0.5,0.5,1]}},null,2));
