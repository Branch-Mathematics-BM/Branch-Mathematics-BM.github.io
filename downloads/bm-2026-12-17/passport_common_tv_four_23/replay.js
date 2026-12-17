"use strict";
const n=4,S=[0,1,2,3];
function laws(n){const L=[];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++)L.push([a,b,c,n-a-b-c]);return L;}
function reduced(P,r,individualOnly){
 const lo=S.map(i=>Math.max(0,Math.max(...P.map(p=>p[i]))-r));
 const hi=S.map(i=>Math.min(n,Math.min(...P.map(p=>p[i]))+r));
 if(lo.some((v,i)=>v>hi[i]))return false;
 if(individualOnly)return lo.reduce((s,x)=>s+x,0)<=n&&hi.reduce((s,x)=>s+x,0)>=n;
 const K=[1,2,3],pl=K.map(i=>Math.max(...P.map(p=>p[0]+p[i]))-r),
 ph=K.map(i=>Math.min(...P.map(p=>p[0]+p[i]))+r);
 let l=lo[0],h=hi[0],good=true;
 function bound(a,b){if(a>0)h=Math.min(h,b/a);else if(a<0)l=Math.max(l,b/a);else if(b<0)good=false;}
 for(const [j,i] of K.entries()){
  if(pl[j]>ph[j])return false;
  l=Math.max(l,pl[j]-hi[i]);h=Math.min(h,ph[j]-lo[i]);
 }
 for(let m=0;m<8;m++){
  let b=0,c=0,k=0;
  for(let j=0;j<3;j++){
   if(m>>j&1){b+=pl[j];c+=ph[j];k++;}
   else{b+=lo[j+1];c+=hi[j+1];}
  }
  bound(1-k,n-b);bound(k-1,c-n);
 }
 return good&&l<=h;
}
const L=laws(n),C=laws(2*n),tv=(p,q)=>p.reduce((s,x,i)=>s+Math.abs(2*x-q[i]),0)/2;
const masks=L.map(p=>Array.from({length:n+1},(_,r)=>C.reduce((s,q,i)=>tv(p,q)<=2*r?s|1n<<BigInt(i):s,0n)));
const o={inputDenominator:n,centerDenominator:2*n,triples:0,checks:0,coordinateFalseApproval:0,maxRadiusGapUnits:0,example:null};
for(let a=0;a<L.length;a++)for(let b=a;b<L.length;b++)for(let c=b;c<L.length;c++){
 const P=[L[a],L[b],L[c]];let minCoord=n,minJoint=n;o.triples++;
 for(let r=n;r>=0;r--){
  const v=reduced(P,r,false),w=!!(masks[a][r]&masks[b][r]&masks[c][r]),z=reduced(P,r,true);
  if(v!==w||v&&!z)throw Error("oracle");
  o.checks++;o.coordinateFalseApproval+=+(z&&!v);
  if(z)minCoord=r;if(v)minJoint=r;
 }
 if(minJoint-minCoord>o.maxRadiusGapUnits){o.maxRadiusGapUnits=minJoint-minCoord;o.example={P,minCoord,minJoint};}
}
console.log(JSON.stringify(o,null,2));
