'use strict';
function graph(p,q,ts){
 const d=Array.from({length:p+q},(_,i)=>i);
 const root=x=>d[x]===x?x:(d[x]=root(d[x]));
 for(const t of ts)d[root(t%p)]=root(p+t%q);
 const P=new Set(Array.from({length:p},(_,i)=>root(i)));
 const Q=new Set(Array.from({length:q},(_,i)=>root(p+i)));
 return P.size>1&&Q.size>1;
}
function oracle(p,q,ts){
 const signatures=n=>{
  const z=new Set();
  for(let a=1;a<(1<<n)-1;a++){
   let sig=0;ts.forEach((v,i)=>{sig|=(a>>(v%n)&1)<<i;});z.add(sig);
  }
  return z;
 };
 const x=signatures(p),y=signatures(q);
 return [...x].some(v=>y.has(v));
}
const out=[];
for(const [p,q] of [[2,3],[2,5],[2,7],[3,5],[5,7],[7,11]]){
 let masks=0,inseparable=0,minSelected=null,firstContiguous=null;
 if(p*q<=15){
  for(let mask=0;mask<1<<(p*q);mask++){
   const ts=Array.from({length:p*q},(_,i)=>i).filter(i=>mask>>i&1);
   const g=graph(p,q,ts);
   if(g!==oracle(p,q,ts))throw Error('oracle');
   masks++;if(g)inseparable++;
   else if(minSelected===null||ts.length<minSelected)minSelected=ts.length;
  }
  if(minSelected!==p)throw Error('arbitrary');
 }
 for(let n=0;n<=p+q;n++){
  const ts=Array.from({length:n},(_,i)=>i);
  const g=graph(p,q,ts);
  if(g!==oracle(p,q,ts))throw Error('contiguous oracle');
  if(!g&&firstContiguous===null)firstContiguous=n;
 }
 if(firstContiguous!==p+q-1)throw Error('contiguous bound');
 const spaced=Array.from({length:p},(_,i)=>i*q);
 if(graph(p,q,spaced)||oracle(p,q,spaced))throw Error('spaced');
 out.push({p,q,masks,inseparable,minSelected,firstContiguous,spaced});
}
console.log(JSON.stringify(out,null,2));
