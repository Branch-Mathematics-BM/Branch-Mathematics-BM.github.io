'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
function schema(n){
 const C=Array.from({length:n*n},(_,k)=>[Math.floor(k/n),k%n]);
 const L=Array.from({length:4*n-1},()=>[]);
 C.forEach(([i,j],k)=>[i,n+j,2*n+i+j].forEach(h=>L[h].push(k)));
 return {C,L};
}
function nullBasis(L,N){
 const A=L.map(Q=>Q.reduce((m,k)=>m|(1n<<BigInt(k)),0n)),p=[];let i=0;
 const bit=(x,k)=>Number(x>>BigInt(k)&1n);
 for(let k=0;k<N;k++){
  const j=A.findIndex((x,h)=>h>=i&&bit(x,k));if(j<0)continue;
  [A[i],A[j]]=[A[j],A[i]];for(let r=0;r<A.length;r++)if(r!==i&&bit(A[r],k))A[r]^=A[i];
  p.push(k);i++;
 }
 const B=[];
 for(let k=0;k<N;k++)if(!p.includes(k)){
  let v=1n<<BigInt(k);p.forEach((j,i)=>{if(bit(A[i],k))v|=1n<<BigInt(j)});B.push(v);
 }
 return B;
}
function integer(n,C,L,goal,allowed){
 let nodes=0;
 const I=C.map(([i,j])=>[i,n+j,2*n+i+j]),order=C.map((_,i)=>i).filter(i=>allowed[i]&&I[i].every(j=>goal[j]));
 const remaining=L.map(Q=>Q.filter(i=>order.includes(i)).length);
 const g=goal.slice(),a=C.map(()=>0);
 function search(t){
  nodes++;if(g.some((x,i)=>x&&remaining[i]===0))return false;
  if(t===order.length)return true;
  const k=order[t],J=I[k],hi=Math.min(...J.map(i=>g[i]));
  J.forEach(i=>remaining[i]--);
  const lo=Math.max(0,...J.filter(i=>!remaining[i]).map(i=>g[i]));
  for(let x=lo;x<=hi;x++){
   a[k]=x;J.forEach(i=>g[i]-=x);if(search(t+1))return true;J.forEach(i=>g[i]+=x);
  }
  J.forEach(i=>remaining[i]++);a[k]=0;return false;
 }
 const yes=search(0);if(yes)ok(L.every((Q,i)=>Q.reduce((s,j)=>s+a[j],0)===goal[i]));
 return {yes,nodes,witness:yes?C.map((x,i)=>[...x,a[i]]).filter(x=>x[2]):null};
}

let seed=271343;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
function rowOracle(n,C,goal){
 let nodes=0,rs=goal.slice(0,n),cs=goal.slice(n,2*n),ds=goal.slice(2*n);
 function solve(i){nodes++;if(i===n)return cs.every(x=>!x)&&ds.every(x=>!x);return fill(i,0,rs[i])}
 function fill(i,j,left){
  if(j===n)return left===0&&solve(i+1);
  const m=Math.min(left,cs[j],ds[i+j]);
  for(let z=0;z<=m;z++){cs[j]-=z;ds[i+j]-=z;const yes=fill(i,j+1,left-z);cs[j]+=z;ds[i+j]+=z;if(yes)return true}
  return false;
 }
 return {yes:solve(0),nodes};
}
const out={grids:[],first:null};
for(const n of [6,7]){
 const {C,L}=schema(n),B=nullBasis(L,C.length);
 const full=n===6, max=full?2**B.length:16000,cache=new Map();let checked=0,distinctReject=0,best=null,masksReject=0;
 for(let t=0;t<max;t++){
  const coef=full?t:rand()>>>(32-B.length);
  const m=B.reduce((u,v,i)=>(coef>>>i&1)?u^v:u,0n);
  const A=C.map((_,i)=>Number(m>>BigInt(i)&1n)),q=L.map(Q=>Q.reduce((s,i)=>s+A[i],0)/2);
  ok(q.every(Number.isInteger));
  const k=q.join();let f=cache.get(k);
  if(!f){f=integer(n,C,L,q,A.map(()=>1));cache.set(k,f);if(!f.yes)distinctReject++}
  if(!f.yes){masksReject++;if(!best){
   const z=rowOracle(n,C,q);ok(!z.yes);
   best={n,support:C.filter((_,i)=>A[i]),row:q.slice(0,n),col:q.slice(n,2*n),sum:q.slice(2*n),search:f,oracle:z};
   if(!out.first)out.first=best;
  }}checked++;
 }
 out.grids.push({n,full,dimension:B.length,checked,distinctProfiles:cache.size,distinctReject,masksReject,firstWitness:best});
}

// Unrestricted completion, but the event asks whether the count pair is in a named mask.
{
 const {C,L}=schema(4);
 const A=new Set(['0,1','0,2','1,0','1,1','1,2','1,3','2,2','2,3','3,0','3,2']);
 const W=C.map(x=>Number(A.has(x.join()))),goal=L.map(Q=>Q.reduce((z,i)=>z+W[i],0)/2);
 const all=integer(4,C,L,goal,W.map(()=>1)),only=integer(4,C,L,goal,W);
 const Z=new Set(['0,3','1,0','1,1','2,2','3,2']);
 const integerW=C.map(x=>Number(Z.has(x.join())));
 ok(L.every((Q,k)=>Q.reduce((z,j)=>z+integerW[j],0)===goal[k]));
 const total=W.reduce((x,y)=>x+y,0)/2;
 const witness=integerW.reduce((z,x,i)=>z+x*W[i],0);
 ok(all.yes&&!only.yes&&witness===total-1);
 out.unrestrictedEvent={row:goal.slice(0,4),column:goal.slice(4,8),sum:goal.slice(8),
  eventCells:C.filter((_,i)=>W[i]),integerCompletion:C.filter((_,i)=>integerW[i]),
  fractionalUpper:total,integerUpper:witness,units:total};
}
console.log(JSON.stringify(out,null,2));