function words(m,d){if(d===0)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of words(m,d-1))a.push([i,...w]);return a}
function trie(W){const root={children:new Map()};for(const w of W){let v=root;for(const a of w){if(!v.children.has(a))v.children.set(a,{children:new Map()});v=v.children.get(a);}}return root}
function list(v,out=[]){if(v.children.size){v.id=out.length;out.push(v);for(const u of v.children.values())list(u,out);}return out;}
function subset(a,b){return (a&b)===a}
function cost(mask,prices){return prices.reduce((s,v,i)=>s+(((mask>>i)&1)?v:0),0)}
function uses(v){
 v.local=(v.opts||[]).reduce((s,o)=>s|o.mask,0);
 v.inside=v.local;for(const u of v.children.values())v.inside|=uses(u);return v.inside;
}
function prune(A){
 const uniq=new Map();for(const z of A)uniq.set([z.mask,z.p,z.h].join(","),z);
 const V=[...uniq.values()];
 return V.filter(x=>!V.some(y=>x!==y&&subset(y.mask,x.mask)&&y.p<=x.p&&y.h<=x.h&&(y.mask!==x.mask||y.p<x.p||y.h<x.h)));
}
let fullPairs=0,compressedPairs=0,fullPeak=0,compressedPeak=0;
function dp(v,prices,outside,compress){
 if(!v.children.size)return [{mask:0,p:0,h:1}];
 let P=[{mask:0,p:0,h:0}];
 const children=[...v.children.values()];
 for(const u of children){
  let ext=outside|v.local;for(const w of children)if(w!==u)ext|=w.inside;
  const Q=dp(u,prices,ext,compress),A=[];
  for(const p of P)for(const q of Q){A.push({mask:p.mask|q.mask,p:p.p+q.p,h:p.h+q.h});if(compress)compressedPairs++;else fullPairs++;}
  P=prune(A);
 }
 const A=[];for(const p of P)for(const o of v.opts){
  const mask=p.mask|o.mask,keep=compress?mask&outside:mask,forget=mask&~keep;
  A.push({mask:keep,p:p.p+cost(forget,prices),h:Math.ceil(p.h/o.q)});
  if(compress)compressedPairs++;else fullPairs++;
 }
 const R=prune(A);if(compress)compressedPeak=Math.max(compressedPeak,R.length);else fullPeak=Math.max(fullPeak,R.length);return R;
}
function demand(v,S){if(!v.children.size)return 1;const q=Math.max(...v.opts.filter(o=>subset(o.mask,S)).map(o=>o.q));return Math.ceil([...v.children.values()].reduce((s,u)=>s+demand(u,S),0)/q);}
function budget(P,B,prices){return Math.min(...P.filter(p=>p.p+cost(p.mask,prices)<=B).map(p=>p.h))}
let cases=0,budgetChecks=0,allowedChecks=0,rootReductionCases=0,largestRootRatio=0,example=null,baseCompressedPairs=0,wide=null;
function run(W,prices,make){
 const root=trie(W),N=list(root);for(const v of N)v.opts=make(v,N.length);uses(root);
 const before=compressedPairs,full=dp(root,prices,0,false),short=dp(root,prices,0,true);baseCompressedPairs+=compressedPairs-before;cases++; if(prices.length===12)wide={fullCount:full.length,compressedCount:short.length,front:short};
 if(short.some(z=>z.mask!==0))throw Error("root boundary");
 if(full.length>short.length){rootReductionCases++;largestRootRatio=Math.max(largestRootRatio,full.length/short.length);}
 const maxB=prices.reduce((a,b)=>a+b,0);
 for(let B=0;B<=maxB;B++){if(budget(full,B,prices)!==budget(short,B,prices))throw Error("budget");budgetChecks++;}
 if(prices.length<=9){
  const brute=Array.from({length:1<<prices.length},(_,S)=>({mask:S,p:0,h:demand(root,S)}));
  for(let B=0;B<=maxB;B++)if(budget(brute,B,prices)!==budget(short,B,prices))throw Error("brute");
  // Explicit allowed-set conditioning: prefilter menus before forgetting identities.
  for(let S=0;S<1<<prices.length;S++){
   if(S%7!==0)continue;
   const original=N.map(v=>v.opts);for(const v of N)v.opts=v.opts.filter(o=>subset(o.mask,S));uses(root);
   const c=dp(root,prices,0,true);if(budget(c,maxB,prices)!==demand(root,S))throw Error("filtered set");
   N.forEach((v,i)=>v.opts=original[i]);uses(root);allowedChecks++;
  }
 }
 if(!example&&full.length>=8&&short.length*2<=full.length)example={W,prices,options:N.map(v=>v.opts),fullCount:full.length,compressed:short};
}
let seed=258;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<260;j++){
 const m=2+Math.floor(random()*3),d=2+Math.floor(random()*2),W=words(m,d).filter(()=>random()<.4);if(!W.length)W.push(Array(d).fill(0));
 const n=5+Math.floor(random()*5),prices=Array.from({length:n},()=>1+Math.floor(random()*4));
 run(W,prices,(v,N)=>{const base=1+Math.floor(random()*2),a=1<<(v.id%n),b=1<<Math.floor(random()*Math.min(3,n));return [{mask:0,q:base},{mask:a,q:base+1},{mask:b,q:base+2},{mask:a|b,q:base+3}];});
}
// A wide tree with entirely private tokens: all identities disappear at their local node.
const W=[];for(let i=0;i<12;i++)for(let j=0;j<3;j++)W.push([i,j]);
run(W,Array(12).fill(1),v=>v.id===0?[{mask:0,q:2}]:[{mask:0,q:2},{mask:1<<(v.id-1),q:3}]);
console.log(JSON.stringify({cases,budgetChecks,allowedChecks,fullPairs,compressedPairs,baseCompressedPairs,fullPeak,compressedPeak,rootReductionCases,largestRootRatio,wide,example},null,2));
