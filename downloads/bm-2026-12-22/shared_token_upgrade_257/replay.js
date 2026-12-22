function words(m,d){if(d===0)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of words(m,d-1))a.push([i,...w]);return a}
function trie(W){const root={children:new Map()};for(const w of W){let v=root;for(const a of w){if(!v.children.has(a))v.children.set(a,{children:new Map()});v=v.children.get(a);}}return root}
function list(v,out=[]){if(v.children.size){v.id=out.length;out.push(v);for(const u of v.children.values())list(u,out);}return out;}
function cost(mask,prices){return prices.reduce((s,v,i)=>s+(((mask>>i)&1)?v:0),0)}
function subset(a,b){return (a&b)===a}
function prune(A,prices,scalar){
 const M=new Map();for(const z of A){const prior=M.get(z.mask);if(prior===undefined||prior>z.h)M.set(z.mask,z.h);}
 const V=[...M.entries()].map(([mask,h])=>({mask,h}));
 if(scalar){
  V.sort((x,y)=>cost(x.mask,prices)-cost(y.mask,prices)||x.h-y.h||x.mask-y.mask);
  let best=Infinity,P=[];for(const z of V)if(z.h<best){P.push(z);best=z.h;}return P;
 }
 return V.filter(x=>!V.some(y=>y.mask!==x.mask&&subset(y.mask,x.mask)&&y.h<=x.h));
}
let combinations=0,largestFront=0;
function dp(v,prices,scalar){
 if(!v.children.size)return [{mask:0,h:1}];
 let P=[{mask:0,h:0}];
 for(const u of v.children.values()){
  const Q=dp(u,prices,scalar),A=[];for(const p of P)for(const q of Q){A.push({mask:p.mask|q.mask,h:p.h+q.h});combinations++;}P=prune(A,prices,scalar);
 }
 const A=[];for(const p of P)for(const o of v.opts){A.push({mask:p.mask|o.mask,h:Math.ceil(p.h/o.q)});combinations++;}
 const R=prune(A,prices,scalar);if(!scalar)largestFront=Math.max(largestFront,R.length);return R;
}
function exact(v,S){if(!v.children.size)return 1;const q=Math.max(...v.opts.filter(o=>subset(o.mask,S)).map(o=>o.q));return Math.ceil([...v.children.values()].reduce((s,u)=>s+exact(u,S),0)/q)}
function allowed(P,S){return Math.min(...P.filter(p=>subset(p.mask,S)).map(p=>p.h))}
function budget(P,prices,B){return Math.min(...P.filter(p=>cost(p.mask,prices)<=B).map(p=>p.h))}
let cases=0,subsetChecks=0,budgetChecks=0,scalarFails=0,maxGap=0,first=null;
function run(W,prices,opts){
 const root=trie(W),N=list(root);for(const v of N)v.opts=opts(v);
 const P=dp(root,prices,false),Q=dp(root,prices,true);
 const brute=[];for(let S=0;S<1<<prices.length;S++){const h=exact(root,S);if(allowed(P,S)!==h)throw Error("subset");brute.push({mask:S,h});subsetChecks++;}
 cases++;
 for(let B=0;B<=prices.reduce((a,b)=>a+b,0);B++){
  const d=budget(P,prices,B),e=budget(brute,prices,B),g=budget(Q,prices,B);if(d!==e||g<d)throw Error("budget");budgetChecks++;
  if(g>d){scalarFails++;maxGap=Math.max(maxGap,g-d);if(!first)first={W,prices,options:N.map(v=>v.opts),B,exact:d,scalar:g,P,Q};}
 }
 return {W,prices,options:N.map(v=>v.opts),P,Q,exactAtTwo:budget(P,prices,2),scalarAtTwo:budget(Q,prices,2)};
}
let seed=257;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<400;j++){
 const m=2+Math.floor(random()*3),d=2+Math.floor(random()*2),A=words(m,d);let W=A.filter(()=>random()<.4);if(!W.length)W.push(A[0]);
 const n=3+Math.floor(random()*3),prices=Array.from({length:n},()=>1+Math.floor(random()*4));
 run(W,prices,v=>{const q=1+Math.floor(random()*2),a=1<<Math.floor(random()*n),b=1<<Math.floor(random()*n);return [{mask:0,q},{mask:a,q:q+1},{mask:b,q:q+2},{mask:a|b,q:q+3}];});
}
const hard=[...Array.from({length:3},(_,i)=>[0,i]),...Array.from({length:3},(_,i)=>[1,i])];
const counterexample=run(hard,[1,2],v=>v.id===0?[{mask:0,q:2}]:v.id===1?[{mask:0,q:2},{mask:1,q:3},{mask:2,q:3}]:[{mask:0,q:2},{mask:2,q:3}]);
console.log(JSON.stringify({cases,combinations,largestFront,subsetChecks,budgetChecks,scalarFails,maxGap,first,counterexample},null,2));
