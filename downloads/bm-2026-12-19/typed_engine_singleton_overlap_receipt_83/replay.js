"use strict";
function summary(d,r){
 const q=d.filter(x=>x===0).length;
 let cost=0;const p=[];
 for(const x of d.filter(x=>x).sort((a,b)=>a-b)){cost+=x;if(cost>r)break;p.push(x);}
 return {live:d.length>0,q,p,c:q?null:Math.min(r,d.reduce((a,x)=>a+x-1,0))};
}
function glue(A,B,I,r){
 const q=A.q+B.q-I.q, p=[];
 const c=q?null:A.c===r||B.c===r?r:Math.min(r,A.c+B.c-I.c);
 const counts=a=>{const x=Array(r+1).fill(0);for(const d of a.p)x[d]++;return x;};
 const [a,b,i]=[A,B,I].map(counts);
 let rem=r;
 for(let d=1;d<=rem;d++){
  const m=Math.floor(rem/d),available=a[d]>=m||b[d]>=m?m:Math.min(m,a[d]+b[d]-i[d]);
  if(available<0)throw Error("negative valid count");
  for(let j=0;j<available;j++)p.push(d);
  rem-=available*d;
 }
 return {live:A.live||B.live,q,p,c};
}
const blocks=[[]];
for(let a=0;a<=5;a++){blocks.push([a]);for(let b=a;b<=5;b++)blocks.push([a,b]);}
let cases=0, correctedTruncation=0;
for(let r=0;r<=9;r++)for(const a of blocks)for(const b of blocks)for(const i of blocks){
 const A=summary([...a,...i],r),B=summary([...b,...i],r),I=summary(i,r);
 const exact=summary([...a,...b,...i],r),got=glue(A,B,I,r);
 if(JSON.stringify(exact)!==JSON.stringify(got))throw Error("comparison");
 if(I.p.length&&A.p.length+B.p.length-I.p.length!==exact.p.length)correctedTruncation++;
 cases++;
}
const X=summary([1,2],2),I1=summary([1],2),I2=summary([2],2);
const example={r:2,groupSizes:[2,2],intersectionSize:1,left:X,right:X,
 overlapDeficitOne:glue(X,X,I1,2),overlapDeficitTwo:glue(X,X,I2,2)};
if(example.overlapDeficitOne.p.length!==1||example.overlapDeficitTwo.p.length!==2)throw Error("example");
console.log(JSON.stringify({cases,correctedTruncation,example},null,2));
