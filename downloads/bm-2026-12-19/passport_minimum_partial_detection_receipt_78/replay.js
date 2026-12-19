"use strict";
function receipt(a,k,r){
  const h=Array(Math.min(k,r+1)).fill(0);
  for(let j=0;j<h.length;j++)h[j]=a.filter(x=>x>=k-j).length;
  return h.join(",");
}
function choose(n,k){
  let v=1;
  for(let i=1;i<=k;i++)v=v*(n-i+1)/i;
  return v;
}
let baseVectors=0, matrices=0, experiments=0, classes=0;
for(let n=1;n<=4;n++)for(let r=0;r<=3;r++)for(let k=1;k<=4;k++){
  const forward=new Map(), reverse=new Map(), radix=k+1;
  for(let v=0;v<radix**n;v++){
    let z=v;
    const a=Array.from({length:n},()=>{const x=z%radix;z=Math.floor(z/radix);return x;});
    const oracle=new Map();
    for(let mask=0;mask<2**(n*r);mask++){
      const c=Array(r).fill(0),d=[...a];
      for(let i=0;i<n;i++)for(let j=0;j<r;j++){const x=(mask>>>(i*r+j))&1;c[j]+=x;d[i]+=x;}
      const p=c.join(",");
      if(!oracle.has(p))oracle.set(p,new Set());
      oracle.get(p).add(d.filter(x=>x>=k).length);
      matrices++;
    }
    const h=receipt(a,k,r);
    const table=JSON.stringify([...oracle].sort(([x],[y])=>x.localeCompare(y)).map(([p,set])=>[p,[...set].sort((a,b)=>a-b)]));
    if((forward.has(h)&&forward.get(h)!==table)||(reverse.has(table)&&reverse.get(table)!==h))throw Error("partition mismatch");
    forward.set(h,table);reverse.set(table,h);baseVectors++;
  }
  const width=Math.min(k,r+1);
  if(forward.size!==choose(n+width,width)||reverse.size!==forward.size)throw Error("count");
  classes+=forward.size;experiments++;
}
const n=20,k=5,r=2,width=Math.min(k,r+1);
const example={n,k,r,prefixLinkedVisits:k,fullMatrixFixedBits:n*k,receiptClasses:choose(n+width,width),minFixedBits:Math.ceil(Math.log2(choose(n+width,width)))};
console.log(JSON.stringify({baseVectors,matrices,experiments,classes,example},null,2));
