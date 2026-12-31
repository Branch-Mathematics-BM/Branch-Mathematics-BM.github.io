"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6592026;
const records=[];
function ck(t,msg){checks++;if(!t)throw Error(msg)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error("unsafe rational");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function safe(x){if(!Number.isSafeInteger(x))throw Error("unsafe integer");return x}const times=(a,b)=>safe(a*b);
const add=(a,b)=>rat(safe(times(a[0],b[1])+times(b[0],a[1])),times(a[1],b[1])),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(times(a[0],b[0]),times(a[1],b[1])),div=(a,b)=>rat(times(a[0],b[1]),times(a[1],b[0])),cmp=(a,b)=>Math.sign(safe(times(a[0],b[1])-times(b[0],a[1]))),Z=[0,1],O=[1,1];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function combos(n,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++)combos(n,k,fn,[...a,j],j+1)}
function det(a){let n=a.length;if(n===1)return a[0][0];if(n===2)return a[0][0]*a[1][1]-a[0][1]*a[1][0];let s=0;for(let i=0;i<n;i++)s+=(i%2?-1:1)*a[0][i]*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i)));if(!Number.isSafeInteger(s))throw Error("unsafe determinant");return s}
function normalize(rows){let m=new Map();for(let r of rows){let g=r.reduce((a,b)=>a?gcd(a,b):Math.abs(b),0)||1;let q=r.map(x=>x/g);m.set(q.join(","),q)}return [...m.values()]}
function vertex(rows, ix, n){let a=ix.map(i=>rows[i].slice(0,n)),b=ix.map(i=>rows[i][n]);let d=det(a);if(!d)return null;let p=Array.from({length:n},(_,j)=>det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}for(let r of rows){let v=p.reduce((s,x,i)=>s+x*r[i],0),u=d*r[n];if(!Number.isSafeInteger(v)||!Number.isSafeInteger(u))throw Error("unsafe comparison");if(v>u)return null}return {p,d}}
function lp(rows,n,stop=false){rows=normalize(rows);let best=null;combos(rows.length,n,ix=>{if(stop&&best)return;systems++;if(stop)nativeSystems++;let v=vertex(rows,ix,n);if(!v)return;feasible++;if(!best||v.p[n-1]*best.d<best.p[n-1]*v.d)best=v});return best}


let subsets=0,regimes=0,projected=0,fixedChecks=0,permanent=0,targetImpossible=0,readoutChecks=0;
const eq=(a,b)=>a===null||b===null?a===b:cmp(a,b)===0, le=(a,b)=>b===null||a!==null&&cmp(a,b)<=0;
function carrier(t){return [[-1,0,0,0,0],[1,0,0,0,1],[0,-1,0,0,0],[0,1,0,0,1],[0,0,-1,0,0],[0,0,1,0,1],...(t?[[1,1,1,0,1]]:[])]}
function rowsFor(t,g){return [...carrier(t),...g.map(([a,b,c,d])=>[a,b,c,-1,-d])]}
function elim(rows,j){let p=rows.filter(r=>r[j]>0),n=rows.filter(r=>r[j]<0),drop=r=>r.filter((_,k)=>k!==j);return normalize([...rows.filter(r=>!r[j]).map(drop),...p.flatMap(a=>n.map(b=>drop(a.map((v,k)=>safe(-b[j]*v+a[j]*b[k])))))])}
function graph(rows,r){let [a,b,c,d]=r;return [...rows.map(([x,z,w,l,e])=>[x,z,w,0,l,e]),[a,b,c,-1,0,-d],[-a,-b,-c,1,0,d]]}
function project(rows,r,rev=false){let p=graph(rows,r);if(rev){p=elim(elim(elim(p,2),1),0)}else{p=elim(elim(elim(p,0),0),0)}projected+=p.length;return p}
function fix(rows,l,n){return rows.map(r=>[...r.slice(0,n).map(x=>safe(x*l[1])),safe(r[n+1]*l[1]-r[n]*l[0])])}
function intersection(Is){if(Is.some(a=>a===null))return null;let lo=Is[0][0],hi=Is[0][1];for(let [a,b] of Is){if(cmp(a,lo)>0)lo=a;if(cmp(b,hi)<0)hi=b}return cmp(lo,hi)<=0?[lo,hi]:null}
function interval(rows,l,lo,hi){intervals++;for(let [a,d,e] of rows){let rhs=sub(rat(e),mul(rat(d),l));if(!a){if(cmp(rhs,Z)<0)return null;continue}let q=div(rhs,rat(a));if(a>0&&cmp(q,hi)<0)hi=q;if(a<0&&cmp(q,lo)>0)lo=q}return cmp(lo,hi)<=0?[lo,hi]:null}
function eqInt(a,b){return a===null||b===null?a===b:eq(a[0],b[0])&&eq(a[1],b[1])}
function value(v,r){return rat(v.p.reduce((s,x,j)=>s+x*r[j],r[3]*v.d),v.d)}
function extrema(rows,l,r){let a=normalize(fix(rows,l,3)),lo=null,hi=null,lv=null,hv=null;
combos(a.length,3,ix=>{systems++;nativeSystems++;let v=vertex(a,ix,3);if(!v)return;feasible++;let z=value(v,r);if(lo===null||cmp(z,lo)<0){lo=z;lv=v}if(hi===null||cmp(z,hi)>0){hi=z;hv=v}});
return lo===null?null:{I:[lo,hi],witnesses:[lv,hv]}}
function shared(ns,rs,ix){let a=rs[ix[0]],rows=ix.flatMap(i=>ns[i]);for(let i of ix.slice(1)){let b=rs[i],d=b.map((v,j)=>v-a[j]);rows.push([d[0],d[1],d[2],0,-d[3]],[-d[0],-d[1],-d[2],0,d[3]])}return normalize(rows)}
function count(k){let n=0;while(k){n+=k&1;k>>=1}return n}
function verifyReadouts(v,rs,ix){let t=value(v,rs[ix[0]]);for(let i of ix){readoutChecks++;ck(eq(t,value(v,rs[i])),"common readout equality")}return t}
function fixture(name,t,gs,rs){let m=gs.length;regimes+=m;
let U=Math.max(0,...gs.flat().map(([a,b,c,d])=>Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+d)),L=Math.min(...rs.map(r=>r.slice(0,3).reduce((s,x)=>s+Math.min(x,0),r[3]))),H=Math.max(...rs.map(r=>r.slice(0,3).reduce((s,x)=>s+Math.max(x,0),r[3]))),lo=rat(L),hi=rat(H);
let ns=gs.map(g=>rowsFor(t,g)),p=ns.map((n,i)=>project(n,rs[i])),q=ns.map((n,i)=>project(n,rs[i],true)),all=(1<<m)-1,res=[];
for(let mask=1;mask<=all;mask++){subsets++;let ix=gs.map((_,i)=>i).filter(i=>mask>>i&1),nr=shared(ns,rs,ix),a=normalize(ix.flatMap(i=>p[i])),b=normalize(ix.flatMap(i=>q[i])),bound=[[0,-1,0],[0,1,U],[-1,0,-L],[1,0,H]],nb=[[0,0,0,-1,0],[0,0,0,1,U]],P=lp([...a,...bound],2),Q=lp([...b,...bound],2),N=lp([...nr,...nb],4);
let lt=P?rat(P.p[1],P.d):null,lr=Q?rat(Q.p[1],Q.d):null,ln=N?rat(N.p[3],N.d):null;ck(eq(lt,lr)&&le(lt,ln),"order and inclusion");if(!eq(lt,ln))strict++;if(ln===null)permanent++;if(lt===null)targetImpossible++;
let v=N?{p:N.p.slice(0,3),d:N.d}:null,readout=v?verifyReadouts(v,rs,ix):null;
let scales=[Z,rat(U),...(lt?[lt,div(lt,[2,1])]:[]),...(ln?[ln,div(ln,[2,1])]:[])].filter((x,i,a)=>a.findIndex(y=>eq(x,y))===i),raw=[];
for(let l of scales){fixedChecks++;let nativeIs=ix.map(i=>extrema(ns[i],l,rs[i])),I=intersection(nativeIs.map(z=>z?z.I:null)),A=interval(a,l,lo,hi),B=interval(b,l,lo,hi);ck(eqInt(I,A)&&eqInt(A,B),"native extremes vs both projections");ck(!!I===(lt!==null&&cmp(l,lt)>=0),"target threshold");
let nativeShared=lp(fix(nr,l,3),3,true);ck(!!nativeShared===(ln!==null&&cmp(l,ln)>=0),"native threshold");let s=nativeShared?verifyReadouts(nativeShared,rs,ix):null;if(s){ck(I&&cmp(I[0],s)<=0&&cmp(s,I[1])<=0,"shared implies target");}
if(P&&eq(l,lt)){let z=rat(P.p[0],P.d);ck(I&&cmp(I[0],z)<=0&&cmp(z,I[1])<=0,"LP target witness")}
raw.push({lambda:l,target:A,reverse:B,nativeIs,nativeShared,sharedReadout:s})}
res.push({mask,lt,ln,target:P,native:N,readout,raw})}
for(let r of res)for(let [k,key] of [[2,"lt"],[5,"ln"]]){let mx=Z;for(let s of res)if((s.mask&r.mask)===s.mask&&count(s.mask)<=k&&!le(s[key],mx))mx=s[key];ck(eq(mx,r[key]),"extended Helly maximum")}
records.push({name,t,gs,rs,projected:p,reverse:q,results:res});return res}
let h=fixture("sharp-five-graph-conflict",false,[[],[],[],[],[]],[[0,0,0,0],[2,0,0,-1],[0,2,0,-1],[0,0,2,-1],[2,2,2,-2]]);ck(eq(h.at(-1).lt,Z)&&h.at(-1).ln===null,"sharp five");for(let r of h.slice(0,-1))ck(eq(r.ln,Z),"all proper families feasible");
let k=fixture("disjoint-constants",false,[[],[]],[[0,0,0,-1],[0,0,0,1]]);ck(k.at(-1).lt===null&&k.at(-1).ln===null,"permanent target conflict");
let j=fixture("finite-fixed-reader",true,[[[1,0,0,0]],[[0,1,0,0]],[[0,0,1,0]],[[-1,-1,-1,1]]],Array.from({length:4},()=>[1,0,0,0]));ck(eq(j.at(-1).lt,Z)&&eq(j.at(-1).ln,[1,4]),"old native finite");
let f=fixture("different-reader-finite-gap",false,[[[1,0,0,0]],[[-1,0,0,1]]],[[1,0,0,0],[-1,0,0,1]]);ck(eq(f.at(-1).lt,Z)&&eq(f.at(-1).ln,[1,2]),"separate readings match at distinct states");
for(let i=0;i<16;i++){let m=2+rnd(3),gs=Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(3)-1,rnd(3)-1,rnd(3)-1,rnd(3)-1])),rs=Array.from({length:m},()=>[rnd(3)-1,rnd(3)-1,rnd(3)-1,rnd(3)-1]);fixture("integer-"+i,Boolean(i%2),gs,rs)}
let summary={run:659,checks,fixtures:records.length,regimes,subsets,systems,nativeSystems,feasible,projected,intervals,fixedChecks,readoutChecks,strict,permanent,targetImpossible,controls:records.slice(0,4).map(r=>({name:r.name,lt:r.results.at(-1).lt,ln:r.results.at(-1).ln}))};
console.log(JSON.stringify(full?{summary,records}:summary));

