// Run 389: exact affine-hull receiver for partially ordered affine branches over GF(2).
let seed=38920261225>>>0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function assert(b,m){if(!b)throw Error(m);}
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
function apply(rows,x,d){let y=0;for(let j=0;j<d;j++)y|=parity(rows[j]&(x|(1<<d)))<<j;return y;}
function pack(rows,d){return rows.reduce((v,r,j)=>v|(r<<(j*(d+1))),0);}
function unpack(v,d){return Array.from({length:d},(_,j)=>(v>>>(j*(d+1)))&((1<<(d+1))-1));}
function left(f,v,d){let a=unpack(v,d);return pack(f.map(row=>{let r=(row&(1<<d));for(let j=0;j<d;j++)if(row&(1<<j))r^=a[j];return r;}),d);}
function identity(d){return pack(Array.from({length:d},(_,j)=>1<<j),d);}
function insert(b,x){while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;return true;}}return false;}
function inSpan(b,x){while(x){let j=31-Math.clz32(x);if(!b[j])return false;x^=b[j];}return true;}
function add(h,v,order){if(!h.w.length){h.w.push({v,order});return;}if(insert(h.b,v^h.w[0].v))h.w.push({v,order});}
function newHull(){return {b:[],w:[]};}
function targetMap(v,t,d){let a=unpack(v,d),r=0;for(let j=0;j<d;j++)if(t&(1<<j))r^=a[j];return r;}
function solve(F,P,d){let n=F.length,M=1<<n,h=Array.from({length:M},newHull),edges=0,products=0;add(h[0],identity(d),[]);
for(let s=0;s<M;s++){if(!h[s].w.length)continue;for(let i=0;i<n;i++)if(!(s&(1<<i))&&(P[i]&s)===P[i]){edges++;let t=s|(1<<i);for(let w of h[s].w){products++;add(h[t],left(F[i],w.v,d),w.order.concat(i));}}}return {h,edges,products};}
function brute(F,P,d){let n=F.length,M=1<<n,maps=Array.from({length:M},()=>new Map()),calls=0;function rec(s,order,ys){calls++;let a=[];for(let j=0;j<d;j++){let b=(ys[0]>>j)&1,r=b<<d;for(let i=0;i<d;i++)r|=(((ys[1<<i]>>j)&1)^b)<<i;a.push(r);}
let v=pack(a,d);if(!maps[s].has(v))maps[s].set(v,order);for(let i=0;i<n;i++)if(!(s&(1<<i))&&(P[i]&s)===P[i])rec(s|(1<<i),order.concat(i),ys.map(x=>apply(F[i],x,d)));}
rec(0,[],Array.from({length:1<<d},(_,x)=>x));return {maps,calls};}
function evalOrder(F,order,x,d){for(let i of order)x=apply(F[i],x,d);return x;}
function check(F,P,d,id){let {h,edges,products}=solve(F,P,d),{maps,calls}=brute(F,P,d),retained=0,distinct=0,ideals=0,spurious=0,hullChecks=0,witnessChecks=0,targetChecks=0,fixedChecks=0,counterexampleChecks=0;for(let s=0;s<h.length;s++){
let H=h[s],m=maps[s];assert(!!H.w.length===!!m.size,'reachable');if(!m.size)continue;ideals++;retained+=H.w.length;distinct+=m.size;if(2**(H.w.length-1)>m.size)spurious++;
let base=H.w[0].v;for(let v of m.keys()){assert(inSpan(H.b,v^base),'missing map');hullChecks++;}let oracle=newHull();for(let [v,o] of m)add(oracle,v,o);assert(oracle.w.length===H.w.length,'rank');for(let w of H.w){assert(m.has(w.v),'nonactual witness');for(let x=0;x<(1<<d);x++){assert(evalOrder(F,w.order,x,d)===apply(unpack(w.v,d),x,d),'witness');witnessChecks++;}}
}
let H=h.at(-1),m=maps.at(-1),safe=[],fixedOnly=0,failures=[];
for(let t=1;t<(1<<d);t++){let v=H.w[0].v,z=targetMap(v,t,d),bad=H.w.find(w=>targetMap(w.v,t,d)!==z),ans=!bad,oracle=new Set([...m.keys()].map(v=>targetMap(v,t,d))).size===1;assert(ans===oracle,'universal');targetChecks++;if(ans)safe.push(t);else{
let delta=z^targetMap(bad.v,t,d),x=(delta&(1<<d))?0:1<<(31-Math.clz32(delta));assert(parity(evalOrder(F,H.w[0].order,x,d)&t)!==parity(evalOrder(F,bad.order,x,d)&t),'counterexample');counterexampleChecks++;failures.push({t,input:x,orders:[H.w[0].order,bad.order]});}
for(let x=0;x<(1<<d);x++){let a=new Set(H.w.map(w=>parity(apply(unpack(w.v,d),x,d)&t))).size===1,b=new Set([...m.keys()].map(v=>parity(apply(unpack(v,d),x,d)&t))).size===1;assert(a===b,'fixed');fixedChecks++;if(a&&!ans)fixedOnly++;}}
return {id,d,F,P,ideals,edges,products,calls,retained,distinct,spurious,hullChecks,witnessChecks,targetChecks,fixedChecks,counterexampleChecks,safe,fixedOnly,finalDistinct:m.size,finalRetained:H.w.length,failures};}
let rows=[];
for(let z=0;z<360;z++){let d=1+rnd(4),n=3+rnd(5),F=Array.from({length:n},()=>Array.from({length:d},()=>rnd(1<<(d+1)))),P=Array.from({length:n},(_,i)=>{let m=0;for(let j=0;j<i;j++)if(rnd(5)<(z%3))m|=1<<j;return m;});rows.push(check(F,P,d,z));}
// A: x -> x+1, B: x -> 0, then mandatory reset. Noncommuting A/B are harmless after reset.
rows.push(check([[3],[0],[0]],[0,0,3],1,'reset'));
// Two independent 2-bit branch maps: A flips x0, B copies it into x1, preserving x0.
rows.push(check([[5,2],[1,1]],[0,0],2,'partial_target'));
// Three reset maps give an affine hull with a fourth, unreachable map.
rows.push(check([[0,0],[4,0],[0,4]],[0,0,0],2,'holes'));
// All inputs zero agree, but some other inputs distinguish the two schedules.
rows.push(check([[2,2],[1,1]],[0,0],2,'fixed_only'));
let denseF=Array.from({length:12},(_,i)=>[(i%3===1)?4:0,(i%3===2)?4:0]),denseP=Array(12).fill(0),dense=solve(denseF,denseP,2),denseChecks=0;
for(let s=1;s<4096;s++){let possible=new Set(denseF.filter((_,i)=>s&(1<<i)).map(r=>pack(r,2))),H=dense.h[s];for(let v of possible){assert(inSpan(H.b,v^H.w[0].v),'dense missing');denseChecks++;}for(let w of H.w){assert(possible.has(w.v),'dense false witness');denseChecks++;}assert(H.w.length===possible.size,'dense rank');}
let denseSummary={branches:12,topologicalOrders:479001600,ideals:4096,edges:dense.edges,products:dense.products,checks:denseChecks,terminalActualMaps:3,terminalRetained:dense.h.at(-1).w.length};
let sum={};for(let k of ['ideals','edges','products','calls','retained','distinct','spurious','hullChecks','witnessChecks','targetChecks','fixedChecks','counterexampleChecks','fixedOnly'])sum[k]=rows.reduce((s,r)=>s+r[k],0);
let examples=rows.slice(-4),largest=rows.reduce((a,b)=>a.calls/a.products>b.calls/b.products?a:b);
let full=typeof process!=='undefined'&&process.argv.includes('--full');
console.log(JSON.stringify({run:389,fixtures:rows.length,summary:sum,dense:denseSummary,strictCompression:rows.filter(r=>r.retained<r.distinct).length,examples,largest:{id:largest.id,d:largest.d,branches:largest.F.length,prefixes:largest.calls,receiverProducts:largest.products,distinct:largest.distinct,retained:largest.retained},...(full?{rows}: {})},null,2));
