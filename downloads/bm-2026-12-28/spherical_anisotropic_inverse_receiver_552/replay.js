"use strict";
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("division zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}add(x){x=q(x);return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}sub(x){x=q(x);return new Q(this.n*x.d-x.n*this.d,this.d*x.d)}mul(x){x=q(x);return new Q(this.n*x.n,this.d*x.d)}div(x){x=q(x);return new Q(this.n*x.d,this.d*x.n)}neg(){return new Q(-this.n,this.d)}eq(x){return this.sub(x).n===0n}gt(x){return this.sub(x).n>0n}ge(x){return this.sub(x).n>=0n}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), f=(n,d)=>new Q(n,d), sum=(...a)=>a.reduce((s,x)=>s.add(x),q(0)), sq=x=>x.mul(x), dot=(a,b)=>sum(...a.map((x,i)=>x.mul(b[i])));
function prod(a,b){return [a[0].mul(b[0]),a[0].mul(b[1]).add(a[1].mul(b[0])),a[0].mul(b[2]).add(a[2].mul(b[0])),a[1].mul(b[1]),a[1].mul(b[2]).add(a[2].mul(b[1])),a[2].mul(b[2])]}
function row(s,a,j){let U=s.add(1),V=s.mul(2).add(1),L=a.add(s.mul(V)),X=sq(s).add(a);
let N=[U,U,q(2)],D=[U.mul(V),U.sub(X.mul(2)),V.mul(2)],
Np=[a,a,q(0)],Dp=[a.mul(V.add(U.mul(2))),a.sub(s.mul(a).mul(4)).sub(j.mul(2)),a.mul(4)],E=[X.mul(-2),X.mul(-2),s.mul(4)];
let p1=prod(Np,D),p2=prod(N,Dp),p3=prod(E,D);
return {U,V,L,X,N,D,Np,Dp,E,H:p1.map((x,i)=>x.sub(p2[i]).sub(p3[i]))}}
const vec=(k,l)=>[q(1),k,l,sq(k),k.mul(l),sq(l)];
function inv(s,a,j,k,l){let r=row(s,a,j),v=[q(1),k,l],D=dot(r.D,v),N=dot(r.N,v),E=dot(r.E,v),H=dot(r.H,vec(k,l));if(D.eq(0))return {D,N,H};let w=N.div(D),R=r.L.mul(2).div(D),b=E.div(D),wd=dot(r.Np,v).mul(D).sub(N.mul(dot(r.Dp,v))).div(sq(D));return {D,N,H,w,R,b,wd}}
function stresses(s,a,w,b){return {R:q(1).sub(w).sub(b),P:s.mul(2).add(1).mul(w).sub(1),Q:w.mul(sq(s).add(a)).add(s.add(1).mul(b).div(2))}}
function phase(y,Z,k,l){let w=q(1).sub(y),s=y.add(k.mul(Z)).div(w.mul(2)),F=l.mul(2).sub(k.add(1).mul(s)).div(k),y1=Z.sub(y),Z1=Z.mul(F);
let a=y1.add(k.mul(Z1)).add(s.mul(y1).mul(2)).div(w.mul(2)),y2=Z1.sub(y1),Z2=Z1.mul(F).sub(Z.mul(k.add(1)).mul(a).div(k)),j=y2.add(k.mul(Z2)).add(a.mul(y1).mul(4)).add(s.mul(y2).mul(2)).div(w.mul(2));return {s,a,j,w,b:y1.neg(),Z1,F}}
function rref(A){A=A.map(r=>r.slice());let n=A[0].length,i=0,piv=[];for(let j=0;j<n&&i<A.length;j++){let k=A.findIndex((r,k)=>k>=i&&!r[j].eq(0));if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];let p=A[i][j];A[i]=A[i].map(x=>x.div(p));for(let k=0;k<A.length;k++)if(k!==i&&!A[k][j].eq(0)){let b=A[k][j];A[k]=A[k].map((x,h)=>x.sub(b.mul(A[i][h])))}piv.push(j);i++}return {rank:i,piv,A}}
const stats={assertions:0,phase:0,outsideCircular:0,isotropic:0,vacuum:0,constant:0,constantAmbiguity:0,generic:0,zeroDenominator:0,negativeDensity:0,positiveDensity:0,rankCases:0},rows=[],ranks=[];
function ck(z,m){stats.assertions++;if(!z)throw Error(m)}
function reduced(s,a,j){let U=s.add(1),V=s.mul(2).add(1),L=a.add(s.mul(V)),Lp=j.add(s.mul(4).add(1).mul(a)),A=U.mul(Lp).sub(sq(s).mul(2).add(a.mul(3)).mul(L)),B=Lp.add(s.mul(L).mul(2));return [s.mul(U).mul(L),L.neg(),A,B]}
function features(k,l){let u=k.div(k.add(1)),c=l.mul(2).div(k.add(1));return [q(1),c.add(sq(c)),u,u.mul(c)]}
function check(s,a,j,k,l,tag){let z=inv(s,a,j,k,l),r=row(s,a,j);let dDirect=l.mul(r.V).mul(2).sub(k.mul(sq(s).add(a)).mul(2)).add(r.U.mul(k.add(r.V)));
let hDirect=a.mul(k.add(1)).mul(dDirect).sub(z.N.mul(l.mul(a).mul(4).sub(k.mul(s.mul(a).mul(2).add(j)).mul(2)).add(a.mul(k.add(r.V))).add(r.U.mul(a).mul(2)))).sub(dDirect.sub(z.N).sub(r.L.mul(2)).mul(dDirect));
ck(z.D.eq(dDirect)&&z.H.eq(hDirect),"direct polynomial");ck(z.H.eq(dot(reduced(s,a,j),features(k,l)).mul(sq(k.add(1))).mul(2)),"reduced features");if(z.D.eq(0)){stats.zeroDenominator++;return z}
let S=stresses(s,a,z.w,z.b);ck(S.R.eq(z.R)&&S.P.eq(k.mul(z.R))&&S.Q.eq(l.mul(z.R)),"stress algebra");ck(z.wd.sub(z.b).eq(z.H.div(sq(z.D))),"derivative gate");
ck(z.w.ge(0)===z.D.gt(0),"positive w");if(z.D.gt(0)){ck(z.R.ge(0)===r.L.ge(0),"density");if(z.R.gt(0))stats.positiveDensity++;else if(!z.R.ge(0))stats.negativeDensity++;ck(z.w.gt(1)===z.N.gt(z.D),"mass condition")}
if(k.eq(l)){// Independently evaluate Run 550 formula.
let J=s.add(3),N=r.U.add(k.mul(J)),D=r.V.mul(N).sub(k.mul(r.L).mul(2)),Lp=j.add(a.mul(s.mul(4).add(1))),H0=Lp.add(s.mul(3).sub(2).mul(r.L)),T=a.add(r.L.mul(2)),G=N.mul(s.mul(r.L).add(k.mul(H0))).sub(k.mul(k.add(1)).mul(r.L).mul(T));
ck(N.eq(z.N)&&D.eq(z.D)&&G.mul(2).eq(z.H),"isotropic reduction");stats.isotropic++}
return z}
const K=[f(1,8),f(1,4),f(1,3),f(1,2),f(2,3),f(3,4),f(7,8)], Y=[f(1,16),f(1,8),f(1,4),f(1,3),f(1,2),f(2,3)], ZZ=[f(1,32),f(1,8),f(1,4),f(1,2),f(3,4),q(1)];
for(let k of K)for(let l of K)for(let y of Y)for(let Z of ZZ){let p=phase(y,Z,k,l);if(!p.s.gt(0)||!q(1).gt(p.s)){stats.outsideCircular++;continue}
let v=check(p.s,p.a,p.j,k,l,"phase");ck(v.H.eq(0)&&v.w.eq(p.w)&&v.R.eq(Z)&&v.b.eq(p.b)&&v.wd.eq(p.b),"phase reconstruction");
let S=stresses(p.s,p.a,p.w,p.b);ck(S.P.eq(k.mul(Z))&&S.Q.eq(l.mul(Z))&&S.R.eq(Z),"independent phase stress");ck(S.P.div(S.R).eq(k)&&S.Q.div(S.R).eq(l),"independent ratio");
stats.phase++;rows.push({type:"phase",k,l,y,Z,...p,inv:v})}
const SS=[f(1,20),f(1,10),f(1,4),f(1,2),f(3,4),f(9,10),f(19,20)];
for(let s of SS){let V=s.mul(2).add(1), a=s.mul(V).neg(),j=s.mul(V).mul(s.mul(4).add(1));
for(let k of K)for(let l of K){let v=check(s,a,j,k,l,"vacuum");ck(v.H.eq(0)&&v.w.eq(q(1).div(V))&&v.R.eq(0),"vacuum");stats.vacuum++;rows.push({type:"vacuum",s,a,j,k,l,inv:v})}
let prev=null;for(let k of K){let l=s.mul(k.add(1)).div(2),v=check(s,q(0),q(0),k,l,"constant");ck(v.H.eq(0)&&v.b.eq(0)&&v.w.eq(k.add(1).div(V.add(k)))&&v.R.eq(s.mul(2).div(V.add(k))),"constant family");ck(l.gt(0)&&q(1).gt(l),"material inside");if(prev){ck(v.w.gt(prev.w)&&prev.R.gt(v.R),"strict ambiguity");stats.constantAmbiguity++}prev=v;stats.constant++;rows.push({type:"constant",s,k,l,inv:v})}}
let rng=552;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%n}
for(let i=0;i<1000;i++){let s=SS[rnd(SS.length)],a=f(rnd(25)-12,8),j=f(rnd(31)-15,7),k=K[rnd(K.length)],l=K[rnd(K.length)],v=check(s,a,j,k,l,"generic");stats.generic++;rows.push({type:"generic",s,a,j,k,l,inv:v})}
// Explicit D=0 construction for chosen s,k,l: solve D=0 for a.
for(let s of SS)for(let k of K){let l=f(1,2),U=s.add(1),V=s.mul(2).add(1),a=l.mul(V).mul(2).add(U.mul(k.add(V))).div(k.mul(2)).sub(sq(s)),v=check(s,a,q(0),k,l,"singular");ck(v.D.eq(0)&&v.N.gt(0),"singular excluded");rows.push({type:"singular",s,a,k,l,inv:v})}
// Coefficient rank on explicit smooth polynomial curves and constant curve.
// For a rank-6 matrix, no vector with first coordinate 1 can pass. This is a sufficient failure certificate.
for(let z=0;z<6;z++){let pts=[];for(let i=0;i<8;i++){let t=f(i,16),c1=z===0?q(0):f(z,32),c2=z===0?q(0):f(1,16),c3=z===0?q(0):f(1,32),s=sum(f(1,4),c1.mul(t),c2.mul(sq(t)),c3.mul(sq(t).mul(t))),a=sum(c1,c2.mul(t).mul(2),c3.mul(sq(t)).mul(3)),j=c2.mul(2).add(c3.mul(t).mul(6));pts.push({t,s,a,j,H:row(s,a,j).H,reduced:reduced(s,a,j)})}
let r=rref(pts.map(x=>x.H)),R=rref(pts.map(x=>x.reduced));ck(r.rank===R.rank,"rank equivalent");if(z===0)ck(r.rank===1,"constant rank");else ck(R.rank===4,"smooth impossible curve");ranks.push({curve:z,pts,rank:r.rank,reducedRank:R.rank,pivots:r.piv,rref:r.A,reducedRref:R.A});stats.rankCases++}
let common=[];for(let k of K)for(let l of K){let pts=rows.filter(x=>x.type==="phase"&&x.k.eq(k)&&x.l.eq(l)).map(x=>reduced(x.s,x.a,x.j));let R=rref(pts);ck(R.rank===3,"common rank");let v=features(k,l);ck(pts.every(r=>dot(r,v).eq(0)),"common feature");/* rank 3 implies one null line; known vector normalizes first entry */common.push({k,l,n:pts.length,rank:R.rank,features:v,rref:R.A.slice(0,3)})}
let result={run:552,scope:"Conditional static spherical Einstein gravity, exact constant anisotropic coefficients 0<k,l<1; no physical data or time stability",stats,commonRankCases:common.length,rank:ranks.map(x=>({curve:x.curve,rank:x.rank})),constantExample:rows.filter(x=>x.type==="constant"&&x.s.eq(f(1,2))&&[f(1,4),f(3,4)].some(k=>x.k.eq(k)))};
if(process.argv.includes("--full")){result.rows=rows;result.rankDetails=ranks;result.commonRankDetails=common}
console.log(JSON.stringify(result));
