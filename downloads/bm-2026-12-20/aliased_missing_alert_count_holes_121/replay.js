"use strict";
function blocks(w){
 const n={a:0,b:0,c:0};
 for(let i=0;i<w.length;i++)if(w[i] in n&&w[i]!==w[i-1])n[w[i]]++;
 return n;
}
const names="abc";
function vals(w,k){
 const count=w.match(/1+/g)??[];
 return count.filter(r=>r.length>=k).length;
}
function values(w,k){
 const hits=[];
 for(let mask=0;mask<8;mask++){
  const s=w.replace(/[abc]/g,v=>String(mask>>names.indexOf(v)&1));hits.push(vals(s,k));
 }
 return hits;
}
function holes(xs){
 const a=[...new Set(xs)].sort((x,y)=>x-y);let h=0;
 for(let i=1;i<a.length;i++)h=Math.max(h,a[i]-a[i-1]-1);
 return h;
}
let fixtures=0,edges=0,intervals=0,gapped=0,tighterThanOccurrences=0;
for(let len=1;len<=7;len++)for(let v=0;v<5**len;v++){
 let w="",u=v;for(let i=0;i<len;i++){w+="01abc"[u%5];u=Math.floor(u/5);}
 const n=blocks(w),ceil=Math.max(0,...Object.values(n))-1;
 if(Math.max(...Object.values(n))<Math.max(...[...names].map(a=>w.split(a).length-1)))tighterThanOccurrences++;
 for(let k=1;k<=Math.min(4,len);k++){
  fixtures++;const hits=values(w,k);const h=holes(hits);
  if(h>Math.max(0,ceil))throw Error("hole bound");
  if(h)gapped++;else intervals++;
  for(let a=0;a<3;a++)for(let m=0;m<8;m++)if(!(m>>a&1)){
   if(Math.abs(hits[m]-hits[m|(1<<a)])>n[names[a]])throw Error("edge bound");edges++;
  }
 }
}
const sharp=[];
for(let b=1;b<=24;b++){
 const split=Array(b).fill("a1").join("0"),joined="a".repeat(b)+"1";
 const s=[...new Set(values(split,2))],j=[...new Set(values(joined,2))];
 if(s.join()!=[0,b].join()||j.join()!=="0,1")throw Error("sharp");
 sharp.push({copies:b,splitPossible:s,joinedPossible:j,splitHole:holes(s),joinedHole:holes(j)});
}
console.log(JSON.stringify({fixtures,edges,intervals,gapped,tighterThanOccurrences,sharp}));
