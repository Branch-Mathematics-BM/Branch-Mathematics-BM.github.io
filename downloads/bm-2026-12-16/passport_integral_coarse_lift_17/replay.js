"use strict";
const V=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function* perm(xs){if(!xs.length){yield [];return;}for(const x of xs)for(const a of perm(xs.filter(y=>y!==x)))yield [x,...a];}
function matchingTotals(rows){
 const n=rows.length,k=n/2,U=(1<<n)-1,B=new Uint32Array(U+1);B[0]=1;
 const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
 for(let m=0;m<U;m++)if(B[m]){
  const i=pop(m);
  for(let j=0;j<n;j++)if(!(m>>j&1)&&(rows[i]>>j&1))
   B[m|1<<j]|=B[m]<< +(i<k&&j>=k);
 }return B[U];
}
const P=[...perm([0,1,2,3])].map(p=>({edges:p.reduce((s,j,i)=>s|1<<(4*i+j),0),q:+(p[0]>=2)+ +(p[1]>=2)}));
const o={graphs:0,oracleChecks:0,matchable:0,fractionalButNoIntegral:0,witness:null,family:[]};
for(let G=0;G<65536;G++){
 let truth=0;for(const {edges,q} of P)if((G&edges)===edges)truth|=1<<q;
 const rows=V(4,i=>G>>(4*i)&15),got=matchingTotals(rows);
 if(truth!==got)throw Error("oracle");
 o.graphs++;o.oracleChecks++;
 if(truth)o.matchable++;
 if(truth===5){o.fractionalButNoIntegral++;o.witness??={rows,countSet:[0,2],target:1};}
}
for(let k=1;k<=5;k++){
 const cyc=V(k,i=>[i,k+i]).flat(),n=2*k,rows=V(n,i=>1<<i|1<<cyc[(cyc.indexOf(i)+1)%n]);
 const q=matchingTotals(rows);if(q!==(1|1<<k))throw Error("family");
 o.family.push({k,verticesPerSide:n,possibleCounts:[0,k],unattainableInterior:k-1});
}
console.log(JSON.stringify(o,null,2));
