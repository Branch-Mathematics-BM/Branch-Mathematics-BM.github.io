"use strict";
// Run 561: Lorentz null quadratic forms, fibre derivative obstruction, exact pure residual gate.
const rows=[],counts={assertions:0,hopf:0,constantDirection:0,rankFourTargets:0,positiveAffine:0,negativeAffine:0,nullButFailed:0,points:0,kernelChecks:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
let seed=561;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}function ri(){return rnd(5)-2;}
function ex(k){return k.split(",").map(Number);}function key(e){return e.join(",");}function term(e,c){if(!Number.isSafeInteger(c))throw Error("unsafe");return new Map(c?[[key(e),c]]:[]);}function add(...ps){let r=new Map();for(let p of ps)for(let [k,c] of p){let z=(r.get(k)||0)+c;if(!Number.isSafeInteger(z))throw Error("unsafe");if(z)r.set(k,z);else r.delete(k);}return r;}function sc(p,c){return add(...[...p].map(([k,v])=>term(ex(k),c*v)));}function mul(p,q){let r=new Map();for(let [k,a] of p)for(let [l,b] of q)r=add(r,term(ex(k).map((v,i)=>v+ex(l)[i]),a*b));return r;}function sq(p){return mul(p,p);}function canon(p){return [...p].sort((a,b)=>a[0].localeCompare(b[0]));}function eq(p,q){return JSON.stringify(canon(p))===JSON.stringify(canon(q));}function hom(p,d){return new Map([...p].filter(([k])=>ex(k).reduce((a,b)=>a+b,0)===d));}function varp(n,i){return term(Array.from({length:n},(_,j)=>+(i===j)),1);}function D(p,i){let r=new Map();for(let [k,c] of p){let e=ex(k),a=e[i];if(a){e[i]--;r=add(r,term(e,a*c));}}return r;}function restrict(p,r){return new Map([...p].filter(([k])=>ex(k).slice(0,r).every(x=>!x)));}function minOrder(p,r){return Math.min(...[...p.keys()].map(k=>ex(k).slice(0,r).reduce((a,b)=>a+b,0)));}function ev(p,x){let s=0;for(let [k,c] of p)s+=c*ex(k).reduce((a,b,i)=>a*x[i]**b,1);if(!Number.isSafeInteger(s))throw Error("unsafe");return s;}
function exps(n,d){if(n===1)return [[d]];let out=[];for(let i=0;i<=d;i++)for(let e of exps(n-1,d-i))out.push([i,...e]);return out;}
function forms(M){return M.map(r=>add(...r.map((c,i)=>sc(varp(r.length,i),c))));}function sub(p,F){let out=new Map(),n=F.length;for(let [k,c] of p){let q=term(Array(n).fill(0),c);ex(k).forEach((e,i)=>{for(let j=0;j<e;j++)q=mul(q,F[i]);});out=add(out,q);}return out;}
function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));}function matmul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((a,b,i)=>a+b*B[i][j],0)));}function mv(A,x){return A.map(r=>r.reduce((s,c,i)=>s+c*x[i],0));}function gen(n){let M=eye(n),N=eye(n);for(let t=0;t<4;t++){let i=rnd(n),j=(i+1+rnd(n-1))%n,c=rnd(2)?1:-1;M[i]=M[i].map((v,k)=>v+c*M[j][k]);for(let k=0;k<n;k++)N[k][j]-=c*N[k][i];}ok(JSON.stringify(matmul(M,N))===JSON.stringify(eye(n)));return [M,N];}
function decomp(p,n,r){let Q=Array.from({length:r},()=>new Map());for(let [k,v] of p){let e=ex(k),i=e.slice(0,r).findIndex(c=>c>0);if(i<0)return null;e[i]--;Q[i]=add(Q[i],term(e,v));}return Q;}
function doubleDecomp(p){let out=Array.from({length:3},()=>new Map());for(let [k,c] of p){let e=ex(k),i;if(e[0]>=2){i=0;e[0]-=2;}else if(e[0]&&e[1]){i=1;e[0]--;e[1]--;}else if(e[1]>=2){i=2;e[1]-=2;}else return null;out[i]=add(out[i],term(e,c));}return out;}
function outer(B,S){return add(...B.map((p,i)=>sc(sq(p),S[i])));}function checkEval(B,S,T,n){let pts=[];for(let i=0;i<3;i++){let x=Array.from({length:n},()=>ri()),actual=B.reduce((v,p,j)=>v+S[j]*ev(p,x)**2,0),expected=ev(T,x);ok(actual===expected);counts.points++;pts.push({x,actual,expected});}return pts;}


const S=[1,1,1,-1];
function hopf(F){let [a,b,c,d]=F;return [sc(add(mul(a,c),mul(b,d)),2),sc(add(mul(b,c),sc(mul(a,d),-1)),2),add(sq(a),sq(b),sc(sq(c),-1),sc(sq(d),-1)),add(sq(a),sq(b),sq(c),sq(d))];}
function dot(U,L){return add(...U.map((p,i)=>sc(mul(p,L[i]),S[i])));}
function rank(A){if(!A.length)return 0;let m=A.map(r=>r.map(BigInt)),r=0;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}for(let j=0;j<m[0].length&&r<m.length;j++){let k=m.findIndex((v,i)=>i>=r&&v[j]!==0n);if(k<0)continue;[m[r],m[k]]=[m[k],m[r]];for(let l=r+1;l<m.length;l++)if(m[l][j]){let a=m[r][j],b=m[l][j];m[l]=m[l].map((v,c)=>a*v-b*m[r][c]);let g=m[l].reduce(gcd,0n);if(g)m[l]=m[l].map(v=>v/g);}r++;}return r;}
function cols(P){let ks=[...new Set(P.flatMap(p=>[...p.keys()]))].sort();return ks.map(k=>P.map(p=>p.get(k)||0));}
function residualGate(U,L){let R=outer(L,S),A=[...cols(U),...cols(L)],n=4; // align RHS with support independently by degree
let ks2=[...new Set([...U.flatMap(p=>[...p.keys()]),...R.keys()])].sort(),ks1=[...new Set(L.flatMap(p=>[...p.keys()]))].sort();
let M=[...ks2.map(k=>[...U.map(p=>p.get(k)||0),-(R.get(k)||0)]),...ks1.map(k=>[...L.map(p=>p.get(k)||0),0])];let ra=rank(M.map(r=>r.slice(0,n))),rab=rank(M);return {ra,rab,accept:ra===rab,R:canon(R)};}
function randpoly(n,d){return add(...exps(n,d).map(e=>term(e,ri())));}
function realForm(n,coeff){return add(...coeff.map((c,i)=>sc(varp(n,i),c)));}
function evalHermitian(U,F,x){let [a,b,c,d]=F.map(f=>ev(f,x)),[u,v,g,t]=U.map(f=>ev(f,x));ok(u===2*(a*c+b*d));ok(v===2*(b*c-a*d));ok(t+g===2*(a*a+b*b));ok(t-g===2*(c*c+d*d));ok(u*u+v*v+g*g===t*t);}
for(let n=4;n<=8;n++)for(let r=1;r<=4;r++)for(let j=0;j<8;j++){
 let F=Array.from({length:4},(_,i)=>i<r?varp(n,i):realForm(n,Array.from({length:r},()=>ri()))),U=hopf(F),L=Array.from({length:4},()=>randpoly(n,1));ok(outer(U,S).size===0);
 ok(rank(cols(F))===r);let P=sc(dot(U,L),2),R=outer(L,S),B=U.map((q,i)=>add(q,L[i])),T=outer(B,S);ok(eq(T,add(P,R)));
 for(let i=0;i<4;i++){ok(restrict(U[i],r).size===0);for(let k=0;k<n;k++){ok(restrict(D(U[i],k),r).size===0);counts.kernelChecks++;}}
 for(let k=0;k<n;k++){ok(restrict(D(P,k),r).size===0);counts.kernelChecks++;}
 const lp=L.map(f=>restrict(f,r)),nullK=outer(lp,S).size===0,drank=rank(cols(Array.from({length:n-r},(_,i)=>D(P,r+i))));if(nullK)ok(drank<=1);
 let gate=residualGate(U,L);if(gate.accept){ok(nullK);ok(drank<=1);counts.positiveAffine++;}else counts.negativeAffine++;
 const [M,N]=gen(n),G=forms(M),U1=U.map(p=>sub(p,G)),L1=L.map(p=>sub(p,G)),P1=sub(P,G),B1=U1.map((p,i)=>add(p,L1[i]));ok(eq(outer(U1,S),new Map()));ok(eq(hom(outer(B1,S),3),P1));ok(residualGate(U1,L1).accept===gate.accept);
 let pt=Array.from({length:n},()=>ri());evalHermitian(U,F,pt);counts.hopf++;
 rows.push({kind:"hopf",n,r,F:F.map(canon),L:L.map(canon),P:canon(P),R:canon(R),kernelNull:nullK,derivativeRank:drank,gate,M,N,pt,checks:checkEval(B1,S,outer(B1,S),n)});
}
for(let j=0;j<128;j++){let n=4,x=Array.from({length:4},()=>ri()),C=hopf(x.map(v=>term(Array(n).fill(0),v))),h=randpoly(n,2),U=C.map(v=>mul(v,h)),L=Array.from({length:4},()=>randpoly(n,1)),P=sc(dot(U,L),2),f=sc(dot(C,L),2);ok(outer(U,S).size===0);ok(eq(mul(h,f),P));ok(rank(cols(U))<=1);counts.constantDirection++;rows.push({kind:"constant",x,h:canon(h),f:canon(f),P:canon(P)});}
const n=8,vars=Array.from({length:n},(_,i)=>varp(n,i)),F=vars.slice(0,4),Z=vars.slice(4),U=hopf(F),[a,b,c,d]=F,[z1,z2,z3,z4]=Z,P=dot(U,Z),B=U.map((q,i)=>add(sc(q,2),Z[i])),T=outer(B,S),Q=outer(Z,S);ok(eq(T,add(sc(P,4),Q)));ok(eq(add(T,sc(Q,-1)),sc(P,4)));ok(rank(cols(U))===4);
for(let j=0;j<64;j++){let [M,N]=gen(4),Y=M.map(r=>realForm(n,[0,0,0,0,...r])),L=U.map((_,i)=>Y[i]),C=U.map((q,i)=>add(sc(q,2),L[i])),TT=outer(C,S),PP=hom(TT,3),QQ=outer(L,S);ok(eq(TT,add(PP,QQ)));ok(rank(cols(Z.map((_,i)=>D(PP,4+i))))===4);ok(!residualGate(U,L).accept);ok(restrict(QQ,4).size>0);ok(eq(add(TT,sc(QQ,-1)),PP));counts.rankFourTargets++;
 rows.push({kind:"rankFour",M,N,PP:canon(PP),QQ:canon(QQ),gate:residualGate(U,L),points:checkEval(C,S,TT,n)});
}
let Lgood=[sc(a,2),sc(b,2),new Map(),new Map()],beta=[0,0,-2,-2],G=U.map((q,i)=>add(q,Lgood[i])),Tgood=add(outer(G,S),...G.map((q,i)=>sc(q,beta[i]))),gateg=residualGate(U,Lgood);ok(gateg.accept);ok(eq(Tgood,sc(dot(U,Lgood),2)));counts.positiveAffine++;
let Lbad=[a,z1,new Map(),z1],gateb=residualGate(U,Lbad);ok(outer(Lbad.map(q=>restrict(q,4)),S).size===0);ok(!gateb.accept);ok(eq(outer(Lbad,S),sq(a)));counts.nullButFailed++;counts.negativeAffine++;
rows.push({kind:"explicit",P:canon(P),Q:canon(Q),good:{L:Lgood.map(canon),beta,T:canon(Tgood),gate:gateg},nullButFailed:{L:Lbad.map(canon),gate:gateb},five:{branches:B.map(canon).concat([canon(sc(Q,-1))]),target:canon(sc(P,4))}});
const summary={run:561,counts,rows:rows.length,scope:"Exact integer polynomial and rank controls; universal Hermitian UFD and pure-count proofs are algebraic, not numerical searches."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows}:summary));
