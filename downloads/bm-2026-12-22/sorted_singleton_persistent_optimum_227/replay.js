let seed=227;
function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function F(A,T){
 const q=A.reduce((a,b)=>a+b,0);
 return q?A.reduce((a,b)=>a+b**T,0)/q**(T-1):0;
}
function sortedRule(p,L,T){
 p=[...p].sort((a,b)=>b-a);
 return p.slice(0,L-1).reduce((a,b)=>a+b,0)+F(p.slice(L-1),T);
}
let partitions=0;
function brute(p,L,T){
 const A=Array.from({length:L},()=>[]);
 let best=0;
 function go(i,k){
  if(i===p.length){partitions++;best=Math.max(best,A.reduce((a,g)=>a+F(g,T),0));return;}
  for(let j=0;j<Math.min(L,k+1);j++){A[j].push(p[i]);go(i+1,Math.max(k,j+1));A[j].pop();}
 }
 go(0,0);
 return best;
}
let contracts=0,strictVsReverse=0,maxDifference=0;
for(let z=0;z<4000;z++){
 const n=2+r(7),p=Array.from({length:n},()=>1+r(50)),sum=p.reduce((a,b)=>a+b,0);
 const pi=p.map(v=>v/sum),L=1+r(n),T=2+r(6),a=sortedRule(pi,L,T),b=brute(pi,L,T);
 if(Math.abs(a-b)>1e-9)throw Error(JSON.stringify({pi,L,T,a,b}));
 const asc=[...pi].sort((a,b)=>a-b),v=asc.slice(0,L-1).reduce((a,b)=>a+b,0)+F(asc.slice(L-1),T);
 if(a>v+1e-10)strictVsReverse++;
 maxDifference=Math.max(maxDifference,a-v);contracts++;
}
let pairChecks=0,strict=0;
for(let z=0;z<90000;z++){
 const M=1+r(40),A=Array.from({length:r(8)},()=>1+r(M)),B=Array.from({length:1+r(8)},()=>1+r(M)),T=2+r(6);
 const old=F([M,...A],T)+F(B,T),next=M+F([...A,...B],T);
 if(old>next+1e-9)throw Error(JSON.stringify({M,A,B,T,old,next}));
 if(next>old+1e-9)strict++;
 pairChecks++;
}
const p=[.4,.3,.2,.1],out=[2,3,4].map(T=>({T,L2TV:1-sortedRule(p,2,T),L3TV:1-sortedRule(p,3,T)}));
console.log(JSON.stringify({contracts,partitions,strictVsReverse,maxDifference,pairChecks,strict,example:out},null,2));
