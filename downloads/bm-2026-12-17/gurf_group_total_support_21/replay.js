'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
function schema(n){
 const C=Array.from({length:n*n},(_,k)=>[Math.floor(k/n),k%n]);
 const L=Array.from({length:4*n-1},()=>[]);
 C.forEach(([i,j],k)=>[i,n+j,2*n+i+j].forEach(h=>L[h].push(k)));
 return {C,L};
}
function nullMasks(L,N){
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
 let masks=[0n];for(const v of B)masks=masks.concat(masks.map(x=>x^v));
 return masks;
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
const out={tests:[],demonstrations:[]};
for(const n of [3,4,5]){
 const {C,L}=schema(n),masks=nullMasks(L,C.length);let withSupport=0,withoutSupport=0,firstFree=null,firstRestricted=null;
 for(const m of masks){
  const A=C.map((_,i)=>Number(m>>BigInt(i)&1n)),q=L.map(Q=>Q.reduce((s,i)=>s+A[i],0)/2);
  ok(q.every(Number.isInteger));
  const f=integer(n,C,L,q,A.map(()=>1)),r=integer(n,C,L,q,A);
  ok(!r.yes||f.yes);
  const fixture=()=>({n,support:C.filter((_,i)=>A[i]),row:q.slice(0,n),col:q.slice(n,2*n),sum:q.slice(2*n),search:[f,r]});
  if(!f.yes){withoutSupport++;firstFree??=fixture()}
  if(!r.yes){withSupport++;firstRestricted??=fixture()}
 }
 out.tests.push({n,masks:masks.length,restrictedReject:withSupport,unrestrictedReject:withoutSupport});
 if(firstFree)out.demonstrations.push({unrestricted:firstFree});
 else if(firstRestricted)out.demonstrations.push({restricted:firstRestricted});
}
console.log(JSON.stringify(out,null,2));