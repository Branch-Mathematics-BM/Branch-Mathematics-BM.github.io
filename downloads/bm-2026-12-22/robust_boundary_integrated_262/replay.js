function top(A,K){return A.slice().sort((a,b)=>b-a).slice(0,K)}
function sum(A){return A.reduce((s,v)=>s+v,0)}
function sig(z,K){const R=[z.b];for(let j=1;j<=K;j++)R.push(R[j-1]+(z.d[j-1]||0));return R}
function add(A,B,K){return {b:A.b+B.b,d:top(A.d.concat(B.d),K)}}
function maskSummary(mask,prices,K){let b=0,d=[];for(let i=0;i<prices.length;i++)if((mask>>i)&1){b+=prices[i].b;d.push(prices[i].d);}return {b,d:top(d,K)}}
function dominates(y,x,prices,K){
 if(y.h>x.h)return false;
 const a=sig(add(y,maskSummary(x.mask|y.mask,prices,K),K),K);
 const b=sig(add(x,maskSummary(x.mask,prices,K),K),K);
 return a.every((v,i)=>v<=b[i]);
}
function cost(z,U,extra,prices,K){const s=add(add(z,maskSummary(z.mask|U,prices,K),K),extra,K);return s.b+sum(s.d)}
let relationChecks=0,witnessChecks=0,relations=0,scalarFalse=0;
let seed=262;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<5000;j++){
 const n=1+Math.floor(random()*6),K=Math.floor(random()*5),prices=Array.from({length:n},()=>({b:Math.floor(random()*6),d:Math.floor(random()*7)}));
 const state=()=>({mask:Math.floor(random()*(1<<n)),b:Math.floor(random()*8),d:top(Array.from({length:3},()=>Math.floor(random()*7)),K),h:1+Math.floor(random()*4)}),x=state(),y=state(),r=dominates(y,x,prices,K);
 let observed=y.h<=x.h;
 const U=x.mask&~y.mask,M=20;
 for(let j=0;j<=K;j++){
  const ext={b:0,d:Array(K-j).fill(M)};
  const cy=cost(y,U,ext,prices,K),cx=cost(x,U,ext,prices,K);
  if(cy>cx)observed=false;witnessChecks++;
 }
 if(observed!==r)throw Error("iff");
 for(let U=0;U<1<<n;U++){
  const ext={b:0,d:Array.from({length:K},()=>Math.floor(random()*9))};
  if(r&&cost(y,U,ext,prices,K)>cost(x,U,ext,prices,K))throw Error("robust context");
  relationChecks++;
 }
 if(y.h<=x.h&&cost(y,0,{b:0,d:[]},prices,K)<=cost(x,0,{b:0,d:[]},prices,K)&&!r)scalarFalse++;
 relations++;
}
function words(m,d){if(!d)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of words(m,d-1))a.push([i,...w]);return a}
function trie(W){const root={children:new Map()};for(const w of W){let v=root;for(const a of w){if(!v.children.has(a))v.children.set(a,{children:new Map()});v=v.children.get(a);}}return root}
function list(v,out=[]){if(v.children.size){v.id=out.length;out.push(v);for(const u of v.children.values())list(u,out);}return out}
function uses(v){v.local=(v.opts||[]).reduce((s,o)=>s|o.mask,0);v.inside=v.local;for(const u of v.children.values())v.inside|=uses(u);return v.inside}
function prune(A,prices,K){const M=new Map();for(const z of A)M.set([z.mask,z.b,z.h,...z.d].join(","),z);const V=[...M.values()];return V.filter((x,i)=>!V.some((y,j)=>i!==j&&dominates(y,x,prices,K)&&(!dominates(x,y,prices,K)||j<i)))}
let pairChecks=0,peak=0;
function dp(v,prices,K,outside){
 if(!v.children.size)return [{mask:0,b:0,d:[],h:1}];
 let P=[{mask:0,b:0,d:[],h:0}];const children=[...v.children.values()];
 for(const u of children){
  let ext=outside|v.local;for(const w of children)if(w!==u)ext|=w.inside;
  const Q=dp(u,prices,K,ext),A=[];
  for(const p of P)for(const q of Q){A.push({mask:p.mask|q.mask,...add(p,q,K),h:p.h+q.h});pairChecks++;}P=prune(A,prices,K);
 }
 const A=[];for(const p of P)for(const o of v.opts){const mask=p.mask|o.mask,keep=mask&outside;A.push({mask:keep,...add(p,maskSummary(mask&~keep,prices,K),K),h:Math.ceil(p.h/o.q)});pairChecks++;}
 const R=prune(A,prices,K);peak=Math.max(peak,R.length);return R;
}
function dem(v,S){if(!v.children.size)return 1;const q=Math.max(...v.opts.filter(o=>(o.mask&S)===o.mask).map(o=>o.q));return Math.ceil([...v.children.values()].reduce((s,u)=>s+dem(u,S),0)/q)}
function opt(P,B){return Math.min(...P.filter(p=>p.b+sum(p.d)<=B).map(p=>p.h))}
let trees=0,budgetChecks=0,purchaseChecks=0;
for(let j=0;j<300;j++){
 const n=3+Math.floor(random()*5),K=Math.floor(random()*4),m=2+Math.floor(random()*3),depth=2+Math.floor(random()*2);
 const prices=Array.from({length:n},()=>({b:1+Math.floor(random()*5),d:Math.floor(random()*5)})),W=words(m,depth).filter(()=>random()<.4);if(!W.length)W.push(Array(depth).fill(0));
 const root=trie(W),N=list(root);
 for(const v of N){const q=1+Math.floor(random()*2),a=1<<(v.id%n),b=1<<Math.floor(random()*n);v.opts=[{mask:0,q},{mask:a,q:q+1},{mask:b,q:q+2},{mask:a|b,q:q+3}];}uses(root);
 const P=dp(root,prices,K,0),Q=[];
 for(let S=0;S<1<<n;S++){Q.push({...maskSummary(S,prices,K),h:dem(root,S)});purchaseChecks++;}
 const all=maskSummary((1<<n)-1,prices,K),Bmax=all.b+sum(all.d);
 for(let B=0;B<=Bmax;B++){if(opt(P,B)!==opt(Q,B))throw Error("integrated");budgetChecks++;}
 trees++;
}
console.log(JSON.stringify({relations,relationChecks,witnessChecks,scalarFalse,trees,purchaseChecks,budgetChecks,pairChecks,peak},null,2));
