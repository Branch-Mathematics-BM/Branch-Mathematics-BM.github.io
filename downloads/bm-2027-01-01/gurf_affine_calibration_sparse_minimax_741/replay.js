"use strict";
const sourcePins=[{"id":"BM-REF-773","name":"Fixed-mode union admission","formula":"y∈⋃_j(K+λU_j) ⇔ ∃j: y∈K+λU_j; λ_exists=min_j λ_j*","domain":"Finite declared calibration regimes, one fixed mode for whole reading vector, one shared law μ. Each U_j symmetric compact convex, possibly singular.","meaning":"Choose one feasible mode; evaluate its exact directions and errors jointly, not per coordinate.","example":"Horizontal and vertical exact-mode strips can each reject a reading that passes marginal tests.","failure":"Mode reselection, blending, or probabilistic mode weights are different contracts.","source":"Run 627; finite fixed-regime continuation of Runs 621 and 624. Compact convex separation within each regime, exact finite union and quantifier comparison; no measured mode, covariance or physical writer claim."},{"id":"BM-REF-774","name":"Modewise sharp target set","formula":"T(y,λ)=⋃_{j feasible}[H_min,j,H_max,j]","domain":"Continuous shared channels and scalar target on compact carrier, finite fixed regimes.","meaning":"Each mode gives a closed interval by convexity; union can have gaps. Merge only intersecting or touching intervals.","example":"F(s)=(2s,2(1−s)), H=s, widths(2,1/4) or reversed, y=0: [0,1/8]∪[7/8,1].","failure":"Global min/max alone do not certify any value between separated components.","source":"Run 627; finite fixed-regime continuation of Runs 621 and 624. Compact convex separation within each regime, exact finite union and quantifier comparison; no measured mode, covariance or physical writer claim."},{"id":"BM-REF-793","name":"Shared-law batch-regime intersection","formula":"C_gj=K∩{x:y_g−P_gx∈λ_gU_gj}; C=∩_g⋃_j C_gj=⋃_α∩_g C_g,α_g","domain":"One compact moment body K of shared laws, finite batches and finite declared convex error modes per batch; mode fixed within each batch, independent existential mode assignments across batches.","meaning":"A feasible x must admit one consistent mode per batch at the same shared law. Enumerate allowed assignments or solve an equivalent intersection of unions.","example":"Two feasible individual batches may reject when their allowed scalar intervals are disjoint.","failure":"Do not choose different underlying laws per batch or mix modes within a batch.","source":"Run 630 §1; finite disjunctive extension of Run 627 and receiver feasibility."},{"id":"BM-REF-1194","name":"Common clean rows under sparse corruption","formula":"v=(x_+−x_-)/2; k=max(0,m−|E|−2t); |A_S v|≤ε_S for some S⊆[m]∖E, |S|=k","domain":"Fixed real linear response A, unrestricted x, known erasure locations E, ≤t arbitrary bad rows per possible world, independent finite clean bounds ε.","meaning":"Two distinct worlds can have one observed data vector precisely when their half-difference is bounded on enough common clean rows. Each world has its own bad set, so the loss is 2t, not t.","example":"Two exact measurements of x and one possible bad row: observed (L,−L) fits both x=L and x=−L, even for arbitrarily large L.","failure":"Unknown calibration, coupled error bounds, weighted corruption and other target constraints require corresponding contracts; this is a deterministic pair test.","source":"Run 737; Run 531 corruption compatibility, Run 543 error/erasure gate, GURF response/BM receiver."},{"id":"BM-REF-1195","name":"Sharp worst-case scalar response error","formula":"h(S)=sup{|cᵀv|: |A_S v|≤ε_S}; M_E=max_{S⊆[m]∖E, |S|=k} h(S); estimate=(min_{x∈B(y,E)}cᵀx+max_{x∈B(y,E)}cᵀx)/2","domain":"Same sparse corruption contract, absolute scalar target error, nonempty admitted union; for finite M_E the target extrema attained.","meaning":"The enclosing scalar interval midpoint minimizes error for a particular datum; largest common-clean support bound is the exact worst-case error. Receiver need not identify all state coordinates.","example":"Three measurements of x with bounds1,2,3, one arbitrary bad: radius3, y=(3,−3,0) admits both ±3. One-world drop incorrectly gives2.","failure":"Unbounded h(S) implies no finite uniform guarantee across data, not necessarily infinite diameter at one datum. Reject empty union; do not assume all intermediate targets feasible.","source":"Run 737, exact scalar minimax proof and adversarial witnesses."},{"id":"OPT-REF-067","name":"Box-constrained linear target dual","formula":"sup_{|A_S v|≤ε_S} cᵀv = min_{β:A_Sᵀβ=c} Σ_{i∈S} ε_i|β_i|; finite iff c∈row(A_S)","domain":"Finite real matrix, nonnegative finite box widths including zero, unrestricted v, feasible homogeneous box.","meaning":"Ordinary linear programming dual expresses a tight target bound as the cheapest exact row representation. Nullspace vector with nonzero target certifies infinity. Rank-deficient measurements can still determine a specific scalar.","example":"Observe x1 but never x2. Target x1 can be bounded; target x2 has infinite bound. An exact row gives bound zero for the target it spans.","failure":"Do not apply this linear dual to nonlinear state constraints or correlated error boxes without modifying their support function.","source":"Standard LP duality; Run 737 exact rational vertex and dual-basis comparison."}];

let checks=0,vertices=0,dualBases=0,eliminations=0,shared=0;
function ck(x,msg="assert"){checks++;if(!x)throw Error(msg)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a}
function Q(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error("unsafe rational");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>{let x=a[0]*b[1],y=b[0]*a[1];if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(x-y))throw Error("unsafe comparison");return Math.sign(x-y)},abs=a=>Q(Math.abs(a[0]),a[1]),str=a=>a[1]===1?String(a[0]):a.join("/");
const dot=(a,b)=>a.reduce((s,v,i)=>add(s,mul(Q(v),b[i])),Q(0));
const rng=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((s,x)=>add(s,x),Q(0));
function comb(a,k){if(k===0)return [[]];if(k>a.length)return [];return a.flatMap((v,i)=>comb(a.slice(i+1),k-1).map(z=>[v,...z]))}
function det(A){if(!A.length)return 1;if(A.length===1)return A[0][0];return A[0].reduce((s,v,j)=>{let z=(-1)**j*v*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));if(!Number.isSafeInteger(z)||!Number.isSafeInteger(s+z))throw Error("unsafe determinant");return s+z},0)}
function solve(A,b){let d=det(A);if(!d)return null;return rng(A.length).map(i=>Q(det(A.map((r,j)=>r.map((v,k)=>k===i?b[j]:v))),d))}
function minor(M,d){for(let r=Math.min(M.length,d);r>=0;r--)for(let R of comb(rng(M.length),r))for(let C of comb(rng(d),r))if(det(R.map(i=>C.map(j=>M[i][j]))))return {R,C};throw Error("rank")}
function constraints(M,p,w){return M.flatMap((a,i)=>[[...a,w[i]-p[i]],[...a.map(x=>-x),w[i]+p[i]]])}
function normalize(a){let g=a.reduce((g,v)=>gcd(g,v),0)||1;return a.map(v=>v/g)}
// Independent projection via exact integer Fourier-Motzkin.
function project(M,p,w,f,q){
 let H=constraints(M,p,w).map(a=>[...a.slice(0,-1),0,a.at(-1)]);
 H.push([...f.map(x=>-x),1,q],[...f,-1,-q]);
 for(let j=0;j<f.length;j++){
  let P=H.filter(a=>a[0]>0),N=H.filter(a=>a[0]<0),Z=H.filter(a=>a[0]===0).map(a=>a.slice(1)),out=new Map();
  for(let a of P)for(let b of N){eliminations++;let c=a.slice(1).map((v,i)=>v*(-b[0])+b[i+1]*a[0]);if(c.some(x=>!Number.isSafeInteger(x)))throw Error("FME unsafe");Z.push(c)}
  for(let a of Z){a=normalize(a);out.set(a.join(","),a)}H=[...out.values()];
  if(H.some(a=>a.slice(0,-1).every(x=>x===0)&&a.at(-1)<0))return {kind:"empty"};
 }
 let l=null,h=null;for(let [a,b] of H){if(!a){if(b<0)return {kind:"empty"};continue}let x=Q(b,a);if(a>0){if(!h||cmp(x,h)<0)h=x}else if(!l||cmp(x,l)>0)l=x}
 if(l&&h&&cmp(l,h)>0)return {kind:"empty"};
 return {kind:l&&h?"finite":"infinite",l:l&&str(l),h:h&&str(h)};
}
function certificate(M,p,w,f,q){
 const d=f.length,{R,C}=minor(M,d),r=C.length,base=R.map(i=>C.map(j=>M[i][j]));
 let V=[];
 for(let I of comb(rng(M.length),r))for(let s=0;s<2**r;s++){
  let a=I.map(i=>C.map(j=>M[i][j])),b=I.map((i,j)=>-p[i]+((s>>j)&1?1:-1)*w[i]),v=solve(a,b);vertices++;if(!v)continue;
  let z=rng(d).map(()=>Q(0));C.forEach((c,i)=>z[c]=v[i]);if(M.every((a,i)=>cmp(abs(add(dot(a,z),Q(p[i]))),Q(w[i]))<=0))V.push(z)
 }
 if(!V.length)return {kind:"empty",rank:r};
 let nullv=null;
 for(let j of rng(d).filter(j=>!C.includes(j))){
  let v=solve(base,R.map(i=>-M[i][j])),z=rng(d).map(()=>Q(0));z[j]=Q(1);C.forEach((c,i)=>z[c]=v[i]);ck(M.every(a=>dot(a,z)[0]===0),"kernel");if(dot(f,z)[0]!==0){nullv=z;break}
 }
 if(nullv)return {kind:"infinite",rank:r,l:null,h:null,base:V[0],nullv};
 let values=V.map(z=>add(dot(f,z),Q(q))),lo=0,hi=0;
 for(let i=0;i<V.length;i++){if(cmp(values[i],values[lo])<0)lo=i;if(cmp(values[i],values[hi])>0)hi=i}
 function dual(sign){
  let best=null,bc=null;
  for(let I of comb(rng(M.length),r)){
   let v=solve(C.map(j=>I.map(i=>M[i][j])),C.map(j=>sign*f[j]));dualBases++;if(!v)continue;
   let b=rng(M.length).map(()=>Q(0));I.forEach((i,j)=>b[i]=v[j]);
   if(!rng(d).every(j=>cmp(dot(M.map(a=>a[j]),b),Q(sign*f[j]))===0))continue;
   let z=add(sub(dot(w,b.map(abs)),dot(p,b)),Q(sign*q));if(!best||cmp(z,best)<0){best=z;bc=b}
  }
  ck(best!==null,"dual exists");return {value:best,beta:bc}
 }
 let low=dual(-1),high=dual(1);
 ck(cmp(low.value,neg(values[lo]))===0&&cmp(high.value,values[hi])===0,"strong duality");
 return {kind:"finite",rank:r,l:str(values[lo]),h:str(values[hi]),lo:V[lo],hi:V[hi],dualLo:low.beta,dualHi:high.beta};
}
function witness(a,b,z,S,E,t){
 let x=z.slice(0,a.c.length),v=z.slice(a.c.length),m=a.A.length,U=rng(m).filter(i=>!E.includes(i)&&!S.includes(i)),B=U.slice(0,t),C=U.slice(t);
 ck(C.length<=t);let y=rng(m).map(i=>{
  if(E.includes(i))return null;let p=add(dot(a.A[i],x),Q(a.a[i])),q=add(dot(b.A[i],v),Q(b.a[i]));
  if(B.includes(i))return q;if(C.includes(i))return p;let l=sub(p,Q(a.e[i])),h=sub(q,Q(b.e[i]));return cmp(l,h)>0?l:h;
 });
 for(let [law,state,bad] of [[a,x,B],[b,v,C]])for(let i of rng(m).filter(i=>!E.includes(i)&&!bad.includes(i)))ck(cmp(abs(sub(y[i],add(dot(law.A[i],state),Q(law.a[i])))),Q(law.e[i]))<=0,"shared observation");
 shared++;return {y:y.map(v=>v&&str(v)),B,C,x:x.map(str),v:v.map(str),difference:str(sub(add(dot(a.c,x),Q(a.b)),add(dot(b.c,v),Q(b.b))))};
}
function parse(s){let a=s.split("/").map(Number);return Q(...a)}
const L=(A,a,c,b,e)=>({A,a,c,b,e});
let fixtures=[
 {name:"different scale",laws:[L([[1]],[0],[1],0,[0]),L([[2]],[0],[1],0,[0])]},
 {name:"different offset",laws:[L([[1]],[0],[1],0,[0]),L([[1]],[3],[1],0,[0])]},
 {name:"incompatible calibration tags",laws:[L([[1],[0]],[0,0],[1],0,[0,0]),L([[1],[0]],[3,1],[1],0,[0,0])]},
 {name:"same observable different target offset",laws:[L([[1],[1]],[0,0],[1],0,[1,2]),L([[1],[1]],[0,0],[1],5,[2,1])]},
 {name:"different state dimensions",laws:[L([[1],[0]],[0,1],[1],0,[0,0]),L([[1,0],[0,0]],[2,1],[1,0],0,[0,0])]},
 {name:"all constant rows",laws:[L([[0]],[0],[0],7,[0]),L([[0]],[1],[0],-4,[0])]}
];
let seed=7412027;function rand(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%n}function rr(k){return rand(2*k+1)-k}
for(let j=0;j<100;j++){let m=1+rand(4),n=2+rand(2),laws=rng(n).map(()=>{let d=1+rand(2);return L(rng(m).map(()=>rng(d).map(()=>rr(2))),rng(m).map(()=>rr(2)),rng(d).map(()=>rr(2)),rr(3),rng(m).map(()=>rand(3)))});fixtures.push({name:"generated "+j,laws})}

for(let j=0;j<24;j++){
 let m=3+rand(2),a=rng(m).map(()=>[1+rand(3)]),e=rng(m).map(()=>rand(3)),b=rng(m).map(()=>rr(3)),c=rng(m).map(()=>rr(3));
 fixtures.push({name:"shared slope "+j,laws:[L(a,b,[1],rr(2),e),L(a,c,[1],rr(2),rng(m).map(()=>rand(3)))]})
}
function infeasibleCertificate(M,p,w,d){
 let H=constraints(M,p,w).map((a,i,A)=>({a,v:rng(A.length).map(j=>i===j?1:0)}));
 for(let j=0;j<=d;j++){
  let bad=H.find(o=>o.a.slice(0,-1).every(x=>x===0)&&o.a.at(-1)<0);
  if(bad){let A=constraints(M,p,w);ck(bad.v.every(v=>v>=0));ck(rng(d).every(k=>A.reduce((s,a,i)=>s+a[k]*bad.v[i],0)===0));ck(A.reduce((s,a,i)=>s+a.at(-1)*bad.v[i],0)===bad.a.at(-1));return {weights:bad.v,rhs:bad.a.at(-1)}}
  if(j===d)break;
  let P=H.filter(o=>o.a[0]>0),N=H.filter(o=>o.a[0]<0),Z=H.filter(o=>o.a[0]===0).map(o=>({a:o.a.slice(1),v:o.v}));
  for(let x of P)for(let y of N){let u=x.a[0],v=-y.a[0];Z.push({a:x.a.slice(1).map((a,i)=>v*a+u*y.a[i+1]),v:x.v.map((a,i)=>v*a+u*y.v[i])})}
  let out=new Map();for(let o of Z){if([...o.a,...o.v].some(x=>!Number.isSafeInteger(x)))throw Error("certificate unsafe");let g=[...o.a,...o.v].reduce((a,b)=>gcd(a,b),0)||1;o.a=o.a.map(x=>x/g);o.v=o.v.map(x=>x/g);out.set(o.a.join(","),o)}H=[...out.values()]
 }
 throw Error("missing infeasibility witness")
}

function decode(F,E,t,y){
 let live=rng(y.length).filter(i=>!E.includes(i)),L=null,H=null;
 let den=live.reduce((d,i)=>d*parse(y[i])[1]/gcd(d,parse(y[i])[1]),1),feasible=0;
 for(let law of F.laws)for(let bad of comb(live,Math.min(t,live.length))){
  let s=live.filter(i=>!bad.includes(i)),M=s.map(i=>law.A[i].map(x=>den*x)),p=s.map(i=>den*law.a[i]-mul(Q(den),parse(y[i]))[0]),w=s.map(i=>den*law.e[i]);
  let z=project(M,p,w,law.c,law.b);if(z.kind==="empty")continue;ck(z.kind==="finite","finite global must have finite local");feasible++;
  let l=parse(z.l),h=parse(z.h);if(L===null||cmp(l,L)<0)L=l;if(H===null||cmp(h,H)>0)H=h;
 }
 ck(feasible>0,"admitted y");
 return {L:str(L),H:str(H),mid:str(mul(add(L,H),Q(1,2))),radius:str(mul(sub(H,L),Q(1,2))),feasible}
}
let stats={fixtures:fixtures.length,contracts:0,pairs:0,empty:0,finite:0,infinite:0,zero:0,positive:0,unbounded:0,knownLawUnderstates:0,knownLawFalseFinite:0,removedCrossPairs:0},records=[];
for(let F of fixtures){
 let m=F.laws[0].A.length,contracts=[];
 for(let E of [[],...[...rng(m).map(i=>[i])]])for(let t=0;t<=Math.min(1,m-E.length);t++){
  let live=rng(m).filter(i=>!E.includes(i)),k=Math.max(0,live.length-2*t),pairs=[],big=Q(0),known=Q(0),inf=false,ki=false,sharp=null;
  for(let l=0;l<F.laws.length;l++)for(let j=l;j<F.laws.length;j++){let a=F.laws[l],b=F.laws[j];
   for(let S of comb(live,k)){
    let M=S.map(i=>[...a.A[i],...b.A[i].map(x=>-x)]),p=S.map(i=>a.a[i]-b.a[i]),w=S.map(i=>a.e[i]+b.e[i]),f=[...a.c,...b.c.map(x=>-x)],q=a.b-b.b;
    let X=certificate(M,p,w,f,q),Y=project(M,p,w,f,q);ck(X.kind===Y.kind,"project kind");stats.pairs++;stats[X.kind]++;let rec={l,j,S,...X,oracle:Y};
    if(X.kind==="empty"){rec.infeasible=infeasibleCertificate(M,p,w,f.length);if(l!==j)stats.removedCrossPairs++;ck(l!==j,"self feasible");}
    else if(X.kind==="infinite"){
     ck(Y.l===null&&Y.h===null);inf=true;if(l===j)ki=true;rec.witnesses=[0,100].map(h=>witness(a,b,X.base.map((v,i)=>add(v,mul(Q(h),X.nullv[i]))),S,E,t));ck(rec.witnesses[0].difference!==rec.witnesses[1].difference);sharp=rec;
    }else{
     ck(X.l===Y.l&&X.h===Y.h,"FME endpoints");let lo=parse(X.l),hi=parse(X.h),h=cmp(abs(lo),abs(hi))>0?abs(lo):abs(hi);
     rec.witnesses=[witness(a,b,X.lo,S,E,t),witness(a,b,X.hi,S,E,t)];ck(rec.witnesses[0].difference===X.l&&rec.witnesses[1].difference===X.h);
     if(cmp(h,big)>0||sharp===null){big=h;if(!inf)sharp=rec}if(l===j&&cmp(h,known)>0)known=h;
    }pairs.push(rec)
   }
  }
  let radius=inf?"inf":str(mul(big,Q(1,2))),knownRadius=ki?"inf":str(mul(known,Q(1,2)));
  stats.contracts++;if(inf)stats.unbounded++;else if(big[0]===0)stats.zero++;else stats.positive++;
  if(!ki&&inf)stats.knownLawFalseFinite++;if(!ki&&(inf||cmp(big,known)>0))stats.knownLawUnderstates++;
  
  let decoder=null;if(!inf){let w=sharp.witnesses.reduce((a,b)=>cmp(abs(parse(a.difference)),abs(parse(b.difference)))>=0?a:b);decoder=decode(F,E,t,w.y);ck(decoder.radius===radius,"sharp actual-data midpoint")}
  contracts.push({E,t,k,radius,knownRadius,sharp:sharp&&[sharp.l,sharp.j,sharp.S],decoder,pairs})
 }
 records.push({...F,contracts})
}
ck(records[0].contracts[0].radius==="inf"&&records[0].contracts[0].knownRadius==="0");
ck(records[1].contracts[0].radius==="3/2");
ck(records[2].contracts[0].radius==="0");
ck(records[3].contracts[0].radius==="4");
ck(records[4].contracts[0].radius==="1");
ck(records[5].contracts[0].radius==="0");
let result={run:741,sourcePins:sourcePins.map(x=>x.id),...stats,checks,vertices,dualBases,eliminations,shared,controls:records.slice(0,6).map(r=>({name:r.name,contracts:r.contracts.map(c=>({E:c.E,t:c.t,radius:c.radius,knownRadius:c.knownRadius}))}))};
console.log(JSON.stringify(process.argv.includes("--full")?{...result,sourcePins,records}:result));
