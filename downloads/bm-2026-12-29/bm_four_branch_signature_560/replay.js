"use strict";
// Run 560: split determinant and Lorentz null-quadratic cubic architecture, exact integer replay.
const rows=[],counts={assertions:0,split:0,splitZeroFactor:0,splitNonzeroCubic:0,purePairs:0,lorentz:0,points:0,hermitian:0,restriction:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
let seed=560;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}function ri(){return rnd(5)-2;}
function ex(k){return k.split(",").map(Number);}function key(e){return e.join(",");}function term(e,c){if(!Number.isSafeInteger(c))throw Error("unsafe");return new Map(c?[[key(e),c]]:[]);}function add(...ps){let r=new Map();for(let p of ps)for(let [k,c] of p){let z=(r.get(k)||0)+c;if(!Number.isSafeInteger(z))throw Error("unsafe");if(z)r.set(k,z);else r.delete(k);}return r;}function sc(p,c){return add(...[...p].map(([k,v])=>term(ex(k),c*v)));}function mul(p,q){let r=new Map();for(let [k,a] of p)for(let [l,b] of q)r=add(r,term(ex(k).map((v,i)=>v+ex(l)[i]),a*b));return r;}function sq(p){return mul(p,p);}function canon(p){return [...p].sort((a,b)=>a[0].localeCompare(b[0]));}function eq(p,q){return JSON.stringify(canon(p))===JSON.stringify(canon(q));}function hom(p,d){return new Map([...p].filter(([k])=>ex(k).reduce((a,b)=>a+b,0)===d));}function varp(n,i){return term(Array.from({length:n},(_,j)=>+(i===j)),1);}function D(p,i){let r=new Map();for(let [k,c] of p){let e=ex(k),a=e[i];if(a){e[i]--;r=add(r,term(e,a*c));}}return r;}function restrict(p,r){return new Map([...p].filter(([k])=>ex(k).slice(0,r).every(x=>!x)));}function minOrder(p,r){return Math.min(...[...p.keys()].map(k=>ex(k).slice(0,r).reduce((a,b)=>a+b,0)));}function ev(p,x){let s=0;for(let [k,c] of p)s+=c*ex(k).reduce((a,b,i)=>a*x[i]**b,1);if(!Number.isSafeInteger(s))throw Error("unsafe");return s;}
function exps(n,d){if(n===1)return [[d]];let out=[];for(let i=0;i<=d;i++)for(let e of exps(n-1,d-i))out.push([i,...e]);return out;}
function forms(M){return M.map(r=>add(...r.map((c,i)=>sc(varp(r.length,i),c))));}function sub(p,F){let out=new Map(),n=F.length;for(let [k,c] of p){let q=term(Array(n).fill(0),c);ex(k).forEach((e,i)=>{for(let j=0;j<e;j++)q=mul(q,F[i]);});out=add(out,q);}return out;}
function eye(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));}function matmul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((a,b,i)=>a+b*B[i][j],0)));}function mv(A,x){return A.map(r=>r.reduce((s,c,i)=>s+c*x[i],0));}function gen(n){let M=eye(n),N=eye(n);for(let t=0;t<4;t++){let i=rnd(n),j=(i+1+rnd(n-1))%n,c=rnd(2)?1:-1;M[i]=M[i].map((v,k)=>v+c*M[j][k]);for(let k=0;k<n;k++)N[k][j]-=c*N[k][i];}ok(JSON.stringify(matmul(M,N))===JSON.stringify(eye(n)));return [M,N];}
function decomp(p,n,r){let Q=Array.from({length:r},()=>new Map());for(let [k,v] of p){let e=ex(k),i=e.slice(0,r).findIndex(c=>c>0);if(i<0)return null;e[i]--;Q[i]=add(Q[i],term(e,v));}return Q;}
function doubleDecomp(p){let out=Array.from({length:3},()=>new Map());for(let [k,c] of p){let e=ex(k),i;if(e[0]>=2){i=0;e[0]-=2;}else if(e[0]&&e[1]){i=1;e[0]--;e[1]--;}else if(e[1]>=2){i=2;e[1]-=2;}else return null;out[i]=add(out[i],term(e,c));}return out;}
function outer(B,S){return add(...B.map((p,i)=>sc(sq(p),S[i])));}function checkEval(B,S,T,n){let pts=[];for(let i=0;i<3;i++){let x=Array.from({length:n},()=>ri()),actual=B.reduce((v,p,j)=>v+S[j]*ev(p,x)**2,0),expected=ev(T,x);ok(actual===expected);counts.points++;pts.push({x,actual,expected});}return pts;}

function det(B){return add(mul(B[0],B[3]),sc(mul(B[1],B[2]),-1));}
function randomForm(n,d){let E=exps(n,d);return add(...E.map(e=>term(e,ri())));}
for(let n=2;n<=6;n++)for(let p=0;p<3;p++)for(let j=0;j<48;j++){
 let u=[randomForm(n,p),randomForm(n,p)],v=[randomForm(n,2-p),randomForm(n,2-p)],L=Array.from({length:4},()=>randomForm(n,1));
 if(j%12===0)u[0]=new Map();if(j%12===1)v[1]=new Map();if(j%12===2)u=[new Map(),new Map()];
 let U=[mul(u[0],v[0]),mul(u[0],v[1]),mul(u[1],v[0]),mul(u[1],v[1])],B=U.map((q,i)=>add(q,L[i])),T=det(B);
 ok(det(U).size===0);ok(hom(T,4).size===0);ok(eq(hom(T,2),det(L)));
 let S=[add(B[0],B[3]),add(B[0],sc(B[3],-1)),add(B[1],B[2]),add(B[1],sc(B[2],-1))];
 ok(eq(outer(S,[1,-1,-1,1]),sc(T,4)));
 let f,g;if(p===0){f=v;g=[add(mul(u[0],L[3]),sc(mul(u[1],L[1]),-1)),add(mul(u[1],L[0]),sc(mul(u[0],L[2]),-1))];}else{f=u;g=[add(mul(v[0],L[3]),sc(mul(v[1],L[2]),-1)),add(mul(v[1],L[0]),sc(mul(v[0],L[1]),-1))];}
 let P=add(mul(f[0],g[0]),mul(f[1],g[1]));ok(eq(hom(T,3),P));
 let Q=p===1?g:f,K=p===1?f:g,paired=[];Q.forEach((q,i)=>{if(q.size&&K[i].size)paired.push(add(q,K[i]),add(q,sc(K[i],-1)));});
 ok(eq(outer(paired,paired.map((_,i)=>i%2?-1:1)),sc(P,4)));ok(paired.every(q=>hom(q,2).size>0));counts.purePairs++;
 counts.split++;if(U.some(q=>q.size===0))counts.splitZeroFactor++;if(P.size)counts.splitNonzeroCubic++;
 rows.push({kind:"split",n,p,u:u.map(canon),v:v.map(canon),L:L.map(canon),T:canon(T),P:canon(P),f:f.map(canon),g:g.map(canon),pureCount:paired.length,points:checkEval(S,[1,-1,-1,1],sc(T,4),n)});
}
const n=8,[aa,bb,cc,dd,z1,z2,z3,z4]=Array.from({length:n},(_,i)=>varp(n,i));
const U=[sc(add(mul(aa,cc),mul(bb,dd)),2),sc(add(mul(bb,cc),sc(mul(aa,dd),-1)),2),add(sq(aa),sq(bb),sc(sq(cc),-1),sc(sq(dd),-1)),add(sq(aa),sq(bb),sq(cc),sq(dd))],Z=[z1,z2,z3,z4],S=[1,1,1,-1];
const P=add(...U.map((q,i)=>sc(mul(q,Z[i]),S[i]))),Q=outer(Z,S);
ok(outer(U,S).size===0);
let B=U.map((q,i)=>add(sc(q,2),Z[i])),T=outer(B,S);ok(eq(T,add(sc(P,4),Q)));ok(eq(add(T,sc(Q,-1)),sc(P,4)));
let W=[aa,bb,new Map(),new Map(),z1,z2,z3,z3];ok(sub(P,W).size===0);counts.restriction++;
let vs=[[1,0,0,0],[0,0,1,0],[1,0,1,0],[0,1,1,0]].map(v=>U.map(q=>ev(q,[...v,0,0,0,0])));
function determinant(M){if(M.length===1)return M[0][0];return M[0].reduce((s,x,i)=>s+((-1)**i)*x*determinant(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);}
ok(determinant(vs)!==0);
let prod3=[add(mul(U[0],z1),mul(U[1],z2)),mul(sq(aa),add(z3,sc(z4,-1))),mul(sq(bb),add(z3,sc(z4,-1)))];
let l=[cc,dd,add(z3,sc(z4,-1))],q=[add(sc(mul(aa,z1),2),sc(mul(bb,z2),2),sc(mul(cc,add(z3,z4)),-1)),add(sc(mul(bb,z1),2),sc(mul(aa,z2),-2),sc(mul(dd,add(z3,z4)),-1)),add(sq(aa),sq(bb))];
ok(eq(add(...l.map((v,i)=>mul(v,q[i]))),P));let pair=l.flatMap((v,i)=>[add(q[i],v),add(q[i],sc(v,-1))]);ok(eq(outer(pair,[1,-1,1,-1,1,-1]),sc(P,4)));
rows.push({kind:"hopf",U:U.map(canon),P:canon(P),Q:canon(Q),T:canon(T),evaluationSpan:vs,det:determinant(vs),threeProducts:l.map((v,i)=>[canon(v),canon(q[i])]),points:checkEval(B,S,T,n)});
for(let j=0;j<192;j++){let [M,N]=gen(n),F=forms(M),V=U.map(v=>sub(v,F)),Y=Z.map(v=>sub(v,F)),R=sub(P,F),Q1=sub(Q,F),C=V.map((v,i)=>add(sc(v,2),Y[i])),A=outer(C,S);ok(eq(A,add(sc(R,4),Q1)));ok(eq(add(A,sc(Q1,-1)),sc(R,4)));ok(eq(sub(R,forms(N)),P));counts.lorentz++;
 rows.push({kind:"lorentz",M,N,P:canon(R),lower:canon(Q1),points:checkEval(C,S,A,n)});
}
for(let j=0;j<512;j++){let x=Array.from({length:4},()=>ri()),y=U.map(q=>ev(q,[...x,0,0,0,0]));let [a,b,c,d]=x,[h,k,g,t]=y;ok(t===a*a+b*b+c*c+d*d);ok(h===2*(a*c+b*d)&&k===2*(b*c-a*d));ok((t+g)*(t-g)===h*h+k*k);ok(t>=0&&((t===0)===x.every(v=>v===0)));counts.hermitian++;rows.push({kind:"hermitian",x,y,scaledDiagonal:[t+g,t-g],scaledOffDiagonal:[h,k]});}
const summary={run:560,counts,rows:rows.length,scope:"Exact integer coefficient and direct evaluation checks; rank lower bound is proved, not inferred by sampling."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows}:summary));
