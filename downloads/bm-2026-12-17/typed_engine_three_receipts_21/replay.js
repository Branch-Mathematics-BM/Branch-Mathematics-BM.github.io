'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const bit=(m,i)=>(m>>i)&1, sum=v=>v.reduce((x,y)=>x+y,0);
function exact(spec,Z){
 const L=spec.map(([m,r,c])=>Math.max(0,r+c-m)),H=spec.map(([,r,c])=>Math.min(r,c));
 if(Z<sum(L)||Z>sum(H))return null;
 const slopes=spec.map(([m,r,c,e])=>bit(e,0)-bit(e,1)-bit(e,2)+bit(e,3));
 const base=sum(spec.map(([m,r,c,e],i)=>(m-r-c)*bit(e,0)+c*bit(e,1)+r*bit(e,2)+slopes[i]*L[i]));
 const extremum=sign=>{
  let left=Z-sum(L),value=base;
  const order=spec.map((_,i)=>i).sort((i,j)=>sign*(slopes[i]-slopes[j]));
  for(const i of order){const q=Math.min(left,H[i]-L[i]);value+=q*slopes[i];left-=q}
  ok(left===0);return value;
 };return [extremum(1),extremum(-1)];
}
function* cells(m){for(let a=0;a<=m;a++)for(let b=0;b<=m-a;b++)for(let c=0;c<=m-a-b;c++)yield [a,b,c,m-a-b-c]}
const K=Array.from(cells(2)),G=new Map();
const key=(r,Z)=>[...r.flatMap(x=>x.slice(1,3)),Z].join();
for(const a of K)for(const b of K)for(const c of K){
 const Q=[a,b,c],r=Q.map(x=>[2,x[2]+x[3],x[1]+x[3]]),Z=sum(Q.map(x=>x[3])),k=key(r,Z);
 if(!G.has(k))G.set(k,[]);G.get(k).push(Q);
}
const A=[];for(let r=0;r<=2;r++)for(let c=0;c<=2;c++)A.push([2,r,c]);
const M=[1,6,8,9,14];const out={tables:K.length**3,marginCases:0,consistent:0,incompatible:0,queries:0,strictlyTighter:0,fixtures:{}};
for(const a of A)for(const b of A)for(const c of A)for(let z=0;z<=6;z++){
 const R=[a,b,c],T=G.get(key(R,z));out.marginCases++;out[T?'consistent':'incompatible']++;
 for(const x of M)for(const y of M)for(const w of M){
  const E=[x,y,w],s=R.map((v,i)=>[...v,E[i]]),B=exact(s,z);
  if(!T)ok(B===null);else{
   const masses=T.map(t=>sum(t.map((u,i)=>sum(u.map((v,j)=>v*bit(E[i],j))))));
   ok(B[0]===Math.min(...masses)&&B[1]===Math.max(...masses));
   const pools=[];for(let q=0;q<=6;q++){const v=exact(s,q);if(v)pools.push(v)}
   out.strictlyTighter+=+(B[0]>Math.min(...pools.map(p=>p[0]))||B[1]<Math.max(...pools.map(p=>p[1])));
  }out.queries++;
 }
}
out.fixtures.twoSliceEvent={withThird:exact([[2,1,1,8],[2,1,1,8],[2,1,1,0]],1),withoutThird:[0,2],total:6};
out.fixtures.allPairAnticorrelations={withThird:exact([[1,1,1,8],[1,0,0,8]],0),pairReportsIndividuallyFeasible:true};
console.log(JSON.stringify(out,null,2));