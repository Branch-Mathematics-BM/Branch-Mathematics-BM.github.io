'use strict';
const grid=(k,n)=>{let a=[[]];for(let i=0;i<n;i++)a=a.flatMap(x=>Array.from({length:k},(_,v)=>x.concat(v)));return a;};
const key=x=>x.join(',');
function world(n,shared){
 const ctx=(shared?Array.from({length:5},(_,i)=>Array(n).fill(i)):grid(5,n));
 const map=new Map(), sets=[];
 for(const c of ctx){
  const set=grid(2,n).map(bits=>bits.map((b,i)=>(b+c[i])%5));
  sets.push(set.map(key));for(const x of set)map.set(key(x),x);
 }
 return {map,sets};
}
function pairAudit(W,code){
 let checks=0;
 for(const C of W.sets){
   const s=C.map(k=>code(W.map.get(k),k));
   if(new Set(s).size!==s.length)throw Error('decoder alias');
   checks+=s.length*(s.length-1)/2;
 }
 return checks;
}
function alpha(W){
 const keys=[...W.map.keys()], ids=new Map(keys.map((x,i)=>[x,i]));
 const graph=Array(keys.length).fill(0);
 for(const C of W.sets)for(const u of C)for(const v of C)if(u!==v)graph[ids.get(u)]|=1<<ids.get(v);
 function dfs(S){
  if(!S)return 0;const b=S&-S,u=31-Math.clz32(b), R=S^b;
  return Math.max(dfs(R),1+dfs(R&~graph[u]));
 }
 return dfs((1<<keys.length)-1);
}
const single=world(1,false), independent=world(2,false);
const O={single:{n:single.map.size,alpha:alpha(single),pairs:pairAudit(single,([x])=>[0,1,0,1,2][x])},
 independent:{n:independent.map.size,alpha:alpha(independent),pairs:pairAudit(independent,([x,y])=>(x+2*y)%5)},shared:[]};
for(let n=2;n<=6;n++){
 const W=world(n,true),color=new Map(), palette=Array.from({length:1<<n},(_,i)=>i);
 for(let j=0;j<5;j++)color.set(key(Array(n).fill(j)),[0,1,0,1,2][j]);
 for(let j=0;j<5;j++){
   const C=W.sets[j], reserved=new Set([color.get(C[0]),color.get(C.at(-1))]);
   const free=palette.filter(z=>!reserved.has(z));
   C.slice(1,-1).forEach((k,i)=>color.set(k,free[i]));
 }
 O.shared.push({n,candidates:W.map.size,palette:palette.length,pairChecks:pairAudit(W,(_,k)=>color.get(k))});
}
if(O.single.alpha!==2||O.independent.alpha!==5)throw Error('independence bound');
console.log(JSON.stringify(O,null,2));
