# Run 513 — Exact statistical likelihood and streaming receivers
Date: 2026-12-28 01:00 UTC. Priority 01A, equation handbook 0.6.
Why: BM should derive the amount of information needed for a statistical Tree rather than arbitrarily choose 2, 3 or 4 bits. Establish when a receipt preserves statistical inference, when future interactions demand more state, and which equations are ordinary statistics. This is a mathematical experiment on fully specified synthetic models, not a fitted physical model.

## Source and contract
Frozen BM V1 canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636, https://branch-mathematics-bm.github.io/branch-mathematics.html; additive source scope BM-REF-001, 006, 015, 016, 036–041. Standard minimal sufficiency: Lester Mackey, Stanford STATS 300A, Lecture 3, 2015, https://web.stanford.edu/~lmackey/stats300a/doc/stats300a-fall15-lecture3.pdf; Will Fithian, Berkeley Stat 210A, sufficiency, https://www.stat.berkeley.edu/~wfithian/courses/stat210a/sufficiency.html. Use common fixed density versions, strictly positive likelihoods, and declared parameter range; no arbitrary zero-likelihood or support-changing model. Classical factorization and likelihood-ratio criterion are established statistics. BM application: use these as receiver and continuation contracts, not a claim to invent statistics. Treat variable-length data as a disjoint union indexed by externally fixed/parameter-independent length, with its sampling scheme declared. An informative stopping or selection mechanism must be modeled; no universal ignorability claimed.

## 1. Projective likelihood
For a finite parameter space with positive prior mass pi(theta), posterior is pi(theta)L_x(theta)/Z_x, Z_x=sum pi L_x. For any strictly positive prior, equality of all posterior masses gives L_x(theta)/L_y(theta)=Z_x/Z_y, independent of theta. Conversely proportional likelihoods give identical posterior under any prior for which both normalizers finite and positive. For positive continuous likelihood versions, equality almost everywhere under a full-support positive density and continuity extends to pointwise equality; arbitrary two-point priors give the same pointwise criterion. Thus the coarsest posterior receipt is the projective likelihood function [L_x], not necessarily L_x. If the receiver must know actual data likelihood or evidence Z, the proportionality multiplier matters. Example under fixed n=2 Bernoulli: observation of exact ordered word 01 has L=p(1-p), observation of the count s=1 has L'=2p(1-p). Same posterior; different evidence. These are two measurement contracts, not two same-model words. A subsequent experiment conditionally independent given theta multiplies the likelihood by its own factor, preserving proportionality. Dependent continuation needs additional boundary or latent-state information. This is an exact receiver equivalence, not a claim that posterior odds determine arbitrary tasks.

## 2. Native sample equations and lawful merge
For any real sample length n, S=sum x_i, Q=sum x_i^2. Merge disjoint ordered chunks by componentwise addition; empty receipt (0,0,0). For n>0 mean mu=S/n, centered M2=sum(x_i-mu)^2=Q-S^2/n. Population descriptive variance M2/n; iid finite second-moment sampling gives E Q=n(sigma^2+mu_pop^2), E S^2=n sigma^2+n^2 mu_pop^2, hence E M2=(n-1)sigma^2. The unbiased sample estimator M2/(n-1) requires n>=2. n=0 mean and both variance outputs undefined; n=1 descriptive variance zero and unbiased estimator undefined. Mere sample arithmetic does not imply independence, stationarity or representativeness.
For n1,n2>0, combined mean mu=(n1 mu1+n2 mu2)/(n1+n2); expand squared deviations about each chunk mean. Cross terms vanish since sum within-chunk deviations zero. M2=M2_1+M2_2+(n1 n2/(n1+n2))(mu1-mu2)^2. Empty chunks act as identities using explicit count, not undefined mean arithmetic. Adding one observation is the special case n2=1. Real arithmetic proof; finite precision stability/overflow not audited.

## 3. Bernoulli receipt and forced bits
IID ordered binary word of length n under p in (0,1), L=p^s(1-p)^(n-s). Log ratio derivative for two data words is Delta s/p - Delta(n-s)/(1-p). Identically zero iff both coefficients zero, by multiplying p(1-p), so (n,s) exactly indexes posterior classes when n can vary, and s alone when n known. Every count 0..n occurs, so fixed length arbitrary fixed-bit exact label requires and admits b=ceil(log2(n+1)). At n=3: 2 bits; n=4: 3 bits; n=8: 4 bits. If 0<=n<=N not externally given, number (N+1)(N+2)/2; encode a triangular enumeration. Count update s'=s+x, n'=n+1. No such finite bound for unbounded histories. These bits are for this receiver, not an inherent bit type of BM. An ordered pattern or a dependent transition law may need more.

## 4. Gaussian model and model changes
IID N(mu,v) with v>0, log L= -n log(2*pi*v)/2 -(Q-2mu S+n mu^2)/(2v). Under all mu,v, constant log ratio requires Delta n=Delta S=0 by varying mu, then Delta Q=0 by varying v. Conversely these equalities give equal likelihood; (n,S,Q) minimal (n is external if fixed). Known v and freely varying mu: parameter-independent Q drops out of log ratio; need (n,S), or S for fixed n. Known mu and varying v: log ratio = -Delta n log(2*pi*v)/2 -Delta R/(2v), where R=sum(x_i-mu)^2. Derivative in v forces Delta n=Delta R=0, so (n,R) minimal. These exact pointwise likelihood proofs rely on unrestricted indicated parameter ranges. Counterexamples: [-1,1] vs [0,0] have same n,S, different Q, so known variance receiver merges them but unknown variance must separate. [1,2] vs [2,1] identical for iid Gaussian but not arbitrary ordered tasks. For a fixed finite alphabet A and length n, reachable (S,Q) classes are D_0={(0,0)}, D_{k+1}= union over a in A of (D_k+(a,a^2)); arbitrary exact fixed-bit width ceil log2 |D_n|. This is a construction/count recurrence derived by last-symbol decomposition, not a universal closed-form bit width. Real-valued unrestricted sample data generally have infinitely many classes, so no finite fixed bits for exact inference.

## 5. Markov ordered branches
Binary first-order chain with independent a=P(1|0), b=P(1|1) in (0,1). Define transition counts c_ij for each adjacent i,j. Conditioned on a declared start, L=(1-a)^c00 a^c01 (1-b)^c10 b^c11. With initial probability h=P(X_0=1) independently variable in (0,1), multiply by h^start (1-h)^(1-start). Log ratio partial derivatives in a,b,h isolate each transition-row exponent pair and initial state: zero everywhere iff all four counts equal and, when h varies, initial states equal. Thus minimal static likelihood receiver for fixed declared start is four counts (with redundant degrees due to conservation); with h varying, also start. Endpoint conservation c01-c10=end-start follows telescoping sum of differences. For fixed start and t transitions, exactly 1+t(t+1)/2 possible count tuples: no flips gives a single tuple; m=1..t flips alternate, their two directed counts forced, both states visited, and t-m loop transitions can be assigned in any split to the states, giving t-m+1 tuples. Each split realizable by placing all loops at a visit to that state. This proves exact count, not induction from observed class sizes. Variable initial h doubles classes because start is distinguishable. For 3 observations (t=2), fixed start has 4 classes/2 bits; 5 observations (t=4) has 11 classes/4 bits, whereas iid five symbols has 6 classes/3 bits. The known start is fixed external context for first comparison.
For independent nonempty chunks A,B, concatenate counts c^A+c^B+e_(end A,start B), new start=start A and end=end B. With empty chunk identity and known start/end retained, this is associative because all internal and cross-boundary edges appear once. End known from start and counts. If conditioned on a known start but that label is lost during future continuation or cross-chunk graft, the likelihood receipt alone may not suffice: one-symbol words 0 and 1 with respective conditioned starts both have likelihood 1, but the next observed 1 has probability a vs b. This shows static minimality is not autonomous continuation minimality. Example words 0011 and 0101: both start 0, n=4, two ones, yet c00/c01/c10/c11=(1,1,0,1) vs (0,2,1,0); ratio ((1-a)b)/(a(1-b)) not constant. Do not replace Markov counts with an iid histogram. Arbitrary higher-order, changing law or partially observed models require different contracts.

## 6. Verification and limits
The replay enumerates all binary words of length 0–10; independent literal rational probabilities tested against receipt powers at p,a,b,h in {1/2,1/3,2/3}; projective class checks compare exact rational signatures in both directions. These grid tests are corroboration, while the derivative proof applies on full open parameter ranges. Exact independent loop/endpoint calculation and all split-point concatenations. HistConflicts counts words differing from the first representative within (start, number of ones) at the same length, not pairwise conflicts. Exhaust all 19,531 words over {-2,-1,0,1,2}, lengths 0–6; direct residual polynomial at five means checked vs receipt; compare exact coefficients / sufficient classes for known mean/variance, not floating log equality. Every split tested against native centered second moment via rational cross term; reachable sum/squares states checked against separate recurrence DP. 4,096 strictly positive integer likelihood pairs, three priors; exact posterior cross products. In a Gaussian test n is a separately observed external-length index, not a random stopping policy. Raw replay includes each input, exact likelihood or residual output, variance status and witness. Two full executions byte-identical. No observational validation, no inference of a new physical law, no universal speed claim. Standard statistical results distinguished from BM structural receiver construction and exact finite-width count.

## Program
Run node replay.js or node replay.js --full. Input fixtures embedded. Full output 4067887 ASCII bytes including newline; 25674 rows. Compact result below.

```js
// Run 513. Node.js; --full emits every fixture record.
const full=process.argv.includes("--full"), rows=[], count={binary:0,likelihood:0,markov:0,markovMerge:0,gaussian:0,gaussianCoeff:0,varianceMerge:0,dp:0,posterior:0};
function ok(b,msg){if(!b)throw Error(msg)}
function emit(x){if(full)rows.push(x)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function pow(a,b){return BigInt(a)**BigInt(b)}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);let g=gcd(n,d);return [n/g,d/g]}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function eq(a,b){return a[0]*b[1]===a[1]*b[0]}
function str(a){return a.map(String).join("/")}
const grid=[[1,2],[1,3],[2,3]], P=(i,p)=>rat(i?p[0]:p[1]-p[0],p[1]);
function signature(v){return v.map(x=>str(rat(x[0]*v[0][1],x[1]*v[0][0]))).join(",")}
function register(a,b,k,s){if(a.has(k))ok(a.get(k)===s,"class -> signature");else a.set(k,s);if(b.has(s))ok(b.get(s)===k,"signature -> class");else b.set(s,k)}
function* words(alphabet,n){if(n===0){yield [];return}for(const w of words(alphabet,n-1))for(const x of alphabet)yield [...w,x]}
function chain(w){if(!w.length)return null;let c=[0,0,0,0];for(let i=1;i<w.length;i++)c[2*w[i-1]+w[i]]++;return [w[0],w.at(-1),...c]}
function join(a,b){if(!a)return b;if(!b)return a;let c=a.slice(2).map((x,i)=>x+b[i+2]);c[2*a[1]+b[0]]++;return [a[0],b[1],...c]}
function literalMark(w,p,q,h){let l=P(w[0],h);for(let i=1;i<w.length;i++)l=mul(l,P(w[i],w[i-1]?q:p));return l}
function countMark(k,p,q,h){let l=P(k[0],h);for(let i=0;i<4;i++){let a=P(i%2,i>=2?q:p);l=mul(l,rat(a[0]**BigInt(k[i+2]),a[1]**BigInt(k[i+2])))}return l}
let bernF=new Map(),bernB=new Map(),markF=new Map(),markB=new Map(),classes=[],histConflicts=0;
for(let n=0;n<=10;n++){
 let fixed=[new Set(),new Set()], marks=new Map(), hist=new Map();
 for(const w of words([0,1],n)){
  let s=w.reduce((a,b)=>a+b,0), v=grid.map(p=>w.reduce((a,x)=>mul(a,P(x,p)),rat(1)));
  for(let i=0;i<grid.length;i++){let [a,b]=grid[i];ok(eq(v[i],rat(pow(a,s)*pow(b-a,n-s),pow(b,n))),"iid");count.likelihood++}
  register(bernF,bernB,[n,s].join(),signature(v));count.binary++;
  if(!n){emit({type:"binary",w,bern:[n,s],likelihood:v.map(str)});continue}
  let k=chain(w);ok(k[3]-k[4]===k[1]-k[0],"endpoint");
  let ml=[];for(const p of grid)for(const q of grid)for(const h of grid){let a=literalMark(w,p,q,h),b=countMark(k,p,q,h);ok(eq(a,b),"mark likelihood");ml.push(a);count.markov++}
  let sig=signature(ml), key=[k[0],...k.slice(2)].join();
  register(markF,markB,key,sig); fixed[k[0]].add(k.slice(2).join());marks.set(key,sig);
  let hk=[w[0],s].join();if(!hist.has(hk))hist.set(hk,key);else if(hist.get(hk)!==key)histConflicts++;
  for(let i=0;i<=n;i++){ok(JSON.stringify(join(chain(w.slice(0,i)),chain(w.slice(i))))===JSON.stringify(k),"merge chain");count.markovMerge++}
  emit({type:"binary",w,bern:[n,s],likelihood:v.map(str),mark:k,markLikelihood:ml.map(str)});
 }
 if(n){let want=1+(n-1)*n/2;ok(fixed.every(x=>x.size===want)&&marks.size===2*want,"sharp mark class count");classes.push([n,n+1,want,2*want])}
}
ok(bernF.size===66,"variable iid width");
function stats(w){return [w.length,w.reduce((s,x)=>s+x,0),w.reduce((s,x)=>s+x*x,0)]}
function m2(k){let [n,s,q]=k;return n?rat(n*q-s*s,n):rat(0)}
function mergedM2(a,b){let [n,s]=a,[m,t]=b;if(!n)return m2(b);if(!m)return m2(a);return add(add(m2(a),m2(b)),rat((m*s-n*t)**2,n*m*(n+m)))}
function residual(w,mu){return w.reduce((s,x)=>s+(x-mu)**2,0)}
let gF=new Map(),gB=new Map(),gKnownF=new Map(),gKnownB=new Map(),gMeanF=new Map(),gMeanB=new Map(),discrete=[];
let dp=new Set(["0,0"]);
for(let n=0;n<=6;n++){
 let states=new Set();
 for(const w of words([-2,-1,0,1,2],n)){
  let k=stats(w), [N,S,Q]=k;states.add([S,Q].join());count.gaussian++;
  let rr=[-2,-1,0,1,2].map(mu=>residual(w,mu));
  for(let i=0;i<5;i++){let mu=i-2;ok(rr[i]===Q-2*mu*S+N*mu*mu,"gaussian curve");count.gaussianCoeff++}
  // Known variance: remove parameter-independent Q; unknown variance: retain polynomial + n.
  register(gF,gB,k.join(),[N,...rr].join());
  register(gKnownF,gKnownB,[N,S].join(),rr.map(x=>x-rr[2]).join());
  register(gMeanF,gMeanB,[N,residual(w,1)].join(),[N,rr[3]].join());
  for(let i=0;i<=n;i++){let a=stats(w.slice(0,i)),b=stats(w.slice(i));let sum=a.map((x,j)=>x+b[j]);ok(sum.join()===k.join()&&eq(mergedM2(a,b),m2(k)),"variance merge");count.varianceMerge++}
  emit({type:"gaussian",w,receipt:k,residuals:rr,M2:str(m2(k)),populationVariance:n?str(mul(m2(k),rat(1,n))):null,unbiasedVariance:n>1?str(mul(m2(k),rat(1,n-1))):null});
 }
 ok(dp.size===states.size&&[...states].every(x=>dp.has(x)),"dp count");count.dp+=states.size;discrete.push([n,states.size,Math.ceil(Math.log2(states.size))]);
 let next=new Set();for(const k of dp){let [s,q]=k.split(",").map(Number);for(let x=-2;x<=2;x++)next.add([s+x,q+x*x].join())}dp=next;
}
let proportional=0,non=0;
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)for(let d=1;d<=4;d++)for(let e=1;e<=4;e++)for(let f=1;f<=4;f++){
 let x=[a,b,c],y=[d,e,f], same=a*e===b*d&&a*f===c*d, all=true;
 for(let prior of [[1,1,1],[1,2,3],[3,1,2]]){let u=x.map((v,i)=>v*prior[i]),v=y.map((v,i)=>v*prior[i]),U=u.reduce((p,q)=>p+q),V=v.reduce((p,q)=>p+q);let equal=u.every((z,i)=>z*V===v[i]*U);ok(equal===same,"posterior");all&&=equal;count.posterior++}
 if(all)proportional++;else non++;emit({type:"posterior",x,y,proportional:same});
}
console.log(JSON.stringify({run:513,count,classes,variableBernoulliClasses:bernF.size,markovClassesAllLengths:markF.size,histConflicts,gaussianClasses:gF.size,knownVarianceClasses:gKnownF.size,knownMeanClasses:gMeanF.size,discrete,proportional,non,...(full?{rows}:{})}));
```

```json
{"run":513,"count":{"binary":2047,"likelihood":6141,"markov":55242,"markovMerge":20480,"gaussian":19531,"gaussianCoeff":97655,"varianceMerge":131836,"dp":371,"posterior":12288},"classes":[[1,2,1,2],[2,3,2,4],[3,4,4,8],[4,5,7,14],[5,6,11,22],[6,7,16,32],[7,8,22,44],[8,9,29,58],[9,10,37,74],[10,11,46,92]],"variableBernoulliClasses":66,"markovClassesAllLengths":350,"histConflicts":1852,"gaussianClasses":371,"knownVarianceClasses":91,"knownMeanClasses":148,"discrete":[[0,1,0],[1,5,3],[2,15,4],[3,34,6],[4,63,6],[5,102,7],[6,151,8]],"proportional":88,"non":4008}
```
