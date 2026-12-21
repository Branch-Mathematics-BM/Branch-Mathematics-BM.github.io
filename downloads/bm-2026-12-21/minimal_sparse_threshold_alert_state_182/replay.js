"use strict";
const assert=b=>{if(!b)throw Error("Mismatch");};
const key=(a,b)=>a+":"+b;
function suite(T){
 const K=T.at(-1), J=T.length, full=[];
 const achieved=m=>T.filter(v=>v<=m).length;
 for(let m=0;m<K;m++)for(let r=0;r<=m;r++)full.push([m,r]);
 full.push([K,0],[K,1]);
 function fullStep(m,r,b){
  if(m===K)return [K,b];
  const s=b?r+1:0,M=Math.max(m,s);
  return M===K?[K,1]:[M,s];
 }
 function project(m,r){return [achieved(m),r];}
 function next(j,r,b){
  if(j===J)return [J,b];
  if(!b)return [j,0];
  if(r+1<T[j])return [j,r+1];
  return [j+1,j+1===J?1:r+1];
 }
 const index=new Map(full.map(([a,b],i)=>[key(a,b),i]));
 const output=full.map(([m,r])=>key(achieved(m),+(r>0)));
 const edges=full.map(([m,r])=>[0,1].map(b=>index.get(key(...fullStep(m,r,b)))));
 const labels=xs=>{const d=new Map();return xs.map(s=>{if(!d.has(s))d.set(s,d.size);return d.get(s);});};
 let C=labels(output);
 while(true){
  const D=labels(C.map((c,i)=>[c,...edges[i].map(e=>C[e])].join()));
  const stable=D.every((c,i)=>c===C[i]);C=D;if(stable)break;
 }
 const projected=full.map(([m,r])=>key(...project(m,r)));
 let pairs=0,witnesses=0;
 for(let i=0;i<full.length;i++){
  for(let j=i+1;j<full.length;j++){
   assert((C[i]===C[j])===(projected[i]===projected[j]));pairs++;
  }
  for(const b of [0,1])assert(key(...next(...project(...full[i]),b))===projected[edges[i][b]]);
 }
 const sparse=[...new Set(projected)].map(s=>s.split(":").map(Number));
 for(let a=0;a<sparse.length;a++)for(let b=a+1;b<sparse.length;b++){
  let [j,r]=sparse[a],[l,s]=sparse[b];
  const n=j!==l||+(r>0)!==+(s>0)?0:T[j]-Math.max(r,s);
  assert(Number.isInteger(n)&&n>=0);
  for(let i=0;i<n;i++){[j,r]=next(j,r,1);[l,s]=next(l,s,1);}
  assert(j!==l||+(r>0)!==+(s>0));witnesses++;
 }
 assert(sparse.length===T.reduce((s,t)=>s+t,2));
 let wordChecks=0;
 for(let n=1;n<=8;n++)for(let w=0;w<2**n;w++){
  let st=[0,0],R=0,M=0;
  for(let i=0;i<n;i++){const b=(w>>i)&1;st=next(...st,b);R=b?R+1:0;M=Math.max(M,R);}
  assert(st[0]===achieved(M)&&+(st[1]>0)===(R>0?1:0));wordChecks++;
 }
 return {T,full:full.length,sparse:sparse.length,pairs,witnesses,wordChecks};
}
const all=[];
for(let mask=1;mask<512;mask++)all.push(suite(Array.from({length:9},(_,i)=>i+1).filter(t=>mask&(1<<(t-1)))));
const totals=Object.fromEntries(["pairs","witnesses","wordChecks"].map(k=>[k,all.reduce((s,v)=>s+v[k],0)]));
console.log(JSON.stringify({contracts:all.length,totals,examples:[[4,5],[5],[2,9],[1,2,3,4,5]].map(T=>all.find(v=>v.T.join()===T.join())),perContract:all}));
