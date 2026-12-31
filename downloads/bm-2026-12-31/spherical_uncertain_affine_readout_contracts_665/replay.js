"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6652026;
const records=[];
function ck(t,msg){checks++;if(!t)throw Error(msg)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error("unsafe rational");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function safe(x){if(!Number.isSafeInteger(x))throw Error("unsafe integer");return x}const times=(a,b)=>safe(a*b);
const add=(a,b)=>rat(safe(times(a[0],b[1])+times(b[0],a[1])),times(a[1],b[1])),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(times(a[0],b[0]),times(a[1],b[1])),div=(a,b)=>rat(times(a[0],b[1]),times(a[1],b[0])),cmp=(a,b)=>Math.sign(safe(times(a[0],b[1])-times(b[0],a[1]))),Z=[0,1],O=[1,1];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function combos(n,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++)combos(n,k,fn,[...a,j],j+1)}
function det(a){a=a.map(r=>r.slice());let n=a.length,sign=1,prev=1;for(let k=0;k<n-1;k++){if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0;[a[k],a[j]]=[a[j],a[k]];sign=-sign}let d=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=safe(times(a[i][j],d)-times(a[i][k],a[k][j]));a[i][j]=safe(v/prev)}for(let i=k+1;i<n;i++)a[i][k]=0;prev=d}return sign*a[n-1][n-1]}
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

const plus=(a,b)=>a.map((v,i)=>v+b[i]),scale=(a,s)=>a.map(v=>v*s);
function signs(n){return Array.from({length:2**n},(_,m)=>Array.from({length:n},(_,j)=>m>>j&1?1:-1))}
function width(b,s){return b.reduce((a,v,i)=>plus(a,scale(v,s[i])),[0,0,0,0])}
function row(f,t,lambda=0,bound=0){return [...f.slice(0,3),t,lambda,bound-f[3]]}
const asGraph=ns=>ns.map(([x,z,w,l,e])=>[x,z,w,0,l,e]);
function graphChoices(ns,r,b,tau,robust){let base=asGraph(ns),ss=signs(b.length);
if(robust)return [normalize([...base,...ss.flatMap(s=>{let w=width(b,s);return [row(plus(scale(r,-1),w),1,0,tau),row(plus(r,w),-1,0,tau)]})])];
return ss.map(s=>{let w=width(b,s);return normalize([...base,...b.map((f,i)=>row(scale(f,-s[i]),0)),row(plus(scale(r,-1),scale(w,-1)),1,0,tau),row(plus(r,scale(w,-1)),-1,0,tau)])})}
function projectGraph(a,rev){return rev?elim(elim(elim(a,2),1),0):elim(elim(elim(a,0),0),0)}
function crossChoices(list,fn,i=0,a=[]){if(i===list.length){fn(a);return}for(let r of list[i])crossChoices(list,fn,i+1,[...a,r])}
function bestLP(list,bounds,n){let best=null,selected=null;crossChoices(list,a=>{let v=lp([...a.flat(),...bounds],n);if(v&&(!best||v.p[n-1]*best.d<best.p[n-1]*v.d)){best=v;selected=a}});return best?{v:best,selected}:null}
function val(v,j){return rat(v.p[j],v.d)}
function threshold(x,n){return x?val(x.v,n-1):null}
function abs(x){return x[0]<0?neg(x):x}
function pointOK(v,reg,robust){let x={p:v.p.slice(0,3),d:v.d},t=val(v,3),center=value(x,reg.r),width1=reg.b.reduce((s,b)=>add(s,abs(value(x,b))),Z),corners=signs(reg.b.length).map(s=>value(x,plus(reg.r,width(reg.b,s)))),lo=corners.reduce((a,b)=>cmp(a,b)<0?a:b),hi=corners.reduce((a,b)=>cmp(a,b)>0?a:b);ck(eq(lo,sub(center,width1))&&eq(hi,add(center,width1)),"interval endpoints from all corners");readoutChecks++;let distance=abs(sub(t,center)),ok=robust?cmp(add(distance,width1),rat(reg.tau))<=0:cmp(distance,add(rat(reg.tau),width1))<=0,other=robust?corners.every(z=>cmp(abs(sub(z,t)),rat(reg.tau))<=0):cmp(sub(t,rat(reg.tau)),hi)<=0&&cmp(add(t,rat(reg.tau)),lo)>=0;ck(ok===other,"independent endpoint test");return ok}
function fixedOne(ns,reg,l,robust){let out=[];for(let s of signs(reg.b.length)){let w=width(reg.b,s),a=fix(ns,l,3);for(let j=0;j<s.length;j++)a.push([...scale(reg.b[j].slice(0,3),-s[j]),s[j]*reg.b[j][3]]);if(robust)a.push([...w.slice(0,3),reg.tau-w[3]]);a=normalize(a);
let lo=null,hi=null,wl=null,wh=null;const lower=plus(reg.r,scale(w,robust?1:-1)),upper=plus(reg.r,scale(w,robust?-1:1));lower[3]-=reg.tau;upper[3]+=reg.tau;
combos(a.length,3,ix=>{systems++;nativeSystems++;let v=vertex(a,ix,3);if(!v)return;feasible++;let x=value(v,lower),y=value(v,upper);ck(cmp(x,y)<=0,"legal interval");if(lo===null||cmp(x,lo)<0){lo=x;wl=v}if(hi===null||cmp(y,hi)>0){hi=y;wh=v}});
if(lo!==null){out.push({I:[lo,hi],wl,wh,sign:s});for(let [v,t] of [[wl,lo],[wh,hi]]){let d=v.d*t[1],u={p:[...v.p.map(x=>x*t[1]),t[0]*v.d],d};ck(pointOK(u,reg,robust),"independent interval endpoint witness")}}}
return out}
function unionIntervals(Is){Is=Is.filter(Boolean).sort((a,b)=>cmp(a[0],b[0]));let out=[];for(let a of Is){let b=out.at(-1);if(!b||cmp(a[0],b[1])>0)out.push(a.slice());else if(cmp(a[1],b[1])>0)b[1]=a[1]}return out}
function equalUnion(a,b){return a.length===b.length&&a.every((v,i)=>eqInt(v,b[i]))}
let robustStrictSeparate=0,robustStrictNative=0,possibleGap=0,robustGap=0,possibleInf=0,guaranteedInf=0,chambers=0,nonconvex=0;
function fixture(name,t,regs){let m=regs.length;regimes+=m;
let U=Math.max(0,...regs.flatMap(r=>r.g.map(([a,b,c,d])=>Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+d))),B=Math.max(1,...regs.map(r=>r.r.reduce((a,b)=>a+Math.abs(b),0)+r.b.flat().reduce((a,b)=>a+Math.abs(b),0)+r.tau)),lo=rat(-B),hi=rat(B);
let ns=regs.map(r=>rowsFor(t,r.g)),bd2=[[-1,0,B],[1,0,B],[0,-1,0],[0,1,U]],bd5=[[0,0,0,-1,0,B],[0,0,0,1,0,B],[0,0,0,0,-1,0],[0,0,0,0,1,U]];
let modes=[false,true].map(robust=>{let graphs=regs.map((r,i)=>graphChoices(ns[i],r.r,r.b,r.tau,robust)),p=graphs.map(v=>v.map(r=>projectGraph(r,false))),q=graphs.map(v=>v.map(r=>projectGraph(r,true)));chambers+=graphs.flat().length;projected+=p.flat(2).length+q.flat(2).length;return {robust,graphs,p,q}}),res=[];
for(let mask=1;mask<1<<m;mask++){subsets++;let ix=regs.map((_,i)=>i).filter(i=>mask>>i&1),ac=[];
for(let {robust,graphs,p,q} of modes){let P=bestLP(ix.map(i=>p[i]),bd2,2),Q=bestLP(ix.map(i=>q[i]),bd2,2),N=bestLP(ix.map(i=>graphs[i]),bd5,5),lt=threshold(P,2),lr=threshold(Q,2),ln=threshold(N,5);ck(eq(lt,lr)&&le(lt,ln),"projection orders and native inclusion");if(N)for(let i of ix)ck(pointOK(N.v,regs[i],robust),"native optimum corner test");
let scales=[Z,rat(U),...(lt?[lt,div(lt,[2,1])]:[]),...(ln?[ln,div(ln,[2,1])]:[])].filter((x,i,a)=>a.findIndex(y=>eq(x,y))===i),raw=[];
for(let l of scales){fixedChecks++;let native=ix.map(i=>fixedOne(ns[i],regs[i],l,robust)),Is=native.map(x=>unionIntervals(x.map(z=>z.I))),A=ix.map(i=>unionIntervals(p[i].map(z=>interval(z,l,lo,hi)))),BB=ix.map(i=>unionIntervals(q[i].map(z=>interval(z,l,lo,hi))));for(let j=0;j<ix.length;j++){ck(equalUnion(Is[j],A[j])&&equalUnion(A[j],BB[j]),"independent chamber endpoints agree both FM orders");ck(Is[j].length<=1,"single-regime projection connected")}
let I=intersection(Is.map(x=>x[0]||null));ck(!!I===(lt!==null&&cmp(l,lt)>=0),"separate threshold");
let G=ix.map(i=>graphs[i].map(g=>fix(g,l,4))),W=bestLP(G,fix(bd5,l,4),4);ck(!!W===(ln!==null&&cmp(l,ln)>=0),"fixed scale shared native threshold");if(W){let v=W.v;for(let i of ix)ck(pointOK(v,regs[i],robust),"fixed shared corner test");ck(I&&cmp(val(v,3),I[0])>=0&&cmp(val(v,3),I[1])<=0,"native readout in target")}
if(P&&eq(l,lt))ck(I&&cmp(val(P.v,0),I[0])>=0&&cmp(val(P.v,0),I[1])<=0,"separate optimum witness");raw.push({l,Is,I,native,W})}
ac.push({robust,lt,ln,P,Q,N,raw})}
let [E,R]=ac;ck(le(E.lt,R.lt)&&le(E.ln,R.ln),"possible vs robust inclusion");if(!eq(E.lt,R.lt))robustStrictSeparate++;if(!eq(E.ln,R.ln))robustStrictNative++;if(!eq(E.lt,E.ln))possibleGap++;if(!eq(R.lt,R.ln))robustGap++;if(E.ln===null)possibleInf++;if(R.ln===null)guaranteedInf++;res.push({mask,ac})}
records.push({name,t,regs,U,B,modes,results:res});return res.at(-1).ac}
const R=(r,b=[],tau=0,g=[])=>({r,b,tau,g});
let a=fixture("possible but not robust",false,[R([0,0,0,0],[[0,0,0,1]],0),R([0,0,0,0],[],0)]);ck(eq(a[0].ln,Z)&&a[1].ln===null,"possible robust gap");
let b=fixture("separate robust but not shared robust",false,[R([0,0,0,0],[[1,0,0,0]],0),R([0,0,0,0],[[-1,0,0,1]],0)]);ck(eq(b[1].lt,Z)&&b[1].ln===null&&eq(b[0].ln,Z),"separate robust incompatible");
let d=fixture("sign-changing nonconvex graph",false,[R([0,0,0,0],[[2,0,0,-1]],0),R([0,0,0,1],[],0)]);ck(eq(d[0].ln,Z)&&d[1].ln===null,"nonconvex possible");let rr=records.at(-1).regs[0];ck(pointOK({p:[0,0,0,1],d:1},rr,false)&&pointOK({p:[1,0,0,1],d:1},rr,false)&&!pointOK({p:[1,0,0,2],d:2},rr,false),"nonconvex midpoint");nonconvex++;
let e=fixture("finite opposite gauge robust",false,[R([0,0,0,0],[[0,0,0,1]],1,[[1,0,0,0]]),R([0,0,0,0],[[0,0,0,1]],1,[[-1,0,0,1]])]);ck(eq(e[1].lt,Z)&&eq(e[1].ln,[1,2]),"finite robust gap");
fixture("two uncertainty amplitudes",true,[R([1,0,0,0],[[1,0,0,0],[0,1,0,-1]],1,[[0,0,1,0]]),R([0,0,0,0],[[0,0,0,1]],1)]);
for(let i=0;i<7;i++){let m=i===6?3:2,aff=()=>[rnd(3)-1,rnd(3)-1,rnd(3)-1,rnd(3)-1];fixture("integer-"+i,Boolean(i%2),Array.from({length:m},()=>R(aff(),[aff()],rnd(3),[aff()])))}
let summary={run:665,checks,fixtures:records.length,regimes,subsets,systems,nativeSystems,feasible,projected,intervals,fixedChecks,readoutChecks,chambers,robustStrictSeparate,robustStrictNative,possibleGap,robustGap,possibleInf,guaranteedInf,nonconvex,controls:records.slice(0,5).map(r=>({name:r.name,values:r.results.at(-1).ac.map(z=>({lt:z.lt,ln:z.ln}))}))};console.log(JSON.stringify(full?{summary,records}:summary));

