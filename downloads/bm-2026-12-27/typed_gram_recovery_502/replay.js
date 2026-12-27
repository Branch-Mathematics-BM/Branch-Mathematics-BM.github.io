"use strict";
// Independent integer cascade and typed Gram verification. All matrices are
// exact scaled integers; no floating eigensolver or tolerance is used.
const full=process.argv.includes("--full"), raw={single:[],pairs:[],typed:[],cost:[]};
function ck(x,msg){if(!x)throw Error(msg)}
const Z=n=>Array.from({length:n},()=>Array(n).fill(0));
const I=n=>Z(n).map((r,i)=>r.map((_,j)=>+(i===j)));
const diag=d=>Z(d.length).map((r,i)=>r.map((_,j)=>i===j?d[i]:0));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const add=(A,B,s=1)=>A.map((r,i)=>r.map((x,j)=>x+s*B[i][j]));
const scale=(A,s)=>A.map(r=>r.map(x=>x*s));
const eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
const cong=(S,M)=>mul(mul(S,M),tr(S));
const gram=A=>mul(tr(A),A);
const det=A=>{if(!A.length)return 1;if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)};
const minors=A=>{let c=Array(A.length+1).fill(0);c[0]=1;let psd=true;
 for(let m=1;m<1<<A.length;m++){const ids=A.map((_,i)=>i).filter(i=>m>>i&1);
 const d=det(ids.map(i=>ids.map(j=>A[i][j])));ck(Number.isSafeInteger(d),"exact minor");c[ids.length]+=d;if(d<0)psd=false}
 return {c,psd}};
const rankP=A=>{const c=minors(A).c;let r=c.length-1;while(r&&c[r]===0)r--;return r};
const pos=A=>{const c=minors(A).c.map((x,i)=>i%2?-x:x).filter(x=>x);return c.slice(1).reduce((s,x,i)=>s+(x*c[i]<0),0)};
const PSD=A=>minors(A).psd;
const le=(A,B)=>PSD(add(B,A,-1));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
const r2=A=>det(A)!==0?2:A.some(r=>r.some(x=>x!==0))?1:0;
const p2=A=>A[0][0]>=0&&A[1][1]>=0&&A[0][1]===A[1][0]&&det(A)>=0;
const d2=(M,s)=>add(scale(I(2),s*s),gram(M),-1);
const mats=Array.from({length:81},(_,k)=>{let d=[];for(let j=0;j<4;j++){d.push(k%3-1);k=Math.floor(k/3)}return [d.slice(0,2),d.slice(2)]});
const counts={single:0,pairs:0,triples:0,defectOverNullity:0,pairSavings:[0,0,0],tripleRanks:[0,0,0],stableExample:[],typed:0,typedFeasible:0,typedInfeasible:0,restrictionOnly:0,shortOrderChecks:0,rankChecks:0,noncommutingCostCases:0,rotatedChecks:0,smoothingChecks:0};
for(let a=0;a<81;a++){
 const A=mats[a],DA=d2(A,2),ra=r2(DA);ck(p2(DA),"single PSD");counts.single++;if(ra>2-r2(A))counts.defectOverNullity++;
 raw.single.push([a,r2(A),ra,DA]);
 for(let b=0;b<81;b++){
  const B=mats[b],DB=d2(B,2),BA=mul(B,A),D=d2(BA,4),r=r2(D),saving=ra+r2(DB)-r;
  ck(eq(D,add(scale(DA,4),cong(tr(A),DB))),"pair telescope");ck(p2(D)&&r>=ra&&saving>=0&&r>=2-r2(BA),"pair rank");
  counts.pairs++;counts.pairSavings[saving]++;
  // Packed raw triples: each row records [rank product, rank defect, trace defect].
  const triples=[];
  for(let c=0;c<81;c++){
   const C=mats[c],DC=d2(C,2),CBA=mul(C,BA),DD=d2(CBA,8),rr=r2(DD);
   // Direct three-stage sum, not a recursive comparison.
   ck(eq(DD,add(add(scale(DA,16),scale(cong(tr(A),DB),4)),cong(tr(BA),DC))),"triple telescope");
   ck(p2(DD)&&rr>=r&&rr<=r+r2(DC)&&rr>=2-r2(CBA),"triple rank");
   counts.triples++;counts.tripleRanks[rr]++;
   if(full)triples.push([r2(CBA),rr,trace(DD)]);
  }
  if(full)raw.pairs.push([a,b,r2(BA),r,saving,D,triples]);
 }
}
for(const g of [4,25,81,100]){const dif=[100,64,16,0].map(l=>Math.max(0,g-l));counts.stableExample.push([g,dif.filter(x=>x>0).length,dif.reduce((a,b)=>a+b,0)])}
ck(counts.defectOverNullity===72&&eq([counts.pairSavings],[[32,1200,5329]]),"parallel headline");
// Generic support U is first r coordinates before a global orthogonal
// coordinate change. Build H with Schur short K and D with Schur lower E.
// Top blocks can be non-diagonal by integer invertible congruence.
let seed=502;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function pack(top,cross,bottom){let r=top.length,q=bottom.length;return Array.from({length:r+q},(_,i)=>Array.from({length:r+q},(_,j)=>i<r?(j<r?top[i][j]:cross[i][j-r]):(j<r?cross[j][i-r]:bottom[i-r][j-r])))}
function lift(K,J,V,sign){ // [K+sign V J V^T, V J; J V^T, sign J]
 const r=K.length,q=J.length;const C=V.map(row=>row.map((x,j)=>x*J[j][j]));
 const top=K.map((row,i)=>row.map((x,j)=>x+sign*C[i].reduce((a,y,k)=>a+y*V[j][k],0)));
 return pack(top,C,scale(J,sign));
}
for(let n=1;n<=4;n++)for(let r=0;r<=n;r++)for(let t=0;t<240;t++){
 const q=n-r,kk=Array.from({length:r},()=>rnd(5)),ee=kk.map(k=>k+ rnd(8)-5);
 const S=I(r); // integer triangular congruence, invertible
 for(let i=0;i<r;i++)for(let j=0;j<i;j++)S[i][j]=rnd(3)-1;
 const K=r?cong(S,diag(kk)):[],E=r?cong(S,diag(ee)):[],F=r?cong(S,diag(ee.map(x=>Math.max(x,0)))):[];
 const J=diag(Array.from({length:q},()=>rnd(4))),T=diag(Array.from({length:q},()=>rnd(4)));
 const V=Array.from({length:r},()=>Array.from({length:q},()=>rnd(3)-1)),W=Array.from({length:r},()=>Array.from({length:q},()=>rnd(3)-1));
 const H=lift(K,J,V,1),D=lift(E,T,W,-1),cap=pack(K,Z(r).map(()=>Array(q).fill(0)),Z(q)),X=pack(F,Z(r).map(()=>Array(q).fill(0)),Z(q));
 // Divide these matrices by 128; G=I-H/128 and L=G+D/128
 // are PSD for every generated case. Check exact.
 const G=add(scale(I(n),128),H,-1),L=add(G,D);
 ck(PSD(H)&&PSD(G)&&PSD(L)&&le(cap,H),"source Gram/support");
 let feasible=ee.every((e,i)=>e<=kk[i]);
 ck(le(D,cap)===feasible,"Schur feasibility");
 counts.typed++;if(feasible){counts.typedFeasible++;
  ck(PSD(X)&&le(X,cap)&&le(D,X),"rank witness feasible");
  ck(rankP(X)===pos(D)&&pos(D)===ee.filter(x=>x>0).length,"positive inertia");
  counts.rankChecks++;
 }else{counts.typedInfeasible++;if(le(D,H))counts.restrictionOnly++}
 if(t%5===0){const Q=I(n).map(row=>row.map(x=>n*x-2));ck(eq(gram(Q),scale(I(n),n*n)),"orthogonal scaling");const h=cong(Q,H),d=cong(Q,D),k=cong(Q,cap),x=cong(Q,X);ck(le(k,h)&&le(d,k)===feasible,"rotated cap");if(feasible)ck(le(d,x)&&le(x,k)&&rankP(x)===pos(d),"rotated rank");counts.rotatedChecks++;}
 let probes=[];
 for(let p=0;p<6;p++){
  const dd=kk.map(k=>rnd(k+3));let Y0=r?cong(S,diag(dd)):[],Y=pack(Y0,Z(r).map(()=>Array(q).fill(0)),Z(q));
  const bySchur=dd.every((d,i)=>d<=kk[i]);ck(le(Y,H)===bySchur&&le(Y,cap)===bySchur,"shorted order check");counts.shortOrderChecks++;
  probes.push([dd,bySchur]);
 }
 if(full)raw.typed.push({n,r,t,kk,ee,S,J,T,V,W,H,D,cap,X:feasible?X:null,feasible,positiveInertia:pos(D),probes});
}
// Noncommuting cap changes trace objective: normalized positive-part
// witness is feasible and rank minimal but not trace minimal.
const cost1={scale:36,K:[[4,0],[0,16]],D:[[0,4],[4,0]],normalizedPositive:[[1,2],[2,4]],ordinaryPositive:[[2,2],[2,2]]};
const cost2={scale:16,K:[[8,5],[5,4]],D:[[4,0],[0,-4]],ordinaryPositive:[[4,0],[0,0]],witness5:[[25,10],[10,4]]};
for(let X of [cost1.normalizedPositive,cost1.ordinaryPositive])ck(PSD(X)&&le(X,cost1.K)&&le(cost1.D,X)&&rankP(X)===1,"cost1 witness");
ck(trace(cost1.ordinaryPositive)===4&&trace(cost1.normalizedPositive)===5,"cost improvement");
ck(le(cost2.D,cost2.K)&&!le(cost2.ordinaryPositive,cost2.K)&&PSD(cost2.witness5)&&le(scale(cost2.D,5),cost2.witness5)&&le(cost2.witness5,scale(cost2.K,5))&&rankP(cost2.witness5)===1,"cost2 counterexample");
for(const c of [cost1,cost2])ck(PSD(c.K)&&le(c.K,scale(I(2),c.scale))&&PSD(add(add(scale(I(2),c.scale),c.K,-1),c.D)),"cost physical-free Gram");
// Exact two-cell smoothing, fixed carriers: sum preserved, differences shrink,
// defect Gram PSD; geometry does not expand merely from this algebra.
raw.smoothing=[];for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let k=0;k<=8;k++){
 const x=(8-k)*a+k*b,y=k*a+(8-k)*b;
 ck(x+y===8*(a+b)&&Math.abs(x-y)<=8*Math.abs(a-b)&&x*x+y*y<=64*(a*a+b*b),"smoothing control");counts.smoothingChecks++;if(full)raw.smoothing.push([a,b,k,x,y]);
}
counts.noncommutingCostCases=2;raw.cost.push(cost1,cost2);
console.log(JSON.stringify(counts));if(full)console.log(JSON.stringify(raw));

