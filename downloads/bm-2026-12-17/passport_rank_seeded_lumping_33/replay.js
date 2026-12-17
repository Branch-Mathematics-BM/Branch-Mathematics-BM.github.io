'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
function canon(v){let m=new Map();return v.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)})}
function mass(row,p){let v=Array(1+Math.max(...p)).fill(0);row.forEach((x,i)=>v[p[i]]+=x);return v}
function full(U,p){for(;;){let q=canon(U.map((R,i)=>JSON.stringify([p[i],...R.map(r=>mass(r,p))])));if(q.join()===p.join())return p;p=q}}
function* partitions(n,p=[0],m=0){if(p.length===n){yield p;return}for(let j=0;j<=m+1;j++)yield* partitions(n,[...p,j],Math.max(m,j))}
function brute(U,p){let best=null;for(const q of partitions(p.length)){
 let yes=true;
 for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(q[i]===q[j]){
  if(p[i]!==p[j])yes=false;
  for(let a=0;a<U[i].length;a++)for(let b=0;b<=Math.max(...q);b++){let d=0;for(let l=0;l<p.length;l++)if(q[l]===b)d+=U[i][a][l]-U[j][a][l];if(d)yes=false}
 }
 if(yes&&(!best||Math.max(...q)<Math.max(...best)))best=q;
}return best}
function seeds(U,p,mode){
 const V=U.map(R=>R.map(r=>mass(r,p))),R=new Map(),out=[];
 for(let b=0;b<=Math.max(...p);b++){
  if(mode==='all'){out.push(b);continue}
  let v=V.flatMap((row,i)=>row.map((r,a)=>BigInt(r[b]-V[p.indexOf(p[i])][a][b])));
  if(mode==='dirty'){if(v.some(x=>x!==0n))out.push(b);continue}
  for(const [j,w] of R)if(v[j]){let c=v[j];v=v.map((x,l)=>x*w[j]-w[l]*c)}
  let j=v.findIndex(x=>x!==0n);if(j>=0){R.set(j,v);out.push(b)}
 }return out
}
function solve(U,p,mode){
 const initial=seeds(U,p,mode),W=new Set(initial),B=new Map();let next=1+Math.max(...p),pops=0;
 p.forEach((b,i)=>{if(!B.has(b))B.set(b,[]);B.get(b).push(i)});
 while(W.size){
 const h=W.values().next().value,S=B.get(h);W.delete(h);pops++;
 for(let a=0;a<U[0].length;a++){
 const v=U.map(R=>S.reduce((s,j)=>s+R[a][j],0));
 for(const [id,C] of [...B]){
  const H=new Map();for(const i of C){if(!H.has(v[i]))H.set(v[i],[]);H.get(v[i]).push(i)}
  if(H.size<2)continue;
  const c=[...H.values()];let big=0;c.forEach((u,j)=>{if(u.length>c[big].length)big=j});
  const waiting=W.delete(id);B.delete(id);c.forEach((u,j)=>{const b=next++;B.set(b,u);if(waiting||j!==big)W.add(b)});
 }}
 }
 let q=[];for(const [b,C] of B)for(const i of C)q[i]=b;return {initial,pops,q:canon(q)}
}
function run(U,p,check){const v=['rank','dirty','all'].map(x=>solve(U,p,x)),ref=full(U,p).join();v.forEach(x=>ok(x.q.join()===ref));if(check)ok(brute(U,p).join()===ref);return v}
let s=831612;function rnd(n){s=(Math.imul(1664525,s)+1013904223)>>>0;return(s>>>11)%n}
const out={fixtures:0,brute:0,rankZero:0,rankFewer:0,pops:[0,0,0],seeds:[0,0,0],witnesses:{}};
for(let n=3;n<=9;n++)for(let t=0;t<200;t++){
 const p=canon(Array.from({length:n},()=>rnd(1+rnd(n)))),k=1+rnd(3);
 const U=Array.from({length:n},(_,i)=>Array.from({length:k},(_,a)=>Array.from({length:n},(_,j)=>Number(j===i)*7+Number(j===a%n))));
 ok(full(U,p).join()===p.join());
 for(let j=0,e=1+rnd(6);j<e;j++){const row=U[rnd(n)][rnd(k)],f=rnd(n),g=rnd(n);if(row[f]){row[f]--;row[g]++}}
 const verify=n<=6,v=run(U,p,verify);out.fixtures++;out.brute+=+verify;out.rankZero+=+(v[0].initial.length===0);out.rankFewer+=+(v[0].initial.length<v[1].initial.length);
 v.forEach((x,i)=>{out.seeds[i]+=x.initial.length;out.pops[i]+=x.pops});
}
{const n=20,p=canon(Array.from({length:n},(_,i)=>Math.max(0,i-1))),U=Array.from({length:n},(_,i)=>[Array.from({length:n},(_,j)=>i===1?Number(j!==1):Number(j===i)*(n-1))]);out.witnesses.rankOneAllDirty=run(U,p,false).map(x=>[x.initial.length,x.pops,Math.max(...x.q)+1])}
out.witnesses.differentSupportSameBlockMass=run([[[0,4,2,0]],[[4,0,0,2]],[[0,0,6,0]],[[0,0,0,6]]],[0,0,1,1],true).map(x=>x.q);
out.witnesses.sameSupportDifferentBlockMass=run([[[2,2,2]],[[1,1,4]],[[0,0,6]]],[0,0,1],true).map(x=>x.q);
console.log(JSON.stringify(out,null,2));
