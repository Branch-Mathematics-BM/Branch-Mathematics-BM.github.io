"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6562026;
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

let polyCalls=0,degenerate=0,orderRows=0,pointTests=0,subsetCount=0,regimeCount=0;
function carrier(t){return [[-1,0,0,0,0],[1,0,0,0,1],[0,-1,0,0,0],[0,1,0,0,1],[0,0,-1,0,0],[0,0,1,0,1],...(t?[[1,1,1,0,1]]:[])]}
function rowsFor(t,g){return [...carrier(t),...g.map(([a,b,c,d])=>[a,b,c,-1,-d])]}
function elim(rows,j){let p=rows.filter(r=>r[j]>0),n=rows.filter(r=>r[j]<0);let drop=r=>r.filter((_,k)=>k!==j);return normalize([...rows.filter(r=>!r[j]).map(drop),...p.flatMap(a=>n.map(b=>drop(a.map((v,k)=>safe(-b[j]*v+a[j]*b[k])))))])}
function project(rows,rev){return rev?elim(elim(rows,2),1):elim(elim(rows,1),1)}
function fix(rows,l,n){return rows.map(r=>[...r.slice(0,n).map(x=>safe(x*l[1])),safe(r[n+1]*l[1]-r[n]*l[0])])}
function interval(rows,l){intervals++;let lo=Z,hi=O;for(let [a,d,e] of rows){let rhs=sub(rat(e),mul(rat(d),l));if(!a){if(cmp(rhs,Z)<0)return null;continue}let q=div(rhs,rat(a));if(a>0&&cmp(q,hi)<0)hi=q;if(a<0&&cmp(q,lo)>0)lo=q}return cmp(lo,hi)<=0?[lo,hi]:null}
let eq=(a,b)=>cmp(a,b)===0,eqPt=(a,b)=>a.every((v,j)=>eq(v,b[j])),eqInt=(a,b)=>!a&&!b||!!a&&!!b&&eqPt(a,b);
function dedup(p){let out=[];for(let q of p)if(!out.some(r=>eqPt(q,r)))out.push(q);return out}
function clip(poly,b,c,e){clips++;if(!poly.length)return poly;let f=p=>sub(add(mul(rat(b),p[0]),mul(rat(c),p[1])),e),out=[];for(let i=0;i<poly.length;i++){let p=poly[i],q=poly[(i+1)%poly.length],fp=f(p),fq=f(q),ip=cmp(fp,Z)<=0,iq=cmp(fq,Z)<=0;if(ip)out.push(p);if(ip!==iq){let u=div(fp,sub(fp,fq));out.push(p.map((v,j)=>add(v,mul(u,sub(q[j],v)))))}}return dedup(out)}
function fibre(rows,x,l){polyCalls++;let p=[[Z,Z],[O,Z],[O,O],[Z,O]];for(let [a,b,c,d,e] of rows){p=clip(p,b,c,sub(sub(rat(e),mul(rat(a),x)),mul(rat(d),l)));if(!p.length)break}if(p.length<=2&&p.length)degenerate++;for(let q of p)for(let [a,b,c,d,e] of rows)ck(cmp(add(add(mul(rat(a),x),mul(rat(b),q[0])),add(mul(rat(c),q[1]),mul(rat(d),l))),rat(e))<=0,"clipped vertex native inequalities");return p}
function contains(I,x){return !!I&&cmp(I[0],x)<=0&&cmp(x,I[1])<=0}
function count(k){let n=0;while(k){n+=k&1;k>>=1}return n}
function fixture(name,t,gs){let m=gs.length;regimeCount+=m;let U=Math.max(0,...gs.flat().map(([a,b,c,d])=>Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+d)),ns=gs.map(g=>rowsFor(t,g)),a=ns.map(n=>project(n,false)),b=ns.map(n=>project(n,true)),all=(1<<m)-1,res=[];for(let i=0;i<m;i++)if(a[i].map(r=>r.join()).sort().join("|")!==b[i].map(r=>r.join()).sort().join("|"))orderRows++;
for(let mask=1;mask<=all;mask++){subsetCount++;let ix=gs.map((_,i)=>i).filter(i=>mask>>i&1),nr=normalize(ix.flatMap(i=>ns[i])),p=normalize(ix.flatMap(i=>a[i])),q=normalize(ix.flatMap(i=>b[i])),bound=[[0,-1,0],[0,1,U]],N=lp([...nr,[0,0,0,-1,0],[0,0,0,1,U]],4),P=lp([...p,...bound],2),Q=lp([...q,...bound],2);
ck(P&&Q&&N,"nonempty bounded LP");let lt=rat(P.p[1],P.d),lr=rat(Q.p[1],Q.d),ln=rat(N.p[3],N.d);ck(eq(lt,lr)&&cmp(lt,ln)<=0,"order and inclusion");if(cmp(lt,ln)<0)strict++;
let x=rat(P.p[0],P.d),xx=rat(Q.p[0],Q.d),sep=ix.map(i=>fibre(ns[i],x,lt)),sepQ=ix.map(i=>fibre(ns[i],xx,lr)),native=N.p.slice(0,3).map(v=>rat(v,N.d)),common=fibre(nr,native[0],ln);ck(sep.every(z=>z.length)&&sepQ.every(z=>z.length)&&common.length,"witness recovery");
let raw=[];for(let l of dedup([[Z],[lt],[ln],[div(lt,[2,1])],[div(ln,[2,1])],[rat(U)]]).map(a=>a[0])){let I=interval(p,l),J=interval(q,l);ck(eqInt(I,J),"same projected interval");ck(Boolean(I)===(cmp(l,lt)>=0),"projected threshold");let v=lp(fix(nr,l,3),3,true);ck(Boolean(v)===(cmp(l,ln)>=0),"independent fixed-scale native vertex");let poolA=interval(project(nr,false),l),poolB=interval(project(nr,true),l);ck(eqInt(poolA,poolB)&&Boolean(poolA)===Boolean(v),"shared projection vs native vertex");
let xs=dedup([[Z],[O],[[1,2]],...(I?[[I[0]],[I[1]],[div(add(...I),[2,1])],...(cmp(I[0],Z)>0?[[div(I[0],[2,1])]]:[]),...(cmp(I[1],O)<0?[[div(add(I[1],O),[2,1])]]:[])]:[]),...(poolA?[[poolA[0]],[poolA[1]]]:[])]).map(z=>z[0]);
let pts=[];for(let u of xs){pointTests++;let fs=ix.map(i=>fibre(ns[i],u,l)),cf=fibre(nr,u,l);ck(fs.every(z=>z.length)===contains(I,u),"independent separate fibre target membership");ck(Boolean(cf.length)===contains(poolA,u),"independent shared fibre membership");pts.push({x:u,separate:fs,shared:cf})}
if(v){let y=rat(v.p[0],v.d);ck(contains(poolA,y)&&fibre(nr,y,l).length,"native vertex to fibre")}
raw.push({lambda:l,target:I,reverse:J,shared:poolA,native:v,points:pts})}
res.push({mask,lt,ln,x,xx,sep,sepQ,native,common,raw})}
for(let r of res){for(let [k,key] of [[2,"lt"],[4,"ln"]]){let mx=Z;for(let s of res)if((s.mask&r.mask)===s.mask&&count(s.mask)<=k&&cmp(s[key],mx)>0)mx=s[key];ck(eq(mx,r[key]),"Helly threshold")}}
records.push({name,t,gs,projectZW:a,projectWZ:b,results:res});return res[res.length-1]}
let c=fixture("correlation-loophole",false,[[[0,2,2,-1]],[[0,-2,-2,3]]]);ck(eq(c.lt,Z)&&eq(c.ln,O),"sharp correlation gap");let r1=rowsFor(false,[[0,2,2,-1]]),r2=rowsFor(false,[[0,-2,-2,3]]);for(let j of [1,2]){let rem=j===1?[0,2]:[0,1];let i1=interval(elim(elim(r1,rem[1]),rem[0]),Z),i2=interval(elim(elim(r2,rem[1]),rem[0]),Z);ck(eqInt(i1,[Z,[1,2]])&&eqInt(i2,[[1,2],O]),"overlapping marginal hidden intervals")}
let d=fixture("sharp-tetra",true,[[[1,0,0,0]],[[0,1,0,0]],[[0,0,1,0]],[[-1,-1,-1,1]]]);ck(eq(d.lt,Z)&&eq(d.ln,[1,4]),"sharp native Helly");
let e=fixture("sharp-target",false,[[[1,0,0,0]],[[-1,0,0,1]]]);ck(eq(e.lt,[1,2])&&eq(e.ln,[1,2]),"sharp target Helly");
fixture("point-fibre",false,[[[0,1,1,-1],[0,-1,-1,1]],[[0,1,-1,0],[0,-1,1,0]]]);
fixture("carrier-coupling",true,[[[-1,0,0,1]],[[0,-1,0,1]],[[0,0,-1,1]]]);
for(let i=0;i<20;i++){let m=2+rnd(3),gs=Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>[rnd(5)-2,rnd(5)-2,rnd(5)-2,rnd(5)-2]));fixture("integer-"+i,Boolean(i%2),gs)}
let summary={run:656,checks,fixtures:records.length,regimes:regimeCount,subsets:subsetCount,systems,nativeSystems,feasible,clips,intervals,polyCalls,degenerate,orderRows,pointTests,strict,controls:records.slice(0,5).map(r=>({name:r.name,lt:r.results.at(-1).lt,ln:r.results.at(-1).ln}))};
console.log(JSON.stringify(full?{summary,records}:summary));

