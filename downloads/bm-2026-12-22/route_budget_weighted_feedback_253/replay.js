function count(m,c,B){
 let M=new Map([[0,1n]]);for(let i=0;i<m.length;i++){
  const N=new Map();for(const [k,v] of M){N.set(k,(N.get(k)||0n)+v);if(k+c[i]<=B)N.set(k+c[i],(N.get(k+c[i])||0n)+v*BigInt(m[i]-1));}M=N;
 }
 return [...M.values()].reduce((a,b)=>a+b,0n);
}
function enumerate(m,c,B){
 const out=[];
 function rec(i,k,a){if(i===m.length){out.push(a);return;}for(let v=0;v<m[i];v++){const z=k+(v===0?0:c[i]);if(z<=B)rec(i+1,z,[...a,v]);}}
 rec(0,0,[]);return out;
}
function binom(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function sparseCount(T,m,k){let z=0n;for(let j=0;j<=Math.min(k,T-1);j++)z+=binom(T-1,j)*BigInt(m-1)**BigInt(j);return z;}
function weightedReplay(W,caps,den){
 // A hidden route is sampled with an integer marked mass p_i; any residual mass is neutral on route 0.
 const p=[];let left=den;for(const e of caps){const v=Math.min(e,left);p.push(v);left-=v;}
 let fixed=Array(W.length).fill(0),adapt=0;
 // On nonneutral route j, the deterministic output labels reveal W[j], and only matching word changes final bit.
 // Full transcript half-L1 numerator is the marked mass, because the two final bits are disjoint.
 for(let j=0;j<W.length;j++){
  adapt+=p[j];
  for(let i=0;i<W.length;i++)if(W[i].every((v,k)=>v===W[j][k]))fixed[i]+=p[j];
 }
 if(adapt!==Math.min(den,caps.reduce((a,b)=>a+b,0))||fixed.some((v,i)=>v>caps[i]))throw Error("sharp weighted");
 return {adapt,fixed};
}
let countChecks=0,wordChecks=0,weightedCases=0,weightedPairChecks=0,uniformChecks=0,examples=[];
for(let T=2;T<=8;T++)for(const m of [2,3,4])for(let k=0;k<=T-1;k++){
 const M=Array(T-1).fill(m),C=Array(T-1).fill(1),W=enumerate(M,C,k),n=count(M,C,k);
 if(n!==BigInt(W.length)||n!==sparseCount(T,m,k))throw Error("count");countChecks++;wordChecks+=W.length;
 if(W.length<=1024){const u=weightedReplay(W,W.map(()=>1),W.length);if(u.adapt!==W.length||Math.max(...u.fixed)!==1)throw Error("uniform");uniformChecks++;weightedPairChecks+=W.length**2;}
}
let seed=253;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<300;j++){
 const n=2+Math.floor(random()*5),m=Array.from({length:n},()=>2+Math.floor(random()*3)),c=Array.from({length:n},()=>1+Math.floor(random()*5)),B=Math.floor(random()*12);
 const W=enumerate(m,c,B);if(BigInt(W.length)!==count(m,c,B))throw Error("weighted count");countChecks++;wordChecks+=W.length;
 if(W.length<=512){
  const den=100+Math.floor(random()*1000),caps=W.map(()=>Math.floor(random()*15)),r=weightedReplay(W,caps,den);weightedCases++;weightedPairChecks+=W.length**2;
  if(r.adapt>den)throw Error("normalization");
 }
}
for(const [T,m,k] of [[10,2,1],[100,2,1],[100,4,1],[100,4,2],[100,4,5],[1000,4,3]])examples.push({T,m,k,sharpFactor:sparseCount(T,m,k).toString(),predeclaredSlotFactor:(BigInt(m)**BigInt(k)).toString()});
console.log(JSON.stringify({countChecks,wordChecks,weightedCases,weightedPairChecks,uniformChecks,examples},null,2));
