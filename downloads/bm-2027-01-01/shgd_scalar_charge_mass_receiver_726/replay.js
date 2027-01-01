"use strict";
const S={assertions:0,contracts:0,empty:0,positiveClipped:0,zeroRejected:0,oneMass:0,distinctMass:0,vertexPairs:0,vertices:0,fixedSlopeChecks:0,forecastChecks:0,sharedPairs:0,sharedEmpty:0,physicalIdentities:0,exteriorGauge:0};
function ck(x,m){S.assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function Q(n,d=1){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("zero denominator");let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,le=(a,b)=>cmp(a,b)<=0n,eq=(a,b)=>cmp(a,b)===0n,sq=a=>mul(a,a),signed=a=>a[0]<0n?neg(sq(a)):sq(a),fmt=a=>a[0]+"/"+a[1],ZERO=Q(0);
const interval=(a,b)=>le(a,b)?[a,b]:null,inter=(a,b)=>a&&b?interval(max(a[0],b[0]),min(a[1],b[1])):null,iEq=(a,b)=>!a||!b?a===b:eq(a[0],b[0])&&eq(a[1],b[1]);
function transform(c){let d=Q(...c.d),r=[];for(let row of c.rows){let [C,x,l,u]=row.map(v=>Q(...v)),offset=mul(d,mul(C,x)),lo=sub(l,offset),hi=sub(u,offset);if(c.positive){if(cmp(hi,ZERO)<0n)return null;if(cmp(lo,ZERO)<0n){lo=ZERO;S.positiveClipped++}}r.push({C,L:signed(lo),U:signed(hi)})}return r}
function lines(r,B){return {L:[{a:Q(...B[0]),b:ZERO},...r.map(x=>({a:x.L,b:neg(x.C)}))],U:[{a:Q(...B[1]),b:ZERO},...r.map(x=>({a:x.U,b:neg(x.C)}))]}}
function slope(r,K,B){if(!r)return null;let [l,u]=K,L=lines(r,B);for(let a of L.L)for(let b of L.U){let coef=sub(a.b,b.b),rhs=sub(b.a,a.a);if(!coef[0]){if(rhs[0]<0n)return null}else if(coef[0]>0n)u=min(u,div(rhs,coef));else l=max(l,div(rhs,coef));if(!le(l,u))return null}return [l,u]}
function intercept(r,k,B){if(!r)return null;let L=lines(r,B);return interval(L.L.map(a=>add(a.a,mul(a.b,k))).reduce(max),L.U.map(a=>add(a.a,mul(a.b,k))).reduce(min))}
function polygon(r,K,B){if(!r)return [];let half=[{a:Q(-1),b:ZERO,c:neg(K[0])},{a:Q(1),b:ZERO,c:K[1]},{a:ZERO,b:Q(-1),c:neg(Q(...B[0]))},{a:ZERO,b:Q(1),c:Q(...B[1])}];for(let v of r){half.push({a:v.C,b:Q(1),c:v.U},{a:neg(v.C),b:Q(-1),c:neg(v.L)})}let o=[],seen=new Set;for(let i=0;i<half.length;i++)for(let j=i+1;j<half.length;j++){S.vertexPairs++;let A=half[i],B=half[j],d=sub(mul(A.a,B.b),mul(A.b,B.a));if(!d[0])continue;let k=div(sub(mul(A.c,B.b),mul(A.b,B.c)),d),h=div(sub(mul(A.a,B.c),mul(A.c,B.a)),d);if(half.every(v=>le(add(mul(v.a,k),mul(v.b,h)),v.c))){let key=fmt(k)+":"+fmt(h);if(!seen.has(key)){seen.add(key);o.push([k,h]);S.vertices++}}}return o}
function project(V,f){return V.length? [V.map(f).reduce(min),V.map(f).reduce(max)]:null}
function zeroSlope(r,K,B){if(!r||!le(Q(...B[0]),ZERO)||!le(ZERO,Q(...B[1])))return null;let out=K;for(let v of r){if(v.C[0]===0n){if(!le(v.L,ZERO)||!le(ZERO,v.U))return null}else out=inter(out,[div(v.L,v.C),div(v.U,v.C)]);if(!out)return null}return out}
const row=(C,x,zlo,zhi=zlo)=>[[C,1],[x,1],[zlo,1],[zhi,1]],K=[[1,10],[30,1]],B=[[-100,1],[100,1]];
let fixtures=[
{name:"constant exterior",d:[2,1],rows:[row(4,1,14),row(4,2,22),row(4,3,30)],positive:true,K,B,pD:[1,1]},
{name:"varying mass zero charge",d:[2,1],rows:[row(1,1,4),row(4,1,12),row(9,1,24)],positive:true,K,B,pD:[1,1]},
{name:"varying mass nonzero charge",d:[2,1],rows:[row(1,1,4),row(7,1,18),row(17,1,40)],positive:true,K,B,pD:[1,1]},
{name:"signed scalar crosses zero",d:[2,1],rows:[row(1,3,4),row(3,3,18),row(5,3,32)],positive:false,K,B,pD:[1,1]},
{name:"same signed data positive branch",d:[2,1],rows:[row(1,3,4),row(3,3,18),row(5,3,32)],positive:true,K,B,pD:[1,1]},
{name:"incompatible third reading",d:[2,1],rows:[row(1,1,4),row(4,1,12),row(9,1,25)],positive:true,K,B,pD:[1,1]},
{name:"interval charge uncertainty",d:[2,1],rows:[row(1,2,5,7),row(4,2,19,21),row(9,2,41,43)],positive:true,K,B,pD:[2,1]},
{name:"zero mass",d:[2,1],rows:[row(0,1,2),row(4,1,12)],positive:true,K,B,pD:[1,1]}
];
let seed=726;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
for(let i=0;i<600;i++){let d=1+rand(5),n=2+rand(4),base=rand(4),k=1+rand(5),h=rand(11)-5,positive=i%3!==0,r=[];for(let j=0;j<n;j++){let C=i%11===0?base:base+j+rand(3),x=1+rand(5),s=k*C+h,sg=s<0?-1:1,v=sg*Math.floor(Math.sqrt(Math.abs(s))),z=d*C*x+v,w=1+rand(3);if(i%4===0)w=0;r.push(row(C,x,Math.max(0,z-w),Math.max(0,z+w)))}fixtures.push({name:"seed "+i,d:[d,1],rows:r,positive,K:[[1,10],[10+rand(8),1]],B:[[-30,1],[30,1]],pD:[1+rand(5),1+rand(3)]})}
let records=[];
for(let c of fixtures){S.contracts++;let r=transform(c),K=c.K.map(v=>Q(...v)),I=slope(r,K,c.B),V=polygon(r,K,c.B),oracle=project(V,v=>v[0]);ck(iEq(I,oracle),"slope vs polygon");let Z=zeroSlope(r,K,c.B),ZV=polygon(r,K,[[0,1],[0,1]]);ck(iEq(Z,project(ZV,v=>v[0])),"zero vs polygon");if(I&&!Z)S.zeroRejected++;if(!I)S.empty++;if(new Set(c.rows.map(x=>x[0].join())).size===1)S.oneMass++;else S.distinctMass++;
let checks=[];for(let k of [K[0],K[1],...Array.from({length:15},(_,j)=>Q(j+1,2)),...(I??[])]){if(!le(K[0],k)||!le(k,K[1]))continue;let J=intercept(r,k,c.B),A=I&&le(I[0],k)&&le(k,I[1]);ck(!!J===!!A,"fixed consistency");let ov=polygon(r,[k,k],c.B);ck(iEq(J,project(ov,v=>v[1])),"fixed intercept oracle");S.fixedSlopeChecks++;checks.push({k:fmt(k),J:J?.map(fmt)??null})}
let forecast=[];if(I){for(let C of [Q(0),Q(1),Q(3),Q(13)]){let E=project(V,v=>add(mul(v[0],C),v[1]));for(let y of E){let extended=r.concat({C,L:y,U:y});ck(!!slope(extended,K,c.B),"forecast endpoint attained");}let step=Q(1,100);for(let y of [sub(E[0],step),add(E[1],step)])ck(!slope(r.concat({C,L:y,U:y}),K,c.B),"outside forecast");S.forecastChecks+=4;forecast.push({C:fmt(C),E:E.map(fmt)})}}
let d=Q(...c.d),scale=mul(Q(...c.pD),mul(d,sq(d))),a0=I?I.map(k=>div(k,scale)):null;records.push({c,r:r?.map(v=>Object.fromEntries(Object.entries(v).map(([k,x])=>[k,fmt(x)])))??null,I:I?.map(fmt)??null,Z:Z?.map(fmt)??null,vertices:V.map(v=>v.map(fmt)),a0:a0?.map(fmt)??null,checks,forecast,_a:a0,_I:I})}
for(let i=0;i<records.length;i++){let a=records[i],b=records[(i*17+3)%records.length],I=inter(a._a,b._a);S.sharedPairs++;if(!I)S.sharedEmpty++;for(let x of (I??[])){for(let r of [a,b]){let d=Q(...r.c.d),k=mul(x,mul(Q(...r.c.pD),mul(d,sq(d))));ck(!!intercept(transform(r.c),k,r.c.B),"shared a0 witness")}}}
for(let d of [2,3,4,5])for(let p of [Q(1,4),Q(1,2),Q(1)])for(let D of [Q(1),Q(3),Q(5)])for(let a0 of [Q(1),Q(4),Q(9)])for(let j of [-3,-2,-1,0,1,2,3]){let mass=Q(7+j),Dq=Q(d),q=sub(div(signed(Q(j)),a0),mul(Dq,mass)),C=div(mul(p,mass),D),e=mul(mul(p,Dq),Q(j)),k=mul(mul(p,D),mul(a0,mul(Dq,sq(Dq)))),h=mul(mul(sq(p),sq(Dq)),mul(a0,q));ck(eq(signed(e),add(mul(k,C),h)),"signed physical identity");S.physicalIdentities++;for(let t of [Q(1,2),Q(2)]){let q2=sub(div(add(mul(Dq,mass),q),t),mul(Dq,mass));ck(eq(mul(a0,add(mul(Dq,mass),q)),mul(mul(a0,t),add(mul(Dq,mass),q2))),"charge scale gauge");S.exteriorGauge++}}
ck(records[0].I[0]==="1/10"&&records[0].I[1]==="30/1","constant exterior no slope");ck(records[1].I.join()==="4/1,4/1"&&records[1].Z.join()==="4/1,4/1","zero charge");ck(records[2].I.join()==="2/1,2/1"&&!records[2].Z,"nonzero charge");ck(records[3].I.join()==="2/1,2/1"&&!records[4].I&&!records[5].I,"sign and third reading");
for(let r of records){delete r._a;delete r._I}
let out={run:726,source:{run720:603,assertions:16980},summary:S,selected:records.slice(0,8).map(({c,I,Z,vertices,a0,forecast})=>({name:c.name,I,Z,vertices,a0,forecast}))};if(process.argv.includes("--full"))out.records=records;console.log(JSON.stringify(out));

