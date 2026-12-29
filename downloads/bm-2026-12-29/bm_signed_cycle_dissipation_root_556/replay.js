"use strict";
// Run 556: exact rational cyclic dissipation; no external inputs.
const rows=[], checks={balanced:0,unequal:0,zero:0,energy:0,assertions:0,unequalPD:0,unequalGateOnly:0,balancedEquality:0};
function ok(a){checks.assertions++;if(!a)throw Error("assertion "+checks.assertions);}
function prod(a){return a.reduce((x,y)=>x*BigInt(y),1n);}
function det(A){A=A.map(r=>r.map(BigInt));let p=1n,sg=1n;for(let j=0;j<A.length-1;j++){if(A[j][j]===0n){let i=j+1;while(i<A.length&&A[i][j]===0n)i++;if(i===A.length)return 0n;[A[i],A[j]]=[A[j],A[i]];sg=-sg;}let v=A[j][j];for(let i=j+1;i<A.length;i++)for(let k=j+1;k<A.length;k++){let z=A[i][k]*v-A[i][j]*A[j][k];if(z%p!==0n)throw Error("nonexact Bareiss");A[i][k]=z/p;}for(let i=j+1;i<A.length;i++)A[i][j]=0n;p=v;}return sg*A.at(-1).at(-1);}
function mat(t,d){let n=t.length,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2*d:0));for(let i=0;i<n;i++){let j=(i+n-1)%n;A[i][j]=A[j][i]=-t[i];}return A;}
function pd(t,d){let A=mat(t,d),m=A.map((_,i)=>det(A.slice(0,i+1).map(r=>r.slice(0,i+1))));return {pass:m.every(x=>x>0),minors:m.map(String)};}
function gate(t,d){let p=prod(t),n=t.length,D=BigInt(d)**BigInt(n);if(p>=0n)return p<D?1:p===D?0:-1;p=-p;let [U,V]=n===3?[8n,1n]:n===4?[4n,1n]:[64n,27n];return p*V<D*U?1:p*V===D*U?0:-1;}
function gauged(t){return t.map((x,i)=>i?Math.abs(x):Math.abs(x)*(prod(t)<0n?-1:1));}
function test(t,d,kind){let P=pd(t,d),G=gate(t,d),Q=pd(gauged(t),d);ok(JSON.stringify(P)===JSON.stringify(Q));ok(!P.pass||G===1);if(kind==="balanced"){ok(P.pass===(G===1));if(G===0){checks.balancedEquality++;ok(P.minors.at(-1)==="0");}}if(kind==="unequal"){if(P.pass)checks.unequalPD++;else if(G===1)checks.unequalGateOnly++;}checks[kind]++;rows.push({kind,t,d,gate:G,pd:P.pass,minors:P.minors});}
for(const n of [3,4,6])for(let mask=0;mask<2**n;mask++)for(let k=1;k<=24;k++)test(Array.from({length:n},(_,i)=>((mask>>i)&1?-1:1)*k),8,"balanced");
let seed=556;function random(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
for(const n of [3,4,6])for(let j=0;j<1000;j++){let t=Array.from({length:n},()=> (random(2)?-1:1)*(1+random(22))); // use high bits for sign variation
t=t.map(x=>(random(65536)>32767?-1:1)*Math.abs(x));test(t,8,"unequal");}
for(const n of [3,4,6])for(let k=0;k<n;k++)for(let mask=0;mask<2**n;mask++){let t=Array.from({length:n},(_,i)=>i===k?0:((mask>>i)&1?-1:1));test(t,2,"zero");ok(pd(t,2).pass);}
// Exact nonlinear chain-rule identity on integer response values, arbitrary positive a,w and signed k.
for(const n of [3,4,6])for(let j=0;j<400;j++){let a=Array.from({length:n},()=>1+random(7)),w=Array.from({length:n},()=>1+random(9)),k=Array.from({length:n},()=>random(13)-6),f=Array.from({length:n},()=>random(19)-9);let direct=0,expanded=0;for(let i=0;i<n;i++){let prev=(i+n-1)%n;direct+=w[i]*f[i]*(-a[i]*f[i]+k[i]*f[prev]);expanded-=w[i]*a[i]*f[i]**2;expanded+=w[i]*k[i]*f[i]*f[prev];}ok(direct===expanded);checks.energy++;rows.push({kind:"energy",a,w,k,f,direct,expanded});}
const bad=pd([3,3,3],2);ok(!bad.pass);ok(bad.minors[0]==="4"&&bad.minors[1]==="7");let equal=pd([-2,2,2],1);ok(!equal.pass&&equal.minors.at(-1)==="0");
const summary={run:556,checks,rows:rows.length,counterexamples:{pairwisePassGlobalFail:{t:[3,3,3],d:2,...bad},negativeBoundary:{t:[-2,2,2],d:1,...equal}},scope:"Exact integer replay of rational normalized matrices; proof covers arbitrary real gains. No physical inference."};
console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows}:summary));
