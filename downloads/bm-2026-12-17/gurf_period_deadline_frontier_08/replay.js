'use strict';
const bits=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
function centers(p,q,N){
 const full=(1<<p)-1, S=Array(q).fill(0);
 for(let t=0;t<N;t++)S[t%q]|=1<<(t%p);
 const active=S.filter(s=>bits(s)>1);
 let best=Infinity;
 for(let m=1;m<(1<<active.length);m++){
  const b=bits(m);if(b>=best)continue;
  const list=active.filter((_,i)=>m>>i&1);
  let cover=list[0], prev=-1;
  while(cover!==prev){prev=cover;for(const row of list)if(row&cover)cover|=row;}
  if(cover===full)best=b;
 }
 return p+best-1;
}
function oracle(p,q){
 const Z=Array(p*q+1).fill(Infinity);
 for(let m=1;m<(1<<(p*q));m++){
  const ts=Array.from({length:p*q},(_,i)=>i).filter(i=>m>>i&1);
  function sig(n){
   const S=new Set();
   for(let f=1;f<(1<<n)-1;f++){
    let z=0;ts.forEach((t,i)=>z|=(f>>(t%n)&1)<<i);S.add(z);
   }
   return S;
  }
  const A=sig(p),B=sig(q);
  if(![...A].some(x=>B.has(x))){
   const N=ts[ts.length-1]+1;Z[N]=Math.min(Z[N],ts.length);
  }
 }
 for(let i=1;i<Z.length;i++)Z[i]=Math.min(Z[i],Z[i-1]);
 return Z;
}
const out=[];
for(const [p,q] of [[2,3],[2,5],[2,7],[3,5],[5,7],[7,11]]){
 const check=p*q<=15?oracle(p,q):null;
 let prev=Infinity;const pareto=[];
 for(let N=0;N<=p*q;N++){
  const costs=[centers(p,q,N),centers(q,p,N)], f=Math.min(...costs);
  if(check&&check[N]!==f)throw Error(JSON.stringify({p,q,N,costs,truth:check[N]}));
  if(f<prev){pareto.push({slots:N,reads:f,shortSide:Number.isFinite(costs[0])?costs[0]:null,
                            longSide:Number.isFinite(costs[1])?costs[1]:null});prev=f;}
 }
 if(pareto[0].slots!==p+q-1||pareto[pareto.length-1].slots!==(p-1)*q+1)
   throw Error('endpoints');
 out.push({p,q,oracleSchedules:check?(1<<(p*q))-1:0,pareto});
}
console.log(JSON.stringify(out,null,2));
