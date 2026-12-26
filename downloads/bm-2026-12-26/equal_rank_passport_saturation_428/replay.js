// Exact finite equal-rank Passport tests; vectors encoded base p.
let seed=428;function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
function ok(v,s){if(!v)throw Error(s);}
function space(p,n){
 const N=p**n,d=Array.from({length:N},(_,i)=>Array.from({length:n},()=>{let z=i%p;i=Math.floor(i/p);return z;})),enc=a=>a.reduceRight((s,v)=>s*p+v,0);
 const add=Array.from({length:N},(_,x)=>Int32Array.from(d,y=>enc(y.map((v,i)=>(d[x][i]+v)%p))));
 const neg=d.map(x=>enc(x.map(v=>(p-v)%p))),mul=(x,a)=>enc(d[x].map(v=>v*a%p)),diff=(x,y)=>add[x][neg[y]];
 function extend(V,x){return new Set(Array.from({length:p},(_,a)=>Array.from(V,v=>add[v][mul(x,a)])).flat());}
 function fill(V,dim){while(V.size<p**dim){let x=rnd(N);if(!V.has(x))V=extend(V,x);}return V;}
 function sub(dim){return fill(new Set([0]),dim);}
 function sum(A,B){let C=new Set(A);for(let b of B)if(!C.has(b))C=extend(C,b);return C;}
 return {p,n,N,d,add,diff,extend,fill,sub,sum};
}
let S={contracts:0,rankAtLeast2:0,collapsed:0,noncollapsed:0,greedySufficient:0,rankBoundChecks:0,rankBoundSteps:0,rankBoundConflictChecks:0,greedySteps:0,greedyCandidateChecks:0,decoderChecks:0,graphColorChecks:0,colorNodes:0,transversalChecks:0,transversalNodes:0,linearChecks:0,linearNodes:0,smallCodimChecks:0,fourierChecks:0,fourierObstructions:0,fourierSupportSizeObstructions:0,fullCoverObstructions:0,saturated:0,notSaturated:0,nonlinearBetter:0,sharpFamilies:0};
let first={};
function graphColor(f,N,q){
 let adj=Array.from({length:N},(_,x)=>Array.from({length:N},(_,y)=>y).filter(y=>f(x,y))),c=Array(N).fill(-1);c[0]=0;
 function dfs(assigned,used){S.colorNodes++;if(assigned===N)return true;let v=-1,best=-1,degree=-1,mask=0;
 for(let i=0;i<N;i++)if(c[i]<0){let m=0;for(let j of adj[i])if(c[j]>=0)m|=1<<c[j];let s=0,b=m;while(b){b&=b-1;s++;}if(s>best||(s===best&&adj[i].length>degree)){v=i;best=s;degree=adj[i].length;mask=m;}}
 for(let j=0;j<Math.min(q,used+1);j++)if(!(mask&(1<<j))){c[v]=j;if(dfs(assigned+1,Math.max(used,j+1)))return true;c[v]=-1;}return false;
 }return dfs(1,1);
}
function analyze(G,H,K,r,small,tag){
 let {p,n,N,add,diff,sum,extend,d}=G, W=new Set([0]),bad=new Set();for(let i=0;i<H.length;i++){W=sum(W,K[i]);for(let h of H[i])if(!K[i].has(h))bad.add(h);}
 let m=H.length,q=p**r,collapse=Array.from(W).some(x=>bad.has(x));S.contracts++;S.rankAtLeast2+=+(r>=2);
 let expected=false,linear=false;const info={p,n,r,m,H:H.map(x=>[...x].sort((a,b)=>a-b)),K:K.map(x=>[...x].sort((a,b)=>a-b)),tag};
 if(collapse){S.collapsed++;first.collapse??=info;}
 else{
  S.noncollapsed++;
  // Quotient represented by canonical coset labels; build conflict set in original coordinates saturated under W.
  const reps=[],label=new Int32Array(N).fill(-1);for(let x=0;x<N;x++)if(label[x]<0){let i=reps.length;reps.push(x);for(let w of W)label[add[x][w]]=i;}
  const qN=reps.length,forbid=new Set([...bad].map(x=>label[x]));
  const diffQ=(x,y)=>label[diff(reps[x],reps[y])];
  const HQ=H.map(h=>new Set([...h].map(x=>label[x])));ok(HQ.every(h=>h.size===q),"quotient rank");ok(!forbid.has(0),"quotient zero");
  const target=qN/q;let sufficient=m<=p; // equal-rank case
  let dQ=Math.round(Math.log(qN)/Math.log(p)),kBound=r;
  while(kBound<dQ&&1+m*(q-1)>=p**(kBound+1))kBound++;
  // Construct even when exact r-symbol saturation is not guaranteed.
  let Vb=new Set(W);
  while(Vb.size<N/p**kBound){
   let F=new Set([0]);for(let h of H)for(let z of sum(Vb,h))F.add(z);
   let v=Array.from({length:N},(_,x)=>x).find(x=>!F.has(x));ok(v!==undefined,"rank-bound kernel");Vb=extend(Vb,v);S.rankBoundSteps++;
  }
  ok(Vb.size===N/p**kBound,"rank-bound size");for(let x of bad){ok(!Vb.has(x),"rank-bound conflict");S.rankBoundConflictChecks++;}
  S.rankBoundChecks++;if(kBound===r)sufficient=true;
  // General greedy subspace avoidance in quotient, lifted to original coordinates.
  if(sufficient){
   S.greedySufficient++;let V=new Set(W);
   while(V.size<N/q){
    let F=new Set([0]);for(let h of H){const T=sum(V,h);for(let z of T)F.add(z);}
    let v=-1;for(let x=0;x<N;x++){S.greedyCandidateChecks++;if(!F.has(x)){v=x;break;}}
    ok(v>=0,"greedy failed");V=extend(V,v);S.greedySteps++;
   }
   ok(V.size===N/q,"kernel size");
   for(let h of bad){ok(!V.has(h),"linear kernel conflict");S.decoderChecks++;}
   expected=linear=true;
  }
  if(small){
   // Independent saturation oracle: choose one point from each coset of H1; translate to include zero.
   let base=HQ[0],groups=[],done=new Set();for(let x=0;x<qN;x++)if(!done.has(x)){let a=[...base].map(y=>label[add[reps[x]][reps[y]]]);groups.push(a);for(let z of a)done.add(z);}
   ok(groups.length===target,"transversal count");
   const chosen=[0];function dfs(i){S.transversalNodes++;if(i===groups.length)return true;for(let x of groups[i])if(chosen.every(y=>!forbid.has(diffQ(x,y)))){chosen.push(x);if(dfs(i+1))return true;chosen.pop();}return false;}
   let yes=dfs(1);S.transversalChecks++;if(sufficient)ok(yes,"greedy vs transversal");expected=yes;
   // Independent exhaustive subspace search, allowing repeated paths but canonical rank increase.
   function lin(V,start){S.linearNodes++;if(V.size===N/q)return true;for(let x=start;x<N;x++)if(!V.has(x)){let U=extend(V,x);if([...U].some(y=>bad.has(y)))continue;if(lin(U,x+1))return true;}return false;}
   linear=lin(W,1);S.linearChecks++;ok(!linear||yes,"linear vs transversal");if(sufficient)ok(linear,"greedy vs exhaustive");
   const codim=Math.round(Math.log(target)/Math.log(p));
   if(codim<=1||(p===2&&codim<=2)){S.smallCodimChecks++;ok(linear===yes,"small-codim theorem");}
   if(yes&&!linear){S.nonlinearBetter++;first.nonlinearBetter??=info;}
   // Character test over original coordinates: quotient dual characters vanish on W.
   let open=0;const dot=(x,y)=>d[x].reduce((a,v,j)=>a+v*d[y][j],0)%p;
   for(let x=1;x<N;x++)if([...W].every(w=>dot(x,w)===0)&&H.every(h=>[...h].some(y=>dot(x,y)!==0)))open++;
   S.fourierChecks++;if(!open){S.fourierObstructions++;ok(!yes,"Fourier obstruction");}if(open+1<q){S.fourierSupportSizeObstructions++;ok(!yes,"Fourier support-size obstruction");}
   if(forbid.size===qN-1&&qN>q){S.fullCoverObstructions++;ok(!yes,"complete quotient");}
   if(!yes){first.noSaturation??={...info,open,qN,forbidden:forbid.size};if(r>=2)first.vectorNoSaturation??={...info,open,qN,forbidden:forbid.size};if(open>0)first.openFrequencyNotEnough??={...info,open,qN,forbidden:forbid.size};}
  } else if(!sufficient)throw Error("unverified larger fixture");
 }
 if(small&&N<=16&&q<=9){let yes=graphColor((x,y)=>bad.has(diff(x,y)),N,q);S.graphColorChecks++;ok(yes===expected,"color vs saturation");}
 S.saturated+=+expected;S.notSaturated+=+!expected;
}
// Seeded randomized subspace contracts; H_i/K_i has exactly r dimensions.
for(const [p,n,reps] of [[2,3,600],[2,4,700],[2,5,300],[3,2,400],[3,3,400],[5,2,180],[5,3,120]]){
 const G=space(p,n);for(let t=0;t<reps;t++){
  let r=1+rnd(n),m=2+rnd(p+2),small=G.N<=32;
  if(!small)m=1+rnd(p);
  let H=[],K=[];for(let i=0;i<m;i++){let k=rnd(n-r+1),A=G.sub(k),B=G.fill(new Set(A),k+r);K.push(A);H.push(B);}
  analyze(G,H,K,r,small,"seeded");
 }
}
// Targeted full-rank kernels with no nuisance, higher codimension and dependent petals.
for(const [p,n,r,reps] of [[2,4,2,200],[2,5,2,250],[2,5,3,150],[2,6,3,80],[3,3,2,150]]){
 const G=space(p,n);for(let t=0;t<reps;t++){let m=3+rnd(5),H=Array.from({length:m},()=>G.sub(r)),K=H.map(()=>new Set([0]));analyze(G,H,K,r,true,"dependent full rank");}
}
// Sharp p+1 petals: shared r-1 dimensions plus all projective lines in a 2-space.
for(let p of [2,3,5])for(let r of [1,2,3]){let G=space(p,r+1),H=[],K=[];let W=new Set([0]);for(let i=0;i<r-1;i++)W=G.extend(W,p**i);
 let a=p**(r-1),b=p**r;for(let j=0;j<p;j++){H.push(G.extend(W,a+j*b));K.push(new Set([0]));}H.push(G.extend(W,b));K.push(new Set([0]));
 let union=new Set(H.flatMap(h=>[...h]));ok(union.size===G.N,"sharp cover");S.sharpFamilies++;if(G.N<=32)analyze(G,H,K,r,true,"sharp");
}
console.log(JSON.stringify({summary:S,first},null,2));
