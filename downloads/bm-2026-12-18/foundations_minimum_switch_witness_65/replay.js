'use strict';
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n);
const mul=(u,A)=>u.map((_,i)=>u.reduce((s,x,j)=>s+x*A[j][i],0n));
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function norm(r){const g=r.reduce(gcd,0n);return g?r.map(x=>x/g):r;}
function best(u,A,v){
  if(dot(u,v))return {s:0,w:[]};
  const M=A.length, basis=Array.from({length:M},()=>[]);
  const Q=A.map((m,i)=>({r:mul(u,m),w:[i],s:0,i}));
  while(Q.length){
    Q.sort((a,b)=>a.s-b.s||a.w.length-b.w.length);
    const a=Q.shift();
    let z=norm(a.r);
    for(const [p,r] of basis[a.i])if(z[p]){
      const k=z[p];z=norm(z.map((x,j)=>r[p]*x-k*r[j]));
    }
    const p=z.findIndex(x=>x!==0n);if(p<0)continue;
    if(dot(a.r,v))return {s:a.s,w:a.w};
    basis[a.i].push([p,z]);
    A.forEach((m,i)=>Q.push({r:mul(a.r,m),w:a.w.concat(i),s:a.s+(i!==a.i),i}));
  }
  return null;
}
function brute(u,A,v,limit){
  let answer=null,count=0;
  function rec(r,w,s){
    const n=w.length;count++;
    if(dot(r,v)&&(answer===null||s<answer.s||s===answer.s&&n<answer.n))answer={s,n};
    if(n<limit)A.forEach((m,i)=>rec(mul(r,m),w.concat(i),s+(n>0&&w.at(-1)!==i)));
  }
  rec(u,[],0);return {answer,count};
}
let seed=65001, checks=0, fixtures=0, same=0, positive=0;
const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt((seed>>>16)%5-2);};
function trial(u,A,v){
  const n=u.length, R=best(u,A,v), z=brute(u,A,v,n*A.length);
  if((R===null)!==(z.answer===null)||(R&&(R.s!==z.answer.s||R.w.length!==z.answer.n||R.s>Math.max(0,n-2))))throw Error('optimum');
  fixtures++;checks+=z.count;if(!R)same++;else if(R.s)positive++;
  return R;
}
for(let i=0;i<2500;i++){
  const n=2+i%3,u=Array.from({length:n},next),v=Array.from({length:n},next),A=Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},next)));
  if(i%5===0)for(let j=0;j<n;j++)v[j]=0n;
  trial(u,A,v);
}
const sharp=[];
for(let n=2;n<=8;n++){
 const u=Array(n).fill(0n),v=u.slice();u[0]=1n;v[n-1]=1n;
 const A=Array.from({length:2},(_,a)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(j===i+1&&a===i%2))));
 const r=trial(u,A,v);
 if(r.s!==n-2||r.w.length!==n-1)throw Error('sharp alternation');
 sharp.push({n,...r});
}
console.log(JSON.stringify({fixtures,checks,same,positive,sharp},null,2));
