"use strict";
let seed=0x3dc591a5;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const choose=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
function block(n,a,b){return Array.from({length:n+1},(_,k)=>choose(a,k)*choose(n-a,b-k));}
function mul(A,B){const C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)if(A[i])for(let j=0;j<B.length;j++)if(B[j])C[i+j]+=A[i]*B[j];return C;}
const sum=A=>A.reduce((a,b)=>a+b,0n);
const bit=n=>n?1+bit(n&(n-1)):0;
function oracle(S){
 const lists=S.map(([n,a,b])=>Array.from({length:1<<n},(_,i)=>i).filter(i=>bit(i)===b).map(i=>bit(i&((1<<a)-1))));
 const C=Array(S.reduce((a,r)=>a+r[0],1)).fill(0n);
 function walk(i,k){if(i===lists.length){C[k]++;return;}for(const x of lists[i])walk(i+1,k+x);}
 walk(0,0);return C;
}
const frac=(a,b)=>({num:String(a),den:String(b),approx:Number(a*10n**16n/b)/1e16});
const tail=(P,k)=>frac(sum(P.slice(k)),sum(P));
const stats={fixtures:2400,coefficients:0,assignments:0,heterogeneous_tail_checks:0};
for(let i=0;i<stats.fixtures;i++){
 const S=Array.from({length:2+i%2},()=>{const n=2+rng(5);return [n,rng(n+1),rng(n+1)];});
 const A=S.map(z=>block(...z)),P=A.reduce(mul,[1n]),Q=oracle(S);
 if(!P.every((x,k)=>Q[k]===x))throw Error("assignment oracle");
 stats.coefficients+=P.length;stats.assignments+=Number(sum(Q));
 const tilt=(W,q)=>W.map((c,j)=>c*q**BigInt(W.length-1-j)); // odds 1/q
 const R=A.map(W=>tilt(W,1n+BigInt(rng(4)))).reduce(mul,[1n]);
 for(let j=0;j<P.length;j++){
    if(sum(R.slice(j))*sum(P)>sum(P.slice(j))*sum(R))throw Error("componentwise null");
    stats.heterogeneous_tail_checks++;
 }
}
const tables=[[80,60,60,44],[80,20,20,4]],observed=48;
const strat=tail(tables.map(z=>block(...z)).reduce(mul,[1n]),observed);
const pooled=tail(block(160,80,80),observed);
if(pooled.approx>=.05||strat.approx<=.05||tables.some(([n,a,b,k])=>n*k>=a*b))throw Error("adversary");
console.log(JSON.stringify({stats,simpson:{tables,observed,pooled,stratified:strat},same_total_nonhomogeneous_case:{strata:[[4,2,2],[4,2,2]],overlapChoices:[[2,0],[1,1]],target:"either stratum has overlap 2",answers:[true,false]}},null,2));
