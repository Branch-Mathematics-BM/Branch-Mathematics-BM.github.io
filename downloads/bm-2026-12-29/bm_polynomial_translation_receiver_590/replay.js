// Run 590: exact integer replay; node run590.js [--full]
"use strict";
let assertions=0;const check=(x,m)=>{assertions++;if(!x)throw Error(m||"assertion "+assertions)};
const key=a=>a.join(","),zero=n=>Array(n).fill(0),sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const vec=(n,k)=>{const a=zero(n);a[k]=1;return a};
let seed=590;const rand=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)%n;
function terms(p){return [...p].map(([a,c])=>[a===""?[]:a.split(",").map(Number),c])}
function add(p,a,c){const k=key(a);const v=(p.get(k)||0n)+c;if(v)p.set(k,v);else p.delete(k)}
const poly=rows=>{let p=new Map();for(let [a,c] of rows)add(p,a,BigInt(c));return p};
function mul(p,q){let r=new Map();for(let [a,c] of terms(p))for(let [b,d] of terms(q))add(r,a.map((v,j)=>v+b[j]),c*d);return r}
function sub(P,x,B){const m=B.length;let out=new Map();for(let [a,c] of terms(P)){
 let t=poly([[zero(m),c]]);
 for(let i=0;i<a.length;i++){let L=poly([[zero(m),x[i]],...B.map((b,j)=>[vec(m,j),b[i]])]);for(let q=0;q<a[i];q++)t=mul(t,L)}
 for(let [b,e] of terms(t))add(out,b,e)
 }return out}
function ev(P,x){let y=0n;for(let [a,c] of terms(P)){let t=c;for(let i=0;i<a.length;i++)t*=BigInt(x[i])**BigInt(a[i]);y+=t}return y}
function derivative(P,i){let p=new Map();for(let [a,c] of terms(P))if(a[i]){let b=[...a];b[i]--;add(p,b,c*BigInt(a[i]))}return p}
function simplex(n,d){if(n===0)return [[]];let a=[];for(let i=0;i<=d;i++)for(let b of simplex(n-1,d-i))a.push([i,...b]);return a}
function grid(n){return n===0?[[]]:[-1,0,1].flatMap(x=>grid(n-1).map(a=>[x,...a]))}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rank(M,n){let A=M.map(r=>r.map(BigInt)),r=0;for(let c=0;c<n;c++){let k=A.findIndex((v,i)=>i>=r&&v[c]!==0n);if(k<0)continue;[A[k],A[r]]=[A[r],A[k]];for(let i=r+1;i<A.length;i++)if(A[i][c]){let a=A[r][c],b=A[i][c];A[i]=A[i].map((v,j)=>a*v-b*A[r][j]);let g=A[i].reduce(gcd,0n);if(g>1n)A[i]=A[i].map(v=>v/g)}r++}return r}
function coeffRows(H,n){let rows=[];for(let P of H){let D=Array.from({length:n},(_,i)=>derivative(P,i));let K=new Set(D.flatMap(p=>[...p.keys()]));for(let k of K)rows.push(D.map(p=>p.get(k)||0n))}return rows}
function sig(P){return JSON.stringify([...P].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([a,c])=>[a,String(c)]))}
function observation(H,x){return H.map(P=>String(ev(P,x)))}
function move(x,B,u){return x.map((v,i)=>v+sum(B.map((b,j)=>b[i]*u[j])))}
const records=[];let pairChecks=0,rankChecks=0,updateChecks=0,probeChecks=0,nonlinearExtraPairs=0;
function test(H,n,B,label,knownRank){
 const d=Math.max(0,...H.flatMap(p=>terms(p).map(([a])=>sum(a)))),k=Math.max(0,d-1),M=coeffRows(H,n),r=rank(M,n);
 // Independent derivative evaluation by explicit differentiated monomials, not coefficient-row generation.
 const grad=(P,x,i)=>terms(P).reduce((v,[a,c])=>{if(!a[i])return v;let t=c*BigInt(a[i]);for(let j=0;j<n;j++)t*=BigInt(x[j])**BigInt(a[j]-(i===j?1:0));return v+t},0n);
 let samples=simplex(n,k).flatMap(x=>H.map(P=>Array.from({length:n},(_,i)=>grad(P,x,i))));
 check(rank(samples,n)===r,"gradient rank");rankChecks++;if(knownRank!==undefined){check(knownRank===r);rankChecks++}
 const points=grid(n),S=simplex(B.length,k);
 const fullRank=B.length===n&&rank(B,n)===n;
 const translate=points.map(x=>H.map(P=>sub(P,x,B)));
 const sigs=translate.map(v=>v.map(sig).join("|"));
 const values=points.map(x=>JSON.stringify(S.map(u=>observation(H,move(x,B,u)))));
 for(let i=0;i<points.length;i++){
  for(let u of S){for(let j=0;j<H.length;j++){check(ev(translate[i][j],u)===ev(H[j],move(points[i],B,u)));probeChecks++}}
  // Polynomial coefficient update uses substitution, independent of source update and evaluation.
  let a=B.map((_,j)=>j%2?0:1),L=Array.from({length:B.length},(_,j)=>vec(B.length,j));
  for(let j=0;j<H.length;j++){check(sig(sub(translate[i][j],a,L))===sig(sub(H[j],move(points[i],B,a),B)));updateChecks++}
  for(let j=0;j<i;j++){
   let eq=sigs[i]===sigs[j];check(eq===(values[i]===values[j]),"short probe equivalence");pairChecks++;
   const delta=points[i].map((x,t)=>BigInt(x-points[j][t])),ker=M.every(row=>row.reduce((s,v,t)=>s+v*delta[t],0n)===0n);
   check(!ker||eq,"linear global receipt always sufficient");pairChecks++;
   if(fullRank){check(eq===ker,"translation kernel");pairChecks++}else if(eq&&!ker)nonlinearExtraPairs++;
  }
 }
 records.push({label,n,d,k,rank:r,columns:B,H:H.map(p=>terms(p).map(([a,c])=>[a,String(c)])),coefficientRows:M.map(row=>row.map(String)),states:points.length,probes:S.length,classes:new Set(sigs).size,fullRank,fixtureStates:points.map((x,i)=>({x,coefficients:translate[i].map(p=>terms(p).map(([a,c])=>[a,String(c)])),probeValues:JSON.parse(values[i])})),probeInputs:S});
}
function mkRandom(n,d){const S=simplex(n,d);let rows=[];for(let i=0;i<8;i++)rows.push([S[rand(S.length)],rand(7)-3]);return poly(rows)}
for(let n=1;n<=4;n++)for(let k=0;k<22;k++){
 let d=1+k%5,H=Array.from({length:1+k%2},()=>mkRandom(n,d));
 let I=Array.from({length:n},(_,j)=>vec(n,j));let B=k%3===0?I:k%3===1?I.slice(0,Math.max(0,n-1)):I.map((b,j)=>b.map((v,i)=>v+(j===i+1?1:0)));
 test(H,n,B,"random-"+n+"-"+k)
}
// A fixed known rank family: squared independent linear forms with upper triangular pivot block.
for(let n=1;n<=4;n++)for(let r=0;r<=n;r++)for(let k=0;k<4;k++){
 let C=Array.from({length:r},(_,i)=>Array.from({length:n},(_,j)=>j===i?1:j>i?rand(5)-2:0));
 let P=new Map();for(let row of C){let L=poly(row.map((v,j)=>[vec(n,j),v]));for(let [a,c] of terms(mul(L,L)))add(P,a,c)}
 test([P],n,Array.from({length:n},(_,j)=>vec(n,j)),"known-"+n+"-"+r+"-"+k,r)
}
const h=poly([[[1,0,1],1],[[0,1,0],1]]);test([h],3,[[1,0,0]],"restricted-xz-plus-y",3);
const nonlinear=[];
for(const x of grid(3))for(const y of grid(3)){
 let c=x=>[x[0]*x[2]+x[1],x[2]];
 let eq=key(c(x))===key(c(y));check(eq===[-3,0,2,7].every(u=>ev(h,[x[0]+u,x[1],x[2]])===ev(h,[y[0]+u,y[1],y[2]])));
 if(eq&&key(x)!==key(y)&&nonlinear.length<12)nonlinear.push({x,y,signature:c(x)});
}
// Sharp horizon for positive unit steps; P_d(t)=(t)_d. Direct product only, independent of expansion.
let sharp=[];
for(let d=1;d<=20;d++){let P=x=>{let y=1n;for(let i=0;i<d;i++)y*=BigInt(x-i);return y};let first=-1,rows=[];
 for(let t=0;t<=d+1;t++){let a=P(t),b=P(t+1);if(a!==b&&first<0)first=t;rows.push([t,String(a),String(b)])}
 check(first===d-1);sharp.push({d,first,rows})
}
const compact={run:590,assertions,systems:records.length,pairChecks,rankChecks,probeChecks,updateChecks,nonlinearExtraPairs,nonlinear,sharp:sharp.map(x=>({d:x.d,first:x.first})),scope:"fixed real polynomial outputs under translations; exact integer fixtures, no floating precision or general nonlinear coordinate minimum",fullGroups:records.length+1};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw:[...records,{sharp}]}:compact));
