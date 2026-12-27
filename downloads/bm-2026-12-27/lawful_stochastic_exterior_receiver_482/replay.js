// Run 482: lawful likelihood/conditional receiver, integer numerator arithmetic.
const full=process.argv.includes('--full'), records=[];
let seed=482;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n);
const row=(u,A)=>A[0].map((_,j)=>u.reduce((s,x,i)=>s+x*A[i][j],0n));
const col=(A,v)=>A.map(r=>dot(r,v)), sub=(u,v)=>u.map((x,i)=>x-v[i]);
const vec=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const mat=(n,f)=>vec(n,i=>vec(n,j=>f(i,j)));
const one=n=>vec(n,()=>1n),zero=n=>vec(n,()=>0n);
const nz=v=>v.some(x=>x!==0n), st=v=>v.map(String);
function assert(v,m){if(!v)throw Error(m)}
class Span{
 constructor(){this.e=[];this.raw=[]}
 add(v,w){
  let a=v.slice();
  for(const e of this.e){const d=a[e.p];if(d)a=a.map((x,i)=>x*e.v[e.p]-d*e.v[i]);const g=a.reduce(gcd,0n);if(g>1n)a=a.map(x=>x/g)}
  const p=a.findIndex(x=>x!==0n);if(p<0)return false;
  const g=a.reduce(gcd,0n)*(a[p]<0n?-1n:1n);a=a.map(x=>x/g);
  this.e.push({p,v:a});this.raw.push({v,w});return true;
 }
 coords(v){let a=v.slice(),d=1n,c=zero(this.e.length);
  for(let i=0;i<this.e.length;i++){const e=this.e[i],k=a[e.p],b=e.v[e.p];a=a.map((x,j)=>x*b-k*e.v[j]);c=c.map(x=>x*b);c[i]+=k;d*=b;
   const g=[d,...c,...a].reduce(gcd,0n);if(g>1n){d/=g;c=c.map(x=>x/g);a=a.map(x=>x/g)}
  }
  return nz(a)?null:{c,d};
 }
 receipt(u){return this.e.map(e=>dot(u,e.v))}
}
function backward(P,M,F){
 const S=P.map(()=>new Span());for(let p=0;p<P.length;p++)for(const f of F)S[p].add(f,[]);
 const initial=S.reduce((a,s)=>a+s.e.length,0);let depth=0;
 while(true){let change=false;const old=S.map(s=>s.raw.slice());
  for(let p=0;p<P.length;p++)P[p].forEach((q,a)=>{if(q<0)return;for(const e of old[q])if(e.w.length===depth){if(S[p].add(col(M[a],e.v),[a,...e.w]))change=true}});
  if(!change)break;depth++;
 }
 const rank=S.reduce((a,s)=>a+s.e.length,0);assert(depth<=rank-initial,'depth bound');
 return {S,initial,rank,depth};
}
function pairIndices(n){let z=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)z.push([i,j]);return z}
function wedge(u,v,I){return I.map(([i,j])=>u[i]*v[j]-u[j]*v[i])}
function wedgeMatrix(A,I){return I.map(([i,j])=>I.map(([k,l])=>A[i][k]*A[j][l]-A[i][l]*A[j][k]))}
function outer(u,v){return u.flatMap(x=>v.map(y=>x*y))}
function mask(u){return u.reduce((s,x,i)=>s|(x>0n?1<<i:0),0)}
function maskNext(m,A){let z=0;for(let i=0;i<A.length;i++)if(m>>i&1)for(let j=0;j<A.length;j++)if(A[i][j]>0n)z|=1<<j;return z}
function support(P,M,p,u,v){let seen=new Set(),queue=[{p,x:mask(u),y:mask(v),w:[]}];let scanned=0;
 for(let k=0;k<queue.length;k++){const z=queue[k],key=[z.p,z.x,z.y].join(',');if(seen.has(key))continue;seen.add(key);scanned++;
  if((z.x===0)!==(z.y===0))return {w:z.w,scanned};
  P[z.p].forEach((q,a)=>{if(q>=0)queue.push({p:q,x:maskNext(z.x,M[a]),y:maskNext(z.y,M[a]),w:[...z.w,a]})});
 }return {w:null,scanned};
}
function cross(u,v,F){const a=dot(u,F[0]),b=dot(v,F[0]);return F.slice(1).some(f=>dot(u,f)*b!==a*dot(v,f))}
function forward(P,M,F,p,u,v,kind){
 const S=P.map(()=>new Span()),queue=[{p,u,v,w:[]}];let scanned=0;
 for(let i=0;i<queue.length;i++){const z=queue[i],d=kind==='cross'?outer(z.u,z.v):sub(z.u,z.v);scanned++;
  if(kind==='cross'?cross(z.u,z.v,F):F.some(f=>dot(d,f)!==0n))return {w:z.w,scanned};
  if(!S[z.p].add(d,z.w))continue;
  P[z.p].forEach((q,a)=>{if(q>=0)queue.push({p:q,u:row(z.u,M[a]),v:row(z.v,M[a]),w:[...z.w,a]})});
 }return {w:null,scanned}
}
function first(B,p,v){for(const e of B.S[p].raw)if(dot(e.v,v)!==0n)return e.w;return null}
function len(w){return w===null?-1:w.length}
function evalword(P,M,p,u,w){for(const a of w){assert(P[p][a]>=0,'illegal witness');u=row(u,M[a]);p=P[p][a]}return u}
function brute(P,M,F,p,u,v,L){
 let q=[{p,u,v,w:[]}],j=null,c=null,s=null,visited=0;
 for(let i=0;i<q.length;i++){const z=q[i];visited++;const d=sub(z.u,z.v);
  if(j===null&&F.some(f=>dot(d,f)!==0n))j=z.w;
  if(c===null&&cross(z.u,z.v,F))c=z.w;
  if(s===null&&(!nz(z.u)!==!nz(z.v)))s=z.w;
  if(z.w.length<L)P[z.p].forEach((to,a)=>{if(to>=0)q.push({p:to,u:row(z.u,M[a]),v:row(z.v,M[a]),w:[...z.w,a]})});
 }
 return {j,c,s,visited}
}
function det(A){if(!A.length)return 1n;if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function comb(n,k,start=0){if(k===0)return [[]];let out=[];for(let i=start;i<=n-k;i++)for(const c of comb(n,k-1,i+1))out.push([i,...c]);return out}
let minorChecks=0,systems=0,jointChecks=0,crossChecks=0,supportChecks=0,bruteWords=0,forwardRows=0,supportStates=0,decoded=0,reducedModes=0,permissionReductions=0,conditionalOnly=0,crossOnlyFalse=0,staticFalse=0,lateJoint=0,lateCross=0,sharp=0,actualPathChecks=0;
function run(n,P,M,F,label){
 systems++;const I=pairIndices(n),W=M.map(A=>wedgeMatrix(A,I)),XF=F.slice(1).map(f=>wedge(f,F[0],I));
 const B=backward(P,M,F),C=backward(P,W,XF),unrestricted=backward([[0,0,0]],M,F);
 const trans=P.map((r,p)=>r.map((q,a)=>q<0?null:B.S[q].e.map(e=>{const c=B.S[p].coords(col(M[a],e.v));assert(c,'closure');return c})));
 const outs=B.S.map(s=>F.map(f=>{const c=s.coords(f);assert(c,'output');return c}));
 const decode=(receipt,c)=>{const t=dot(receipt,c.c);assert(t%c.d===0n,'fractional numerator');return t/c.d};
 for(let p=0;p<P.length;p++){const raw=B.S[p].raw.map(e=>e.v);assert(comb(n,raw.length).some(ix=>det(raw.map(v=>ix.map(i=>v[i])))!==0n),'independent minor check');minorChecks++;if(B.S[p].e.length<n)reducedModes++;if(B.S[p].e.length<unrestricted.S[0].e.length)permissionReductions++}
 const worlds=[...vec(n,i=>vec(n,j=>i===j?1n:0n)),...vec(n,i=>vec(n,j=>i===j?2n:0n)),...vec(3,()=>vec(n,()=>BigInt(rnd(3))))];
 for(let p=0;p<P.length;p++){
  for(const u of worlds){
   const q=[{p,u,r:B.S[p].receipt(u),depth:0}];
   for(let k=0;k<q.length;k++){const z=q[k];assert(z.r.every((x,i)=>x===B.S[z.p].receipt(z.u)[i]),'coordinate');for(let i=0;i<F.length;i++){assert(decode(z.r,outs[z.p][i])===dot(z.u,F[i]),'output decode');decoded++}
    if(z.depth<3)P[z.p].forEach((to,a)=>{if(to>=0){actualPathChecks++;q.push({p:to,u:row(z.u,M[a]),r:trans[z.p][a].map(c=>decode(z.r,c)),depth:z.depth+1})}});
   }
  }
  for(let i=0;i<worlds.length;i++)for(let j=i+1;j<worlds.length;j++){
   const u=worlds[i],v=worlds[j],jW=first(B,p,sub(u,v)),cW=first(C,p,wedge(u,v,I)),s=support(P,M,p,u,v),jF=forward(P,M,F,p,u,v,'joint'),cF=forward(P,M,F,p,u,v,'cross');
   assert(len(jW)===len(jF.w),'joint forward mismatch');assert(len(cW)===len(cF.w),'cross forward mismatch');jointChecks++;crossChecks++;supportChecks++;forwardRows+=jF.scanned+cF.scanned;supportStates+=s.scanned;
   const br=brute(P,M,F,p,u,v,4);bruteWords+=br.visited;
   for(const [a,b] of [[jW,br.j],[cW,br.c],[s.w,br.s]])assert((a===null||a.length>4)?b===null:len(a)===len(b),'brute short witness');
   if(jW!==null){const a=evalword(P,M,p,u,jW),b=evalword(P,M,p,v,jW);assert(F.some(f=>dot(sub(a,b),f)!==0n),'joint witness')}
   if(cW!==null){const a=evalword(P,M,p,u,cW),b=evalword(P,M,p,v,cW);assert(cross(a,b,F),'cross witness')}
   if(s.w!==null){const a=evalword(P,M,p,u,s.w),b=evalword(P,M,p,v,s.w);assert(!nz(a)!==!nz(b),'support witness')}
   if(cW===null&&s.w===null&&jW!==null)conditionalOnly++;
   if(cW===null&&s.w!==null)crossOnlyFalse++;
   if(jW!==null&&jW.length>0){lateJoint++;if(F.every(f=>dot(sub(u,v),f)===0n))staticFalse++}
   if(cW!==null&&cW.length>0)lateCross++;
   if(full)records.push({kind:'pair',label,p,u:st(u),v:st(v),joint:jW,cross:cW,support:s.w,jointRank:B.S[p].e.length,wedgeRank:C.S[p].e.length});
  }
 }
 if(full)records.push({kind:'system',label,n,P,M:M.map(A=>A.map(st)),F:F.map(st),jointRank:B.rank,jointInitial:B.initial,jointDepth:B.depth,wedgeRank:C.rank,wedgeInitial:C.initial,wedgeDepth:C.depth,modeRanks:B.S.map(s=>s.e.length)});
 return {B,C};
}
for(let k=0;k<94;k++){
 const n=2+k%3,p=1+Math.floor(k/3)%4;
 const P=vec(p,()=>vec(3,()=>rnd(5)<2?-1:rnd(p)));
 const M=vec(3,a=>mat(n,(i,j)=>{if(k%5===0)return i===j?BigInt((i+a+1)%3):0n;if(k%7===0)return i===j?1n:0n;return rnd(5)<2?0n:BigInt(rnd(3))}));
 const F=[one(n),vec(n,i=>BigInt(k%7===0?i%2:rnd(3)))];if(k%4===0)F.push(vec(n,i=>BigInt(i%2)));
 run(n,P,M,F,'random-'+k);
}
// Sharp length n-2 for one-mode deterministic shift, total mass and terminal indicator.
for(let n=2;n<=10;n++){
 const A=mat(n,(i,j)=>j===Math.min(i+1,n-1)?1n:0n),P=[[0,-1,-1]],M=[A,mat(n,()=>0n),mat(n,()=>0n)],F=[one(n),vec(n,i=>i===n-1?1n:0n)];
 const B=backward(P,M,F),u=vec(n,i=>i===0?1n:0n),v=vec(n,i=>i===1?1n:0n);
 const w=first(B,0,sub(u,v));assert(B.rank===n&&B.depth===n-2&&len(w)===n-2,'sharp');sharp++;
 if(full)records.push({kind:'sharp',n,depth:B.depth,w});
}
// Support counterexample with two indistinguishable initial rewards but different impossible event.
const P=[[0,0,-1]],F=[one(3),[0n,0n,1n]],M=[[[0n,0n,0n],[0n,1n,0n],[0n,0n,1n]],[[1n,0n,0n],[0n,2n,0n],[0n,0n,1n]],mat(3,()=>0n)];
const x=run(3,P,M,F,'explicit');
const u=[1n,0n,0n],v=[0n,1n,0n];assert(first(x.C,0,wedge(u,v,pairIndices(3)))===null&&len(support(P,M,0,u,v).w)===1,'support counterexample');
const P2=[[ -1,0,-1 ]],y=run(3,P2,M,F,'permission-excludes-zero-event');assert(first(y.C,0,wedge(u,v,pairIndices(3)))===null&&support(P2,M,0,u,v).w===null&&len(first(y.B,0,sub(u,v)))===1,'conditional not joint');
const out={run:482,scope:'finite rational controlled likelihood, deterministic permission, nonnegative hidden states; no physical or deployed security claim',systems,minorChecks,jointChecks,crossChecks,supportChecks,forwardRows,supportStates,bruteWords,decoded,actualPathChecks,reducedModes,permissionReductions,staticFalse,lateJoint,lateCross,conditionalOnly,crossOnlyFalse,sharp,examples:{supportDifference:[0],conditionalSameJointDifference:[1]}};
if(full)out.records=records;
console.log(JSON.stringify(out));
