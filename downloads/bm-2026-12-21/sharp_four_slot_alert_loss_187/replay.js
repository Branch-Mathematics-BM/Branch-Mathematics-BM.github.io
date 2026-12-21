"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const pair=w=>Array.from({length:3},(_,i)=>4*i+2*((w>>i)&1)+((w>>(i+1))&1));
const features=Array.from({length:16},(_,w)=>pair(w));
const word=w=>[0,1,2,3].map(i=>(w>>i)&1).join("");
function run(D){
 const A=Array(12).fill(0),L=[],T=new Map();
 let laws=0;
 function rec(start,left){
  if(!left){
   const count=L.filter(w=>w===7).length;const k=A.join(",");
   if(!T.has(k))T.set(k,{min:count,max:count,lo:L.slice(),hi:L.slice()});
   const t=T.get(k);
   if(count<t.min){t.min=count;t.lo=L.slice();}
   if(count>t.max){t.max=count;t.hi=L.slice();}
   laws++;return;
  }
  for(let w=start;w<16;w++){for(const p of features[w])A[p]++;L.push(w);rec(w,left-1);L.pop();for(const p of features[w])A[p]--;}
 }
 rec(0,D);
 let coverLoose=0,widthPositive=0,coverGap=0;const witness=[];
 for(const [key,t] of T){
  const a=key.split(",").map(Number),q=a[7],max=Math.min(q,a[3],a[10]),min=Math.max(0,q-a[1]-a[11]),cover=Math.min(q,a[3]);
  assert(t.min===min&&t.max===max);
  coverLoose+=Number(cover>max);widthPositive+=Number(min<max);coverGap=Math.max(coverGap,cover-max);
  if(witness.length===0&&min===0&&max>0&&cover>max)witness.push({tables:[a.slice(0,4),a.slice(4,8),a.slice(8)],min,max,cover,lo:t.lo.map(word),hi:t.hi.map(word)});
 }
 return {D,laws,contracts:T.size,coverLoose,widthPositive,coverGap,witness};
}
const rows=Array.from({length:7},(_,i)=>run(i+1));
const totals=Object.fromEntries(["laws","contracts","coverLoose","widthPositive"].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)]));
console.log(JSON.stringify({totals,rows},null,2));
