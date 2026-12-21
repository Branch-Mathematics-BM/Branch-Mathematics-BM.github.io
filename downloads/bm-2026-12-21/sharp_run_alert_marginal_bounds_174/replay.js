"use strict";
function bounds(p,k,D){
 let L=0;
 for(let i=0;i+k<=p.length;i++)L=Math.max(L,p.slice(i,i+k).reduce((s,v)=>s+v,0)-(k-1)*D);
 const B=[0]; // index 0 is the left sentinel; final index is right sentinel.
 for(let i=1;i<=p.length+1;i++)
   B.push((i<=p.length?p[i-1]:0)+Math.min(...B.slice(Math.max(0,i-k),i)));
 return [L,Math.min(D,B.at(-1))];
}
const bit=(w,j)=>(w>>>j)&1;
let comparisons=0,couplings=0,informative=0,sharpInterval=0;
for(let n=1;n<=6;n++){
 const max=[];
 for(let w=0;w<1<<n;w++){
   let r=0,m=0;for(let i=0;i<n;i++){r=bit(w,i)?r+1:0;m=Math.max(m,r);}max[w]=m;
 }
 const min=Array.from({length:4**n},()=>Array(n+1).fill(Infinity)),hi=min.map(x=>x.map(()=>-1));
 for(let a=0;a<1<<n;a++)for(let b=a;b<1<<n;b++)for(let c=b;c<1<<n;c++){
   let p=0;for(let j=0;j<n;j++)p+=(bit(a,j)+bit(b,j)+bit(c,j))*(4**j);
   for(let k=1;k<=n+1;k++){
     const r=+(max[a]>=k)+ +(max[b]>=k)+ +(max[c]>=k);min[p][k-1]=Math.min(min[p][k-1],r);hi[p][k-1]=Math.max(hi[p][k-1],r);
   }couplings++;
 }
 for(let i=0;i<4**n;i++){
   const p=Array.from({length:n},(_,j)=>((i>>>(2*j))&3));
   for(let k=1;k<=n+1;k++){
     const [l,u]=bounds(p,k,3);
     if(l!==min[i][k-1]||u!==hi[i][k-1])throw Error("coupling mismatch");
     if(u-l<3)informative++;
     if(l===u)sharpInterval++;
     comparisons++;
   }
 }
}
const p=[1,1,1,1,1,1],r=bounds(p,3,3);
console.log(JSON.stringify({comparisons,couplings,informative,pointIdentified:sharpInterval,example:{marginal:"1/3 each",n:6,target:3,lower:r[0]/3,upper:r[1]/3}},null,2));
