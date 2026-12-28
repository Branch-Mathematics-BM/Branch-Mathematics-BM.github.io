// Run 532: exact polynomial moment and boundary identities for Euclidean-slice shifts.
const full=process.argv.includes("--full"),rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),zeros=()=>[0,0,0],gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),scale=(a,c)=>Q(a[0]*BigInt(c),a[1]),sum=x=>x.reduce(add,Q(0)),str=a=>a.map(String).join("/"),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let checks=0;function eq(a,b){if(cmp(a,b)!==0n)throw Error(str(a)+" != "+str(b));checks++}
const polyMul=(p,q)=>{let o=A(p.length+q.length-1,()=>0n);for(let i=0;i<p.length;i++)if(p[i])for(let j=0;j<q.length;j++)if(q[j])o[i+j]+=p[i]*q[j];return o};
const diff=p=>p.length<=1?[0n]:p.slice(1).map((v,i)=>v*BigInt(i+1));
const base=q=>{let p=[1n];for(let i=0;i<q;i++)p=polyMul(p,[1n,0n,-1n]);return p};
const mono=k=>[...A(k,()=>0n),1n];
const term=(p,c=1n)=>({p,c:BigInt(c)});
function D(f,j){return f.map(t=>term(t.p.map((v,i)=>i===j?diff(v):v),t.c))}
const plus=(...f)=>f.flat(),times=(f,k)=>f.map(t=>term(t.p,t.c*BigInt(k)));
const shift=(f,e)=>f.map(t=>term(t.p.map((p,i)=>polyMul(p,mono(e[i]))),t.c));
function i1(p,q,k,side){
 const x=polyMul(p,q);if(side!==undefined)return Q(x.reduce((s,v,i)=>s+v*(side===-1&&(i+k)%2?-1n:1n),0n));
 let r=Q(0);for(let i=0;i<x.length;i++)if(x[i]&&(i+k)%2===0)r=add(r,Q(2n*x[i],BigInt(i+k+1)));return r;
}
let products=0;const memo=new Map();
function cross1(p,q,k,side){const key=p.join(",")+";"+q.join(",")+";"+k+";"+side;if(!memo.has(key))memo.set(key,i1(p,q,k,side));return memo.get(key)}
function inn(f,g,e=zeros(),face=-1,side=1){let r=Q(0);for(const x of f)for(const y of g){let t=Q(x.c*y.c);for(let i=0;i<3&&t[0];i++)t=mul(t,cross1(x.p[i],y.p[i],e[i],i===face?side:undefined));r=add(r,t);products++;}return r}
const axis=i=>A(3,j=>+(i===j)),plusE=(a,b)=>a.map((v,i)=>v+b[i]),lower=(a,i)=>a.map((v,j)=>v-+(j===i));
function setup(B){const M=A(3,i=>A(3,j=>D(B[i],j))),div=plus(...A(3,i=>M[i][i]));return {B,M,div}}
function energy(s,e){
 let z=inn(s.div,s.div,e),h=Q(0);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)h=add(h,add(inn(s.M[i][j],s.M[i][j],e),inn(s.M[i][j],s.M[j][i],e)));
 return sub(z,mul(h,Q(1,2)));
}
function curl2(s,e){let r=Q(0);for(let i=0;i<3;i++)for(let j=0;j<i;j++){const f=plus(s.M[i][j],times(s.M[j][i],-1));r=add(r,inn(f,f,e))}return r}
function weighted(s,e,includeFaces){
 let bulk=Q(0),mixed=Q(0),boundary=Q(0);
 // Integral Hessian(psi)[B,B] - Laplacian(psi)|B|², for psi=x^e.
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const c=e[i]*(e[j]-+(i===j));if(c){const l=lower(lower(e,i),j);bulk=add(bulk,scale(inn(s.B[i],s.B[j],l),c));if(i===j)for(let k=0;k<3;k++)bulk=sub(bulk,scale(inn(s.B[k],s.B[k],l),c))}
  if(e[i])mixed=add(mixed,scale(inn(plus(s.M[i][j],times(s.M[j][i],-1)),s.B[j],lower(e,i)),2*e[i]));
 }
 if(includeFaces)for(let i=0;i<3;i++)for(let side of [-1,1]){
  // psi F_i - (grad psi · B)B_i + |B|²∂i psi, times outward normal.
  let f=inn(s.B[i],s.div,e,i,side);
  for(let j=0;j<3;j++){
   f=sub(f,inn(s.M[i][j],s.B[j],e,i,side));
   if(e[j])f=sub(f,scale(inn(s.B[j],s.B[i],lower(e,j),i,side),e[j]));
   if(e[i])f=add(f,scale(inn(s.B[j],s.B[j],lower(e,i),i,side),e[i]));
  }
  boundary=add(boundary,scale(f,side));
 }
 return {bulk,mixed,boundary,total:sub(add(add(bulk,mixed),boundary),mul(curl2(s,e),Q(1,2)))};
}
const exps=[];for(let i=0;i<=4;i++)for(let j=0;j<=4-i;j++)for(let k=0;k<=4-i-j;k++)exps.push([i,j,k]);
let seed=5322026;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>10},ri=n=>rnd()%n;
function fixture(q,n){const f=[];for(let k=0;k<n;k++)f.push(term(A(3,()=>polyMul(base(q),mono(ri(3)))),ri(7)-3));return f}
let gradients=0,general=0,open=0,moments=0,virialChecks=0,unweighted=0,directional=0,nonzeroM=0;
function run(B,gradient,closed,label,descriptor){
 const s=setup(B),values=[];
 for(const e of exps){
  const h=energy(s,e),w=weighted(s,e,!closed);eq(h,w.total);
  if(gradient){eq(w.mixed,Q(0));eq(curl2(s,e),Q(0));if(closed)eq(h,w.bulk)}
  if(e.every(v=>!v)&&closed){eq(h,mul(curl2(s,e),Q(-1,2)));unweighted++}
  const curl=curl2(s,e);if(full)values.push({e,h:str(h),bulk:str(w.bulk),mixed:str(w.mixed),boundary:str(w.boundary),curl2:str(curl)});moments++;
 }
 const Cov=A(3,i=>A(3,j=>inn(B[i],B[j]))),tr=sum(A(3,i=>Cov[i][i]));
 if(gradient&&closed){
  const M=A(3,i=>A(3,j=>energy(s,plusE(axis(i),axis(j))))),trM=sum(A(3,i=>M[i][i]));
  eq(trM,scale(tr,-4));virialChecks++;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   eq(M[i][j],sub(scale(Cov[i][j],2),i===j?scale(tr,2):Q(0)));
   eq(Cov[i][j],sub(mul(M[i][j],Q(1,2)),i===j?mul(trM,Q(1,4)):Q(0)));virialChecks+=2;
  }
  const det=add(sub(mul(Cov[0][0],sub(mul(Cov[1][1],Cov[2][2]),mul(Cov[1][2],Cov[2][1]))),mul(Cov[0][1],sub(mul(Cov[1][0],Cov[2][2]),mul(Cov[1][2],Cov[2][0])))),mul(Cov[0][2],sub(mul(Cov[1][0],Cov[2][1]),mul(Cov[1][1],Cov[2][0]))));
  if(tr[0]>0n){if(det[0]<=0n)throw Error("strict covariance");nonzeroM++}else eq(det,Q(0));
  for(let q=0;q<12;q++){const u=A(3,()=>ri(7)-3),u2=u.reduce((s,x)=>s+x*x,0);
   const mq=sum(A(3,i=>sum(A(3,j=>scale(M[i][j],u[i]*u[j]))))),cq=sum(A(3,i=>sum(A(3,j=>scale(Cov[i][j],u[i]*u[j])))));
   eq(mq,scale(sub(cq,scale(tr,u2)),2));if(u2&&tr[0]>0n&&mq[0]>=0n)throw Error("directional strict");directional++;
  }
 }
 if(gradient&&closed)gradients++;else if(closed)general++;else open++;
 if(full)rows.push({label,descriptor,gradient,closed,B:B.map(f=>f.map(t=>({c:String(t.c),p:t.p.map(v=>v.map(String))}))),Cov:Cov.map(r=>r.map(str)),tr:str(tr),values});
}
for(let t=0;t<32;t++){const phi=fixture(4+(t%2),1+t%3);run(A(3,i=>D(phi,i)),true,true,"compact gradient "+t,{q:4+t%2})}
for(let t=0;t<16;t++)run(A(3,()=>fixture(3+t%2,1+t%2)),false,true,"compact arbitrary "+t,{q:3+t%2});
for(let t=0;t<12;t++){const phi=fixture(0,1+t%3);run(A(3,i=>D(phi,i)),true,false,"open cube gradient "+t,{q:0})}
for(let t=0;t<12;t++)run(A(3,()=>fixture(0,1+t%3)),false,false,"open cube arbitrary "+t,{q:0});
// Radial shell, all expressions scaled by 4π. u=A r^(s/2); f=2(s+1)A² r^(s-2).
let shells=0,logCases=0,pg=0,radError=0;
function re(a,b){let d=Math.abs(a-b);radError=Math.max(radError,d);if(d>1e-10*Math.max(1,Math.abs(a),Math.abs(b)))throw Error("radial check");checks++}
for(let s=-6;s<=6;s++)for(let c of [1,2,5])for(let lo of [1,2,3])for(let hi of [4,5,8]){
 const integral=k=>k===-1?Math.log(hi/lo):(hi**(k+1)-lo**(k+1))/(k+1);
 const H0=2*(s+1)*c*integral(s),H2=2*(s+1)*c*integral(s+2),b0=2*c*(hi**(s+1)-lo**(s+1)),b2=2*c*(hi**(s+3)-lo**(s+3)),M=c*integral(s+2);
 re(H0,b0);re(H2,b2-4*M);if(s===-1){re(H0,0);re(H2,0);pg++}if(s===-1||s===-3)logCases++;shells++;
 if(full)rows.push({kind:"radial_shell",s,c,lo,hi,H0,H2,b0,b2,M});
}
// Algebraic moment cone and six directional measurement reconstruction.
let coneChecks=0,invalidNegative=0,missingDirection=0;
function form(M){const t=sum(A(3,i=>M[i][i]));return A(3,i=>A(3,j=>sub(scale(M[i][j],2),i===j?scale(t,2):Q(0))))}
function recover(P){const t=sum(A(3,i=>P[i][i]));return A(3,i=>A(3,j=>sub(mul(P[i][j],Q(1,2)),i===j?mul(t,Q(1,4)):Q(0))))}
function receipt(P){const r=A(3,i=>P[i][i]);for(let i=0;i<3;i++)for(let j=0;j<i;j++)r.push(add(add(P[i][i],P[j][j]),scale(P[i][j],2)));return r}
function readSix(r){let P=A(3,i=>A(3,j=>i===j?r[i]:Q(0))),k=3;for(let i=0;i<3;i++)for(let j=0;j<i;j++)P[i][j]=P[j][i]=mul(sub(sub(r[k++],P[i][i]),P[j][j]),Q(1,2));return P}
for(let t=0;t<625;t++){const L=A(3,i=>A(3,j=>i<j?0:i===j?1+ri(5):ri(9)-4)),M=A(3,i=>A(3,j=>Q(A(3,k=>L[i][k]*L[j][k]).reduce((a,b)=>a+b,0)))),P=form(M),r=receipt(P),V=recover(readSix(r));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)eq(V[i][j],M[i][j]);coneChecks++;
 if(full)rows.push({kind:"moment_cone",L,M:M.map(a=>a.map(str)),P:P.map(a=>a.map(str)),receipt:r.map(str)});
}
const bad=A(3,i=>A(3,j=>Q(i===j?(i===0?-10:-1):0))),badM=recover(bad);
eq(badM[0][0],Q(-2));invalidNegative++;
const variants=[-1,1].map(s=>A(3,i=>A(3,j=>Q(i===j?2:((i===1&&j===2)||(i===2&&j===1))?s:0))));
const receipts=variants.map(M=>receipt(form(M)));
for(let i=0;i<5;i++)eq(receipts[0][i],receipts[1][i]);if(cmp(receipts[0][5],receipts[1][5])===0n)throw Error("missing direction");missingDirection++;
if(full)rows.push({kind:"moment_cone_counterexamples",bad:bad.map(a=>a.map(str)),badM:badM.map(a=>a.map(str)),variants:variants.map(M=>M.map(a=>a.map(str))),receipts:receipts.map(r=>r.map(str))});
const result={run:532,coneChecks,invalidNegative,missingDirection,gradients,general,open,moments,virialChecks,unweighted,directional,nonzeroM,shells,pg,logCases,checks,products,radError,scope:"exact rational compact and bounded-domain polynomial integrals; radial shells numerical"};
console.log(JSON.stringify(full?{result,rows}:result));
