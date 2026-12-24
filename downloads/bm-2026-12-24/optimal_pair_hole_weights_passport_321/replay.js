"use strict";
const pop=x=>{let v=0;for(;x;x&=x-1)v++;return v};
let S={graphs:0,skippedLargeAlpha:0,matchingEdgesChecked:0,weightEdgesChecked:0,ternaryChecks:0,ternaryLeaves:0,improved:0,widthImproved:0,occupancyChecks:0,examples:[],widthExample:null,maxGain:0};
function calc(n,E,doBrute,occupancy){
 const N=1<<n,edgeSet=new Set(E),H=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let h=(1<<i)|(1<<j);if(!edgeSet.has(h))H.push(h);}
 const indep=m=>E.every(e=>(m&e)!==e);
 for(let m=0;m<N;m++)if(pop(m)>=6&&indep(m)){S.skippedLargeAlpha++;return;}
 S.graphs++;
 const A=H.map(h=>H.map((g,j)=>!(h&g)&&indep(h|g)?j:-1).filter(j=>j>=0));
 // Bipartite double-cover maximum matching via augmenting paths.
 const right=Array(H.length).fill(-1);
 function aug(i,seen){
  for(const j of A[i])if(!seen[j]){seen[j]=true;if(right[j]<0||aug(right[j],seen)){right[j]=i;return true;}}
  return false;
 }
 let m=0;for(let i=0;i<H.length;i++)m+=Number(aug(i,Array(H.length).fill(false)));
 const left=Array(H.length).fill(-1);
 for(let j=0;j<H.length;j++)if(right[j]>=0){let i=right[j];if(left[i]>=0||!A[i].includes(j))throw Error("match");left[i]=j;}
 // Alternating reachability from unmatched left vertices.
 let zl=left.map(j=>j<0),zr=right.map(()=>false),q=zl.flatMap((v,i)=>v?[i]:[]);
 for(let t=0;t<q.length;t++){let i=q[t];for(let j of A[i])if(left[i]!==j&&!zr[j]){zr[j]=true;let l=right[j];if(l<0)throw Error("augmenting");if(!zl[l]){zl[l]=true;q.push(l);}}}
 let coverL=zl.map(v=>!v),coverR=zr,cover=coverL.filter(Boolean).length+coverR.filter(Boolean).length;
 if(cover!==m)throw Error("cover cardinality");
 let w=H.map((_,i)=>2-Number(coverL[i])-Number(coverR[i])); // twice hole weight
 for(let i=0;i<H.length;i++)for(let j of A[i]){
  if(!coverL[i]&&!coverR[j])throw Error("cover");S.matchingEdgesChecked++;
  if(w[i]+w[j]>2)throw Error("weight");S.weightEdgesChecked++;
 }
 let W=w.reduce((a,b)=>a+b,0),old=H.reduce((a,h,i)=>a+(A[i].length?1:2),0);
 if(W!==2*H.length-m||W<old)throw Error("objective");
 if(doBrute){
  let best=0,vals=[];
  function rec(i,sum){
   S.ternaryChecks++;
   if(sum+2*(H.length-i)<=best)return;
   if(i===H.length){best=Math.max(best,sum);S.ternaryLeaves++;return;}
   for(let x=2;x>=0;x--)if(A[i].every(j=>j>=i||vals[j]+x<=2)){vals[i]=x;rec(i+1,sum+x);}
  }rec(0,0);if(best!==W)throw Error("ternary optimum "+n);
 }
 const base=1+n+E.length,coef=base+W/2,prior=base+old/2;
 function width(c){return Math.ceil(Math.log2(Math.ceil(N/Math.floor(N/c))));}
 if(coef>prior){S.improved++;const gain=coef-prior;let item={n,edges:E.map(e=>Array.from({length:n},(_,i)=>i).filter(i=>e>>i&1)),oldCoefficient:prior,coefficient:coef,matching:m,weights:H.map((h,i)=>[h,w[i]/2]),oldWidth:width(prior),width:width(coef)};
  if(gain>S.maxGain){S.maxGain=gain;S.examples=[item];}
  if(width(coef)>width(prior)){S.widthImproved++;if(!S.widthExample)S.widthExample=item;}
 }
 if(occupancy){
  const B=[0,...Array.from({length:n},(_,i)=>1<<i),...E],C=[];
  const allowed=x=>pop(x)>4||pop(x)===4&&indep(x);
  for(let x=0;x<N;x++)if(C.every(y=>allowed(x^y)))C.push(x);
  let counts=new Int16Array(N),holes=new Int16Array(N);
  for(let c of C){for(let b of B)counts[c^b]++;for(let i=0;i<H.length;i++)holes[c^H[i]]+=w[i];}
  for(let i=0;i<N;i++){if(counts[i]>1||counts[i]&&holes[i]||holes[i]>2)throw Error("occupancy");S.occupancyChecks++;}
  if(C.length*(2*base+W)>2*N)throw Error("packing");
 }
}
for(let n=3;n<=6;n++){
 let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push((1<<i)|(1<<j));
 for(let mask=0;mask<2**P.length;mask++)calc(n,P.filter((_,i)=>mask>>i&1),n<=5,mask%17===0);
}
let seed=321;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
for(let n=7;n<=10;n++)for(let z=0;z<500;z++){
 let p=.15+.7*rnd(),E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd()<p)E.push((1<<i)|(1<<j));
 calc(n,E,false,z%8===0);
}
// Explicit optimal 5-bit receipt for K3 plus three isolated coordinates.
let masks=[0,1,2,4,8,16,32,3,5,6],seen=new Map(),checks=0;
for(let x=0;x<64;x++){
 const receipt=(x&32)?(x^63)&31:x&31;
 for(let mask of masks){
  const visible=63^mask;
  for(let f of [0,1,2,4,8,16,32].filter(f=>!(f&mask))){
   let y=(x^f)&visible,key=[receipt,mask,y].join(",");
   if(seen.has(key)&&seen.get(key)!==x)throw Error("explicit decoding");
   seen.set(key,x);checks++;
  }
 }
}
S.explicitOptimal={n:6,receiptBits:5,decodeChecks:checks};
console.log(JSON.stringify(S));
