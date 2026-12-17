'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=a=>a.reduce((x,y)=>x+y,0);
function* comp(n,M,p=[]){if(n===1){yield [...p,M];return}for(let i=0;i<=M;i++)yield* comp(n-1,M-i,[...p,i])}
const bit=(m,i)=>(m>>i)&1;
function check(p,q){
 const n=p.length,s=p.slice().sort((a,b)=>b-a),z=sum(q.map((x,j)=>x*j));
 if(sum(p)!==z)return {ok:false,total:true};
 let a=0;
 for(let k=1;k<=n;k++){
  a+=s[k-1];const b=sum(q.map((x,j)=>x*Math.min(k,j)));
  if(a>b)return {ok:false,k,requested:a,cap:b};
 }return {ok:true};
}
function water(L,U,m){
 if(sum(L)>m||sum(U)<m)return null;
 const clip=t=>L.map((l,i)=>Math.max(l,Math.min(U[i],t)));
 const points=[...new Set([...L,...U])].sort((a,b)=>a-b);
 for(let i=0;i<points.length;i++){
  const t=points[i],v=clip(t),a=sum(v);if(a===m)return [v,1];
  if(i+1<points.length&&a<m&&sum(clip(points[i+1]))>=m){
   const K=L.map((l,j)=>l<=t&&t<U[j]),d=K.filter(Boolean).length;
   return [v.map((z,j)=>z*d+(K[j]?m-a:0)),d];
  }
 }throw Error('water');
}
const out={enumeratedTapes:0,exactQueries:0,exactFits:0,interiorCutRejects:0,boxQueries:0,boxFits:0,witnesses:{}};
const tuples=(a,n)=>n===0?[[]]:a.flatMap(x=>tuples(a,n-1).map(z=>[x,...z]));
for(const [n,M] of [[3,4],[4,4]]){
 const Q=[...comp(n+1,M)],P=tuples(Array.from({length:M+1},(_,i)=>i),n);
 const real=new Map();
 for(const t of comp(1<<n,M)){
  const p=Array(n).fill(0),q=Array(n+1).fill(0);
  t.forEach((x,j)=>{const y=Array.from({length:n},(_,i)=>bit(j,i));y.forEach((b,i)=>p[i]+=b*x);q[sum(y)]+=x});
  const k=q.join();if(!real.has(k))real.set(k,new Set());real.get(k).add(p.join());out.enumeratedTapes++;
 }
 for(const q of Q)for(const p of P){
  const v=check(p,q),r=real.get(q.join())?.has(p.join())??false;ok(v.ok===r);out.exactQueries++;out.exactFits+=+r;out.interiorCutRejects+=+(!v.ok&&!v.total);
 }
 if(n===3){
  const boxes=[];for(let l=0;l<=M;l++)for(let u=l;u<=M;u++)boxes.push([l,u]);
  for(const B of tuples(boxes,n))for(const q of Q){
   const z=water(B.map(x=>x[0]),B.map(x=>x[1]),sum(q.map((x,j)=>x*j)));
   const fits=z!==null&&check(z[0],q.map(x=>x*z[1])).ok;
   const r=P.some(p=>p.every((x,i)=>B[i][0]<=x&&x<=B[i][1])&&(real.get(q.join())?.has(p.join())??false));
   ok(fits===r);out.boxQueries++;out.boxFits+=+fits;
  }
 }
}
out.witnesses.meanMatchesButProfileImpossible={p:[4,2,0],q:[1,1,1,1],verdict:check([4,2,0],[1,1,1,1])};
console.log(JSON.stringify(out,null,2));