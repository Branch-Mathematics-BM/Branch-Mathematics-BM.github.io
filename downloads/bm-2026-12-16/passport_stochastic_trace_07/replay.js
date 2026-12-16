"use strict";
const n=8,W=[0,1,2,3,4,5,6,7];
const A=x=>x>>2,B=x=>(x>>1)&1,C=x=>x&1;
const hist=new Map(),uniformParity=new Set();
let laws=0,markov=0,uniformLaws=0;
function add(p){
 laws++;
 const row=[0,0],col=[0,0],mid=[0,0],ac=[0,0,0,0];let good=0;
 for(const x of W){const a=A(x),b=B(x),c=C(x),w=p[x];
  mid[b]+=w;if(!a)row[b]+=w;if(!c)col[b]+=w;ac[2*a+c]+=w;
  if((a^b^c)===0)good+=w;
 }
 const pure=p[0]*mid[0]===row[0]*col[0]&&p[2]*mid[1]===row[1]*col[1];
 markov+=+pure;
 const key=JSON.stringify([mid,row,col]);const q=hist.get(key)||[n+1,-1,0];
 q[0]=Math.min(q[0],good);q[1]=Math.max(q[1],good);q[2]+=+pure;hist.set(key,q);
 if([...mid].every(x=>x===4)&&[...row,...col,...ac].every(x=>x===2)){
  uniformLaws++;uniformParity.add(good);
  const even=p[0],odd=p[1];
  if(W.some(x=>p[x]!==((A(x)^B(x)^C(x))?odd:even))||even+odd!==2)throw Error("parity family");
 }
}
function go(rest,p=[]){if(p.length===7)return add([...p,rest]);for(let k=0;k<=rest;k++)go(rest-k,[...p,k]);}
go(n);
let ambiguous=0,oracleChecks=0,noMarkovOnGrid=0;
for(const [key,[a,b,m]] of hist){
 const [mid,row,col]=JSON.parse(key);
 const bounds=mid.map((v,i)=>[Math.max(0,row[i]+col[i]-v),Math.min(row[i],col[i])]);
 const same=t=>mid[0]-row[0]-col[0]+2*t, diff=t=>row[1]+col[1]-2*t;
 if(same(bounds[0][0])+diff(bounds[1][1])!==a||same(bounds[0][1])+diff(bounds[1][0])!==b)throw Error("transport");
 ambiguous+=+(a!==b);oracleChecks+=2;noMarkovOnGrid+=+(m===0);
}
console.log(JSON.stringify({n,laws,adjacentRecords:hist.size,oracleChecks,ambiguous,markov,
 noMarkovOnGrid,uniformLaws,uniformEvenCounts:[...uniformParity].sort((a,b)=>a-b)},null,2));
