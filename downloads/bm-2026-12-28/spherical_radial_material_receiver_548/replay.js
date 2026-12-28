"use strict";
const full=process.argv.includes("--full");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>a[1]===1n?String(a[0]):a.join("/");
const z=q(0),o=q(1),t=q(2),three=q(3),four=q(4);
const sum=(...a)=>a.reduce(add,z),prod=(...a)=>a.reduce(mul,o),cmp=(a,b)=>{let d=sub(a,b)[0];return d<0n?-1:d>0n?1:0},eq=(a,b)=>cmp(a,b)===0,le=(a,b)=>cmp(a,b)<=0,ge=(a,b)=>cmp(a,b)>=0,gt=(a,b)=>cmp(a,b)>0,abs=a=>ge(a,z)?a:neg(a);
function pow(x,n){if(n<0)return div(o,pow(x,-n));let v=o;while(n){if(n%2)v=mul(v,x);x=sq(x);n=Math.floor(n/2)}return v}
function binom(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v}
let checks=0;function ck(x,l){checks++;if(!x)throw Error(l)}
const C={radialJets:0,radialDEC:0,radialWEC:0,constantControls:0,constantIso:0,constantAnchors:0,variableControls:0,variableComposition:0,variableAmbiguity:0,variablePositiveAmbiguity:0,zeroRadial:0,zeroRadialNonDust:0,isotropicJets:0,isotropicAdmitted:0,isotropicOutside:0,fixed:0,jacobian:0,domainBoundaryOut:0,domainBoundaryIn:0};
let rows=[];
function stress(s,w,a,b){return [sub(sub(o,w),b),sub(mul(add(o,mul(t,s)),w),o),add(mul(w,add(sq(s),a)),div(mul(add(o,s),b),t))]}
function gates([R,P,Q]){const N=ge(add(R,P),z)&&ge(add(R,Q),z);return [N,N&&ge(R,z),ge(R,abs(P))&&ge(R,abs(Q)),N&&ge(sum(R,P,mul(t,Q)),z)]}
function radial(k,s,w,a,b,kind,extra={}){let v=stress(s,w,a,b),[R,P,Q]=v,g=gates(v);
 ck(eq(P,mul(k,R)),"radial EOS");ck(eq(R,div(sub(mul(add(o,mul(t,s)),w),o),k)),"density formula");
 // Compute independent tangential stress from conservation and derivative of P.
 let Pt=sum(prod(t,a,w),mul(add(o,mul(t,s)),b)),qT=div(add(Pt,mul(s,add(R,P))),t);ck(eq(Q,qT),"TOV radial");
 const coeff=sub(add(sq(s),a),div(prod(add(o,s),sum(o,mul(t,s),k)),mul(t,k))),offset=div(prod(add(o,s),add(o,k)),mul(t,k)),Q2=add(mul(coeff,w),offset);
 ck(eq(Q,Q2),"affine transverse stress");
 const R2=div(sub(mul(add(o,mul(t,s)),w),o),k);
 ck(g[2]===(ge(w,div(o,add(o,mul(t,s))))&&le(abs(Q2),R2)),"DEC reduced");C.radialJets++;if(g[2])C.radialDEC++;if(g[1])C.radialWEC++;
 if(full)rows.push({kind,k:str(k),s:str(s),w:str(w),a:str(a),b:str(b),R_P_Q:v.map(str),gates:g,Q_affine:[coeff,offset].map(str),...extra});
 return v;
}
const ks=[q(1,20),q(1,10),q(1,5),q(1,3),q(1,2),q(2,3),q(3,4),q(9,10),q(19,20)],ss=[q(1,20),q(1,4),q(1,2),q(3,4),q(19,20)],ww=[q(1,8),q(1,3),q(1,2),q(3,4),o,q(5,4)];
for(const k of ks)for(const s of ss)for(const w of ww)for(const a of [q(-2),q(-1,2),z,q(1,2),q(2)]){let b=div(sub(add(o,k),mul(sum(o,mul(t,s),k),w)),k);radial(k,s,w,a,b,"radial-grid")}
for(const k of ks)for(const s of [...ss,div(mul(t,k),add(o,k))]){let w=div(add(o,k),sum(o,mul(t,s),k)),v=radial(k,s,w,z,z,"constant particular");ck(gt(v[0],z)&&gates(v).every(Boolean),"constant conditions");ck(eq(div(v[2],v[0]),div(mul(s,add(o,k)),t)),"pressure ratio");ck(eq(v[1],v[2])===eq(s,div(mul(t,k),add(o,k))),"constant isotropy");C.constantControls++;if(eq(v[1],v[2]))C.constantIso++}
for(let n=2;n<=8;n++)for(let j=1;j<2*n;j+=2){let k=q(1,n),s=q(j,2*n),A=1+n+j,ws=div(add(o,k),sum(o,mul(t,s),k));
 for(const x of [q(3,4),o,q(5,4),q(3,2)])for(const c of [q(-1,100),z,q(1,10)]){let w=add(ws,mul(c,pow(x,-A)));if(!gt(w,z))continue;let b=neg(prod(q(A),c,pow(x,-A)));ck(eq(b,div(sub(add(o,k),mul(sum(o,mul(t,s),k),w)),k)),"constant solution");radial(k,s,w,z,b,"constant family",{x:str(x),anchorC:str(c),exponent:-A});C.constantAnchors++}
}
// Variable speed integrating-factor family: s=j/(2n)+m x/[2n(1+x)], x=r/r0.
for(let n=2;n<=7;n++)for(let j=1;j<2*n-1;j+=2)for(let m=1;m<=Math.min(3,2*n-j-1);m++){
 const k=q(1,n),A=1+n+j,lambda=x=>add(q(A),div(mul(q(m),x),add(o,x)));
 const I=x=>prod(pow(x,A),pow(add(o,x),m),q(1,2**m));
 const H=x=>mul(q(1,2**m),sum(...Array.from({length:m+1},(_,l)=>prod(q(binom(m,l),A+l),pow(x,A+l)))));
 const Hdot=x=>mul(q(1,2**m),sum(...Array.from({length:m+1},(_,l)=>prod(q(binom(m,l)),pow(x,A+l)))));
 const flow=(x0,w0,x)=>div(add(mul(I(x0),w0),mul(q(n+1),sub(H(x),H(x0)))),I(x));
 for(const x of [q(3,4),o,q(5,4),q(2)]){let s=add(q(j,2*n),prod(q(m,2*n),div(x,add(o,x)))),a=div(prod(q(m,2*n),x),sq(add(o,x)));ck(eq(Hdot(x),I(x)),"integral derivative");
 let ww0=flow(o,q(1,2),x),ww1=flow(o,q(3,4),x);ck(eq(sub(ww1,ww0),div(q(1,4),I(x))),"anchor fibre");C.variableAmbiguity++;if(gt(ww0,z)&&gt(ww1,z))C.variablePositiveAmbiguity++;
 for(const w0 of [q(1,2),q(3,4)]){let w=flow(o,w0,x);if(!gt(w,z))continue;
 let b=sub(div(prod(q(n+1),Hdot(x)),I(x)),mul(lambda(x),w)),actual=div(sub(add(o,k),mul(sum(o,mul(t,s),k),w)),k);
 ck(eq(b,actual),"variable derivative");let mid=q(5,4);ck(eq(flow(mid,flow(o,w0,mid),x),w),"flow composition");C.variableComposition++;
 radial(k,s,w,a,b,"variable integrator",{n,j,m,x:str(x),w0:str(w0),I:str(I(x))});C.variableControls++}
 }
}
for(const s of ss)for(const a of [q(-2),q(-1,2),z,q(1,2),q(2)]){let w=div(o,add(o,mul(t,s))),b=neg(prod(t,a,sq(w))),v=stress(s,w,a,b);ck(eq(v[1],z)&&eq(v[2],div(mul(s,v[0]),t)),"zero radial pressure");ck(eq(v[2],z)===eq(v[0],z),"isotropic zero radial");C.zeroRadial++;if(!eq(v[2],z))C.zeroRadialNonDust++;if(full)rows.push({kind:"zero radial",s:str(s),a:str(a),w:str(w),b:str(b),R_P_Q:v.map(str)})}
// Dual numbers in two independent directions for exact Jacobian.
const D=(v,dy=z,dz=z)=>[v,dy,dz],da=(u,v)=>[add(u[0],v[0]),add(u[1],v[1]),add(u[2],v[2])],dn=u=>u.map(neg),ds=(u,v)=>da(u,dn(v)),dm=(u,v)=>[mul(u[0],v[0]),add(mul(u[0],v[1]),mul(u[1],v[0])),add(mul(u[0],v[2]),mul(u[2],v[0]))],dd=(u,v)=>[div(u[0],v[0]),div(sub(mul(u[1],v[0]),mul(u[0],v[1])),sq(v[0])),div(sub(mul(u[2],v[0]),mul(u[0],v[2])),sq(v[0]))];
function iso(k,y,Z,kind){let w=sub(o,y),s=div(add(y,mul(k,Z)),mul(t,w)),Y=sub(Z,y),Z1=mul(Z,sub(t,div(mul(add(o,k),s),k)));
 let yd=D(y,o,z),zd=D(Z,z,o),kd=D(k),sd=dd(da(yd,dm(kd,zd)),dm(D(t),ds(D(o),yd))),Fd=ds(zd,yd),Gd=dm(zd,ds(D(t),dd(dm(D(add(o,k)),sd),kd)));
 ck(eq(s,sd[0])&&eq(Y,Fd[0])&&eq(Z1,Gd[0]),"dual");
 let sy=div(add(o,mul(k,Z)),mul(t,sq(w))),sz=div(k,mul(t,w)),a=sum(mul(sy,Y),mul(sz,Z1)),b=neg(Y);ck(eq(sy,sd[1])&&eq(sz,sd[2]),"dual slope");let v=stress(s,w,a,b);ck(eq(v[0],Z)&&eq(v[1],mul(k,Z))&&eq(v[2],v[1]),"isotropic field components");
 let g=gates(v);ck(g.every(Boolean),"positive isotropic energy conditions");C.isotropicJets++;
 const allowed=gt(s,z)&&lt(s,o);if(allowed)C.isotropicAdmitted++;else C.isotropicOutside++;
 function lt(a,b){return cmp(a,b)<0}
 if(full)rows.push({kind,k:str(k),y:str(y),z:str(Z),s:str(s),dy:str(Y),dz:str(Z1),a:str(a),b:str(b),R_P_Q:v.map(str),circular_admitted:allowed,J:[Fd.slice(1),Gd.slice(1)].map(r=>r.map(str))});
 return {s,Y,Z1,J:[Fd.slice(1),Gd.slice(1)],v};
}
for(const k of ks)for(const y of [q(-1,4),z,q(1,10),q(1,3),q(1,2),q(2,3),q(9,10)])for(const Z of [q(1,10),q(1,4),q(1,2),o,q(2),q(4)])iso(k,y,Z,"phase grid");
for(let n=2;n<=32;n++)for(let j=1;j<n;j++){let k=q(j,n),D0=sum(o,mul(q(6),k),sq(k)),y=div(mul(four,k),D0),w=sub(o,y),v=iso(k,y,y,"fixed point"),J=v.J;
 ck(eq(v.Y,z)&&eq(v.Z1,z)&&eq(v.s,div(mul(t,k),add(o,k)))&&eq(w,div(sq(add(o,k)),D0)),"fixed");
 let tr=add(J[0][0],J[1][1]),det=sub(mul(J[0][0],J[1][1]),mul(J[0][1],J[1][0])),disc=sub(sq(tr),mul(four,det));
 ck(eq(tr,neg(div(add(o,mul(three,k)),add(o,k)))),"trace");ck(eq(det,div(mul(t,D0),sq(add(o,k)))),"det");ck(eq(disc,div(sum(sq(k),neg(mul(q(42),k)),q(-7)),sq(add(o,k)))),"disc");
 ck(cmp(tr,z)<0&&gt(det,z)&&cmp(disc,z)<0,"outward focus");C.fixed++;C.jacobian++;
 if(full)rows.push({kind:"fixed Jacobian",k:str(k),y:str(y),w:str(w),s:str(v.s),trace:str(tr),det:str(det),discriminant:str(disc)});
}
for(const k of ks)for(const y of [z,q(1,5),q(1,2),q(3,5),q(13,20),q(199,300)]){let Z=div(sub(t,mul(three,y)),k),v=iso(k,y,Z,"s=1 boundary"),h1=sum(mul(three,v.Y),mul(k,v.Z1));
 ck(eq(v.s,o)&&eq(h1,sub(mul(add(t,k),Z),mul(three,y))),"speed boundary");if(gt(h1,z))C.domainBoundaryOut++;if(cmp(h1,z)<0)C.domainBoundaryIn++;if(full)rows.push({kind:"speed-boundary sign",k:str(k),y:str(y),z:str(Z),hprime:str(h1)});
}
console.log(JSON.stringify(full?{schema:"bm-run548-full",counts:C,assertions:checks,rows}:{schema:"bm-run548",counts:C,assertions:checks,full_rows:C.radialJets+C.zeroRadial+C.isotropicJets+C.fixed+C.domainBoundaryOut+C.domainBoundaryIn}));
