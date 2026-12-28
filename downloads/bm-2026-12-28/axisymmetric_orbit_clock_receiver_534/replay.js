// Run 534: exact rational equatorial orbit/clock receiver and Kerr comparison.
const full=process.argv.includes("--full"),rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");let g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),scale=(a,c)=>mul(a,Q(c)),sum=a=>a.reduce(add,Q(0)),str=a=>a.map(String).join("/"),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let exact=0,num=0,maxRel=0,maxAbs=0;
function eq(a,b){if(cmp(a,b)!==0n)throw Error(str(a)+" != "+str(b));exact++}
function ne(a,b){let d=Math.abs(a-b),r=d/Math.max(1,Math.abs(a),Math.abs(b));maxRel=Math.max(maxRel,r);maxAbs=Math.max(maxAbs,d);if(r>3e-9)throw Error("numeric "+JSON.stringify({a,b,r}));num++}
function must(x,m){if(!x)throw Error(m)}
// Taylor coefficients to order 3, e.g. j[2]=second derivative /2.
const J=(...v)=>A(4,i=>v[i]||Q(0)),ja=(a,b)=>A(4,i=>add(a[i],b[i])),jn=a=>a.map(neg),js=(a,b)=>ja(a,jn(b)),jm=(a,b)=>A(4,i=>sum(A(i+1,k=>mul(a[k],b[i-k])))),jc=(a,c)=>a.map(x=>mul(x,c)),jd=a=>J(a[1],scale(a[2],2),scale(a[3],3)),ji=(a,c)=>J(c,a[0],div(a[1],Q(2)),div(a[2],Q(3))),jinv=a=>{let b=J(div(Q(1),a[0]));for(let i=1;i<4;i++)b[i]=neg(div(sum(A(i,k=>mul(a[k+1],b[i-k-1]))),a[0]));return b},jq=(a,b)=>jm(a,jinv(b));
const jv=a=>a.map(str);
function make(B,C,W,q0){const Qp=jc(jm(ja(B,jm(C,W)),jd(W)),Q(-2)),q=ji(Qp,q0),T=jn(ja(q,ja(jc(jm(B,W),Q(2)),jm(C,jm(W,W)))));return {T,B,C,W,q}}
function Vdot(T,B,C,w){return sum([T,scale(mul(B,w),2),mul(C,mul(w,w))])}
function dot(a,b){return sum(a.map((v,i)=>mul(v,b[i])))}
function mv(M,v){return M.map(r=>dot(r,v))}
function m2(T,B,C,i){return [[T[i],B[i]],[B[i],C[i]]]}
function inv2(M){const [[a,b],[c,d]]=M,j=sub(mul(a,d),mul(b,c));return [[div(d,j),div(neg(b),j)],[div(neg(c),j),div(a,j)]]}
let geodesic=0,oneRecovery=0,twoClock=0,twoDerivative=0,nonTimelike=0,degenerate=0,epicycle=0,radialAmbiguity=0,constantModels=0,sourceFinite=0,finiteReads=0,finiteDifferences=0,finitePositivity=0,firstLaw=0,localSpeed=0,criticalChecks=0;
function audit({T,B,C,W,q},D,label){
 const w=W[0],q0=q[0],v=[Q(1),w];must(C[0][0]>0n&&q0[0]>0n&&D[0]>0n,"timelike contract");
 eq(Vdot(T[0],B[0],C[0],w),neg(q0));eq(Vdot(T[1],B[1],C[1],w),Q(0));geodesic++;
 const det=sub(mul(T[0],C[0]),mul(B[0],B[0])),cv=add(B[0],mul(C[0],w));eq(det,neg(add(mul(C[0],q0),mul(cv,cv))));must(det[0]<0n,"signature");
 eq(q[1],scale(mul(cv,W[1]),-2));
 const ee=jn(ja(T,jm(B,W))),ll=ja(B,jm(C,W));
 eq(sub(ee[0],mul(w,ll[0])),q0);
 eq(sub(mul(q0,sub(ee[1],mul(w,ll[1]))),mul(div(q[1],Q(2)),sub(ee[0],mul(w,ll[0])))),Q(0));firstLaw++;
 const alpha2=neg(div(det,C[0])),omegaZ=neg(div(B[0],C[0])),delta=sub(w,omegaZ),v2=div(mul(C[0],mul(delta,delta)),alpha2);
 eq(q0,mul(alpha2,sub(Q(1),v2)));must(cmp(v2,Q(1))<0n&&v2[0]>=0n,"local speed");localSpeed++;
 if(W[1][0]!==0n){
  let b=sub(neg(div(q[1],scale(W[1],2))),mul(C[0],w)),a=neg(add(q0,add(scale(mul(b,w),2),mul(C[0],mul(w,w)))));
  eq(b,B[0]);eq(a,T[0]);oneRecovery++;
 }else{eq(q[1],Q(0));degenerate++}
 let w2=null,q2=null;
 if(C[1][0]){
  w2=sub(neg(div(scale(B[1],2),C[1])),w);q2=neg(Vdot(T[0],B[0],C[0],w2));eq(Vdot(T[1],B[1],C[1],w2),Q(0));
  eq(B[1],neg(div(mul(C[1],add(w,w2)),Q(2))));eq(T[1],mul(C[1],mul(w,w2)));twoDerivative++;
  if(cmp(w,w2)!==0n&&q2[0]>0n){
   let b=neg(div(add(sub(q0,q2),mul(C[0],sub(mul(w,w),mul(w2,w2)))),scale(sub(w,w2),2)));
   eq(b,B[0]);eq(neg(add(q0,add(scale(mul(b,w),2),mul(C[0],mul(w,w))))),T[0]);twoClock++;
  }else nonTimelike++;
 }
 // Effective radial potential with fixed conserved ptilde=G v; actual p=ptilde/sqrt(q).
 const G=m2(T,B,C,0),Gp=m2(T,B,C,1),Gpp=m2(T,B,C,2).map(r=>r.map(x=>scale(x,2))),p=mv(G,v),inv=inv2(G);
 const determinant=js(jm(T,C),jm(B,B)),num=ja(ja(jc(C,mul(p[0],p[0])),jc(B,scale(mul(p[0],p[1]),-2))),jc(T,mul(p[1],p[1])));
 const V=ja(J(Q(1)),jc(jq(num,determinant),div(Q(1),q0)));
 eq(V[0],Q(0));eq(V[1],Q(0));
 let k=div(mul(q0,V[2]),D),vp=mv(inv,mv(Gp,v)).map(neg),k2=neg(div(add(dot(v,mv(Gpp,v)),scale(dot(vp,mv(Gp,v)),2)),scale(D,2)));
 eq(k,k2);epicycle++;
 if(V[2][0]!==0n){eq(div(mul(q0,V[2]),k),D);eq(div(mul(q0,V[2]),scale(D,2)),div(k,Q(2)));radialAmbiguity++}
 if(full)rows.push({kind:"jet",label,T:jv(T),B:jv(B),C:jv(C),W:jv(W),q:jv(q),D:str(D),w2:w2&&str(w2),q2:q2&&str(q2),det:str(det),k:str(k),V:jv(V)});
 return {k,det};
}
let seed=5342026;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8},ri=n=>rnd()%n,rv=(d=10)=>Q(ri(9)-4,d);
for(let i=0;i<1400;i++){
 const r=2+ri(5),C=J(Q(r*r),Q(2*r),Q(1)),B=J(rv(5),rv(10),rv(20),rv(30)),W=J(rv(10),i%9?rv(10):Q(0),rv(20),rv(30)),q0=Q(1+ri(5),2),D=Q(1+ri(9),3);
 audit(make(B,C,W,q0),D,"native jet "+i);
}
for(let i=0;i<64;i++){
 const r=2+ri(5),C=J(Q(r*r),Q(2*r),Q(1)),W=J(rv(10)),q0=Q(1+ri(4)),B1=J(Q(0)),B2=J(Q(1+i,10),rv(10),rv(20));
 const u=make(B1,C,W,q0),v=make(B2,C,W,q0);audit(u,Q(1),"constant base "+i);audit(v,Q(1),"constant alternative "+i);
 for(let k=0;k<4;k++)eq(u.q[k],v.q[k]);must(cmp(u.B[0],v.B[0])!==0n,"different ZAMO");constantModels++;
}
// Exact finite samples: common Ω=r/10; Q=1+ε Π(r−r_i) on [1,3].
// Use simple rational nodes and conservative epsilon so all Q>0.
for(let n=1;n<=6;n++)for(let model=0;model<10;model++){
 const nodes=A(n,i=>Q(2*(i+1)+n+1, n+1)); // between 1 and3
 // |r-node| ≤2, hence |P|≤2^n, eps=±1/(4·2^n)
 const eps=Q(model%2?1:-1,4*(2**n)),poly=x=>nodes.reduce((p,a)=>jm(p,J(sub(x,a),Q(1))),J(Q(1)));
 for(const x of nodes){
  const C=J(mul(x,x),scale(x,2),Q(1)),W=J(div(x,Q(10)),Q(1,10)),baseQ=J(Q(1)),q=ja(baseQ,jc(poly(x),eps)),B=js(jc(jd(q),Q(-5)),jm(C,W)),T=jn(ja(q,ja(jc(jm(B,W),Q(2)),jm(C,jm(W,W)))));
  eq(q[0],Q(1));finiteReads++;
  must(cmp(B[0],neg(mul(C[0],W[0])))!==0n,"simple roots at sample");finiteDifferences++;
  eq(Vdot(T[1],B[1],C[1],W[0]),Q(0));
  if(full)rows.push({kind:"finite_sample",n,model,x:str(x),nodes:nodes.map(str),eps:str(eps),B:str(B[0]),q:str(q[0]),omega:str(W[0])});
 }
 for(let j=0;j<=16;j++){let x=Q(8+j,8),q=add(Q(1),mul(eps,poly(x)[0]));must(cmp(q,Q(3,4))>=0n&&cmp(q,Q(5,4))<=0n,"finite positivity");finitePositivity++}
 sourceFinite++;
}
// Numeric Kerr independent metric jets, direct effective-potential second derivative
// via inverse derivative, compare published Ω and epicyclic expressions.
const addN=(a,b)=>a+b,dotN=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mvN=(M,v)=>M.map(a=>dotN(a,v)),invN=G=>{let [[a,b],[c,d]]=G,D=a*d-b*c;return [[d/D,-b/D],[-c/D,a/D]]};
let kerrModels=0,kerrBranches=0,kerrPairs=0,kerrReject=0,kerrStable=0,kerrUnstable=0,kerrHorizon=0,schwarz=0;
for(const M of [.5,1,2,5])for(const spin of [-.99,-.75,-.25,0,.25,.75,.99])for(const rr of [1.05,1.5,2,2.5,3,4,5,6,8,12,20,40]){
 const a=M*spin,r=M*rr,rp=M+Math.sqrt(M*M-a*a);if(r<=rp)continue;
 const T=-1+2*M/r,B=-2*M*a/r,C=r*r+a*a+2*M*a*a/r,D=r*r/(r*r-2*M*r+a*a);
 const Tp=-2*M/r**2,Bp=2*M*a/r**2,Cp=2*r-2*M*a*a/r**2,Tpp=4*M/r**3,Bpp=-4*M*a/r**3,Cpp=2+4*M*a*a/r**3;
 const G=[[T,B],[B,C]],Gp=[[Tp,Bp],[Bp,Cp]],Gpp=[[Tpp,Bpp],[Bpp,Cpp]],inv=invN(G);
 const W=[1,-1].map(s=>s*Math.sqrt(M)/(r**1.5+s*a*Math.sqrt(M))),z=W.map(w=>-T-2*B*w-C*w*w);kerrModels++;
 ne(Bp,-Cp*(W[0]+W[1])/2);ne(Tp,Cp*W[0]*W[1]);
 if(z.every(x=>x>1e-11)){const b=-(z[0]-z[1]+C*(W[0]**2-W[1]**2))/(2*(W[0]-W[1]));ne(b,B);ne(-z[0]-2*b*W[0]-C*W[0]**2,T);kerrPairs++;}
 for(let i=0;i<2;i++){
  const s=i===0?1:-1,w=W[i],v=[1,w],q=z[i];ne(Tp+2*Bp*w+Cp*w*w,0);
  if(q<=1e-11){kerrReject++;continue;}
  const wp=-s*Math.sqrt(M)*1.5*Math.sqrt(r)/(r**1.5+s*a*Math.sqrt(M))**2,qp=-(Tp+2*Bp*w+Cp*w*w)-2*(B+C*w)*wp;
  ne(-qp/(2*wp)-C*w,B);
  const vp=mvN(inv,mvN(Gp,v)).map(x=>-x);
  const k=-(dotN(v,mvN(Gpp,v))+2*dotN(vp,mvN(Gp,v)))/(2*D);
  const ref=w*w*(1-6*M/r+s*8*a*Math.sqrt(M)/r**1.5-3*a*a/r**2);
  ne(k,ref);if(k>1e-11)kerrStable++;else if(k< -1e-11)kerrUnstable++;
  if(spin===0){ne(k,M/r**3*(1-6*M/r));schwarz++}
  if(full)rows.push({kind:"Kerr",M,spin,r,w,q,wp,qp,k,ref,zamo:-B/C,D});
  kerrBranches++;
 }
 const Ch=rp*rp+a*a+2*M*a*a/rp,Bh=-2*M*a/rp;ne(-Bh/Ch,a/(rp*rp+a*a));kerrHorizon++;
}
// Numeric stability counterexample: fixed Ω=r, Q_n=1+sin(nr)/n,
// B_n=−r²Ω−cos(nr)/2, sup Q perturb→0 while B perturb amplitude1/2.
let noiseExamples=0;
for(const n of [4,10,100,1000,10000]){
 const r=2*Math.PI*Math.ceil(n/(2*Math.PI))/n,deltaQ=Math.sin(n*r)/n,deltaB=-Math.cos(n*r)/2;
 ne(deltaQ,0);ne(deltaB,-.5);noiseExamples++;
 if(full)rows.push({kind:"inverse_noise",n,r,maxQError:1/n,deltaQ,deltaB});
}
// Isolated critical point: Ω=x³, q=1+x², C=(2+x)². q'(0)=Ω'(0)=0
// but recovered B=-1/(3x)-CΩ cannot extend continuously.
for(const d of [2,4,8,16,32,64]){
 const x=Q(1,d),C=mul(add(Q(2),x),add(Q(2),x)),w=mul(x,mul(x,x)),qp=scale(x,2),wp=scale(mul(x,x),3);
 const B=sub(neg(div(qp,scale(wp,2))),mul(C,w));eq(add(B,mul(C,w)),Q(-d,3));criticalChecks++;
 if(full)rows.push({kind:"critical_point",x:str(x),B:str(B)});
}
const result={run:534,firstLaw,localSpeed,criticalChecks,exact,num,maxRel,maxAbs,geodesic,oneRecovery,twoClock,twoDerivative,nonTimelike,degenerate,epicycle,radialAmbiguity,constantModels,sourceFinite,finiteReads,finiteDifferences,finitePositivity,kerrModels,kerrBranches,kerrPairs,kerrReject,kerrStable,kerrUnstable,kerrHorizon,schwarz,noiseExamples};
console.log(JSON.stringify(full?{result,rows}:result));
