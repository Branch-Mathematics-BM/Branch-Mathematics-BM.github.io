"use strict";
// Integers/rationals only. All data below synthetic, not observations.
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function Q(n,d=1){if(!d)throw Error("zero denominator");if(d<0){d=-d;n=-n}let g=gcd(n,d);n/=g;d/=g;if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d))throw Error("unsafe rational");return [n,d]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]),max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b,le=(a,b)=>cmp(a,b)<=0,eq=(a,b)=>cmp(a,b)===0,k=JSON.stringify;
const S={assertions:0,contracts:0,activeEmpty:0,inactiveEmpty:0,ratioEmpty:0,vertexPairs:0,activeVertices:0,fixedDChecks:0,sharedPairs:0,sharedEmpty:0,causalRejected:0,freeActiveCausalRejected:0,exactIdentities:0,calibrationWitnesses:0};
function ck(t,m){S.assertions++;if(!t)throw Error(m)}
// Intercepts and slopes have supplied bounded box; rows x>0, l<=y<=u.
function interval(rows,alo,ahi,blo,bhi){
 let low=[[alo,Q(0)]],high=[[ahi,Q(0)]];
 for(let [x,l,u] of rows){low.push([l,neg(x)]);high.push([u,neg(x)])}
 let L=blo,H=bhi;
 for(let [a,b] of low)for(let [c,d] of high){
 let e=sub(b,d),f=sub(c,a);if(!e[0]){if(f[0]<0)return null}else if(e[0]>0)H=min(H,div(f,e));else L=max(L,div(f,e));
 }
 return le(L,H)?[L,H]:null
}
function inequalities(rows,alo,ahi,blo,bhi){
 let a=[[Q(-1),Q(0),neg(alo)],[Q(1),Q(0),ahi],[Q(0),Q(-1),neg(blo)],[Q(0),Q(1),bhi]];
 for(let [x,l,u] of rows)a.push([Q(1),x,u],[Q(-1),neg(x),neg(l)]);
 return a
}
function vertices(C){let V=new Map();for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){S.vertexPairs++;let [a,b,c]=C[i],[d,e,f]=C[j],D=sub(mul(a,e),mul(b,d));if(!D[0])continue;let x=div(sub(mul(c,e),mul(b,f)),D),y=div(sub(mul(a,f),mul(c,d)),D);if(C.every(([p,q,r])=>le(add(mul(p,x),mul(q,y)),r)))V.set(k([x,y]),[x,y])}return [...V.values()]}
function extent(V,j){return V.length?[V.map(v=>v[j]).reduce(min),V.map(v=>v[j]).reduce(max)]:null}
function inactive(rows,clo,chi){for(let [x,l,u] of rows){clo=max(clo,div(l,x));chi=min(chi,div(u,x))}return le(clo,chi)?[clo,chi]:null}
function ratio(B,C){return B&&C?[div(B[0],C[1]),div(B[1],C[0])]:null}
function admits(J,d){return !!J&&le(J[0],d)&&le(d,J[1])}
function fixedOracle(A,C,d,alo,ahi,blo,bhi){if(!C)return false;
 // (a,c), b=d*c. Use actual same c with active rows AND inactive C.
 return vertices(inequalities(A.map(([x,l,u])=>[mul(x,d),l,u]),alo,ahi,max(C[0],div(blo,d)),min(C[1],div(bhi,d)))).length>0
}
function causal(d){return cmp(d,Q(1))>0&&cmp(add(sub(mul(d,d),mul(Q(3),d)),Q(1)),Q(0))>=0}
function shared(A,B){if(!A||!B)return null;let l=max(A[0],B[0]),u=min(A[1],B[1]);return le(l,u)?[l,u]:null}
let seed=720;const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
let records=[],selected={};
function solve(name,A,I,box){
 let [alo,ahi,blo,bhi,clo,chi]=box,B=interval(A,alo,ahi,blo,bhi),V=vertices(inequalities(A,alo,ahi,blo,bhi));S.contracts++;S.activeVertices+=V.length;ck(k(B)===k(extent(V,1)),"active slope polygon");
 let C=inactive(I,clo,chi),J=ratio(B,C);
 if(!B)S.activeEmpty++;if(!C)S.inactiveEmpty++;if(!J)S.ratioEmpty++;
 // Check endpoint constructive witnesses, all predeclared d grid, plus neighbors.
 let D=[Q(1,2),Q(1),Q(3,2),Q(2),Q(5,2),Q(8,3),Q(3),Q(4),Q(5),Q(8)];
 if(J){D.push(J[0],J[1],div(add(J[0],J[1]),Q(2)));let e=Q(1,100);if(cmp(J[0],e)>0)D.push(sub(J[0],e));D.push(add(J[1],e))}
 let checks=[];
 for(let d of D){S.fixedDChecks++;let o=fixedOracle(A,C,d,alo,ahi,blo,bhi),f=admits(J,d);ck(o===f,"fixed d literal polygon");checks.push([d,f])}
 if(J&&!causal(J[1])){S.causalRejected++;if(cmp(J[1],Q(1))>0){S.freeActiveCausalRejected++;if(!selected.causal)selected.causal={name,A,I,box,B,C,J}}}
 let rec={name,A,I,box,B,C,J,V,checks};records.push(rec);return rec
}
const qrows=z=>z.map(r=>r.map(x=>Array.isArray(x)?Q(...x):Q(x)));
const box=[Q(1,10),Q(100),Q(1,10),Q(100),Q(1,10),Q(100)];
// Active z=a+b*x, inactive z=c*x. Exact controls.
let a=solve("causal-window exclusion despite active fit",qrows([[1,5,5],[2,7,7]]),qrows([[1,1,1],[2,2,2]]),box);
ck(eq(a.J[0],Q(2))&&eq(a.J[1],Q(2))&&!causal(Q(2)),"d=2 rejects scoped causal window");
let b=solve("active and inactive d=3",qrows([[1,6,6],[2,9,9]]),qrows([[1,1,1],[2,2,2]]),box);
ck(eq(b.J[0],Q(3))&&causal(Q(3)),"d=3 passes algebraic gate");ck(!shared(a.J,b.J),"shared d conflict");
selected.sharedConflict={a:a.J,b:b.J};
let c=solve("interval quotient",qrows([[1,5,6],[2,8,10],[3,11,14]]),qrows([[1,1,2],[2,2,4]]),box);selected.interval={B:c.B,C:c.C,J:c.J};
for(let i=0;i<600;i++){let C=1+rand(9),B=1+rand(12),A0=1+rand(12),A=[],I=[];for(let j=1;j<=2+rand(3);j++){let x=Q(j,1+rand(2)),z=add(Q(A0),mul(Q(B),x)),e=Q(rand(4),2),offset=i%7===0?Q(rand(9)-4):Q(0);A.push([x,sub(add(z,offset),e),add(add(z,offset),e)])}for(let j=1;j<=2+rand(2);j++){let x=Q(j,1+rand(2)),z=mul(Q(C),x),e=Q(rand(3),2),offset=i%11===0?Q(rand(7)-3):Q(0);I.push([x,sub(add(z,offset),e),add(add(z,offset),e)])}solve("seed "+i,A,I,box)}
for(let i=0;i<records.length;i++){let j=(37*i+11)%records.length,A=records[i],B=records[j],J=shared(A.J,B.J);S.sharedPairs++;if(!J)S.sharedEmpty++;let D=[Q(1),Q(2),Q(3),Q(4),Q(5)];if(A.J)D.push(...A.J);if(B.J)D.push(...B.J);if(J)D.push(...J);for(let d of D)ck(admits(J,d)===(admits(A.J,d)&&admits(B.J,d)),"shared ratio cap")}
 // Exact active branch using rational perfect square physical scales (dimensionless units).
for(let d of [1,4,9,16])for(let M of [1,4,9,16])for(let a0 of [1,4,9])for(let D of [1,2,3])for(let p of [Q(1,4),Q(1,2),Q(1)]){let root=Math.sqrt(d*M*a0);ck(Number.isInteger(root),"rational squared root");let A=mul(p,Q(d*root)),B=mul(p,Q(d*M,D)),C=mul(p,Q(M,D));ck(eq(div(B,C),Q(d)),"calibration invariant");ck(eq(div(mul(A,A),mul(mul(Q(d*d*d),C),mul(p,Q(D)))),Q(a0)),"intercept invariant");for(let x of [Q(1,2),Q(1),Q(2)]){let r=div(Q(D),x),g=add(div(Q(d*root),r),div(Q(d*M),mul(r,r))),z=mul(p,mul(r,g));ck(eq(z,add(A,mul(B,x))),"active physical formula")}S.exactIdentities++}
 // Separate projection factors can clone any slope ratio by selecting p_active/p_inactive.
for(let d of [2,3,4,5])for(let apparent of [1,2,3,4,5]){let pI=Q(1,10),pA=mul(pI,Q(apparent,d));ck(le(pA,Q(1))&&eq(mul(Q(d),div(pA,pI)),Q(apparent)),"separate calibration ambiguity");S.calibrationWitnesses++}
let out={run:720,summary:S,selected};if(process.argv.includes("--full"))out.records=records;console.log(JSON.stringify(out));
