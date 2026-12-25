"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
function Q(n,d=1){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("division");const g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],eq=(a,b)=>cmp(a,b)===0n,abs=a=>a[0]<0n?neg(a):a,fmt=a=>a[0]+"/"+a[1],Z=Q(0),O=Q(1),s=(n,a)=>mul(Q(n),a);
function assert(c,m){if(!c)throw Error(m)}
function power(a,n){let r=O;for(let i=0;i<n;i++)r=mul(r,a);return r}
function poly(m){return Array(m*2).fill(0).concat([1,0,-3,0,3,0,-1]).map(BigInt)}
function der(p){return p.slice(1).map((c,i)=>c*BigInt(i+1))}
function ev(p,x){return p.reduceRight((a,c)=>add(mul(a,x),Q(c)),Z)}
function jet(p,x){return abs(x)[0]>abs(x)[1]?[Z,Z,Z]:[ev(p,x),ev(der(p),x),ev(der(der(p)),x)]}
function factorJet(m,x){if(cmp(abs(x),O)>0)return [Z,Z,Z];const q=sub(O,mul(x,x)),f=power(q,3),f1=s(-6,mul(x,power(q,2))),f2=add(s(-6,power(q,2)),s(24,mul(power(x,2),q)));let g=power(x,2*m),g1=m?s(2*m,power(x,2*m-1)):Z,g2=m?s(2*m*(2*m-1),power(x,2*m-2)):Z;return [mul(f,g),add(mul(f1,g),mul(f,g1)),add(add(mul(f2,g),s(2,mul(f1,g1))),mul(f,g2))]}
function integral(p,a,b){return p.reduce((v,c,i)=>add(v,mul(Q(c,i+1),sub(power(b,i+1),power(a,i+1)))),Z)}
const C={families:0,planeFamilies:0,offplaneFamilies:0,jetChecks:0,densityChecks:0,planeChecks:0,slabChecks:0,boundaryChecks:0,massChecks:0,columnChecks:0,cylinderChecks:0};
const led=[];
function model(c,h,k,type,param){const m=type==="plane"?param:0,v=type==="plane"?Z:param,p=poly(m),p0=poly(0),Rmin=sub(c,h),Rmax=add(c,h),zmax=add(v,k);
 assert(cmp(add(power(Rmax,2),power(zmax,2)),Q(9))<0,"sphere containment");
 const H=add(add(div(Q(30),power(h,2)),div(Q(6),mul(h,Rmin))),div(Q(30+4*m*m+22*m),power(k,2))),eps=div(O,s(2,H));
 function radial(R,ind=false){let x=div(sub(R,c),h),j=(ind?jet(p0,x):factorJet(0,x));return [j[0],div(j[1],h),div(j[2],power(h,2))]}
 function vertical(z,ind=false){let f=ind?x=>jet(p,x):x=>factorJet(m,x),j=f(div(sub(z,v),k));if(type==="off"){const J=f(div(add(z,v),k));j=j.map((a,i)=>add(a,J[i]));}return [j[0],div(j[1],k),div(j[2],power(k,2))]}
 function local(R,z,ind=false){let B=radial(R,ind),V=vertical(z,ind),d=add(mul(add(B[2],div(B[1],R)),V[0]),mul(B[0],V[2]));return {B,V,d,U:mul(B[0],V[0])}}
 const iv=mul(k,integral(p,Q(-1),O)),I=type==="off"?s(2,iv):iv;
 // Integrating radial Laplacian times R verifies the cylinder flux formula in normalized x.
 const pp=der(p0),ppp=der(pp),radPoly=Array(Math.max(pp.length,ppp.length+1)).fill(Z);
 for(let i=0;i<ppp.length;i++){radPoly[i]=add(radPoly[i],mul(div(c,h),Q(ppp[i])));radPoly[i+1]=add(radPoly[i+1],Q(ppp[i]));}
 for(let i=0;i<pp.length;i++)radPoly[i]=add(radPoly[i],Q(pp[i]));
 function intRad(a,b){return radPoly.reduce((sum,t,i)=>add(sum,mul(div(t,Q(i+1)),sub(power(b,i+1),power(a,i+1)))),Z)}
 assert(eq(intRad(Q(-1),O),Z),"total mass radial");assert(eq(sub(ev(der(p),O),ev(der(p),Q(-1))),Z),"total mass vertical");C.massChecks+=2;
 for(const x of [Q(-1),O]){for(const j of [jet(p0,x),jet(p,x)])for(const a of j){assert(eq(a,Z),"C2 boundary");C.boundaryChecks++;}}
 let max=Z,planeNu=null,changed=0;
 for(let i=0;i<=16;i++){const R=add(c,mul(h,Q(i-8,8)));
  const B=radial(R),deltaColumn=mul(eps,mul(add(B[2],div(B[1],R)),I));
  // Independent integrate coefficient-expanded radial Laplacian and vertical jet.
  const Bi=radial(R,true),I2=type==="off"?s(2,mul(k,integral(p0,Q(-1),O))):mul(k,integral(p,Q(-1),O));
  assert(eq(deltaColumn,mul(eps,mul(add(Bi[2],div(Bi[1],R)),I2))),"column");C.columnChecks++;
  const radialFlux=mul(R,B[1]),integrated=intRad(Q(-1),Q(i-8,8));assert(eq(radialFlux,integrated),"cylindrical mass flux");C.cylinderChecks++;
  const P=local(R,Z);assert(eq(P.U,Z),"plane potential");assert(eq(mul(P.B[1],P.V[0]),Z)&&eq(mul(P.B[2],P.V[0]),Z),"plane radial frequencies");let nu=mul(eps,mul(P.B[0],P.V[2]));
  if(type==="off"||m>1)assert(eq(nu,Z),"plane vertical frequency");else assert(eq(nu,mul(eps,mul(P.B[0],div(Q(2),power(k,2))))),"plane vertical frequency contrast");assert(eq(mul(eps,P.d),nu),"Poisson plane identity");C.planeChecks+=5;if(i===8)planeNu=fmt(nu);
  for(let j=0;j<=20;j++){let z=type==="off"?add(v,mul(k,Q(j-10,10))):mul(k,Q(j-10,10));let a=local(R,z),b=local(R,z,true);
   for(let t=0;t<3;t++){assert(eq(a.B[t],b.B[t])&&eq(a.V[t],b.V[t]),"jet");C.jetChecks+=2}assert(eq(a.d,b.d),"lap");C.jetChecks++;
   const d=mul(eps,a.d);assert(cmp(abs(d),Q(1,2))<=0,"density variation");assert(cmp(add(Q(3),d),Q(5,2))>=0&&cmp(sub(Q(3),d),Q(7,2))<=0,"nonnegative");C.densityChecks++;
   if(!eq(d,Z))changed++;if(cmp(abs(d),max)>0)max=abs(d);
  }
  if(type==="off")for(let j=-4;j<=4;j++){const z=Q(j,16),P=local(R,z);assert(eq(P.U,Z)&&eq(P.d,Z)&&eq(mul(P.B[0],P.V[1]),Z)&&eq(mul(P.B[1],P.V[0]),Z),"silent slab");C.slabChecks++}
 }
 const bmid=radial(c);const column=mul(eps,mul(add(bmid[2],div(bmid[1],c)),I));assert(cmp(column,Z)<0,"distinct column");
 const Rtest=sub(c,div(h,Q(2))),cyl=div(mul(eps,mul(mul(Rtest,radial(Rtest)[1]),I)),Q(2));assert(cmp(cyl,Z)>0,"distinct cylinder");
 C.families++;if(type==="plane")C.planeFamilies++;else C.offplaneFamilies++;led.push({c:fmt(c),h:fmt(h),k:fmt(k),type,param:type==="plane"?param:fmt(param),eps:fmt(eps),planeNuSquaredShift:planeNu,columnScaledShift:fmt(column),cylMassShift:fmt(cyl),maxDensityScaledShift:fmt(max),changedGridPoints:changed});
}
for(const c of [Q(5,4),Q(3,2),Q(7,4)])for(const h of [Q(1,4),Q(1,2)])for(const k of [Q(1,8),Q(1,4),Q(1,2)]){for(const m of [1,2,4])model(c,h,k,"plane",m);for(const v of [Q(3,4),Q(1),Q(5,4)])model(c,h,k,"off",v)}
const out={...C,contrastExample:led.find(r=>r.type==="plane"&&r.param===1),silentExample:led.find(r=>r.type==="off")};
if(typeof process!=="undefined"&&process.argv.includes("--full"))out.ledger=led;
console.log(JSON.stringify(out));
