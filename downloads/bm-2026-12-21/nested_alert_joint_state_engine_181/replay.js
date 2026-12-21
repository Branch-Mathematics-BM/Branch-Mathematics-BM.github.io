"use strict";
const assert=b=>{if(!b)throw Error("Replay mismatch");};
function engine(M,K,D){
 const B=K+1,states=[];
 function step(s,b){
  const m=Math.floor(s/B),r=s%B;
  if(m===K)return K*B+b;
  const R=b?r+1:0,L=Math.max(m,R);
  return L===K?K*B+1:L*B+R;
 }
 const init=Array(D-M[0][2]-M[0][3]).fill(0).concat(Array(M[0][2]+M[0][3]).fill(step(0,1)));
 let pool=new Map([[init.join(),init]]);
 for(const table of M){
  const next=new Map();
  for(const ids of pool.values()){
   const groups=[];
   for(const id of ids){if(groups.at(-1)?.[0]===id)groups.at(-1)[1]++;else groups.push([id,1]);}
   function rec(i,left,out){
    if(i===groups.length){if(left.every(v=>v===0)){const s=out.slice().sort((a,b)=>a-b);next.set(s.join(),s);}return;}
    const [id,count]=groups[i],p=(id%B)>0?2:0;
    for(let z=0;z<=count;z++){
     if(left[p]<z||left[p+1]<count-z)continue;
     const rem=left.slice();rem[p]-=z;rem[p+1]-=count-z;
     rec(i+1,rem,out.concat(Array(z).fill(step(id,0)),Array(count-z).fill(step(id,1))));
    }
   }
   rec(0,table,[]);
  }
  pool=next;states.push(pool.size);
 }
 const hist=new Set();
 for(const ids of pool.values()){
  const h=Array(B).fill(0);for(const id of ids)h[Math.floor(id/B)]++;
  hist.add(h.join());
 }
 return {hist,states};
}
function brute(n,D,K){
 const words=Array.from({length:2**n},(_,w)=>{
  const q=[];let r=0,m=0,last=0;
  for(let i=0;i<n;i++){
   const bit=(w>>i)&1;if(i)q.push(4*(i-1)+2*last+bit);
   r=bit?r+1:0;m=Math.min(K,Math.max(m,r));last=bit;
  }
  return {q,m};
 });
 const by=new Map(),table=Array(4*(n-1)).fill(0),h=Array(K+1).fill(0);
 let laws=0;
 function visit(start,left){
  if(!left){const key=table.join();if(!by.has(key))by.set(key,new Set());by.get(key).add(h.join());laws++;return;}
  for(let i=start;i<words.length;i++){
   const {q,m}=words[i];for(const j of q)table[j]++;h[m]++;
   visit(i,left-1);
   for(const j of q)table[j]--;h[m]--;
  }
 }
 visit(0,D);
 let histograms=0,peak=0;
 for(const [key,expected] of by){
  const a=key.split(",").map(Number),M=Array.from({length:n-1},(_,i)=>a.slice(4*i,4*i+4));
  const {hist,states}=engine(M,K,D);
  assert(hist.size===expected.size&&[...hist].every(h=>expected.has(h)));
  histograms+=hist.size;peak=Math.max(peak,...states);
 }
 return {n,D,K,laws,contracts:by.size,histograms,peak};
}
const suite=[];
for(const [D,limit] of [[2,7],[3,5]])for(let n=2;n<=limit;n++)for(let K=2;K<=Math.min(n,5);K++)suite.push(brute(n,D,K));
const M=[[0,0,1,5],[0,1,4,1],[0,4,1,1],[0,1,3,2],[1,2,1,2],[2,0,2,2]];
const r=engine(M,5,6), pairs=[...new Set([...r.hist].map(h=>{const a=h.split(",").map(Number);return [a[4]+a[5],a[5]].join();}))].sort();
assert(pairs.join(";")==="0,0;1,0;1,1;2,0;2,1;3,0");
console.log(JSON.stringify({suite,totals:Object.fromEntries(["laws","contracts","histograms"].map(k=>[k,suite.reduce((s,v)=>s+v[k],0)])),witness:{tables:M,states:r.states,histograms:[...r.hist].sort(),pairs}},null,2));
