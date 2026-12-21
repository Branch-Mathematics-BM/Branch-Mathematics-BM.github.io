"use strict";
function ranges(p,M,D,k,shared,trace=false){
 const start=[D-p,p,...Array(k-2).fill(0)],layers=[];let C=new Map([[start.join(","),start]]);
 for(const m of M){
   const N=new Map(),back=new Map(),cap=[m[0]+m[2],m[1]+m[3]];
   for(const c of C.values()){
     const a=Array(k).fill(0),t=c.reduce((s,v)=>s+v,0);
     function step(j,u){
       if(j===k){
         const v=u-a[0],positive=t-c[0];
         if(shared&&(v>m[3]||positive-v>m[2]))return;
         const q=[t-u,...a.slice(0,-1)];
         if(q[0]>cap[0]||q.slice(1).reduce((s,x)=>s+x,0)>cap[1])return;
         const key=q.join(",");N.set(key,q);if(trace&&!back.has(key))back.set(key,[c.join(","),a.slice()]);return;
       }
       const lo=Math.max(0,c[j]-m[j===0?0:2]),hi=Math.min(c[j],m[j===0?1:3]);
       for(let x=lo;x<=hi;x++){a[j]=x;step(j+1,u+x);}
     }
     step(0,0);
   }
   C=N;if(trace)layers.push(back);
 }
 const levels=[...C.values()].map(c=>D-c.reduce((s,x)=>s+x,0));
 const B=[Math.min(...levels),Math.max(...levels)];
 if(!trace)return B;
 let key=[...C.keys()][levels.indexOf(B[1])];const picks=[];
 for(let i=layers.length-1;i>=0;i--){const [previous,a]=layers[i].get(key);picks.unshift(a);key=previous;}
 let words=Array.from({length:D},(_,i)=>+(i>=D-p));
 const trailing=w=>{let r=0;for(let i=31;i>=0;i--){if((w>>>i)&1)r++;else break;}return r;};
 const alerted=(w,i)=>{let r=0;for(let j=0;j<=i;j++){r=(((w>>>j)&1)?r+1:0);if(r>=k)return true;}return false;};
 const maskAt=(w,i)=>{let r=0;for(let j=i;j>=0&&((w>>>j)&1);j--)r++;return r;};
 for(let i=0;i<M.length;i++){
   const need=picks[i].slice(),left=M[i].slice(),active=[],dead=[];
   words.forEach(w=>(alerted(w,i)?dead:active).push(w));
   const next=[];
   for(const w of active){const r=maskAt(w,i),a=(w>>>i)&1,b=+(need[r]>0);if(b)need[r]--;
     left[2*a+b]--;if(left[2*a+b]<0)throw Error("active allocation");next.push(w|(b<<(i+1)));}
   for(const w of dead){const a=(w>>>i)&1,b=+(left[2*a+1]>0);left[2*a+b]--;
     if(left[2*a+b]<0)throw Error("residual allocation");next.push(w|(b<<(i+1)));}
   if(left.some(Boolean)||need.some(Boolean))throw Error("leftover");
   words=next;
 }
 if(words.filter(w=>alerted(w,M.length)).length!==B[1])throw Error("law alert");
 for(let i=0;i<M.length;i++){
   const q=[0,0,0,0];for(const w of words)q[(2*((w>>>i)&1))+((w>>>(i+1))&1)]++;
   if(String(q)!==String(M[i]))throw Error("law table");
 }
 return {bounds:B,words};
}

let cases=0,contractCount=0,first=null,seed=178,moreThanHalf=0;
function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>11)%n;}
function check(D,p,M,scale){
 const Q=M.map(row=>row.map(x=>scale*x));contractCount++;
 for(const k of [3,4,5])if(k<=M.length+1){
   const a=ranges(p,M,D,k,true),b=ranges(p*scale,Q,D*scale,k,true);
   if(b[0]>a[0]*scale||b[1]<a[1]*scale)throw Error("refinement containment");
   if(b[0]!==a[0]*scale||b[1]!==a[1]*scale){
     first??={D,p,M,k,scale,coarse:a,refined:b};return;
   }
   cases++;
 }
}
for(const [D,max] of [[2,8],[3,6]])for(let n=3;n<=max;n++){
 for(let p=0;p<=D;p++){
  function expand(prev,M){
    if(M.length===n-1){check(D,p,M,2);return;}
    for(let b=0;b<=D-prev;b++)for(let d=0;d<=prev;d++)expand(b+d,M.concat([[D-prev-b,b,prev-d,d]]));
  }
  expand(p,[]);
 }
}
for(let trial=0;trial<1600;trial++){
 const D=3+random(4),n=6+random(7),p=random(D+1);let r=p;const M=[];
 for(let j=1;j<n;j++){const b=random(D-r+1),d=random(r+1);M.push([D-r-b,b,r-d,d]);r=b+d;}
 check(D,p,M,trial%2?2:3);if(first)break;
}
const witness=ranges(first.p*first.scale,first.M.map(q=>q.map(v=>v*first.scale)),first.D*first.scale,first.k,true,true);
console.log(JSON.stringify({cases,contractCount,first,witness,exhaustiveD2Through:8,exhaustiveD3Through:6,extraRandomLimit:1600},null,2));
