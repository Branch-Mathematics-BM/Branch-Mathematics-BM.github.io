"use strict";
const H=[1,2,3,7,8,9],mask=H.reduce((a,j)=>a|(1<<j),0),intervals=[];
for(let l=0;l<H.length;l++)for(let r=l+1;r<=H.length;r++)intervals.push([l,r]);
const bit=(w,i)=>(w>>>i)&1;
const sum=(w,h)=>h.reduce((s,i)=>s+bit(w,i),0);
function run(w){
 let r=0,m=0;
 for(let j=0;j<12;j++){r=bit(w,j)?r+1:0;m=Math.max(m,r);}
 return m;
}
const base=new Map(),R=Array.from({length:4096},(_,w)=>run(w));
for(let w=0;w<4096;w++){
 const key=[w&~mask,sum(w,H.slice(0,3)),sum(w,H.slice(3))].join(",");
 if(!base.has(key))base.set(key,[]);
 base.get(key).push(w);
}
const crossing=intervals.findIndex(([l,r])=>l===1&&r===5);
function study(ks,identity=false){
 const constraints=new Set();let pairs=0,crossingUndetermined=0,example=null;
 for(const words of base.values())for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){
   const a=words[i],b=words[j];
   if(!identity&&!ks.some(k=>(R[a]>=k)!==(R[b]>=k)))continue;
   let u=0;
   intervals.forEach(([l,r],index)=>{const h=H.slice(l,r);if(sum(a,h)!==sum(b,h))u|=1<<index;});
   if(!u)throw Error("unseparated");
   if(!(u&(1<<crossing))){crossingUndetermined++;example??={a,b,longest:[R[a],R[b]]};}
   pairs++;constraints.add(u);
 }
 const counts=[],tested=[];
 let design;
 for(let k=0;k<=6;k++){
   let adequate=0,num=0;
   function choose(j,m,d){
     if(d===0){num++;if([...constraints].every(c=>c&m)){adequate++;design??=m;}return;}
     for(let s=j;s<=intervals.length-d;s++)choose(s+1,m|(1<<s),d-1);
   }
   choose(0,0,k);counts.push(adequate);tested.push(num);if(adequate)break;
 }
 const selected=intervals.filter((_,j)=>design&(1<<j));
 for(const words of base.values()){
   const cells=new Map();
   for(const w of words){
     const key=selected.map(([l,r])=>sum(w,H.slice(l,r))).join(",");
     const label=identity?String(w&mask):ks.map(k=>R[w]>=k).join(",");
     if(cells.has(key)&&cells.get(key)!==label)throw Error("group replay");
     cells.set(key,label);
   }
 }
 return {targets:ks,conflictingPairs:pairs,uniqueSeparationMasks:constraints.size,crossingUndetermined,counts,tested,example,oneDesign:selected.map(([l,r])=>[H[l],H[r-1]+1])};
}
console.log(JSON.stringify({hiddenPositions:H,distinctIntervalTypes:intervals.length,baseFibers:base.size,designs:[[3],[4],[3,4]].map(k=>study(k)),fullHiddenIdentity:study([],true)},null,2));
