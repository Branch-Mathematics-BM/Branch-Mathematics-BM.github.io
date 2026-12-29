// Run 591: three exterior moments, exact rational fixtures and labeled numerical checks.
// node run591.js [--full]
"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const Z=Q(0),O=Q(1),T=Q(2),TH=Q(3);
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],eq=(a,b)=>cmp(a,b)===0n,lt=(a,b)=>cmp(a,b)<0n,le=(a,b)=>cmp(a,b)<=0n;
const str=a=>a[1]===1n?String(a[0]):a.join("/"),num=a=>Number(a[0])/Number(a[1]),sum=a=>a.reduce(add,Z),sq=a=>pow(a,2);
let assertions=0,exactChecks=0,numericChecks=0;function ck(v,m){assertions++;exactChecks++;if(!v)throw Error(m||"exact "+assertions)}function nc(v,m){assertions++;numericChecks++;if(!v)throw Error(m||"numeric "+assertions)}
const moments=L=>[0,1,2,3].map(k=>sum(L.map(([x,w])=>mul(w,pow(x,k))))),laws=L=>L.map(([x,w])=>[str(x),str(w)]),E=(L,f)=>sum(L.map(([x,w])=>mul(w,f(x))));
const goodL=L=>{ck(eq(sum(L.map(x=>x[1])),O));for(let [x,w] of L){ck(le(Z,x)&&le(x,O));ck(le(Z,w))}};
function compareMom(L,M){goodL(L);moments(L).forEach((v,i)=>ck(eq(v,M[i]),"moment mismatch"))}
function envelope(M){
 const [,p,q,r]=M;ck(eq(M[0],O));ck(le(Z,p)&&le(p,O));ck(le(sq(p),q)&&le(q,p));
 if(eq(q,sq(p))){ck(eq(r,pow(p,3)));return {degenerate:"point",L:[[p,O]]}}
 if(eq(q,p)){ck(eq(r,p));return {degenerate:"endpoints",L:[[Z,sub(O,p)],[O,p]]}}
 const lo=div(sq(q),p),hi=sub(q,div(sq(sub(p,q)),sub(O,p)));ck(le(lo,r)&&le(r,hi));
 const lowNode=div(q,p),hiNode=div(sub(p,q),sub(O,p));
 const L0=[[Z,sub(O,div(p,lowNode))],[lowNode,div(p,lowNode)]],L1=[[hiNode,div(sub(O,p),sub(O,hiNode))],[O,div(sub(p,hiNode),sub(O,hiNode))]];
 if(eq(r,lo)){compareMom(L0,M);return {degenerate:"lower-third",L:L0}}
 if(eq(r,hi)){compareMom(L1,M);return {degenerate:"upper-third",L:L1}}
 const varr=sub(q,sq(p)),u=div(sub(mul(p,q),r),varr),v=div(sub(mul(p,r),sq(q)),varr),P=x=>add(add(sq(x),mul(u,x)),v);
 ck(lt(Z,P(Z))&&lt(Z,P(O))&&lt(P(p),Z));ck(eq(add(add(q,mul(u,p)),v),Z));ck(eq(add(add(r,mul(u,q)),mul(v,p)),Z));
 const t=div(sub(q,r),sub(p,q)),wt=div(sub(p,q),mul(t,sub(O,t))),w1=sub(p,mul(t,wt)),w0=sub(sub(O,wt),w1);
 ck(lt(Z,t)&&lt(t,O)&&lt(Z,wt)&&lt(Z,w0)&&lt(Z,w1));
 const lob=[[Z,w0],[t,wt],[O,w1]];compareMom(lob,M);
 // independent direct construction of the two old mean/variance endpoint laws and mixture
 const mix=div(sub(r,lo),sub(hi,lo));const Lmix=[...L0.map(([x,w])=>[x,mul(w,sub(O,mix))]),...L1.map(([x,w])=>[x,mul(w,mix)])];compareMom(Lmix,M);
 return {lo,hi,u,v,t,lob,L0,L1,Lmix,P}
}
function gaussian(M,A){
 if(A.degenerate)return A.L.map(([x,w])=>[num(x),num(w)]);
 const p=num(M[1]),u=num(A.u),v=num(A.v),disc=Math.sqrt(u*u-4*v),y=(-u+disc)/2,x=v/y;
 const w=(y-p)/(y-x),L=[[x,w],[y,1-w]];
 nc(0<x&&x<p&&p<y&&y<1&&w>0&&w<1);
 for(let k=0;k<=3;k++)nc(Math.abs(L.reduce((s,[x,w])=>s+w*x**k,0)-num(M[k]))<1e-10,"numeric moment");
 return L
}
function gaussExact(M,A,x,y){
 ck(eq(A.P(x),Z)&&eq(A.P(y),Z));const w=div(sub(y,M[1]),sub(y,x));let G=[[x,w],[y,sub(O,w)]];compareMom(G,M);return G
}
function solve(rows){
 let a=rows.map(r=>r.slice()),n=a.length;
 for(let j=0;j<n;j++){let k=a.findIndex((r,i)=>i>=j&&!eq(r[j],Z));ck(k>=0);[a[k],a[j]]=[a[j],a[k]];let z=a[j][j];a[j]=a[j].map(x=>div(x,z));for(let i=0;i<n;i++)if(i!==j){let t=a[i][j];a[i]=a[i].map((v,l)=>sub(v,mul(t,a[j][l])))}}
 return a.map(r=>r[n])
}
const evalP=(c,x)=>sum(c.map((v,i)=>mul(v,pow(x,i))));
function hermite(nodes,f,df){
 let rows=[];for(let [x,m] of nodes){rows.push([O,x,sq(x),pow(x,3),f(x)]);if(m===2)rows.push([Z,O,mul(T,x),mul(TH,sq(x)),df(x)])}return solve(rows)
}
let raw=[],exactContracts=0,genericContracts=0,degenerates=0,hermiteChecks=0,smoothChecks=0;
const rootMap=(lo,hi,k)=>Q(k*k-lo*lo,hi*hi-lo*lo);
for(let lo=1;lo<=2;lo++)for(let hi=lo+4;hi<=lo+7;hi++){
 let D=hi*hi-lo*lo;
 for(let i=lo+1;i<hi-1;i++)for(let j=i+2;j<hi;j++)for(let l=i+1;l<j;l++){
  let x=rootMap(lo,hi,i),y=rootMap(lo,hi,j),t=rootMap(lo,hi,l);
  let a=mul(mul(x,sub(O,x)),sub(t,x)),b=mul(mul(y,sub(O,y)),sub(y,t)),w=div(b,add(a,b));
  let src=[[x,w],[y,sub(O,w)]],M=moments(src),A=envelope(M);ck(!A.degenerate);ck(eq(A.t,t));let G=gaussExact(M,A,x,y);ck(eq(w,G[0][1]));
  const root=new Map(Array.from({length:hi-lo+1},(_,i)=>[str(rootMap(lo,hi,lo+i)),lo+i]));
  let kernels=[];
  for(let k of [1,3,5]){
   const f=x=>Q(1,BigInt(root.get(str(x)))**BigInt(k)),df=x=>mul(Q(-k*D,2),Q(1,BigInt(root.get(str(x)))**BigInt(k+2)));
   const low=E(G,f),high=E(A.lob,f),c=hermite([[x,2],[y,2]],f,df),d=hermite([[Z,1],[t,2],[O,1]],f,df);
   ck(lt(low,high));ck(eq(E(G,z=>evalP(c,z)),low));ck(eq(E(A.lob,z=>evalP(d,z)),high));
   let points=[];for(let m=lo;m<=hi;m++){
    let z=rootMap(lo,hi,m),K=f(z),L=evalP(c,z),U=evalP(d,z);
    ck(le(L,K)&&le(K,U));ck(eq(L,K)===(m===i||m===j));ck(eq(K,U)===(m===lo||m===l||m===hi));hermiteChecks++;
    points.push([m,str(L),str(K),str(U)]);
   }
   kernels.push({power:k,low:str(low),high:str(high),lowerPoly:c.map(str),upperPoly:d.map(str),points})
  }
  raw.push({type:"exact-kernel-contract",lo,hi,i,j,l,M:M.map(str),G:laws(G),lob:laws(A.lob),kernels});exactContracts++;
 }
}
let seed=591;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let k=0;k<600;k++){
 let xs=Array.from({length:3+k%3},()=>Q(rand(21),20));let weights=xs.map(()=>1+rand(20)),W=weights.reduce((a,b)=>a+b,0);
 let L=xs.map((x,i)=>[x,Q(weights[i],W)]),M=moments(L),A=envelope(M);compareMom(L,M);
 if(A.degenerate){degenerates++;raw.push({type:"degenerate",source:laws(L),M:M.map(str),law:laws(A.L),case:A.degenerate});continue}
 let G=gaussian(M,A),U=A.lob.map(([x,w])=>[num(x),num(w)]),fxtures=[];
 for(let a of [0.3,1,5])for(let power of [0.5,1.5,2.5]){
  let f=x=>(a+3*x)**(-power),em=L=>L.reduce((s,[x,w])=>s+w*f(x),0),v=em(L.map(([x,w])=>[num(x),num(w)])),low=em(G),hi=em(U);
  let oldL=em(A.L1.map(([x,w])=>[num(x),num(w)])),oldU=em(A.L0.map(([x,w])=>[num(x),num(w)]));
  const tol=1e-10*Math.max(1,Math.abs(v),Math.abs(hi));nc(low<=v+tol&&v<=hi+tol);nc(oldL<=low+tol&&hi<=oldU+tol);fxtures.push({a,power,v,low,hi,oldL,oldU})
 }
 raw.push({type:"numeric-kernel-contract",source:laws(L),M:M.map(str),u:str(A.u),v:str(A.v),lob:laws(A.lob),G,fixtures:fxtures});genericContracts++;
}
for(let i=0;i<=12;i++){
 let p=Q(i,12);for(let L of [[[p,O]],[[Z,sub(O,p)],[O,p]]]){let M=moments(L),A=envelope(M);ck(!!A.degenerate);compareMom(A.L,M);degenerates++}
}
const lo=1,hi=6,i=2,j=5,l=3,D=35;
const x=rootMap(lo,hi,i),y=rootMap(lo,hi,j),t=rootMap(lo,hi,l),w=div(mul(mul(y,sub(O,y)),sub(y,t)),add(mul(mul(x,sub(O,x)),sub(t,x)),mul(mul(y,sub(O,y)),sub(y,t))));
const G=[[x,w],[y,sub(O,w)]],M=moments(G),A=envelope(M);ck(eq(A.t,t));let roots=new Map([[str(Z),1],[str(x),2],[str(t),3],[str(y),5],[str(O),6]]);
const EG=L=>E(L,x=>Q(1,BigInt(roots.get(str(x)))**3n)),gL=EG(G),gU=EG(A.lob),C=div(add(gL,gU),Q(4));
const scaled=[sub(mul(T,C),gU),sub(mul(T,C),gL)];ck(lt(scaled[0],Z)&&lt(Z,scaled[1]));
const J=M.slice(1).map((m,i)=>mul(m,Q(BigInt(D)**BigInt(i+1))));
const force={a:2,b:37,h:1,normalizedM:M.map(str),J:J.map(str),G:laws(G),lob:laws(A.lob),EGlo:str(gL),EGhi:str(gU),C:str(C),force:scaled.map(str),inwardAtC1: [str(sub(T,gU)),str(sub(T,gL))]};raw.push({type:"exact-force-witness",...force});
// Independent uniform-bump moment check. Uniform bump is not smooth; analytic proof uses compact smooth bump.
let bumps=[];
for(let den of [50,100,200,500,1000,2000]){
 let e=Q(1,den),A0=mul(T,e),B0=sub(O,A0),D0=sub(B0,A0),sig=div(sq(e),TH);
 let p=M[1],q=sub(M[2],sig),r=sub(M[3],mul(mul(TH,p),sig));
 const N=[O,div(sub(p,A0),D0),div(add(sub(q,mul(mul(T,A0),p)),sq(A0)),sq(D0)),div(sub(add(sub(r,mul(mul(TH,A0),q)),mul(mul(TH,sq(A0)),p)),pow(A0,3)),pow(D0,3))];
 let B=envelope(N);ck(!B.degenerate);let L=B.lob.map(([z,w])=>[add(A0,mul(D0,z)),w]);let mc=moments(L);
 ck(eq(mc[1],p));ck(eq(add(mc[2],sig),M[2]));ck(eq(add(mc[3],mul(mul(TH,mc[1]),sig)),M[3]));
 for(let [z,w] of L)ck(lt(Z,sub(z,e))&&lt(add(z,e),O));smoothChecks++;
 let GL=gaussian(N,B).map(([z,w])=>[num(A0)+num(D0)*z,w]),UL=L.map(([z,w])=>[num(z),num(w)]);
 let bumpK=(z,k)=>{let p=1-k,E=num(e),a=1+D*(z-E),b=1+D*(z+E);return (b**p-a**p)/(p*2*D*E)};
 let lower=GL.reduce((s,[z,w])=>s+w*bumpK(z,1.5),0),upper=UL.reduce((s,[z,w])=>s+w*bumpK(z,1.5),0);
 nc(num(gL)<=lower+1e-10&&upper<=num(gU)+1e-10);bumps.push({e:str(e),adjustedM:N.map(str),lob:laws(L),gauss:GL,lower,upper})
}
raw.push({type:"uniform-bump-numerical-and-exact-moments",bumps});
const compact={run:591,assertions,exactChecks,numericChecks,exactContracts,genericContracts,degenerates,hermiteChecks,smoothChecks,force,fullGroups:raw.length,scope:"isotropic Abel/Jeans, positive finite drop support, three independent exterior moments; no global equilibrium or native SHGD validation"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw}:compact));
