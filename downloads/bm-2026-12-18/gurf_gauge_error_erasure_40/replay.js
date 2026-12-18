"use strict";
let seed=0x4e30e091;
function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const bit=i=>1n<<BigInt(i);
function basis(k){
 const t=Array(k).fill(0n);
 return {reduce(x){for(let i=k-1;i>=0;i--)if(x&bit(i))x^=t[i];return x;},
 add(x){for(let i=k-1;i>=0;i--)if(x&bit(i)){if(t[i])x^=t[i];else{t[i]=x;return true;}}return false;},list(){return t.filter(Boolean);}};
}
function make(L){
 const N=L.reduce((a,x)=>a*x),M=3*N;
 const ind=([x,y,z])=>x+L[0]*(y+L[1]*z);
 const pos=i=>[i%L[0],Math.floor(i/L[0])%L[1],Math.floor(i/(L[0]*L[1]))];
 const step=(p,a,d)=>p.map((x,i)=>i===a?(x+L[i]+d)%L[i]:x);
 const H=[],G=Array(M).fill(0n);
 for(let i=0;i<N;i++)for(let a=0;a<3;a++){
   const p=pos(i),b=(a+1)%3,c=(a+2)%3,j=3*i+a;
   H.push(bit(i)^bit(ind(step(p,a,-1)))^(p[a]===0?bit(N+a):0n));
   for(const k of [3*i+b,3*i+c,3*ind(step(p,b,1))+c,3*ind(step(p,c,1))+b])G[k]^=bit(j);
 }
 return {L,N,M,H,G,ind};
}
function quotient({N,M,H},E,maxWeight){
 const Q=basis(N+3),R=[];let hidden=false;
 for(let j=0;j<M;j++)if(E&bit(j)){if(!Q.add(H[j]))hidden=true;}
 if(hidden)return 0;
 for(let j=0;j<M;j++)if(!(E&bit(j)))R.push(Q.reduce(H[j]));
 if(R.includes(0n))return 1;
 if(new Set(R).size!==R.length)return 2;
 if(maxWeight===2)return 3;
 const S=new Set(R);
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(S.has(R[i]^R[j]))return 3;
 return 4;
}
const pc=v=>{let n=0;while(v){v&=v-1n;n++;}return n;};
const tests=[];
for(const L of [[2,2,1],[2,2,2]]){
 const A=make(L),B=basis(A.M);for(const x of A.G)B.add(x);
 const words=[0n];for(const x of B.list())words.push(...words.map(v=>v^x));
 let masks=0,correctable=0;
 const limit=L[2]===1?1<<A.M:600;
 for(let i=0;i<limit;i++){
   const E=BigInt(L[2]===1?i:(i<300 ? (rnd()&rnd()&rnd()&((1<<A.M)-1)) : (rnd()&((1<<A.M)-1))));
   let d=4;
   for(let j=1;j<words.length;j++)d=Math.min(d,pc(words[j]&~E));
   if(d!==quotient(A,E,3))throw Error("punctured code oracle");
   masks++;correctable+=d>=3;
 }
 tests.push({L,masks,codewords:words.length,correctable});
}
const A=make([3,3,3]);
const id=(x,y,z,a)=>3*A.ind([x,y,z])+a;
const ring=y=>[0,1,2].reduce((m,x)=>m|bit(id(x,y,0,0)),0n);
const distances={noErasures:quotient(A,0n,3),singleWindingRing:quotient(A,ring(0),3),twoParallelWindingRings:quotient(A,ring(0)|ring(1),3)};
const witness=A.G[id(0,0,0,2)];
if(distances.noErasures!==4||distances.singleWindingRing!==3||distances.twoParallelWindingRings!==0||pc(witness)!==4||pc(witness&~ring(0))!==3)throw Error("physical witness");
console.log(JSON.stringify({tests,distances,explicit_weight_four_word:witness.toString(16)},null,2));
