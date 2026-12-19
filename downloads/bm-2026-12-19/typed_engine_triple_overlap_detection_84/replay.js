"use strict";
function summary(d,r){
 const q=d.filter(x=>!x).length,p=[];let c=0;
 for(const x of d.filter(Boolean).sort((a,b)=>a-b)){c+=x;if(c>r)break;p.push(x);}
 return {live:d.length>0,q,p,c:q?null:Math.min(r,d.reduce((z,x)=>z+x-1,0))};
}
const masks=[1,2,3,4,5,6,7], single=[1,2,4];
const sign=[0,1,1,-1,1,-1,-1,1];
const ie=(v)=>masks.reduce((s,j)=>s+sign[j]*v(j),0);
function combine(H,r){
 const q=ie(j=>H[j].q);
 const c=q?null:single.some(j=>H[j].c===r)?r:Math.min(r,ie(j=>H[j].c));
 const count=Array.from({length:8},()=>Array(r+1).fill(0));
 for(const j of masks)for(const d of H[j].p)count[j][d]++;
 let rem=r;const p=[];
 for(let d=1;d<=rem;d++){
  const m=Math.floor(rem/d);
  const z=single.some(j=>count[j][d]>=m)?m:Math.min(m,ie(j=>count[j][d]));
  if(z<0)throw Error("incompatible test input");
  for(let k=0;k<z;k++)p.push(d);
  rem-=z*d;
 }
 return {live:single.some(j=>H[j].live),q,p,c};
}
function stats(cells,r){
 const H=[null,...masks.map(j=>summary(cells.flatMap((d,i)=>d>=0&&((i+1)&j)===j?[d]:[]),r))];
 return [H,summary(cells.filter(d=>d>=0),r)];
}
let populations=0,checks=0;
for(let x=0;x<5**7;x++){
 let z=x;const cells=masks.map(()=>{const a=z%5;z=Math.floor(z/5);return a-1;});
 for(let r=0;r<=5;r++){
  const [H,y]=stats(cells,r);
  if(JSON.stringify(combine(H,r))!==JSON.stringify(y))throw Error("direct union");
  checks++;
 }
 populations++;
}
const [A,U]=stats([-1,-1,1,-1,1,1,-1],4);
const [B,V]=stats([1,1,-1,1,-1,-1,1],4);
if(JSON.stringify(A.slice(1,7))!==JSON.stringify(B.slice(1,7))||U.p.length!==3||V.p.length!==4)throw Error("witness");
console.log(JSON.stringify({populations,checks,witness:{horizon:4,singleton:A[1],pair:A[3],tripleA:A[7],tripleB:B[7],unionA:U,unionB:V}},null,2));
