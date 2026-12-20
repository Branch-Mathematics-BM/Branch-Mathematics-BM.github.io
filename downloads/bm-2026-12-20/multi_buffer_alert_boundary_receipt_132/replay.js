"use strict";
const advance=(r,b,k)=>r===k?k:b?r+1:0;
function compressed(parts,k){
 let total=parts.reduce((a,b)=>a+b,0),steps=0;
 const remain=parts.map((_,i)=>parts.slice(i+1).reduce((a,b)=>a+b,0));
 const mem=new Map();
 function go(i,L,U,code){
  const key=[i,L,U,code].join("/");
  if(mem.has(key))return mem.get(key);
  steps++;
  const w=parts[i]??0,opts=[];
  let s=code,p=1,lo=L,hi=U;
  for(let j=0;j<w;j++,p*=3){
   const a=s%3;s=(s-a)/3;
   lo=advance(lo,a===2,k);hi=advance(hi,a!==1,k);
   if(!a)opts.push(p);
  }
  let best=0;
  if(lo!==k&&(hi===k||hi+(remain[i]??0)>=k)){
    best=i+1<parts.length?go(i+1,lo,hi,0):total+1;
    for(const p of opts)best=Math.min(best,1+Math.max(go(i,L,U,code+p),go(i,L,U,code+2*p)));
    best=Math.min(best,total+1);
  }
  mem.set(key,best);return best;
 }
 return {cost:go(0,0,0,0),states:steps};
}
function global(parts,k){
 const n=parts.reduce((a,b)=>a+b,0),N=3**n,cache=parts.map(()=>new Int8Array(N).fill(-1));
 const fixed=new Int8Array(N).fill(-1),pow=Array.from({length:n},(_,i)=>3**i),ix=[0];let states=0;
 parts.forEach(b=>ix.push(ix.at(-1)+b));
 function enough(code){
  if(fixed[code]>=0)return fixed[code];
  let s=code,a="",b="";
  for(let i=0;i<n;i++){const v=s%3;s=(s-v)/3;a+=v===2?"1":"0";b+=v===1?"0":"1";}
  const target="1".repeat(k);
  return fixed[code]=a.includes(target)||!b.includes(target)?1:0;
 }
 function f(i,c){
  if(cache[i][c]>=0)return cache[i][c];states++;
  if(enough(c))return cache[i][c]=0;
  let d=i+1<parts.length?f(i+1,c):n+1;
  for(let j=ix[i];j<ix[i+1];j++)if(Math.floor(c/pow[j])%3===0)
   d=Math.min(d,1+Math.max(f(i,c+pow[j]),f(i,c+2*pow[j])));
  return cache[i][c]=Math.min(d,n+1);
 }
 return {cost:f(0,0),states};
}
let contracts=0,fullStates=0,reducedStates=0,wins=0;
function check(parts,k){
 const a=global(parts,k),b=compressed(parts,k);
 if(a.cost!==b.cost)throw Error("minimax mismatch "+[parts,k,a.cost,b.cost]);
 contracts++;fullStates+=a.states;reducedStates+=b.states;if(b.states<a.states)wins++;
 return {parts,k,global:a,compressed:b};
}
for(let n=1;n<=8;n++)for(let cut=0;cut<2**(n-1);cut++){
 let seq=[],w=1;
 for(let j=0;j<n-1;j++)if(cut>>j&1){seq.push(w);w=1;}else w++;
 seq.push(w);
 for(let k=1;k<=n;k++)check(seq,k);
}
const examples=[[3,3,3],[2,2,2,2,2],[1,3,4,2],[2,4,2,2],[4,4,4]].map(p=>check(p,4));
console.log(JSON.stringify({contracts,fullStates,reducedStates,wins,examples}));
