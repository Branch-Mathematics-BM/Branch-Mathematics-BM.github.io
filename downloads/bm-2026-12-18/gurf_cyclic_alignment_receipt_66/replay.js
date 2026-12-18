'use strict';
function signature(a,p){
  const n=a.length;let mask=0,level=0;
  for(let d=p;d<=n;d*=p,level++){
    const fold=Array(d).fill(0);
    a.forEach((v,i)=>fold[i%d]+=v);
    const q=d/p;let found=false;
    for(let r=0;r<q;r++)for(let j=1;j<p;j++)if(fold[r]!==fold[r+j*q])found=true;
    if(found)mask|=1<<level;
  }
  return {mask,total:a.reduce((x,y)=>x+y,0)};
}
function direct(a,b){
  const n=a.length,out=Array(n).fill(0);
  for(let d=0;d<n;d++)for(let i=0;i<n;i++)out[d]+=a[i]*b[(i+d)%n];
  return out;
}
const all=[];
let nonconstantCertified=0,alias=null,checks=0,shiftChecks=0,flat=0,periodChecks=0;
function trial(a,b,x,y,p){
  const c=direct(a,b),n=c.length,z=c.every(t=>t===c[0]);
  if(z!==((x.mask&y.mask)===0))throw Error('flat');
  if(z&&(c[0]*n!==x.total*y.total))throw Error('height');
  if(z&&x.mask&&y.mask){nonconstantCertified++;alias??={a,b,x,y,c};}
  if(z)flat++;
  shiftChecks+=n;checks++;
}
function checkPeriod(a,p,x){
  const n=a.length,d=n/p,k=Math.round(Math.log(n)/Math.log(p));
  const period=a.every((v,i)=>v===a[(i+d)%n]);
  if(period===!!(x.mask>>(k-1)&1))throw Error('top-period');
  periodChecks++;
}
for(const [n,p] of [[3,3],[4,2],[5,5],[8,2],[9,3]]){
 const bits=Array.from({length:1<<n},(_,w)=>Array.from({length:n},(_,i)=>w>>i&1));
 const sig=bits.map(a=>signature(a,p));
 bits.forEach((a,i)=>checkPeriod(a,p,sig[i]));
 const before=flat;
 for(let i=0;i<bits.length;i++)for(let j=0;j<bits.length;j++)trial(bits[i],bits[j],sig[i],sig[j],p);
 all.push({n,fixtures:bits.length**2,flat:flat-before});
}
let seed=6631;
const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%5-2;
for(const [n,p] of [[16,2],[25,5],[27,3]])for(let i=0;i<1600;i++){
 const a=Array.from({length:n},rng),b=Array.from({length:n},rng);
 if(i%3===0)for(let j=n/p;j<n;j++)b[j]=b[j%(n/p)];
 const x=signature(a,p),y=signature(b,p);
 checkPeriod(a,p,x);checkPeriod(b,p,y);trial(a,b,x,y,p);
}
const sameWeight={other:[1,0,1,0],fixed:[1,0,1,0]};
sameWeight.counts=direct(sameWeight.other,sameWeight.fixed);
console.log(JSON.stringify({checks,shiftChecks,flat,nonconstantCertified,periodChecks,all,alias,sameWeight},null,2));
