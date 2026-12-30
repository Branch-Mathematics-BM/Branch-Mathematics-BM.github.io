// Run 628: exact integer, synthetic finite carrier; infinity is final index.
// Node.js: node run628.js [--full]
const D=4,M=6,W=M+2,Q=8;
const worlds=Array.from({length:M+1},(_,i)=>i).concat(Infinity);
let seed=6282026, checks=0, dpCalls=0, fixedCount=0, nativeLeaves=0, pairCount=0, marginalCount=0, earliestCount=0, balanceCount=0, strictAdaptive=0, strictClean=0, invisible=0, blindShift=0, bruteCount=0, updateCount=0,zeroEvidence=0,binChecks=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,msg){checks++;if(!v)throw Error(msg)}
const sum=x=>x.reduce((s,v)=>s+v,0), dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
const A=(t,f)=>({k:1,t,f,consume:true}), P=(k,t,f)=>({k,t,f,consume:false});
const unit=i=>Array.from({length:W},(_,j)=>j===i?Q:0);
function mass(){let v=Array(W).fill(0);for(let i=0;i<Q;i++)v[rnd(W)]++;return v}
function survival(p,k){return sum(p.filter((v,i)=>worlds[i]>=k))}
function thresholds(actions,T){return [...new Set(actions.flatMap(a=>a.t===a.f?[]:Array.from({length:T},(_,i)=>a.k+i)))].sort((a,b)=>a-b)}
function label(l,ts){return ts.filter(k=>l>=k).length}
function bins(p,ts){let v=Array(ts.length+1).fill(0);p.forEach((x,i)=>v[label(worlds[i],ts)]+=x);return v}
function clean(p,q,ts){let x=bins(p,ts),y=bins(q,ts);return sum(x.map((z,i)=>Math.min(z,y[i])))}
function step(p,a,y){let out=Array(W).fill(0);for(let l=0;l<W;l++){let r=worlds[l]>=a.k?a.t:a.f,w=y?r:D-r;let j=a.consume&&l!==W-1?Math.max(0,l-1):l;out[j]+=p[l]*w;}return out}
function dp(p,q,actions,T){let memo=new Map();function rec(x,y,n){dpCalls++;if(n===0)return {v:Math.min(sum(x),sum(y)),a:-1};let key=n+'|'+x+'|'+y;if(memo.has(key))return memo.get(key);let best=null;actions.forEach((a,i)=>{let left=rec(step(x,a,0),step(y,a,0),n-1),right=rec(step(x,a,1),step(y,a,1),n-1),v=left.v+right.v;if(!best||v<best.v)best={v,a:i,left,right}});memo.set(key,best);return best}return rec(p,q,T)}
// Direct world likelihood uses native remaining resource and never calls step.
function likelihood(l,acts,ys){let w=1;for(let i=0;i<acts.length;i++){let a=acts[i],r=l>=a.k?a.t:a.f;w*=ys[i]?r:D-r;if(a.consume)l=Math.max(0,l-1)}return w}
function nativePair(p,q,acts,ys){let v=worlds.map(l=>likelihood(l,acts,ys));return [dot(p,v),dot(q,v)]}
function nativePolicy(p,q,actions,tree){let leaves=[];function visit(t,acts,ys){if(t.a<0){let m=nativePair(p,q,acts,ys);nativeLeaves++;leaves.push([ys.join(''),...m]);return Math.min(...m)}let a=actions[t.a];return visit(t.left,[...acts,a],[...ys,0])+visit(t.right,[...acts,a],[...ys,1])}let v=visit(tree,[],[]);return {v,leaves}}
function choices(n,T){if(!T)return [[]];return choices(n,T-1).flatMap(w=>Array.from({length:n},(_,j)=>[...w,j]))}
function fixed(p,q,actions,T){let rows=[];for(let word of choices(actions.length,T)){let acts=word.map(i=>actions[i]),v=0,sx=0,sy=0;for(let ys of choices(2,T)){let [x,y]=nativePair(p,q,acts,ys);v+=Math.min(x,y);sx+=x;sy+=y}fixedCount++;ok(sx===Q*D**T&&sy===Q*D**T,'fixed mass');rows.push([word.join(''),v])}return rows}
function first(p,q,actions){let k=actions.filter(a=>a.t!==a.f).map(a=>a.k),best=Infinity;for(let a of k)for(let i=a;i<=Math.max(a,M+1);i++)if(survival(p,i)!==survival(q,i))best=Math.min(best,i-a+1);return best}
function directFirst(p,q,actions){let A0=actions.find(a=>a.consume);for(let n=1;n<=M+2;n++){for(let a of actions){let x=worlds.map(l=>{for(let z=0;z<n-1;z++)l=Math.max(0,l-1);return l>=a.k?a.t:a.f});if(dot(p,x)!==dot(q,x))return n}}return Infinity}
function upperEvidence(p,q,actions,T){let g=0;for(let a of actions)for(let j=0;j<T;j++){let v=worlds.map(l=>{for(let z=0;z<j;z++)l=Math.max(0,l-1);return l>=a.k?a.t:a.f});let x=dot(p,v),y=dot(q,v),xp=a.f*Q+(a.t-a.f)*survival(p,a.k+j),yp=a.f*Q+(a.t-a.f)*survival(q,a.k+j);ok(x===xp&&y===yp,'native marginal');marginalCount++;g=Math.max(g,Math.abs(x-y)*D**(T-1))}return g}
function serializeTree(t){return t.a<0?t.v:[t.a,serializeTree(t.left),serializeTree(t.right)]}
const fixtures=[
{p:unit(1),q:[4,0,4,0,0,0,0,0],actions:[A(0,0),P(1,4,0),P(2,4,0)],name:'single-probe gap'},
{p:unit(0),q:unit(1),actions:[A(2,2),P(3,4,0)],name:'permanently hidden low states'},
{p:unit(3),q:unit(4),actions:[A(2,2),P(3,4,0),P(7,1,1)],name:'blind attempt shifts threshold'},
{p:unit(M),q:unit(W-1),actions:[A(2,2),P(3,3,1)],name:'finite versus infinity'},
{p:unit(0),q:unit(W-1),actions:[A(1,1),P(3,2,2)],name:'no informative channel'},
{p:[2,1,1,3,1,0,0,0],q:[3,2,0,3,0,0,0,0],actions:[A(3,1),P(1,1,0)],name:'625 adaptive control'}
];
for(let i=0;i<144;i++){let action=[A(rnd(5),rnd(5))];let a=1+rnd(3);for(let j=0;j<a;j++)action.push(P(1+rnd(9),rnd(5),rnd(5)));let p=mass(),q=mass();if(i%12===0){p=unit(rnd(W));q=unit(rnd(W))}if(i%15===0)q=p.slice();fixtures.push({p,q,actions:action,name:'generated '+i})}
let full=[];
for(let f of fixtures){let {p,q,actions}=f;ok(sum(p)===Q&&sum(q)===Q,'initial masses');let F=first(p,q,actions),Fd=directFirst(p,q,actions);ok(F===Fd,'earliest horizon');earliestCount++;let results=[];
for(let T=1;T<=4;T++){let ts=thresholds(actions,T),cl=clean(p,q,ts)*D**T,base=Q*D**T,tree=dp(p,q,actions,T),n=nativePolicy(p,q,actions,tree),rows=fixed(p,q,actions,T),fix=Math.min(...rows.map(z=>z[1])),g=upperEvidence(p,q,actions,T);
ok(n.v===tree.v,'native selected policy');ok(tree.v<=fix&&fix<=base&&tree.v>=cl,'TV bounds');ok(base-tree.v>=g,'marginal lower bound');ok((tree.v===base)===(F>T),'threshold horizon equivalence');ok((cl===base)===ts.every(k=>survival(p,k)===survival(q,k)),'nested law equivalence');if(T===1)ok(tree.v===fix,'one command');if(tree.v<fix)strictAdaptive++;if(tree.v>cl)strictClean++;if(tree.v===base)invisible++;if(actions[0].t===actions[0].f&&F===T&&T>1)blindShift++;
// Stage receipt update in unnormalized joint-mass coordinates, valid for any symbol.
let updates=[];
for(let a of actions)for(let y of [0,1]){
  const t=y?a.t:D-a.t,f=y?a.f:D-a.f;
  const Z=f*Q+(t-f)*survival(p,a.k),native=step(p,a,y);
  ok(sum(native)===Z,'evidence update');
  if(!Z)zeroEvidence++;
  let stage=[];
  for(let j of thresholds(actions,T-1)){
    const next=a.consume?t*survival(p,j+1):f*survival(p,j)+(t-f)*survival(p,Math.max(j,a.k));
    ok(survival(native,j)===next,'posterior stage update');
    ok(ts.includes(a.consume?j+1:j),'stage coordinate closure');
    if(t!==f)ok(ts.includes(a.k),'evidence threshold closure');
    updateCount++;stage.push([j,next]);
  }
  updates.push({a,y,Z,stage});
}
for(let prior of [p,q]){let sv=[Q,...ts.map(k=>survival(prior,k)),0],b=sv.slice(0,-1).map((v,i)=>v-sv[i+1]);ok(JSON.stringify(b)===JSON.stringify(bins(prior,ts)),'survival inversion');binChecks++;}
let labels=worlds.map(l=>label(l,ts)),count=new Set(labels).size,bits=Math.ceil(Math.log2(count));ok(2**bits>=count&&(bits===0||2**(bits-1)<count),'width');
for(let i=0;i<W;i++)for(let j=i+1;j<W;j++){let eq=labels[i]===labels[j],diff=false;for(let a of actions)for(let b=0;b<T;b++){let u=worlds[i],v=worlds[j];for(let z=0;z<b;z++){u=Math.max(0,u-1);v=Math.max(0,v-1)}if((u>=a.k?a.t:a.f)!==(v>=a.k?a.t:a.f))diff=true}ok(eq===!diff,'world quotient');pairCount++}
if(T===2&&actions.length<=3){let vals=[];for(let w of choices(actions.length,3)){let v=0;for(let y of [0,1])for(let z of [0,1])v+=Math.min(...nativePair(p,q,[actions[w[0]],actions[w[y+1]]],[y,z]));vals.push(v);bruteCount++}ok(tree.v===Math.min(...vals),'explicit 2-step trees')}
results.push({T,ts,labels,bits,base,cleanOverlap:cl,adaptiveOverlap:tree.v,bestFixedOverlap:fix,marginalTVNumerator:g,policy:serializeTree(tree),nativeLeaves:n.leaves,fixed:rows,updates});}
full.push({...f,first:F===Infinity?'infinity':F,results})}
ok(full[0].results[0].adaptiveOverlap===16&&full[0].results[0].cleanOverlap===0,'gap exact');
ok(full[1].first==='infinity'&&full[2].first===2&&full[3].first===5&&full[4].first==='infinity','controls');
ok(full[5].results[2].adaptiveOverlap===436&&full[5].results[2].bestFixedOverlap===440,'625 replay');
// Noiseless nonconsuming thresholds: independent exact worst-case tree depth.
let balance=[];
for(let t=0;t<180;t++){let support=worlds.filter(()=>rnd(5)<3);if(!support.length)support=[Infinity];let ts=[...new Set(Array.from({length:1+rnd(8)},()=>1+rnd(9)))].sort((a,b)=>a-b);let reps=[...new Map(support.map(x=>[label(x,ts),x])).values()].sort((a,b)=>a-b);function depth(v){if(v.length<=1)return 0;let best=Infinity;for(let k of ts){let a=v.filter(x=>x<k),b=v.filter(x=>x>=k);if(a.length&&b.length)best=Math.min(best,1+Math.max(depth(a),depth(b)))}return best}let d=depth(reps),e=Math.ceil(Math.log2(reps.length));ok(d===e,'balanced depth');balanceCount++;balance.push({support:support.map(x=>Number.isFinite(x)?x:'infinity'),ts,reps:reps.map(x=>Number.isFinite(x)?x:'infinity'),depth:d})}
const compact={run:628,seed:6282026,denominator:D,priorMass:Q,fixtures:fixtures.length,horizons:4*fixtures.length,checks,dpCalls,fixedCount,nativeLeaves,pairCount,marginalCount,earliestCount,balanceCount,strictAdaptive,strictClean,invisible,blindShift,bruteCount,updateCount,zeroEvidence,binChecks,controls:full.slice(0,6).map(f=>({name:f.name,first:f.first,horizons:f.results.map(r=>({T:r.T,ts:r.ts,bits:r.bits,base:r.base,clean:r.cleanOverlap,adaptive:r.adaptiveOverlap,fixed:r.bestFixedOverlap}))}))};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full,balance}:compact));

