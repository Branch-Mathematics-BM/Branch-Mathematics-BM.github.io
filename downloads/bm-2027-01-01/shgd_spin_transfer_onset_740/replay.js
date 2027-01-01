"use strict";
// Run 740. Synthetic dimensionless contracts, exact rational arithmetic.
// Units J*=G M_*^2/c, r*=GM_*/c^2. No observational input.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n}
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cube=a=>mul(sq(a),a),cmp=(a,b)=>Math.sign(Number(a[0]*b[1]-b[0]*a[1])),eq=(a,b)=>cmp(a,b)===0,abs=a=>cmp(a,F(0))<0?neg(a):a,lo=(a,b)=>cmp(a,b)<0?a:b,hi=(a,b)=>cmp(a,b)>0?a:b;
const sum=xs=>xs.reduce(add,F(0)),prod=xs=>xs.reduce(mul,F(1)),pt=x=>[x,x],I=(a,b)=>[lo(a,b),hi(a,b)],range=xs=>[xs.reduce(lo),xs.reduce(hi)],plus=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],minus=(a,b)=>[sub(a[0],b[1]),sub(a[1],b[0])],times=(a,b)=>range(a.flatMap(x=>b.map(y=>mul(x,y)))),ivprod=xs=>xs.reduce(times,pt(F(1))),inside=(x,a)=>cmp(a[0],x)<=0&&cmp(x,a[1])<=0,overlap=(a,b)=>cmp(hi(a[0],b[0]),lo(a[1],b[1]))<=0?[hi(a[0],b[0]),lo(a[1],b[1])]:null,eqI=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]);
function corners(xs){return xs.reduce((out,I)=>out.flatMap(t=>I.map(x=>[...t,x])),[[]])}
const S={assertions:0,contracts:0,closedPass:0,closedReject:0,openPass:0,openReject:0,openRescues:0,closedPositiveDeficit:0,endpointChecks:0,budgetCornerChecks:0,endpointWitnesses:0,sharedContracts:0,sharedNaiveFalseAccept:0,sharedCornerChecks:0,projectionContracts:0,projectionFalseAccept:0,projectionCornerChecks:0,kerrChecks:0,axialChecks:0,counterrotatingControls:0};
function ck(b,s){S.assertions++;if(!b)throw Error(s)}
let seed=740;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
const randI=(vals)=>I(vals[rnd(vals.length)],vals[rnd(vals.length)]),M=[F(1,2),F(1),F(2),F(3)],X=[F(-1),F(-1,2),F(0),F(1,2),F(1)],ms=[F(0),F(1,100),F(1,10),F(1),F(2)],ra=[F(100),F(1000),F(10000),F(1000000)],vs=[F(-1,100),F(-1,1000),F(0),F(1,1000),F(1,100)],bs=[F(-20),F(-2),F(0),F(2),F(20)];
function spin(mu,x){return times([sq(mu[0]),sq(mu[1])],x)}
function ring(m,r,v){return ivprod([m,r,v])}
const A=F(0),Z=pt(A),one=pt(F(1)),point=(m,r,v)=>[pt(m),pt(r),pt(v)];
let records=[],shared=[],projections=[],kerr=[],axial=[];
function contract(name,mi,xi,mf,xf,gi,gf,B){
 const Ji=spin(mi,xi),Jf=spin(mf,xf),Li=ring(...gi),Lf=ring(...gf),D=minus(Lf,Li),T=minus(Ji,Jf),need=minus(D,T),closed=inside(A,need),open=overlap(need,B);
 // independent literal primitive corner oracle; angle and mass nonlinear but monotonic squared mass.
 let spins=(m,x)=>corners([m,x]).map(([a,b])=>mul(sq(a),b));
 let gas=g=>corners(g).map(prod);
 let x=spins(mi,xi),y=spins(mf,xf),u=gas(gi),v=gas(gf);
 let t=x.flatMap(a=>y.map(b=>sub(a,b))),d=v.flatMap(a=>u.map(b=>sub(a,b))),z=d.flatMap(a=>t.map(b=>sub(a,b))),zz=z.flatMap(a=>B.map(b=>sub(a,b)));
 S.budgetCornerChecks+=zz.length;
 ck(eqI(Ji,range(x))&&eqI(Jf,range(y))&&eqI(Li,range(u))&&eqI(Lf,range(v)),"primitive extrema");
 ck(eqI(T,range(t))&&eqI(D,range(d))&&eqI(need,range(z)),"interval arithmetic");
 ck(closed===inside(A,range(z))&&!!open===inside(A,range(zz)),"balance admission");
 ck(closed===!!overlap(D,T)&&!!open===!!overlap(D,plus(T,B)),"intersection equivalent");
 for(let [a,b] of [[Mi(mi),Ji],[Mi(mf),Jf]]){ck(cmp(abs(b[0]),a)<=0&&cmp(abs(b[1]),a)<=0,"Kerr cap");S.endpointChecks++}
 if(cmp(xi[0],A)>=0&&cmp(xf[0],A)>=0)ck(cmp(T[1],sq(mi[1]))<=0,"nonnegative aligned cap");
 ck(cmp(T[1],add(sq(mi[1]),sq(mf[1])))<=0,"reversal cap");
 // Recover actual endpoint corner arrays (index bits) and verify direct identity. 
 const ends=range(z).map(e=>{let j=z.findIndex(q=>eq(e,q));let id=Math.floor(j/t.length),it=j%t.length;
 let ig=Math.floor(id/u.length),ii=id%u.length,is=Math.floor(it/y.length),ifs=it%y.length;
 let witness={gi:corners(gi)[ii],gf:corners(gf)[ig],bi:corners([mi,xi])[is],bf:corners([mf,xf])[ifs]};
 ck(eq(e,sub(sub(prod(witness.gf),prod(witness.gi)),sub(mul(sq(witness.bi[0]),witness.bi[1]),mul(sq(witness.bf[0]),witness.bf[1])))),"endpoint witness");S.endpointWitnesses++;return witness});
 S.contracts++;S[closed?"closedPass":"closedReject"]++;S[open?"openPass":"openReject"]++;if(!closed&&open)S.openRescues++;if(cmp(need[0],A)>0)S.closedPositiveDeficit++;
 let out={name,mi,xi,mf,xf,gi,gf,B,Ji,Jf,Li,Lf,D,T,need,closed,open,witness:ends};records.push(out);return out;
}
function Mi(m){return sq(m[1])}
let g0=point(F(1,100),F(1000000),A),g1=point(F(1,100),F(1000000),F(1,1000)),gnear=point(F(1,100),F(1000000),F(9,10000));
let c1=contract("rest to weak-field rotation, spin exhausted",one,one,one,Z,g0,g1,Z);
ck(eqI(c1.need,pt(F(9)))&&!c1.closed,"ten units gas versus one spin");
let c2=contract("same gas, initial rotation almost final",one,one,one,Z,gnear,g1,Z);ck(c2.closed,"initial rotation changes conclusion");
let c3=contract("allow spin reversal",one,one,one,pt(F(-1)),g0,g1,Z);ck(eqI(c3.need,pt(F(8)))&&!c3.closed,"reversal insufficient");
let c4=contract("other reservoir supplies nine",one,one,one,Z,g0,g1,pt(F(9)));ck(!c4.closed&&!!c4.open,"open rescues");
let c5=contract("no initial BH and positive final spin",Z,Z,one,one,g0,g1,Z);ck(eqI(c5.need,pt(F(11)))&&!c5.closed,"formation not free source");
for(let k=0;k<320;k++)contract("generated "+k,randI(M),randI(X),randI(M),randI(X),[randI(ms),randI(ra),randI(vs)],[randI(ms),randI(ra),randI(vs)],randI(bs));
function sharedRing(name,m,r,vi,vf,avail){
 let D=ivprod([m,r,minus(vf,vi)]),weak=minus(ring(m,r,vf),ring(m,r,vi)),c=corners([m,r,vi,vf]).map(([a,b,c,d])=>prod([a,b,sub(d,c)]));
 S.sharedCornerChecks+=c.length;ck(eqI(D,range(c)),"shared ring literal");ck(inside(D[0],weak)&&inside(D[1],weak),"naive enclosure");let pass=!!overlap(D,avail),naive=!!overlap(weak,avail);ck(!pass||naive,"shared containment");S.sharedContracts++;if(naive&&!pass)S.sharedNaiveFalseAccept++;let out={name,m,r,vi,vf,avail,D,weak,pass,naive};shared.push(out);return out
}
let cs=sharedRing("unchanged ring, unchanged velocity",I(F(1),F(2)),pt(F(1000)),pt(F(1,1000)),pt(F(1,1000)),pt(F(1)));ck(!cs.pass&&cs.naive,"shared quantities cannot vary independently");
for(let k=0;k<320;k++)sharedRing("generated "+k,randI(ms),randI(ra),randI(vs),randI(vs),randI(bs));
function projected(name,m,r,ui,uf,s,avail){
 let inv=[div(F(1),s[1]),div(F(1),s[0])],D=ivprod([m,r,minus(uf,ui),inv]),weak=minus(ivprod([m,r,uf,inv]),ivprod([m,r,ui,inv]));
 let c=corners([m,r,ui,uf,s]).map(([a,b,c,d,e])=>div(prod([a,b,sub(d,c)]),e));
 S.projectionCornerChecks+=c.length;ck(eqI(D,range(c)),"shared inclination literal");ck(inside(D[0],weak)&&inside(D[1],weak),"projection enclosure");
 let pass=!!overlap(D,avail),naive=!!overlap(weak,avail);ck(!pass||naive,"projection containment");S.projectionContracts++;if(naive&&!pass)S.projectionFalseAccept++;
 let out={name,m,r,ui,uf,s,avail,D,weak,pass,naive};projections.push(out);return out
}
let cp=projected("same LOS speed and inclination",one,pt(F(1000)),pt(F(1,1000)),pt(F(1,1000)),I(F(1,2),F(1)),one);ck(!cp.pass&&cp.naive,"unknown inclination shared");
for(let k=0;k<192;k++)projected("generated "+k,randI(ms),randI(ra),randI(vs),randI(vs),randI([F(1,5),F(1,2),F(1)]),randI(bs));
let signedGas=[ring(one,pt(F(10000)),pt(F(1,1000))),ring(one,pt(F(10000)),pt(F(-1,1000)))];
ck(eqI(plus(...signedGas),Z)&&!eqI(signedGas[0],Z),"two counterrotating rings cancel");S.counterrotatingControls++;
// Equatorial Kerr, dimensionless radius rho=r/r_g, signed chi, rho>2.
for(let rho of [F(3),F(10),F(100),F(1000),F(10000),F(1000000)])for(let chi of X){
 let den=add(cube(rho),mul(sq(chi),add(rho,F(2)))),w=div(mul(F(2),chi),den),gTP=neg(div(mul(F(2),chi),rho)),gPP=add(add(sq(rho),sq(chi)),div(mul(F(2),sq(chi)),rho)),w2=div(neg(gTP),gPP);
 ck(eq(w,w2),"metric ratio");ck(cmp(abs(w),div(F(2),cube(rho)))<=0,"absolute drag bound");
 ck(cmp(mul(sq(w),cube(rho)),div(F(4),cube(rho)))<=0,"square relative Newtonian frequency bound");
 ck(eq(add(gTP,mul(gPP,w)),A),"ZAMO zero angular momentum");
 // arbitrary future timelike normalization not asserted for every trial; algebraic momentum identity.
 for(let ut of [F(1),F(2),F(5)])for(let ell of [F(-3),A,F(3)]){
  let Omega=add(w,div(ell,mul(ut,gPP)));ck(eq(mul(ut,add(gTP,mul(gPP,Omega))),ell),"axial momentum identity");S.axialChecks++;
 }
 S.kerrChecks++;kerr.push({rho,chi,w,gTP,gPP,relativeSquared:mul(sq(w),cube(rho)),boundSquared:div(F(4),cube(rho))});
}
let exactDrag=kerr.find(q=>eq(q.rho,F(1000000))&&eq(q.chi,F(1)));
ck(eq(exactDrag.boundSquared,F(4,1000000000000000000n)),"10^-18 squared bound");
function fmt(x){if(Array.isArray(x)){if(x.length===2&&typeof x[0]==="bigint")return x[0]+"/"+x[1];return x.map(fmt)}if(x&&typeof x==="object")return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,fmt(v)]));return x}
let result={run:740,synthetic:true,source:{priorRuns:[720,726,738],nativeDynamicWriterEstablished:false,physicalScore:false},summary:S,controls:[c1,c2,c3,c4,c5].map(({name,D,T,need,closed,open})=>({name,D,T,need,closed,open})),sharedControl:cs,projectionControl:cp,counterrotating:signedGas,exactDrag};
if(process.argv.includes("--full"))Object.assign(result,{records,shared,projections,kerr});
console.log(JSON.stringify(fmt(result)));
