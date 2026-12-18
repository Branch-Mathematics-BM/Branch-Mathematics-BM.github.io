'use strict';
function sig(a,p){
  let m=p,j=0,out=0;
  for(;m<=a.length;m*=p,j++){
    const row=Array(m).fill(0);a.forEach((x,i)=>row[i%m]+=x);
    const q=m/p;
    if(row.some((v,i)=>v!==row[i%q]))out|=1<<j;
  }
  return out;
}
function period(a,b,p){
 const x=sig(a,p)&sig(b,p);
 return x?p**(32-Math.clz32(x)):1;
}
function direct(a,b){
 return a.map((_,s)=>a.reduce((v,x,i)=>v+x*b[(i+s)%a.length],0));
}
function coset(a,b,g,s){
 const m=a.length/g, q=Array(m).fill(0);
 let eachConstant=true;
 const phases=[];
 for(let r=0;r<g;r++){
   const carry=r+s>=g?1:0,j=(r+s)%g;
   const A=Array.from({length:m},(_,i)=>a[r+g*i]);
   const B=Array.from({length:m},(_,i)=>b[j+g*i]);
   const raw=Array(2*m-1).fill(0), part=Array(m).fill(0);
   // Multiply reversed-exponent A and forward-exponent B, fold exponents.
   for(let i=0;i<m;i++)for(let k=0;k<m;k++)raw[m-1-i+k]+=A[i]*B[k];
   for(let k=0;k<raw.length;k++)part[(k+2*m-(m-1)-carry)%m]+=raw[k];
   eachConstant&&=part.every(x=>x===part[0]);
   part.forEach((x,i)=>q[i]+=x);
   phases.push(part);
 }
 return {q,eachConstant,flat:q.every(x=>x===q[0]),phases};
}
let cases=0,periodChecks=0,cosetChecks=0,cancellations=0,first=null;
function test(a,b,p){
 const n=a.length,c=direct(a,b);
 const d=c.findIndex((_,i)=>i>0&&c.every((x,j)=>x===c[(j+i)%n]));
 const expected=d<0?n:d;
 if(period(a,b,p)!==expected)throw Error('period');periodChecks++;
 for(let g=p;g<n;g*=p)for(let s=0;s<g;s++){
   const r=coset(a,b,g,s);
   if(r.q.some((v,t)=>v!==c[s+g*t]))throw Error('coset');
   if(r.flat&&!r.eachConstant){cancellations++;first??={a,b,g,s,r};}
   cosetChecks++;
 }
 cases++;
}
const bits=Array.from({length:256},(_,w)=>Array.from({length:8},(_,i)=>w>>i&1));
for(const a of bits)for(const b of bits)test(a,b,2);
let seed=6771;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%5-2;};
for(const [n,p] of [[9,3],[16,2],[27,3]])for(let i=0;i<900;i++)test(Array.from({length:n},rng),Array.from({length:n},rng),p);
const a=[1,1,0,0,1,1,0,0],b=[1,0,0,1,1,0,0,1],alt=[1,1,0,0,1,1,0,0];
const witness={a,b,alt,flat:coset(a,b,2,0),notFlat:coset(a,alt,2,0)};
if(!witness.flat.flat||witness.notFlat.flat)throw Error('fixture');
console.log(JSON.stringify({cases,periodChecks,cosetChecks,cancellations,first,witness},null,2));
