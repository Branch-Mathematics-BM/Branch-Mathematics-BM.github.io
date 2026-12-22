let seed=226;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function optimum(pi,L,T){
 const A=Array.from({length:L},()=>[]);
 let best=0,count=0;
 function go(i,k){
  if(i===pi.length){
   count++;
   let v=0;
   for(const G of A){const w=G.reduce((a,b)=>a+b,0);if(w)v+=G.reduce((a,b)=>a+b**T,0)/w**(T-1);}
   best=Math.max(best,v);return;
  }
  for(let j=0;j<Math.min(L,k+1);j++){A[j].push(pi[i]);go(i+1,Math.max(j+1,k));A[j].pop();}
 }
 go(0,0);return [best,count];
}
let cases=0,partitions=0,mixtures=0,asymmetric=0,improvedByAveraging=0;
for(let z=0;z<3600;z++){
 let n=2+r(6),L=1+r(Math.min(n,4)),T=2+r(4);
 let Q=Array.from({length:L},()=>Array.from({length:n},()=>1+r(10)));
 let total=Q.flat().reduce((a,b)=>a+b,0),pi=Q[0].map((_,i)=>Q.reduce((a,b)=>a+b[i],0)/total);
 let w=Q.map(a=>a.reduce((u,v)=>u+v,0)/total);
 const [best,count]=optimum(pi,L,T);partitions+=count;cases++;
 for(let k=0;k<3;k++){
  let tables=[];
  for(let t=0;t<T;t++){
   let q=Q.map(a=>a.slice());
   for(let j=0;j<18&&L>1;j++){
    const a=r(L),b=(a+1+r(L-1))%L,u=r(n),v=(u+1+r(n-1))%n;
    let d=r(1+Math.min(q[a][u],q[b][v]));q[a][u]-=d;q[b][v]-=d;q[a][v]+=d;q[b][u]+=d;
   }
   tables.push(q.map(a=>a.map(v=>v/total)));
  }
  let p=tables.map(q=>q.map((a,j)=>a.map(v=>v/w[j])));
  let direct=0,averaged=0;
  for(let j=0;j<L;j++)for(let i=0;i<n;i++){
   const xs=p.map(a=>a[j][i]);
   direct+=w[j]*xs.reduce((a,b)=>a*b,1);
   averaged+=w[j]*(xs.reduce((a,b)=>a+b,0)/T)**T;
   if(xs.some(x=>Math.abs(x-xs[0])>1e-10))asymmetric++;
  }
  if(direct>averaged+1e-10||averaged>best+1e-10)throw Error("bound failure");
  if(averaged>direct+1e-10)improvedByAveraging++;
  mixtures++;
 }
}
let uniformChecks=0;
for(let n=1;n<=10;n++)for(let L=1;L<=Math.min(5,n);L++)for(let T=2;T<=6;T++){
 const [best]=optimum(Array(n).fill(1/n),L,T);
 const formula=(L-1+(n-L+1)**(2-T))/n;
 if(Math.abs(best-formula)>1e-10)throw Error("uniform");
 uniformChecks++;
}
console.log(JSON.stringify({cases,partitions,mixtures,asymmetricEntries:asymmetric,improvedByAveraging,uniformChecks,example:{n:8,L:2,T:2,lockedTV:0.75,unlockedTV:0.5}},null,2));
