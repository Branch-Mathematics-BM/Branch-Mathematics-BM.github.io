let seed=228;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function loss(a,T){
 const S=a.reduce((x,y)=>x+y,0);
 return S?S-a.reduce((x,y)=>x+y**T,0)/S**(T-1):0;
}
function worst(lo,hi,m,T){
 const tail=[],iso=[];
 for(let i=0;i<lo.length;i++)(m>>i&1?iso:tail).push(i);
 const S=Math.min(1-iso.reduce((a,i)=>a+lo[i],0),tail.reduce((a,i)=>a+hi[i],0));
 let a=0,b=1;
 for(let j=0;j<70;j++){
  let c=(a+b)/2,z=tail.reduce((p,i)=>p+Math.min(hi[i],Math.max(lo[i],c)),0);
  if(z<S)b>a&&(a=c);else b=c;
 }
 const p=lo.slice(),c=(a+b)/2;
 for(const i of tail)p[i]=Math.min(hi[i],Math.max(lo[i],c));
 let left=1-p.reduce((a,b)=>a+b,0);
 for(const i of iso){const d=Math.max(0,Math.min(left,hi[i]-lo[i]));p[i]+=d;left-=d;}
 if(Math.abs(left)>1e-8||p.some((v,i)=>v<lo[i]-1e-9||v>hi[i]+1e-9))throw Error(JSON.stringify({lo,hi,m,p,S,left}));
 return {v:loss(tail.map(i=>p[i]),T),p};
}
function grid(lo,hi,D){
 let R=[];function f(q,i,left){
  if(i===lo.length){if(!left)R.push(q.map(x=>x/D));return;}
  for(let j=lo[i];j<=Math.min(hi[i],left);j++)f([...q,j],i+1,left-j);
 }f([],0,D);return R;
}
const pc=m=>{let c=0;while(m){m&=m-1;c++;}return c;};
let cases=0,demands=0,gridChecks=0,orderedChecks=0,midpointFailures=0,control=null;
for(let z=0;z<3200;z++){
 const n=3+r(4),D=12,T=2+r(4),L=2+r(n-1),q=Array(n).fill(0);
 for(let i=0;i<D;i++)q[r(n)]++;
 let lo=q.map(x=>r(x+1)),hi=q.map(x=>x+r(D-x+1));
 if(z%2===0){lo.sort((a,b)=>b-a);hi.sort((a,b)=>b-a);}
 const G=grid(lo,hi,D),a=lo.map(x=>x/D),b=hi.map(x=>x/D),rows=[];
 if(!G.length)throw Error("box");
 for(let m=0;m<1<<n;m++)if(pc(m)===L-1){
  const v=worst(a,b,m,T).v;rows.push([m,v]);demands++;
  for(const p of G){if(loss(p.filter((_,i)=>!(m>>i&1)),T)>v+1e-9)throw Error("grid");gridChecks++;}
 }
 let best=Math.min(...rows.map(x=>x[1]));
 if(z%2===0){if(rows.find(x=>x[0]===(1<<(L-1))-1)[1]>best+1e-9)throw Error("ordered");orderedChecks++;}
 const mx=lo.map((_,i)=>i).sort((i,j)=>lo[j]+hi[j]-lo[i]-hi[i]);
 const mm=mx.slice(0,L-1).reduce((m,i)=>m|(1<<i),0),mv=rows.find(x=>x[0]===mm)[1];
 if(mv>best+1e-9){midpointFailures++;if(!control&&new Set(mx.map(i=>lo[i]+hi[i])).size===n)control={lo,hi,D,T,L,midpointMask:mm,midpointWorst:mv,bestMask:rows.find(x=>x[1]===best)[0],best};}
 cases++;
}
console.log(JSON.stringify({cases,demands,gridChecks,orderedChecks,midpointFailures,control},null,2));
