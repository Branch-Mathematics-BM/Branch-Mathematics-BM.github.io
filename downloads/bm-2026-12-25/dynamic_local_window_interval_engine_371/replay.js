"use strict";
let seed=371,rand=n=>Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n);
function assert(c,m){if(!c)throw Error(m)}
function ring(K){
 let pairs=[],idx=Array.from({length:K+1},()=>Array(K+1).fill(-1));
 for(let d=0;d<=K;d++)for(let a=0;a<=d;a++){idx[a][d-a]=pairs.length;pairs.push([a,d-a])}
 let m=pairs.length,zero=()=>Array(m).fill(0n),one=()=>{let v=zero();v[0]=1n;return v};
 let links=pairs.map(([a,b])=>pairs.map(([c,d],j)=>a+b+c+d<=K?[j,idx[a+c][b+d]]:null).filter(Boolean));
 let pred=[0,1].map(g=>pairs.map(([a,b])=>g?(a?idx[a-1][b]:-1):(b?idx[a][b-1]:-1)));
 let counts={mul:0,add:0};
 function mul(a,b){let z=zero();for(let i=0;i<m;i++)if(a[i]!==0n)for(const [j,k] of links[i])if(b[j]!==0n){z[k]+=a[i]*b[j];counts.mul++}return z}
 function add(a,b){counts.add+=m;return a.map((x,i)=>x+b[i])}
 function factor(g,w){let z=one();z[idx[g][1-g]]=w;return z}
 function inv(g,w){let z=one(),p=1n;for(let d=1;d<=K;d++){p*= -w;z[idx[g*d][(1-g)*d]]=p}return z}
 function insert(a,g,w){for(let i=m-1;i>0;i--){let p=pred[g][i];if(w!==0n&&p>=0&&a[p]!==0n){a[i]+=w*a[p];counts.mul++}}}
 function remove(a,g,w){for(let i=1;i<m;i++){let p=pred[g][i];if(w!==0n&&p>=0&&a[p]!==0n){a[i]-=w*a[p];counts.mul++}}}
 function accumulate(C,P,g,w){for(let i=1;i<m;i++){let p=pred[g][i];if(w!==0n&&p>=0&&P[p]!==0n){C[i]+=w*P[p];counts.mul++}}}
 const equal=(a,b)=>a.every((x,i)=>x===b[i]);
 return {K,pairs,idx,m,zero,one,counts,mul,add,factor,inv,insert,remove,accumulate,equal}
}

function engine(R){
 const unit={M:R.one(),C:R.zero(),T:R.one()},cmp=(a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2];
 let root=null,rotations=0,merges=0;
 function join(a,b){merges++;return {M:R.mul(a.M,b.M),C:R.add(a.C,R.mul(a.M,b.C)),T:R.mul(a.T,b.T)}}
 function event(k,r){let F=R.factor(r.g,r.w);if(!k[1])return {M:F,C:R.zero(),T:F};let M=R.inv(r.g,r.w);return {M,C:M.map((x,i)=>(i===0?1n:0n)-x),T:R.one()}}
 const h=t=>t?t.h:0,agg=t=>t?t.agg:unit;
 function fix(t){t.h=1+Math.max(h(t.l),h(t.r));t.agg=join(join(agg(t.l),t.e),agg(t.r));return t}
 function left(t){const v=t.r;t.r=v.l;v.l=fix(t);rotations++;return fix(v)}
 function right(t){const v=t.l;t.l=v.r;v.r=fix(t);rotations++;return fix(v)}
 function balance(t){fix(t);if(h(t.l)-h(t.r)>1){if(h(t.l.r)>h(t.l.l))t.l=left(t.l);return right(t)}if(h(t.r)-h(t.l)>1){if(h(t.r.l)>h(t.r.r))t.r=right(t.r);return left(t)}return t}
 function put(t,k,e){if(!t)return {k,e,l:null,r:null,h:1,agg:e};let c=cmp(k,t.k);assert(c!==0,"duplicate");if(c<0)t.l=put(t.l,k,e);else t.r=put(t.r,k,e);return balance(t)}
 function del(t,k){assert(t,"missing delete");let c=cmp(k,t.k);if(c<0)t.l=del(t.l,k);else if(c>0)t.r=del(t.r,k);else{if(!t.l)return t.r;if(!t.r)return t.l;let v=t.r;while(v.l)v=v.l;t.k=v.k;t.e=v.e;t.r=del(t.r,v.k)}return balance(t)}
 function prefix(t,k){if(!t)return unit;if(cmp(t.k,k)>=0)return prefix(t.l,k);return join(join(agg(t.l),t.e),prefix(t.r,k))}
 function add(r){assert(r.l<=r.u,"bad interval");for(let k of [[r.l,0,r.id],[r.u,1,r.id]])root=put(root,k,event(k,r));}
 function bulk(rows){assert(!root,"bulk on nonempty");const es=rows.flatMap(r=>[[r.l,0,r.id],[r.u,1,r.id]].map(k=>({k,e:event(k,r)}))).sort((a,b)=>cmp(a.k,b.k));function rec(l,u){if(l>=u)return null;const m=(l+u)>>1;return fix({k:es[m].k,e:es[m].e,l:rec(l,m),r:rec(m+1,u)});}root=rec(0,es.length);}
 function drop(r){for(let k of [[r.l,0,r.id],[r.u,1,r.id]])root=del(root,k);}
 function window(a,b){assert(a<=b,"bad window");const A=prefix(root,[a,0,-1]),B=prefix(root,[b,1,-1]);return B.C.map((x,i)=>x-A.C[i]+B.M[i]-(i===0?1n:0n));}
 function audit(rows){const list=[];function walk(t,lo,hi){if(!t)return 0;assert((!lo||cmp(lo,t.k)<0)&&(!hi||cmp(t.k,hi)<0),"order");let a=walk(t.l,lo,t.k);list.push(t.k.join(":"));let b=walk(t.r,t.k,hi);assert(Math.abs(a-b)<=1&&t.h===1+Math.max(a,b),"AVL");return t.h}walk(root,null,null);let expected=rows.flatMap(r=>[[r.l,0,r.id],[r.u,1,r.id]]).sort(cmp).map(k=>k.join(":"));assert(list.join("|")===expected.join("|"),"labels");return list.length;}
 return {add,bulk,drop,window,audit,root:()=>agg(root),stats:()=>({rotations,merges,height:h(root)})}
}
function direct(R,rows,a,b){
 let P=R.one(),C=R.zero(),T=R.one(),es=[];
 for(const r of rows){R.insert(T,r.g,r.w);if(r.u>=a&&r.l<=b){es.push({x:Math.max(a,r.l),t:0,r},{x:Math.min(b,r.u),t:1,r})}}
 const denominatorWork=R.counts.mul;
 es.sort((p,q)=>p.x-q.x||p.t-q.t||p.r.id-q.r.id);
 for(const {t,r} of es)if(!t)R.insert(P,r.g,r.w);else{R.remove(P,r.g,r.w);R.accumulate(C,P,r.g,r.w)}
 return {C,T,numeratorWork:R.counts.mul-denominatorWork};
}
const counts={smallFamilies:0,smallUpdates:0,insertions:0,deletions:0,replacements:0,pointWindows:0,windowChecks:0,coeffChecks:0,maskChecks:0,auditEndpoints:0,largeUpdates:0,largeQueries:0,largeLowerTotal:0};
function brute(R,rows,a,b){let C=R.zero(),T=R.one();for(let m=1;m<1<<rows.length;m++){let x=0,y=0,w=1n,l=a,u=b;for(let i=0;i<rows.length;i++)if(m>>i&1){const r=rows[i];if(r.g)x++;else y++;w*=r.w;l=Math.max(l,r.l);u=Math.min(u,r.u);}if(x+y>R.K)continue;counts.maskChecks++;const k=R.idx[x][y];T[k]+=w;if(l<=u)C[k]+=w;}return {C,T};}
function check(R,a,b){counts.coeffChecks+=R.m;assert(R.equal(a,b),"coeff mismatch");}
function make(id,range){let l=rand(range*2+1)-range,u=l+rand(1+Math.floor(range/2));return {id,l,u,g:rand(2),w:BigInt(rand(7))};}
const packed=r=>({...r,w:r.w.toString()}),fmt=a=>a.map(String),small=[],large=[];
for(let j=0;j<120;j++){const R=ring(1+rand(4)),E=engine(R),rows=[];let id=0,n=1+rand(8);for(let i=0;i<n;i++){let r=make(id++,5);rows.push(r);E.add(r);}
 const initial=rows.map(packed),steps=[];
 for(let k=0;k<24;k++){let op=rand(3),old=null,r=null;if(!rows.length)op=0;if(rows.length>=10&&op===0)op=1;
 if(op===0){r=make(id++,5);rows.push(r);E.add(r);counts.insertions++}
 else{let i=rand(rows.length);old=rows[i];E.drop(old);if(op===1){rows.splice(i,1);counts.deletions++}else{r=make(old.id,5);rows[i]=r;E.add(r);counts.replacements++}}
 counts.smallUpdates++;counts.auditEndpoints+=E.audit(rows);let windows=[];for(let q=0;q<4;q++){let a=rand(19)-9,b=q===0?a:a+rand(9);if(a===b)counts.pointWindows++;let C=E.window(a,b),s=direct(R,rows,a,b),v=brute(R,rows,a,b);check(R,C,s.C);check(R,C,v.C);check(R,E.root().T,s.T);check(R,E.root().T,v.T);counts.windowChecks++;windows.push({a,b,C:fmt(C)});}
 let w=direct(R,rows,-Infinity,Infinity);check(R,E.root().C,w.C);check(R,E.root().M,R.one());steps.push({op,old:old&&packed(old),new:r&&packed(r),windows,T:fmt(E.root().T)});}
 counts.smallFamilies++;small.push({K:R.K,initial,steps,stats:E.stats()});}
for(const n of [256,2048,8192])for(const K of [2,4]){let R=ring(K),E=engine(R),rows=[];for(let i=0;i<n;i++){let r=make(i,1000);rows.push(r);}E.bulk(rows);const initial=rows.map(packed);
 let build=R.counts.mul,tree=0,sweep=0,logs=[],stats0=E.stats(),baseT=E.root().T.slice();
 for(let k=0;k<12;k++){let i=rand(rows.length),old=rows[i],r=make(old.id,1000);R.counts.mul=0;E.drop(old);E.add(r);rows[i]=r;let upd=R.counts.mul;counts.largeUpdates++;R.counts.mul=0;R.remove(baseT,old.g,old.w);R.insert(baseT,r.g,r.w);const denUpdate=R.counts.mul;sweep+=denUpdate;check(R,E.root().T,baseT);
 let qlog=[];for(let q=0;q<3;q++){let a=q===0?-2000:rand(2001)-1000,b=q===0?2000:a+rand(800);R.counts.mul=0;let C=E.window(a,b);let t=R.counts.mul;R.counts.mul=0;let s=direct(R,rows,a,b);let f=s.numeratorWork;check(R,C,s.C);check(R,E.root().T,s.T);tree+=t;sweep+=f;counts.largeQueries++;qlog.push({a,b,tree:t,sweep:f,C:fmt(C)})}tree+=upd;logs.push({old:packed(old),new:packed(r),update:upd,denUpdate,queries:qlog});}
 if(tree<sweep)counts.largeLowerTotal++;large.push({n,K,build,tree,sweep,stats0,stats:E.stats(),initial,logs});}
const fixtureR=ring(2),fixture=engine(fixtureR);
fixture.add({id:0,l:0,u:1,g:1,w:1n});fixture.add({id:1,l:1,u:2,g:0,w:1n});
assert(fixture.window(1,1)[fixtureR.idx[1][1]]===1n,"closed point");assert(fixture.window(0,0)[fixtureR.idx[1][1]]===0n,"point separation");
let out={seed:371,...counts,large:large.map(({logs,initial,...r})=>r),closedTouch:fmt(fixture.window(1,1)),offTouch:fmt(fixture.window(0,0))};
if(typeof process!=="undefined"&&process.argv.includes("--full")){out.smallLedger=small;out.largeLedger=large}
console.log(JSON.stringify(out));
