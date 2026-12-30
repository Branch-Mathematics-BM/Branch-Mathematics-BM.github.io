// Run 635: exact integer rational 2D arrangement versus independent 3D epigraph.
let seed=635;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
function norm(v){let g=v.reduce(gcd,0n);if(g===0n)return v;return v.map(x=>x/g)}
function point(v){if(v.at(-1)<0n)v=v.map(x=>-x);return norm(v)}
const cmp=(p,q)=>{let z=p[0]*q[1]-q[0]*p[1];return z<0n?-1:z>0n?1:0},eq=(p,q)=>cmp(p,q)===0, max=(p,q)=>cmp(p,q)>=0?p:q,min=(p,q)=>cmp(p,q)<=0?p:q;
const zero=[0n,1n], key=p=>p.join(","), R=x=>point(x), str=x=>x.map(String);
let count={assertions:0,fixtures:0,hyperplanes:0,pairs:0,candidates:0,epigraphTriples:0,epigraphVertices:0,assignments:0,optimalPolyhedra:0,optimalVertices:0,supportChecks:0,strictSeparate:0,strictCoupled:0,nonSingleton:0,disconnectedControl:0};function ck(x,msg){count.assertions++;if(!x)throw Error(msg)}
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function intersect2(a,b){let d=a[0]*b[1]-a[1]*b[0];return d===0n?null:point([a[2]*b[1]-a[1]*b[2],a[0]*b[2]-a[2]*b[0],d])}
function intersect3(a,b,c){let u=a.slice(0,3),v=b.slice(0,3),w=c.slice(0,3),d=det3(u,v,w);if(!d)return null;let r=[a[3],b[3],c[3]],z=[];for(let j=0;j<3;j++){let m=[u.slice(),v.slice(),w.slice()];m.forEach((x,i)=>x[j]=r[i]);z.push(det3(...m))}return point([...z,d])}
function inside(p,H){let d=p.at(-1);return H.every(h=>h.slice(0,-1).reduce((s,a,i)=>s+a*p[i],0n)<=h.at(-1)*d)}
function verts2(H,carrier=H){let m=new Map();for(let i=0;i<H.length;i++)for(let j=0;j<i;j++){let p=intersect2(H[i],H[j]);if(p&&inside(p,carrier))m.set(key(p),p)}return [...m.values()]}
const box=[[1,0,1],[-1,0,0],[0,1,1],[0,-1,0]];
const triangle=[[ -1,0,0],[0,-1,0],[1,1,2]];
function prim(group){return group.modes.map(w=>group.res.flatMap(([a,b,c],i)=>[[a,b,c,w[i]],[-a,-b,-c,w[i]]].map(z=>z.map(BigInt))))}
function v(p,l){return R([l[0]*p[0]+l[1]*p[1]+l[2]*p[2],l[3]*p[2]])}
function f(p,groups){return groups.map(g=>g.map(m=>m.map(l=>v(p,l)).reduce(max)).reduce(min)).reduce(max)}
function assignments(groups){let a=[[]];for(let g of groups)a=a.flatMap(s=>g.map((_,j)=>[...s,j]));return a}
function canon(h){h=norm(h);let first=h.find(x=>x!==0n);return first<0n?h.map(x=>-x):h}
function arrangement(K,G){let all=G.flat(2),m=new Map();for(let h of K)m.set(key(canon(h)),canon(h));for(let i=0;i<all.length;i++)for(let j=0;j<i;j++){let a=all[i],b=all[j],h=[a[0]*b[3]-b[0]*a[3],a[1]*b[3]-b[1]*a[3],b[2]*a[3]-a[2]*b[3]];if(h[0]||h[1]){h=canon(h);m.set(key(h),h)}}let H=[...m.values()];count.hyperplanes+=H.length;count.pairs+=H.length*(H.length-1)/2;let P=verts2(H,K);ck(P.length>0,"carrier");count.candidates+=P.length;let V=P.map(p=>f(p,G)),best=V.reduce(min),opt=P.filter((_,i)=>eq(V[i],best));return {best,opt,P,V,H:H.length}}
function epi(K,ls,anchor){let cap=ls.map(l=>v(anchor,l)).reduce(max); // nonnegative and feasible at anchor
let H=[...K.map(([a,b,c])=>[a,b,0n,c]),[0n,0n,-1n,0n],[0n,0n,cap[1],cap[0]],...ls.map(([a,b,c,w])=>[a,b,-w,-c])];
ck(inside([...anchor.slice(0,2).map(x=>x*cap[1]),cap[0]*anchor[2],anchor[2]*cap[1]],H),"cap");
let best=null,vertices=[];for(let i=0;i<H.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){count.epigraphTriples++;let p=intersect3(H[i],H[j],H[k]);if(p&&inside(p,H)){count.epigraphVertices++;vertices.push(p);let z=R([p[2],p[3]]);best=best===null?z:min(best,z)}}
ck(best!==null,"epigraph missing");return {best,vertices:[...new Map(vertices.map(x=>[key(x),x])).values()]}}
function atScale(K,ls,z){let [n,d]=z;return [...K,...ls.map(([a,b,c,w])=>[a*d,b*d,w*n-c*d])]}
const raw=[], summaries=[];
function run(id,KK,groups){count.fixtures++;let K=KK.map(h=>h.map(BigInt)),G=groups.map(prim),arr=arrangement(K,G),anchor=verts2(K)[0],ass=assignments(G),records=[],unions=[];let best=null,common=null;
for(let a of ass){count.assignments++;let ls=a.flatMap((j,i)=>G[i][j]),e=epi(K,ls,anchor);best=best===null?e.best:min(best,e.best);if(a.every(x=>x===a[0]))common=common===null?e.best:min(common,e.best);
let poly=verts2(atScale(K,ls,arr.best));if(poly.length){count.optimalPolyhedra++;count.optimalVertices+=poly.length;ck(eq(e.best,arr.best),"optimal assignment");unions.push({a,poly});for(let p of poly)ck(eq(f(p,G),arr.best),"native optimum")}else ck(cmp(e.best,arr.best)>0,"empty optimum");records.push({a,min:str(e.best),epigraph:e.vertices.map(str),poly:poly.map(str)})}
ck(eq(best,arr.best),"independent minimax");let separate=G.map(g=>g.map(ls=>epi(K,ls,anchor).best).reduce(min)).reduce(max);ck(cmp(separate,best)<=0,"separate");if(cmp(separate,best)<0)count.strictSeparate++;ck(common===null||cmp(common,best)>=0,"coupled");if(common!==null&&cmp(common,best)>0)count.strictCoupled++;
let V=unions.flatMap(x=>x.poly);ck(V.length>0,"union empty");if(new Set(V.map(key)).size>1)count.nonSingleton++;
for(let p of arr.opt)ck(ass.some(a=>inside(p,atScale(K,a.flatMap((j,i)=>G[i][j]),best))),"arrangement opt outside union");
let dirs=[[1,0],[0,1],[1,1],[1,-1],[2,3],[-3,1]];for(let [a,b] of dirs){let proj=p=>R([BigInt(a)*p[0]+BigInt(b)*p[1],p[2]]),l=V.map(proj),r=arr.opt.map(proj);ck(eq(l.reduce(min),r.reduce(min))&&eq(l.reduce(max),r.reduce(max)),"target support");count.supportChecks++}
let info={id,minimum:str(best),separate:str(separate),common:common&&str(common),hyperplanes:arr.H,candidates:arr.P.length,assignments:ass.length,optimalAssignmentPolytopes:unions.length,optimalCandidateCount:arr.opt.length,vertices:[...new Map(V.map(p=>[key(p),p])).values()].map(str)};summaries.push(info);raw.push({id,K:KK,groups,...info,arrangement:arr.P.map((p,i)=>[str(p),str(arr.V[i])]),assignmentsRaw:records});return {best,V}}
let a=run("one-third",box,[{res:[[1,0,0],[0,1,0],[1,1,-1]],modes:[[1,1,1]]}]);ck(eq(a.best,[1n,3n])&&a.V.every(p=>key(p)==="1,1,3"),"third");
let b=run("disconnected",box,[{res:[[1,0,0],[-1,0,1]],modes:[[2,1],[1,2]]},{res:[[0,3,0],[0,-3,2]],modes:[[3,3]]}]);ck(eq(b.best,[1n,3n])&&new Set(b.V.map(key)).size===2&&b.V.some(p=>key(p)==="1,1,3")&&b.V.some(p=>key(p)==="2,1,3"),"disconnected");count.disconnectedControl++;
let c=run("coupled-label",box,[{res:[[1,0,0],[-1,0,1]],modes:[[2,1],[1,2]]},{res:[[1,0,0],[-1,0,1]],modes:[[1,2],[2,1]]}]);ck(eq(c.best,[1n,3n])&&eq(summaries.at(-1).common.map(BigInt),[1n,2n]),"coupled");
let d=run("flat",box,[{res:[[0,0,1],[1,0,0]],modes:[[1,1]]}]);ck(eq(d.best,[1n,1n])&&new Set(d.V.map(key)).size===4,"flat");
let e=run("separate",box,[{res:[[1,0,0]],modes:[[1]]},{res:[[1,0,-1]],modes:[[1]]}]);ck(eq(e.best,[1n,2n])&&eq(summaries.at(-1).separate.map(BigInt),zero),"separate");
for(let i=0;i<60;i++){let groups=Array.from({length:2+rnd(2)},()=>{let res=Array.from({length:1+rnd(2)},()=>[rnd(5)-2,rnd(5)-2,rnd(7)-3]);let modes=Array.from({length:1+rnd(2)},()=>res.map(()=>1+rnd(4)));return {res,modes}});run(i,i%3===0?triangle:box,groups)}
let result={run:635,count,fixtures:summaries};if(process.argv.includes("--full"))result.raw=raw;console.log(JSON.stringify(result));
