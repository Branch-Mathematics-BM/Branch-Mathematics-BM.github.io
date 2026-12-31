"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6622026;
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

let arrangementSystems=0,arrangementPoints=0,depthChecks=0,maskChecks=0,events=0,midpoints=0,budgetChecks=0,strictRepair=0,strictBudget=0,permanentBudget=0,conflictChecks=0;
const unique=a=>a.filter((x,i)=>a.findIndex(y=>eq(x,y))===i);
function passes(v,rows,n){return rows.every(r=>{let a=v.p.reduce((s,x,i)=>s+x*r[i],0),b=v.d*r[n];safe(a);safe(b);return a<=b})}
function cross(rows,ix,n){let a=ix.map(i=>rows[i].slice(0,n)),b=ix.map(i=>rows[i][n]),d=det(a);if(!d)return null;let p=Array.from({length:n},(_,j)=>det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}return {p,d}}
function arrange(t,gs,rs,l,L,H,weights,ns){let base=normalize([...fix(graph(carrier(t),[0,0,0,0]).slice(0,-2),l,4),[0,0,0,-1,-L],[0,0,0,1,H]]);
let graphRows=ns.map((n,i)=>normalize(fix(graph(n,rs[i]),l,4))),planes=normalize([...base,...graphRows.flat()]),seen=new Set(),best=-1,win=null,points=[];
combos(planes.length,4,ix=>{arrangementSystems++;let v=cross(planes,ix,4);if(!v||!passes(v,base,4))return;let k=v.p.map(x=>rat(x,v.d).join("/")).join(",");if(seen.has(k))return;seen.add(k);arrangementPoints++;let mask=0,w=0;for(let i=0;i<graphRows.length;i++){depthChecks++;if(passes(v,graphRows[i],4)){mask|=1<<i;w+=weights[i]}}
points.push({v,mask,w});if(w>best){best=w;win={v,mask,w}}});ck(best>=0,"base carrier candidate");return {best,win,points}}
function targetDepth(Is,L,H,weights){let endpoints=unique([rat(L),rat(H),...Is.filter(Boolean).flat()]),best=-1,win=null,points=[];for(let t of endpoints){let mask=0,w=0;Is.forEach((I,i)=>{depthChecks++;if(I&&cmp(I[0],t)<=0&&cmp(t,I[1])<=0){mask|=1<<i;w+=weights[i]}});points.push({t,mask,w});if(w>best){best=w;win={t,mask,w}}}return {best,win,points}}
function fixture(name,t,gs,rs,weights){let m=gs.length;regimes+=m;let W=weights.reduce((s,x)=>s+x,0),U=Math.max(0,...gs.flat().map(([a,b,c,d])=>Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+d)),L=Math.min(...rs.map(r=>r.slice(0,3).reduce((s,x)=>s+Math.min(x,0),r[3]))),H=Math.max(...rs.map(r=>r.slice(0,3).reduce((s,x)=>s+Math.max(x,0),r[3]))),lo=rat(L),hi=rat(H);
let ns=gs.map(g=>rowsFor(t,g)),p=ns.map((n,i)=>project(n,rs[i])),all=(1<<m)-1,bound=[[0,-1,0],[0,1,U],[-1,0,-L],[1,0,H]],nb=[[0,0,0,-1,0],[0,0,0,1,U]],res=[{mask:0,lt:Z,ln:Z,w:0}];
for(let mask=1;mask<=all;mask++){subsets++;let ix=gs.map((_,i)=>i).filter(i=>mask>>i&1),a=normalize(ix.flatMap(i=>p[i])),nr=shared(ns,rs,ix),P=lp([...a,...bound],2),N=lp([...nr,...nb],4);
let lt=P?rat(P.p[1],P.d):null,ln=N?rat(N.p[3],N.d):null;ck(le(lt,ln),"target threshold below native");if(!eq(lt,ln))strict++;if(ln===null)permanent++;if(lt===null)targetImpossible++;
let readout=N?verifyReadouts({p:N.p.slice(0,3),d:N.d},rs,ix):null;
res.push({mask,lt,ln,w:ix.reduce((s,i)=>s+weights[i],0),target:P,native:N,readout})}
let critical=unique([Z,rat(U),...res.flatMap(r=>[r.lt,r.ln]).filter(x=>x!==null)]).sort(cmp);events+=critical.length;
let scales=unique([...critical,...critical.slice(1).map((x,i)=>div(add(x,critical[i]),[2,1]))]).sort(cmp);midpoints+=scales.length-critical.length;let raw=[];
for(let l of scales){fixedChecks++;let nativeIs=ns.map((n,i)=>extrema(n,l,rs[i])),Is=nativeIs.map(x=>x?x.I:null);for(let i=0;i<m;i++)ck(eqInt(Is[i],interval(p[i],l,lo,hi)),"independent interval");
let a=targetDepth(Is,L,H,weights),b=arrange(t,gs,rs,l,L,H,weights,ns),bestT=0,bestN=0;
let conflictT=res.filter(r=>r.mask&&count(r.mask)<=2&&!le(r.lt,l)).map(r=>r.mask),conflictN=res.filter(r=>r.mask&&count(r.mask)<=5&&!le(r.ln,l)).map(r=>r.mask),maxHT=0,maxHN=0;
for(let r of res){maskChecks++;let ix=gs.map((_,i)=>i).filter(i=>r.mask>>i&1);let ti=r.mask?intersection(ix.map(i=>Is[i])):[lo,hi],v=r.mask?lp(fix(shared(ns,rs,ix),l,3),3,true):{p:[0,0,0],d:1};let okayT=!!ti,okayN=!!v;ck(okayT===le(r.lt,l)&&okayN===le(r.ln,l),"independent fixed-scale subset thresholds");if(okayT)bestT=Math.max(bestT,r.w);if(okayN)bestN=Math.max(bestN,r.w);
let hitT=conflictT.every(h=>Boolean(h&(all^r.mask))),hitN=conflictN.every(h=>Boolean(h&(all^r.mask)));conflictChecks+=2;ck(hitT===okayT&&hitN===okayN,"conflict hitting equivalent");if(hitT)maxHT=Math.max(maxHT,r.w);if(hitN)maxHN=Math.max(maxHN,r.w)}
ck(a.best===bestT&&b.best===bestN&&maxHT===bestT&&maxHN===bestN,"weighted depth, exact subsets, conflict hitting agree");ck(a.best>=b.best,"native depth cannot exceed separate");if(a.best>b.best)strictRepair++;
raw.push({lambda:l,target:a,native:b,intervals:nativeIs,deleteT:W-a.best,deleteN:W-b.best,conflictT,conflictN})}
let budgets=[];for(let B=0;B<=W;B++){budgetChecks++;let best=(key)=>res.filter(r=>W-r.w<=B).reduce((a,r)=>le(r[key],a)?r[key]:a,null);let lt=best("lt"),ln=best("ln"),et=raw.find(r=>r.deleteT<=B),en=raw.find(r=>r.deleteN<=B);ck(eq(lt,et?et.lambda:null)&&eq(ln,en?en.lambda:null),"critical scale budget vs subset threshold");ck(le(lt,ln),"budget ordering");if(!eq(lt,ln))strictBudget++;if(ln===null)permanentBudget++;budgets.push({B,lt,ln})}
records.push({name,t,gs,rs,weights,U,L,H,projected:p,subsets:res,critical,raw,budgets});return records.at(-1)}
let a=fixture("five-permanent-conflict",false,[[],[],[],[],[]],[[0,0,0,0],[2,0,0,-1],[0,2,0,-1],[0,0,2,-1],[2,2,2,-2]],[5,4,3,2,7]);ck(a.raw[0].deleteT===0&&a.raw[0].deleteN===2&&a.budgets[1].ln===null&&eq(a.budgets[2].ln,Z),"five graph weighted boundary");
let b=fixture("disjoint-constants",false,[[],[]],[[0,0,0,-1],[0,0,0,1]],[3,5]);ck(b.raw[0].deleteT===3&&b.raw[0].deleteN===3&&b.budgets[2].lt===null&&eq(b.budgets[3].ln,Z),"permanent target budget");
let d=fixture("finite-different-readers",false,[[[1,0,0,0]],[[-1,0,0,1]]],[[1,0,0,0],[-1,0,0,1]],[2,7]);ck(eq(d.budgets[0].lt,Z)&&eq(d.budgets[0].ln,[1,2])&&eq(d.budgets[2].ln,Z),"finite weighted repair boundary");
let e=fixture("tetra-fixed-reader",true,[[[1,0,0,0]],[[0,1,0,0]],[[0,0,1,0]],[[-1,-1,-1,1]]],Array.from({length:4},()=>[1,0,0,0]),[4,1,2,3]);ck(eq(e.budgets[0].ln,[1,4])&&eq(e.budgets[1].ln,Z),"tetra budget");
for(let i=0;i<10;i++){let m=2+rnd(3),gs=Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(3)-1,rnd(3)-1,rnd(3)-1,rnd(3)-1])),rs=Array.from({length:m},()=>[rnd(3)-1,rnd(3)-1,rnd(3)-1,rnd(3)-1]),weights=Array.from({length:m},()=>1+rnd(5));fixture("integer-"+i,Boolean(i%2),gs,rs,weights)}
let summary={run:662,checks,fixtures:records.length,regimes,subsets,systems,nativeSystems,feasible,projected,intervals,fixedChecks,readoutChecks,strict,permanent,targetImpossible,arrangementSystems,arrangementPoints,depthChecks,maskChecks,events,midpoints,budgetChecks,strictRepair,strictBudget,permanentBudget,conflictChecks,controls:records.slice(0,4).map(r=>({name:r.name,zero:[r.raw[0].deleteT,r.raw[0].deleteN],budget0:r.budgets[0]}))};console.log(JSON.stringify(full?{summary,records}:summary));

