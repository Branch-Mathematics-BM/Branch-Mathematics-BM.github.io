function words(m,d){if(d===0)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of words(m,d-1))a.push([i,...w]);return a}
function trie(W){const root={children:new Map()};for(const w of W){let v=root;for(const a of w){if(!v.children.has(a))v.children.set(a,{children:new Map()});v=v.children.get(a);}}return root}
function list(v,out=[]){if(v.children.size){v.id=out.length;out.push(v);for(const u of v.children.values())list(u,out);}return out;}
function subset(a,b){return (a&b)===a}
function cost(mask,prices){return prices.reduce((s,v,i)=>s+(((mask>>i)&1)?v:0),0)}
function uses(v){v.local=(v.opts||[]).reduce((s,o)=>s|o.mask,0);v.inside=v.local;for(const u of v.children.values())v.inside|=uses(u);return v.inside}
function dominates(y,x,prices,sharp){
 return y.h<=x.h&&(sharp?y.p+cost(y.mask&~x.mask,prices)<=x.p:subset(y.mask,x.mask)&&y.p<=x.p);
}
function prune(A,prices,sharp){
 const U=new Map();for(const z of A)U.set([z.mask,z.p,z.h].join(","),z);
 const V=[...U.values()];
 return V.filter((x,i)=>!V.some((y,j)=>j!==i&&dominates(y,x,prices,sharp)&&(!dominates(x,y,prices,sharp)||j<i)));
}
let oldPairs=0,newPairs=0,oldPeak=0,newPeak=0,oldFrontTotal=0,newFrontTotal=0;
function dp(v,prices,outside,sharp){
 if(!v.children.size)return [{mask:0,p:0,h:1}];
 let P=[{mask:0,p:0,h:0}];const children=[...v.children.values()];
 for(const u of children){
  let ext=outside|v.local;for(const w of children)if(w!==u)ext|=w.inside;
  const Q=dp(u,prices,ext,sharp),A=[];for(const p of P)for(const q of Q){
   A.push({mask:p.mask|q.mask,p:p.p+q.p,h:p.h+q.h});if(sharp)newPairs++;else oldPairs++;
  }P=prune(A,prices,sharp);
 }
 const A=[];for(const p of P)for(const o of v.opts){const mask=p.mask|o.mask,keep=mask&outside;A.push({mask:keep,p:p.p+cost(mask&~keep,prices),h:Math.ceil(p.h/o.q)});if(sharp)newPairs++;else oldPairs++;}
 const R=prune(A,prices,sharp);if(sharp){newPeak=Math.max(newPeak,R.length);newFrontTotal+=R.length;}else{oldPeak=Math.max(oldPeak,R.length);oldFrontTotal+=R.length;}return R;
}
function demand(v,S){if(!v.children.size)return 1;const q=Math.max(...v.opts.filter(o=>subset(o.mask,S)).map(o=>o.q));return Math.ceil([...v.children.values()].reduce((s,u)=>s+demand(u,S),0)/q)}
function budget(P,B,prices){return Math.min(...P.filter(p=>p.p+cost(p.mask,prices)<=B).map(p=>p.h))}
let relationCases=0,contextChecks=0,strictExtra=0,scalarUnsafe=0,firstExtra=null,firstUnsafe=null;
let seed=259;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let i=0;i<10000;i++){
 const n=1+Math.floor(random()*7),prices=Array.from({length:n},()=>Math.floor(random()*5)),state=()=>({mask:Math.floor(random()*(1<<n)),p:Math.floor(random()*12),h:1+Math.floor(random()*6)});
 const x=state(),y=state(),a=dominates(y,x,prices,true),b=dominates(y,x,prices,false);
 let exact=y.h<=x.h,maxDiff=-Infinity;
 for(let U=0;U<1<<n;U++){
  const diff=y.p+cost(y.mask|U,prices)-x.p-cost(x.mask|U,prices);
  if(diff>0)exact=false;maxDiff=Math.max(maxDiff,diff);contextChecks++;
 }
 if(exact!==a||maxDiff!==y.p-x.p+cost(y.mask&~x.mask,prices)||b&&!a)throw Error("dominance iff");
 relationCases++;if(a&&!b){strictExtra++;if(!firstExtra)firstExtra={prices,x,y,maxDiff};}
 if(y.h<=x.h&&y.p+cost(y.mask,prices)<=x.p+cost(x.mask,prices)&&!a){scalarUnsafe++;if(!firstUnsafe)firstUnsafe={prices,x,y,maxDiff};}
}
let cases=0,budgetChecks=0,smallerOutputCases=0;
for(let j=0;j<300;j++){
 const m=2+Math.floor(random()*3),d=2+Math.floor(random()*2),W=words(m,d).filter(()=>random()<.4);if(!W.length)W.push(Array(d).fill(0));
 const root=trie(W),N=list(root),n=4+Math.floor(random()*5),prices=Array.from({length:n},()=>1+Math.floor(random()*4));
 for(const v of N){const q=1+Math.floor(random()*2),a=1<<(v.id%n),b=1<<Math.floor(random()*Math.min(3,n));v.opts=[{mask:0,q},{mask:a,q:q+1},{mask:b,q:q+2},{mask:a|b,q:q+3}];}
 uses(root);const beforeOld=oldFrontTotal,beforeNew=newFrontTotal;
 const P=dp(root,prices,0,false),Q=dp(root,prices,0,true);
 if(newFrontTotal-beforeNew<oldFrontTotal-beforeOld)smallerOutputCases++;
 const brute=Array.from({length:1<<n},(_,S)=>({mask:S,p:0,h:demand(root,S)}));
 for(let B=0;B<=prices.reduce((a,b)=>a+b,0);B++){
  const opt=budget(brute,B,prices);if(budget(P,B,prices)!==opt||budget(Q,B,prices)!==opt)throw Error("receiver");budgetChecks++;
 }
 cases++;
}
console.log(JSON.stringify({relationCases,contextChecks,strictExtra,scalarUnsafe,firstExtra,firstUnsafe,cases,budgetChecks,smallerOutputCases,oldPairs,newPairs,oldPeak,newPeak,oldFrontTotal,newFrontTotal},null,2));
