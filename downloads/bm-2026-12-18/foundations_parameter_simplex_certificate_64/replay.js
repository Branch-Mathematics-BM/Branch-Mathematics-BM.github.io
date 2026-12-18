'use strict';
const base=16;
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0);
const mul=(u,A)=>u.map((_,j)=>u.reduce((s,v,i)=>s+v*A[i][j],0));
function points(d){const q=[];for(let i=0;i<=d;i++)for(let j=0;i+j<=d;j++)q.push([i,j]);return q;}
let seed=64013, rowsCount=0, evaluated=0, cases=0, equality=0, axisFailures=0;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%5-2;};
function test(u,As,v){
  const n=u.length,D=n-1,ps=points(D),Q=ps.map(([x,y])=>As.map(A=>A.map(r=>r.map(([a,b,c])=>a+b*x+c*y))));
  let equal=true,axisEqual=true;
  function walk(sym,num,k){
    const coeff=new Map();
    sym.forEach((r,i)=>{for(const [idx,c] of r)coeff.set(idx,(coeff.get(idx)||0)+c*v[i]);});
    const allzero=[...coeff.values()].every(c=>!c);
    let allSamples=true; rowsCount++;
    ps.forEach(([x,y],j)=>{
      let exact=0; for(const [h,c] of coeff)exact+=c*x**(h%base)*y**(h>>4);
      const direct=dot(num[j],v);
      if(exact!==direct||!Number.isSafeInteger(exact))throw Error('direct');
      if(direct)allSamples=false;
      if((x===0||y===0)&&direct)axisEqual=false;
      evaluated++;
    });
    if(allzero!==allSamples)throw Error('grid certificate');
    equal&&=allzero;
    if(k===D)return;
    As.forEach((A,a)=>{
      const next=u.map(()=>new Map());
      sym.forEach((f,i)=>{for(const [h,c] of f)A[i].forEach((r,j)=>r.forEach((z,t)=>{
        if(z&&c){const e=h+[0,1,base][t];next[j].set(e,(next[j].get(e)||0)+c*z);}
      }));});
      walk(next,num.map((r,j)=>mul(r,Q[j][a])),k+1);
    });
  }
  walk(u.map(x=>new Map([[0,x]])),ps.map(()=>u),0);
  cases++;if(equal)equality++;if(axisEqual&&!equal)axisFailures++;
  return {n,equal,axisEqual,designSize:ps.length};
}
for(let i=0;i<1800;i++){
  const n=2+i%4,u=Array.from({length:n},rng),v=Array.from({length:n},rng);
  const A=Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},()=>[rng(),rng(),rng()])));
  if(i%4===0){
    for(const m of A)for(let j=0;j<n-1;j++)m[j][n-1]=[0,0,0];
    u[n-1]=0;v.fill(0,0,n-1);
  }
  test(u,A,v);
}
const a=Array.from({length:3},()=>Array.from({length:3},()=>[0,0,0]));
a[0][1]=[0,1,0];a[1][2]=[0,0,1];
const xy=test([1,0,0],[a],[0,0,1]);
if(xy.equal||!xy.axisEqual)throw Error('axis fixture');
const chain=[];
for(let n=2;n<=5;n++){
 const M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j===i+1?[-i,1,0]:[0,0,0]));
 const u=Array(n).fill(0),v=u.slice();u[0]=1;v[n-1]=1;
 const res=test(u,[M],v);
 if(res.equal)throw Error('chain');
 for(let x=0;x<n;x++){
   const N=M.map(r=>r.map(([a,b])=>a+b*x));let row=u;
   for(let length=0;length<n;length++){
     const check=length===n-1&&x===n-1;
     if((dot(row,v)!==0)!==check)throw Error('sharp chain evaluation');
     row=mul(row,N);
   }
 }
 chain.push({n,silentUnivariateSettings:Array.from({length:n-1},(_,j)=>j),firstNonzeroLength:n-1});
}
console.log(JSON.stringify({cases,rowsCount,evaluated,equality,axisFailures,xy,chain},null,2));
