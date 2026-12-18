'use strict';
const primes=[2,3,5,7,11,13,17,19,23,29,31,37];
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0);
const mul=(u,A)=>u.map((_,j)=>u.reduce((s,v,i)=>s+v*A[i][j],0));
function modular(u,As,v,p){
  const n=u.length, mod=x=>((x%p)+p)%p, basis=[],q=[[u.map(mod),'']];
  for(let i=0;i<q.length;i++){
    const [r,w]=q[i],z=r.slice();
    for(const [k,b] of basis){const a=z[k];for(let j=0;j<n;j++)z[j]=mod(z[j]-a*b[j]);}
    const pivot=z.findIndex(x=>x!==0);
    if(pivot<0)continue;
    let inv=1;while(mod(inv*z[pivot])!==1)inv++;
    basis.push([pivot,z.map(x=>mod(inv*x))]);
    if(mod(dot(r,v)))return w;
    As.forEach((A,j)=>q.push([mul(r,A).map(mod),w+j]));
  }
  return null;
}
function certificate(u,As,v){
  const G=Math.max(1,...As.flatMap(A=>A.map(r=>r.reduce((s,x)=>s+Math.abs(x),0))));
  const B=BigInt(u.reduce((s,x)=>s+Math.abs(x),0))*BigInt(Math.max(...v.map(Math.abs)))*BigInt(G)**BigInt(u.length-1);
  let P=1n,checks=0;
  for(const p of primes){
    const w=modular(u,As,v,p);checks++;
    if(w!==null)return {w,checks,B:String(B),P:String(P),p};
    P*=BigInt(p);
    if(P>B)return {w:null,checks,B:String(B),P:String(P)};
  }
  throw Error('insufficient configured primes');
}
let seed=6313,count=0,words=0,pchecks=0,equivalent=0,aliases=0,maxUsed=0;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%5-2;};
function test(u,A,v){
  const n=u.length;
  const U=u.map(BigInt), V=v.map(BigInt), B=A.map(m=>m.map(r=>r.map(BigInt)));
  let first=null,magnitude=0n;
  function walk(row,w){
    const y=row.reduce((s,x,i)=>s+x*V[i],0n),abs=y<0?-y:y;words++;
    if(abs>magnitude)magnitude=abs;
    if(y!==0n&&(first===null||w.length<first.length))first=w;
    if(w.length<n-1)B.forEach((mat,j)=>walk(row.map((_,k)=>row.reduce((s,x,i)=>s+x*mat[i][k],0n)),w+j));
  }
  walk(U,'');
  const cert=certificate(u,A,v);
  if(magnitude>BigInt(cert.B)||(first===null)!==(cert.w===null))throw Error('exact verdict');
  if(cert.w!==null){
    let row=U;for(const j of cert.w)row=row.map((_,k)=>row.reduce((s,x,i)=>s+x*B[+j][i][k],0n));
    if(row.reduce((s,x,i)=>s+x*V[i],0n)===0n||cert.w.length>n-1)throw Error('witness');
    if(modular(u,A,v,2)===null)aliases++;
  }else equivalent++;
  maxUsed=Math.max(maxUsed,cert.checks);pchecks+=cert.checks;count++;
  return {cert,shortest:first};
}
for(let i=0;i<2600;i++){
  const n=2+i%4;
  const u=Array.from({length:n},rng),v=Array.from({length:n},rng),A=Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},rng)));
  if(i%5===0){
    for(const m of A)for(let j=0;j<n-1;j++)m[j][n-1]=0;
    u[n-1]=0; v.fill(0,0,n-1);
  }
  if(i%5===1)for(let j=0;j<n;j++)v[j]*=30;
  test(u,A,v);
}
const sharp=[];
for(let n=2;n<=8;n++){
 const u=Array(n).fill(0),v=Array(n).fill(0),M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(j===i+1)));
 u[0]=1;v[n-1]=30;
 const z=test(u,[M],v);
 if(z.cert.B!=='30'||z.cert.P!=='30'||z.shortest.length!==n-1||z.cert.p!==7)throw Error('sharp');
 sharp.push({n,...z});
}
console.log(JSON.stringify({count,words,pchecks,equivalent,aliases,maxUsed,sharp},null,2));
