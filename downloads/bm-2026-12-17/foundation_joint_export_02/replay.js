'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
function* cells(d,p=[]){if(!d.length){yield p;return}for(let i=0;i<d[0];i++)yield* cells(d.slice(1),[...p,i])}
function* law(n,M,p=[]){if(n===1){yield [...p,M];return}for(let i=0;i<=M;i++)yield* law(n-1,M-i,[...p,i])}
function setups(d){
 const W=[...cells(d)],idx=new Map(W.map((x,i)=>[x.join(),i])),lines=[];
 for(let k=0;k<d.length;k++)for(const x of W)if(!x[k])lines.push(Array.from({length:d[k]},(_,j)=>{const y=x.slice();y[k]=j;return idx.get(y.join())}));
 const inside=W.map((x,i)=>x.every((a,k)=>a<d[k]-1)?i:-1).filter(i=>i>=0);
 const basis=inside.map(i=>W.map(x=>x.reduce((v,j,k)=>v*(j===W[i][k]?1:j===d[k]-1?-1:0),1)));
 return {W,lines,inside,basis};
}
const out={fixtures:[],parity:[]};
for(const [d,M] of [[[2,2],4],[[2,2,2],4],[[2,3,2],4],[[3,3],4],[[3,3,3],4]]){
 const {W,lines,inside,basis}=setups(d),groups=new Map();
 const marginal=w=>lines.map(Q=>Q.reduce((s,i)=>s+w[i],0));
 basis.forEach((v,j)=>{ok(marginal(v).every(a=>a===0));inside.forEach((i,k)=>ok(v[i]===Number(j===k)))});
 let laws=0,pairs=0,minSupport=null;
 for(const w of law(W.length,M)){
  laws++;const key=marginal(w).join(),bag=groups.get(key)||[];
  for(const v of bag){const diff=v.map((a,i)=>a-w[i]),s=diff.filter(a=>a!==0).length;pairs++;ok(s>=2**d.length);
   ok(diff.every((a,i)=>a===inside.reduce((z,b,j)=>z+diff[b]*basis[j][i],0)));
   minSupport=minSupport===null?s:Math.min(s,minSupport);
  }bag.push(w);groups.set(key,bag);
 }out.fixtures.push({d,M,laws,groups:groups.size,pairs,minSupport,basis:basis.length});
}
for(let n=2;n<=8;n++){
 const {W,lines}=setups(Array(n).fill(2));const even=W.map(x=>1-(x.reduce((s,j)=>s+j,0)%2)),odd=even.map(x=>1-x);
 ok(lines.every(Q=>Q.reduce((s,i)=>s+even[i],0)===Q.reduce((s,i)=>s+odd[i],0)));
 ok(even.every((x,i)=>x!==odd[i]));
 out.parity.push({n,outcomeSupport:W.length,commonScale:2**(n-1),jointParityYesNumerators:[2**(n-1),0],independentImputationNumerator:2**(n-2)});
}
console.log(JSON.stringify(out,null,2));