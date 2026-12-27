// Run 483: exact conditional-only linear receipt / support separation.
const full=process.argv.includes('--full'),records=[];
const abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero denom');if(d<0n){n=-n;d=-d}const k=gcd(n,d);this.n=n/k;this.d=d/k}
 a(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)} s(b){return this.a(b.neg())} m(b){return new Q(this.n*b.n,this.d*b.d)} v(b){return new Q(this.n*b.d,this.d*b.n)} neg(){return new Q(-this.n,this.d)} str(){return this.n+'/'+this.d}}
const q=x=>x instanceof Q?x:new Q(x),Z=q(0),O=q(1),vec=(n,f)=>Array.from({length:n},(_,i)=>f(i)),zero=n=>vec(n,()=>Z),sum=a=>a.reduce((s,x)=>s.a(q(x)),Z),dot=(a,b)=>sum(a.map((x,i)=>q(x).m(q(b[i])))), nz=a=>a.some(x=>q(x).n!==0n),str=a=>a.map(x=>q(x).str()),ids=n=>vec(n,i=>i),col=(A,j)=>A.map(r=>r[j]),one=n=>vec(n,()=>O);
function assert(x,m){if(!x)throw Error(m)}
function rref(A,n=A[0]?.length??0){
 let B=A.map(r=>r.map(q)),piv=[],k=0;
 for(let j=0;j<n&&k<B.length;j++){const i=B.findIndex((r,i)=>i>=k&&r[j].n!==0n);if(i<0)continue;[B[k],B[i]]=[B[i],B[k]];const v=B[k][j];B[k]=B[k].map(x=>x.v(v));
  for(let i=0;i<B.length;i++)if(i!==k&&B[i][j].n!==0n){const w=B[i][j];B[i]=B[i].map((x,l)=>x.s(w.m(B[k][l])))}
  piv.push(j);k++;
 }return {B,piv}
}
function kernel(A,n){const {B,piv}=rref(A,n);return ids(n).filter(j=>!piv.includes(j)).map(j=>{const x=zero(n);x[j]=O;piv.forEach((i,k)=>x[i]=B[k][j].neg());return x})}
function unique(A,b,n){const {B,piv}=rref(A.map((r,i)=>[...r,q(b[i])]),n);if(B.some(r=>!nz(r.slice(0,n))&&r[n].n!==0n)||piv.length!==n)return null;return piv.map((_,i)=>B[i][n])}
function combos(n,k,start=0){if(!k)return [[]];let out=[];for(let i=start;i<=n-k;i++)for(const c of combos(n,k-1,i+1))out.push([i,...c]);return out}
let lpBases=0;
function nonneg(A,b,n){if(!nz(b))return zero(n);
 for(let k=1;k<=Math.min(n,A.length);k++)for(const I of combos(n,k)){lpBases++;const x=unique(A.map(r=>I.map(i=>r[i])),b,k);if(!x||x.some(v=>v.n<0n))continue;const y=zero(n);I.forEach((j,i)=>y[j]=x[i]);assert(A.every((r,i)=>dot(r,y).s(q(b[i])).n===0n),'LP witness');return y}return null}
function separator(A,n,S){if(!S.length)return zero(n);const K=kernel(A,n),B=K.map(r=>S.map(i=>r[i])),b=B.map(r=>sum(r).neg()),t=nonneg(B,b,S.length);if(!t)return null;const z=zero(n);S.forEach((j,i)=>z[j]=O.a(t[i]));assert(K.every(r=>dot(r,z).n===0n),'separator rowspace');return z}
function collision(A,n,S){if(!S.length)return null;const T=ids(n).filter(i=>!S.includes(i)),I=[...S,...T,...T],sign=I.map((_,i)=>i>=S.length+T.length?-1:1),B=A.map(r=>I.map((j,i)=>q(r[j]).m(q(sign[i]))));B.push(I.map((_,i)=>i<S.length?O:Z));
 const b=[...zero(A.length),O],v=nonneg(B,b,I.length);if(!v)return null;
 const d=zero(n);I.forEach((j,i)=>d[j]=d[j].a(v[i].m(q(sign[i]))));
 const u=d.map(x=>x.n>0n?x:Z),w=d.map(x=>x.n<0n?x.neg():Z);
 assert(A.every(r=>dot(r,d).n===0n)&&S.some(j=>u[j].n>0n)&&S.every(j=>w[j].n===0n),'direct collision');
 return {u,w}
}
function proportional(f,g){return ids(g.length).every(i=>ids(g.length).every(j=>q(f[i]).m(q(g[j])).s(q(f[j]).m(q(g[i]))).n===0n))}
let seed=483;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let supports=0,success=0,fail=0,ratios=0,ratioPass=0,ratioFail=0,positiveCounter=0,zeroOnly=0,proportionalChecks=0,constructs=0,polyRows=0,rankCases=0,lowerWitness=0,rankSavings=0,momentProofCases=0;
for(let k=0;k<108;k++){
 const n=2+k%4,r=k%5;const A=vec(r,()=>vec(n,()=>q(rnd(5)-2)));const K=kernel(A,n);
 for(let m=1;m<(1<<n);m++){
  const S=ids(n).filter(i=>m>>i&1),z=separator(A,n,S),c=collision(A,n,S);
  assert(!!z!==!!c,'alternative');supports++;
  if(z){success++;assert(z.every((x,i)=>S.includes(i)?x.n>0n:x.n===0n),'exact support')}else{fail++}
  // Proportional finite query (constant on positive mass); g deliberately unequal weights.
  const g=ids(n).map(i=>S.includes(i)?q(i+1):Z),f=g.map(x=>x.m(q(2)));
  assert(proportional(f,g),'proportional');proportionalChecks++;
  const joint=K.every(d=>dot(d,g).n===0n);if(z&&!joint)zeroOnly++;
  if(full)records.push({kind:'support',n,k,A:A.map(str),S,separator:z?str(z):null,collision:c?{u:str(c.u),v:str(c.w)}:null,g:str(g),jointRetained:joint});
 }
 for(let k2=0;k2<18;k2++){
  const g=vec(n,()=>q(rnd(4))),f=g.map(x=>x.m(q(rnd(3))));if(!nz(g)||proportional(f,g))continue;
  const ok=K.every(d=>dot(d,g).n===0n&&dot(d,f).n===0n);
  // Independent rank augmentation criterion for row-space containment.
  assert(ok===(rref([...A,g,f],n).piv.length===rref(A,n).piv.length),'rank criterion');ratios++;
  let witness=null;
  if(ok)ratioPass++;else{
   ratioFail++;
   const d=K.find(d=>dot(d,g).n!==0n||dot(d,f).n!==0n);
   const den=d.reduce((s,x)=>lcm(s,x.d),1n),di=d.map(x=>x.n*(den/x.d)),base=di.reduce((s,x)=>s+abs(x),1n);
   for(const j of [-1,...ids(n)]){const u=ids(n).map(i=>q(base+(i===j?1n:0n))),v=u.map((x,i)=>x.a(q(di[i])));
    assert(v.every(x=>x.n>0n)&&A.every(r=>dot(r,u).s(dot(r,v)).n===0n),'positive fibre');
    if(dot(u,f).m(dot(v,g)).s(dot(v,f).m(dot(u,g))).n!==0n){witness={u:str(u),v:str(v)};break}}
   assert(witness,'positive ratio collision');positiveCounter++;
  }
  if(full)records.push({kind:'ratio',k,n,A:A.map(str),f:str(f),g:str(g),ok,witness})
 }
}
// All zero sets of size k, exact rank min(n,2k+1). Polynomial construction versus full denominator span.
function polyMul(a,b){let r=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return r}
function horner(a,x){let r=0n;for(let i=a.length-1;i>=0;i--)r=r*x+a[i];return r}
for(let n=2;n<=12;n++)for(let k=0;k<n;k++){
 const rank=Math.min(n,2*k+1),M=vec(rank,j=>vec(n,i=>q(BigInt(i+1)**BigInt(j))));
 assert(rref(M,n).piv.length===rank,'moment rank');rankCases++;
 let all=0;const seen=[];
 for(const T of combos(n,k)){
  let p=[1n];for(const j of T){const a=BigInt(j+1);p=polyMul(p,[a*a,-2n*a,1n])}
  const z=ids(n).map(i=>q(horner(p,BigInt(i+1))));
  assert(z.every((x,i)=>T.includes(i)?x.n===0n:x.n>0n),'polynomial support');polyRows++;
  if(rank<n){assert(p.length<=rank,'degree');const x=ids(n).map(i=>dot(p,M.map(r=>r[i])));assert(x.every((a,i)=>a.s(z[i]).n===0n),'decode')}
  const g=ids(n).map(i=>T.includes(i)?Z:O);seen.push(g);all++;
  if(full)records.push({kind:'moment_support',n,k,rank,T,separator:str(z),coeff:p.map(String)});
 }
 const joint=rref(seen,n).piv.length;assert(joint===(k===0?1:n),'joint denominator rank');if(rank<joint)rankSavings++;
 // Independent Vandermonde rank lower argument via short dependence in candidate poorer receipt.
 for(let r=1;r<rank;r++){
  for(let trial=0;trial<3;trial++){
   const A=[one(n),...vec(r-1,()=>vec(n,()=>q(rnd(13)-6)))],I=ids(r+1),K=kernel(A.map(row=>I.map(i=>row[i])),I.length);
   assert(K.length>0,'dependent');let d=K[0],pos=I.filter(i=>d[i].n>0n),neg=I.filter(i=>d[i].n<0n);
   assert(pos.length&&neg.length,'positive row forces sign split');if(pos.length>neg.length){d=d.map(x=>x.neg());[pos,neg]=[neg,pos]}
   assert(pos.length<=k,'small side');const j=neg[0],T=pos.slice();for(const i of ids(n))if(i!==j&&!T.includes(i)&&T.length<k)T.push(i);
   assert(T.length===k&&!T.includes(j),'extension');const S=ids(n).filter(i=>!T.includes(i));
   // d has nonpositive values on S, a strict negative at j. Flip sign to obtain explicit collision.
   const dd=ids(n).map(i=>i<d.length?d[i].neg():Z);
   const u=dd.map(x=>x.n>0n?x:Z),v=dd.map(x=>x.n<0n?x.neg():Z);
   assert(A.every(a=>dot(a,dd).n===0n)&&S.some(i=>u[i].n>0n)&&S.every(i=>v[i].n===0n),'lower collision');lowerWitness++;
   if(n<=5){assert(!separator(A,n,S),'lower dual');momentProofCases++}
   if(full)records.push({kind:'rank_lower',n,k,r,T,A:A.map(str),u:str(u),v:str(v)});
  }
 }
 if(full)records.push({kind:'rank_case',n,k,rank,joint,queries:all});
}
// Explicit mode example: any row may start in modes i,j. Mode j needs f,g because nonconstant.
// Mode i permits one label to j, mapping every hidden state to terminal state 0 with varying mass.
const A=[[O,O,O],[Z,Z,O]],H=[[O,Z,Z],[q(2),Z,Z],[O,Z,Z]],g=[O,O,O],f=[Z,Z,O],u=[O,Z,Z],v=[Z,O,Z];
const Hg=H.map(r=>dot(r,g)),Hf=H.map(r=>dot(r,f));assert(proportional(Hf,Hg),'constant successor');
assert(separator(A,3,[0,1,2])!==null&&rref([...A,Hg],3).piv.length===3,'static vs transition rank');
assert(A.every(r=>dot(r,u).s(dot(r,v)).n===0n)&&dot(u,Hg).s(dot(v,Hg)).n!==0n,'typed update failure');
const out={run:483,scope:'static all-input linear conditional-only receipt over nonnegative measures; separate typed continuation requirement',supportChecks:supports,supportPass:success,supportFail:fail,constantQueryChecks:proportionalChecks,supportOnlyStrictSavings:zeroOnly,nonconstantRatioChecks:ratios,nonconstantPass:ratioPass,nonconstantFail:ratioFail,positiveCounterexamples:positiveCounter,lpBases,rankCases,polynomialSupportRows:polyRows,rankStrictSavingsCases:rankSavings,lowRankCollisionWitnesses:lowerWitness,smallIndependentDualRejections:momentProofCases,typedUpdateExample:{staticRank:2,stableRank:3,denominator: str(Hg)}};
if(full)out.records=records;console.log(JSON.stringify(out));
