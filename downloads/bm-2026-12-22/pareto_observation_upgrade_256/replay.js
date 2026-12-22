function words(m,d){if(d===0)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of words(m,d-1))a.push([i,...w]);return a}
function trie(W){const root={children:new Map()};for(const w of W){let v=root;for(const a of w){if(!v.children.has(a))v.children.set(a,{children:new Map()});v=v.children.get(a);}}return root}
function list(v,out=[]){if(v.children.size){v.id=out.length;out.push(v);for(const u of v.children.values())list(u,out);}return out;}
function prune(A){
 A.sort((x,y)=>x.c-y.c||x.h-y.h);let best=Infinity,P=[];
 for(const z of A)if(z.h<best){P.push(z);best=z.h;}
 return P;
}
let comboChecks=0,largestFront=0;
function dp(v){
 if(!v.children.size)return [{c:0,h:1}];
 let P=[{c:0,h:0}];
 for(const u of v.children.values()){
  const Q=dp(u),A=[];for(const p of P)for(const q of Q){A.push({c:p.c+q.c,h:p.h+q.h});comboChecks++;}P=prune(A);
 }
 const A=[];for(const p of P)for(const o of v.opts){A.push({c:p.c+o.c,h:Math.ceil(p.h/o.q)});comboChecks++;}
 const R=prune(A);largestFront=Math.max(largestFront,R.length);return R;
}
function demand(v,choices){if(!v.children.size)return 1;return Math.ceil([...v.children.values()].reduce((s,u)=>s+demand(u,choices),0)/v.opts[choices[v.id]].q)}
let exhaustiveChecks=0;
function exhaustive(v,N){
 const A=[],chosen=Array(N.length).fill(0);
 function rec(i,c){if(i===N.length){A.push({c,h:demand(v,chosen)});exhaustiveChecks++;return;}for(let j=0;j<N[i].opts.length;j++){chosen[i]=j;rec(i+1,c+N[i].opts[j].c);}}
 rec(0,0);return prune(A);
}
function best(P,B){return Math.min(...P.filter(p=>p.c<=B).map(p=>p.h));}
function greedy(root,N,B){
 const x=Array(N.length).fill(0);let h=demand(root,x),cost=0;
 while(true){let pick=null;
  for(const v of N)for(let j=x[v.id]+1;j<v.opts.length;j++){
   const extra=v.opts[j].c-v.opts[x[v.id]].c;if(extra<=0||cost+extra>B)continue;
   const y=x.slice();y[v.id]=j;const g=demand(root,y),score=(h-g)/extra;
   if(score>0&&(!pick||score>pick.score))pick={id:v.id,j,g,extra,score};
  }
  if(!pick)return {h,cost,x};x[pick.id]=pick.j;h=pick.g;cost+=pick.extra;
 }
}
let cases=0,frontChecks=0,budgetChecks=0,greedyFails=0,maxGap=0,example=null;
function run(W,makeOptions,cap=Infinity){
 const root=trie(W),N=list(root);if(N.length>cap)return null;
 for(const v of N)v.opts=makeOptions(v);
 const P=dp(root),Q=exhaustive(root,N);
 if(JSON.stringify(P)!==JSON.stringify(Q))throw Error("frontier");frontChecks+=P.length;cases++;
 const maxB=Math.max(...P.map(p=>p.c));
 for(let B=0;B<=maxB;B++){
  const opt=best(P,B),g=greedy(root,N,B);if(g.h<opt)throw Error("greedy");budgetChecks++;
  if(g.h>opt){greedyFails++;maxGap=Math.max(maxGap,g.h-opt);if(!example)example={W,options:N.map(v=>v.opts),B,opt,greedy:g,front:P};}
 }
 return {W,options:N.map(v=>v.opts),front:P,greedyAtTwo:greedy(root,N,2)};
}
let seed=256;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<500;j++){
 const m=2+Math.floor(random()*3),d=j%3===0?3:2,A=words(m,d),W=A.filter(()=>random()<.4);if(!W.length)W.push(A[0]);
 run(W,v=>{const q=1+Math.floor(random()*2),c=1+Math.floor(random()*3);return [{q,c:0},{q:q+1,c},{q:q+2,c:c+1+Math.floor(random()*3)}];},9);
}
const hard=[...Array.from({length:3},(_,i)=>[0,i]),...Array.from({length:3},(_,i)=>[1,i])];
const counterexample=run(hard,v=>v.id===0?[{q:2,c:0}]:[{q:2,c:0},{q:3,c:1}]);
console.log(JSON.stringify({cases,comboChecks,exhaustiveChecks,largestFront,frontChecks,budgetChecks,greedyFails,maxGap,example,counterexample},null,2));
