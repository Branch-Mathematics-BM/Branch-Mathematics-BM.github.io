"use strict";
const ck=(p,m)=>{if(!p)throw Error(m)};
const parity=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;x^=x>>>2;x^=x>>>1;return x&1};
const Q=x=>(((x&1)&& (x&2))?1:0)|(((x&1)&&(x&4))?2:0)|(((x&2)&&(x&4))?4:0);
const N=x=>((x&1)<<2)|(x&2)|((x&4)>>2), c=x=>x===7?1:0;
const bit=u=>u&-u, dot=(a,b)=>parity(a&b);
const F=(u,y)=>dot(N(u),y)!==c(u);
let checks={derivative:0,differentialSupport:0,linearMaps:0,linearConditions:0,arbitraryReceipts:0,decoderStates:0,independentPairs:0,linearTwoBitKernels:0,smallCodim:0,smallTransversals:0};
let allowed=[];
for(let u=1;u<8;u++){
 let D=new Set;
 for(let x=0;x<8;x++){let d=Q(x)^Q(x^u);D.add(d);ck(!F(u,d),"derivative");checks.derivative++}
 for(let y=0;y<8;y++){ck(D.has(y)===!F(u,y),"support");checks.differentialSupport++}
 allowed.push([u,[...D].sort((a,b)=>a-b)]);
}
const linear=(u,a,b,d)=>(u&1?a:0)^(u&2?b:0)^(u&4?d:0);
let histogram=Array(8).fill(0),missingWitness=Array(8).fill(null);
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let d=0;d<8;d++){
 let fail=[];for(let u=1;u<8;u++){if(F(u,linear(u,a,b,d)))fail.push(u);checks.linearConditions++}
 ck(fail.length%2===1,"odd obstruction");histogram[fail.length]++;checks.linearMaps++;
 if(fail.length===1&&!missingWitness[fail[0]])missingWitness[fail[0]]=[a,b,d];
}
ck(missingWitness.slice(1).every(Boolean),"essential constraints");
const span=vs=>{let s=[0];for(let v of vs)if(!s.includes(v))s=s.concat(s.map(x=>x^v));return s};
const conflict=(x,y)=>x===0?y!==0:F(x,y);
let twoDim=0;
for(let a=1;a<64;a++)for(let b=a+1;b<64;b++){let S=[a,b,a^b];checks.linearTwoBitKernels++;if(S.every(z=>!conflict(z&7,z>>3)))twoDim++}
ck(twoDim>0,"four-bit witness");
// Receiver observations computed directly: quotient representative of x and
// one adjusted y parity.  Decoder uses the observation and the receipt.
function localObs(x,y,u){
 let l=dot(x,bit(u)), rep=x^(l?u:0);
 return [rep,dot(N(u),y)^((1^c(u))*l),l];
}
function trial(blocks){
 const q=1<<(3*blocks), n=q*q;
 let mappings=Array.from({length:1+7*blocks},()=>new Map), counts=Array(mappings.length).fill(0), labels=new Set;
 let linearMappings=Array.from({length:mappings.length},()=>new Map), linearLabels=new Set;
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){
  let z=0,k=0;
  for(let b=0;b<blocks;b++){z|=(Q(x>>(3*b)&7)^(y>>(3*b)&7))<<(3*b); k|=((x>>(3*b+2)&1) | ((y>>(3*b)&7)<<1))<<(4*b)}
  labels.add(z);linearLabels.add(k);
  let observations=[[x,y]];
  for(let b=0;b<blocks;b++)for(let u=1;u<8;u++){
   let [rep,s,l]=localObs(x>>(3*b)&7,y>>(3*b)&7,u);
   observations.push([rep*2+s,l]);
   let zz=z>>(3*b)&7;
   ck((s^dot(N(u),zz)^dot(N(u),Q(rep)))===l,"explicit receiver");checks.decoderStates++;
  }
  for(let j=0;j<observations.length;j++){let [o,t]=observations[j], key=o*q+z, old=mappings[j].get(key);ck(old===undefined||old===t,"nonlinear independent observation");mappings[j].set(key,t);let lk=o*(1<<(4*blocks))+k, lo=linearMappings[j].get(lk);ck(lo===undefined||lo===t,"linear independent observation");linearMappings[j].set(lk,t);checks.arbitraryReceipts+=2;}
 }
 return {blocks,states:n,receivers:mappings.length,nonlinearLabels:labels.size,linearLabels:linearLabels.size,exactObservationCells:mappings.map(m=>m.size),linearObservationCells:linearMappings.map(m=>m.size)};
}
let product=[trial(1),trial(2)];
for(let a=0;a<64;a++)for(let b=0;b<64;b++){
 let [x,y]=[a&7,a>>3],[xx,yy]=[b&7,b>>3];
 let o= x===xx && y!==yy;
 for(let u=1;u<8;u++){let A=localObs(x,y,u),B=localObs(xx,yy,u);if(A[0]===B[0]&&A[1]===B[1]&&A[2]!==B[2])o=true}
 ck(o===conflict(x^xx,y^yy),"independent conflict");checks.independentPairs++;
}
// All possible normalized graph transversals of quotient dimensions 1 and 2
// over up to four output bits; their difference sets contain a linear graph.
for(let k=1;k<=4;k++){let q=1<<k;
 for(let a=0;a<q;a++){checks.smallTransversals++;ck(span([1|(a<<1)]).length===2,"one dimension")}
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let d=0;d<q;d++){
  let T=[0,1|(a<<2),2|(b<<2),3|(d<<2)],D=new Set;
  for(let x of T)for(let y of T)D.add(x^y);
  let U=span([T[1],T[2]]);ck(U.length===4&&U.every(z=>D.has(z)),"two dimension");checks.smallTransversals++;checks.smallCodim+=4;
 }
}
console.log(JSON.stringify({checks,allowed,linearFailureHistogram:histogram,removingOneConstraintAllowsLinear:missingWitness.slice(1),linearRankFourKernel:[0,1,2,3],validUnorderedBasisPairsForTwoDimKernel:twoDim,product},null,2));
