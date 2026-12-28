# Run 507 — All-coupling block heat-bath gap and general product-holonomy chain
Date: 2026-12-27 22:30 UTC. Priorities 01, 03, 04, 05, 06. Finite regulated SU(2) square, static probability measure, rate-one resampling; separate mathematical n-link extension.

## Why
Runs 496 and 499 established the exact pair conditional heat-bath gap and two full-square estimates. Both interaction-driven lower certificates cease being positive as coupling increases, leaving a very small density comparison. Test whether conditional block updates and the exact independence of every proper marginal instead yield a full-gap estimate positive at every finite coupling and comparable in scale to the known upper bound. Compare against exact all-mode finite abelian chains; no lattice or continuum inference.

## Native scope
On four unit SU(2) links U=g1g2g3g4, the actual regulated ground function f solves the radial equation -4 Delta f-beta cos(theta) f=E(beta) f. Let mu=w(U) times product Haar, w=f^2/normalization. Run 496 proved the maximal pair conditional correlation rho=b1=-E'(beta), strictly increasing from 0 towards 1 for beta>0, using the whole harmonic spectrum and monotonicity of w. For each link i, let P_i be expectation conditioned on all other coordinates, Q_i=I-P_i. For a block A, Q_A=I-E[.|complement A]. All are orthogonal projections on L2(mu). L=sum Q_i is the nonnegative heat-bath generator (rate one per coordinate), gap defined on the mean-zero subspace. No identification with the Schrödinger or physical diffusion Hamiltonian gap. Integrating any missing coordinate leaves exactly independent Haar on a proper subset, also after conditioning on a fixed rest and absorbing those fixed group factors into adjacent variable factors by Haar-preserving translation. Pair gap exactly 1-rho, hence Q_i+Q_j >= (1-rho) Q_{ij} on the full space by integrating the conditional pair inequality. All prior statements and exact arithmetic are from Runs 496/499, available in https://branch-mathematics-bm.github.io/research/receiver-replays-2026-12-27/. Standard block-dynamics Dirichlet comparison, not a novel general technique, is discussed in Caputo and Martinelli, https://www.math.uni-bielefeld.de/~trutnau/martinelli2.pdf (section 4.4).

## Exact pair-block spectral gap
On mean zero, for every pair S retained by the projection E[.|S], decompose its product Haar L2 into the two singleton centered subspaces H_i,H_j and the separately centered pair subspace H_{ij}. Their orthogonal projections sum to E[.|S]. Pairwise distinct singleton subspaces are orthogonal. All pair spaces are orthogonal to every singleton (the union of the supports contains at most 3 coordinates, and separate centering in a variable unique to one factor applies). Two distinct pair spaces with one shared coordinate are likewise orthogonal because their union is proper. Only complementarily disjoint pairs may correlate.

Consequently the sum of six retained-pair projections on mean zero is 3 times the orthogonal projection onto the direct sum of singleton spaces plus the sum of six pair-space projections. The pair spaces form three mutually orthogonal blocks, each consisting of two complementary pair spaces; the sum of the two orthogonal projections in each such block has norm at most 2, whether or not they overlap. This bound follows directly from P<=I for each projection on the block. The singleton term has norm exactly 3 (attained on every nonconstant centered singleton function). The complete sum has norm exactly 3. Thus sum over the six block generators Q_{ij} has gap 6-3=3. Summing the six local pair inequalities yields 3L >= (1-rho) sum Q_{ij}, so
  lambda_full >= 1-rho.
No weak-coupling restriction. At rho=0 independent coordinates give equality.

## General n-link chain (same w, not a distinct n-link physical Hamiltonian)
In fact take any compact group with Haar law and positive bounded probability density w of the ordered product of n coordinates, with arbitrary centrality for the lower bound. Define rho as the norm on centered functions of the pair cross-conditional operator under w(xy); translations of fixed factors into neighboring variables preserve Haar, so rho is invariant across conditional pairs, and every proper marginal is Haar product. For n=2 the two-projection argument gives precise gap 1-rho. For n>=3, condition on one coordinate j and apply the induction hypothesis to the remaining n-1 (after translating one factor). This gives
  sum_{i!=j} Q_i >= (1-rho)(I-E[.|g_j]).
Sum over j: the left is (n-1)L, while the right is (1-rho) times a block generator of gap exactly n-1. Indeed the n singleton centered projections on mean zero are mutually orthogonal by their pairwise Haar marginals, and their sum is an orthogonal projection with norm 1. Thus lambda_n>=1-rho for every finite n>=2. This argument requires the stated product structure at every conditional level; it does not apply by default to interacting plaquettes or arbitrary pair correlations. For strictly positive w with positive minimum m, split density into uniform weight m and residual probability; rho<=1-m<1. Since max w>=1, 1-rho>=m>=min w/max w, so the new bound dominates the earlier density comparison (as well as 1-3rho on the square). No dimension-uniform strong-coupling bound for a changing density is inferred.

For central w with maximizing real character coefficient b of modulus rho (as for the SU(2) w), take a centered nontrivial real component v of a matrix coefficient of g1, and h of the complementary inverse product. P1 v=b h, P1 h=h, and for i>1, P_i v=v and P_i h=b v, by Haar integration. These are independent when |b|<1. On coefficients (v,h), L is [[1,-(n-1)b],[-b,n-1]]. Its lesser eigenvalue furnishes
  lambda_n <= n/2 - sqrt((n-2)^2/4+(n-1)rho^2).
For n=4 this is 2-sqrt(1+3rho^2). Dividing by 1-rho and rationalizing gives 2(n-1)(1+rho)/(n+sqrt((n-2)^2+4(n-1)rho^2)); this tends to 2(n-1)/n as rho→1. At n=4, the full gap is within a factor 3/2 of the exact pair gap in the strong-coupling limit (and at every rho∈[0,1) the ratio of these bounds is at most 3/2, by elementary squaring). The actual finite-square gap tends to zero, not a physical mass-gap claim.

## Combining the precise weak and strong bounds
Run 499 lower 4-lambda_max(B(r)) with B=[[3,0,sqrt(3)r],[0,2+2r,sqrt(12)r],[sqrt(3)r,sqrt(12)r,1+3r]]. Its comparison with 1-r is exact: (3+r)I-B has first two positive leading pivots for 0<r<1; determinant r(2-7r-7r^2). Thus subset certificate is stronger for 0<r<(sqrt(105)-7)/14, equal at crossover (and r=0), weaker above. Monotone rho(beta) makes the threshold unique. The combined lower is max{1-rho,4-lambda_max(B)}, including prior quadratic weak asymptotic and the new positive all-coupling floor. Certification locates beta in (5.97514673,5.97514674). Example beta=3 previous subset lower .96853496 still strongest; beta=10 improves from .18226613 to .64979537 (upper .83041467); beta=100 from 2.7996e-9 to .21237435 (upper .30853245). The upper is not asserted exact for the nonabelian system.

## Independent exact n-link finite abelian baseline
For a finite abelian group, expand by product characters. Inner products vanish unless labels differ by a simultaneous common shift, so split into shift orbits. Apart from constant orbit, shifts having some zero labels span the ranges of the P_i on each orbit. Their multiplicities d_j (number of zero labels) partition n with each d_j<=n-1. Nonzero eigenvalues of sum P_i are those of Gram matrix with diagonal d_j and offdiagonal sqrt(d_j d_l)*b_(label difference). Absolute-value comparison yields largest root at most the Perron root of (1-rho)diag(d)+rho sqrt(d)sqrt(d)^T. If rho>0 and x>(1-rho)(n-1), compare secular sums rho sum_j d_j/[x-(1-rho)d_j]. The function of d_j is increasing and convex on [0,n-1]; the partition (n-1,1) majorizes all permissible partitions (pad with zero). That choice attains top x=(n+sqrt((n-2)^2+4(n-1)rho^2))/2. For rho=0 direct diagonals suffice. Choosing the orbit with one nontrivial character attaining rho and n-1 trivial labels attains x (complex phases do not change this two-dimensional singular value). All-equal orbit has no nonconstant positive eigenvalue of sum P_i. Thus the upper is exact for this entire finite abelian comparison. This is not an exact nonabelian gap proof.

## Reproducible verification
The original exact rational Schur tail energy and character coefficient enclosure from Runs 496/499 is reused verbatim with exact outward arithmetic, positive endpoints and geometric tail; 18 distinct beta values plus 28 crossover bisections, 7,928 Sturm inertia evaluations. Test 999 rational crossover cases with both reduced 3x3 and independent full 14x14 exact LDL. 2,331 partition PSD matrices for n<=12. For 175 positive cyclic density contracts with 2<=n<=7, q=2..8, 97,910 nonconstant orbits: exact positive-definite upper-bracket comparisons and numeric eigenvalue attainment. Separate all-state coordinate oracle uses exact integer density weights from rational cyclic cosines (q2,3,4,6), 90 contracts, n2..6, exhaustive proper marginals, exact conditional averages by bucket sum, 5,880 idempotence, 7,650 orthogonality, 540 block variance, 1,830 conditional induction, 3,450 pair inequality and 540 global Rayleigh tests; 90 sharp singleton block witnesses and 90 direct top-eigenfunction residuals (numeric, not an interval proof), 90 exact trace checks. All passed. No data acquisition; the fully reproduced program contains the input generation, rational coefficients and every tested orbit result. Full 383 records, 8,887,084 bytes including compact header and newline; raw payload 8,883,274 bytes, two complete executions byte-identical. The apparent "vacuum" counts in the reused helper are supplementary; compact stats separates actual couplings from crossover calls. No claim of new continuum theory or exact nonabelian spectrum.

## Program
```js
// Run 507: block comparison, reusing exact vacuum arithmetic from Runs 496 and 499.
const full=process.argv.includes('--full'),rows=[],out={exact_count_calls:0,couplings:0,character_intervals:0,strict_max_n1:0,uniform_zero:0,tail_checks:0,quadrature_checks:0,position_nodes:0,positive_pair_bound:0,positive_global_pair_bound:0,positive_global_density_bound:0,global_upper_checks:0,global_pair_beats_density:0,curvature_failed_pair_positive:0,finite_cycle_checks:0,finite_cycle_nodes:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const one=q(1),zero=q(0),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]),d=n=>q(4*n*(n+2)),D=1000000000000n;
function tail(N,L,E,t){let M=N+L,dm=sub(d(M),E),lo=div(one,dm),hi=div(one,sub(dm,t)),tt=sq(t);for(let n=M-1;n>=N;n--){let dn=sub(d(n),E),a=sub(dn,mul(tt,lo)),b=sub(dn,mul(tt,hi));ck(b[0]>0n,'positive tail denominator');lo=div(one,a);hi=div(one,b)}ck(cmp(lo,hi)<=0n,'tail order');return [lo,hi]}
function sturm(N,E,t,c=zero){out.exact_count_calls++;if(!t[0]){let k=0;for(let j=0;j<N;j++)if(sub(sub(d(j),E),j===N-1?c:zero)[0]<0n)k++;return k}let B=E[1]*t[1]/gcd(E[1],t[1]),off=t[0]*(B/t[1]),ee=E[0]*(B/E[1]),p0=0n,p1=1n,last=1,changes=0;for(let n=0;n<N;n++){let a=BigInt(4*n*(n+2))*B-ee,p;if(n===N-1)p=(a*c[1]-B*c[0])*p1-off*off*c[1]*p0;else p=a*p1-off*off*p0;if(p!==0n){let s=p>0n?1:-1;if(s!==last)changes++;last=s}p0=p1;p1=p}return changes}

function Nfor(b){let N=2;while(cmp(sub(d(N),b),q(33))<=0n)N++;return N}
function countAt(b,E){let N=Nfor(b),t=div(b,q(2)),tt=sq(t),[lo,hi]=tail(N,16,E,t);return [sturm(N,E,t,mul(tt,lo)),sturm(N,E,t,mul(tt,hi))]}
function bis(lo,hi,p){while(hi-lo>1n){let m=(lo+hi)>>1n;if(p(q(m,D)))lo=m;else hi=m}return[lo,hi]}
function bracket(b){let low=-(b[0]*D/b[1]+D*2n),high=1n;let a=bis(low,high,E=>countAt(b,E)[1]===0),z=bis(low,high,E=>countAt(b,E)[0]===0);return[q(a[0],D),q(z[1],D)]}
const enc=a=>a.map(F),Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[neg(a[1]),neg(a[0])],Imulpos=(a,b)=>[mul(a[0],b[0]),mul(a[1],b[1])];
function idiv(a,b){ck(b[0][0]>0n,'positive divisor');let v=[div(a[0],b[0]),div(a[0],b[1]),div(a[1],b[0]),div(a[1],b[1])];v.sort((x,y)=>cmp(x,y)<0n?-1:cmp(x,y)>0n?1:0);return[v[0],v[3]]}
function coeffs(b,E,M){let t=div(b,q(2)),tt=sq(t),J=M+12,arr=[];
 let a=div(one,sub(d(J),E[0])),z=div(one,sub(sub(d(J),E[1]),t));
 for(let n=J-1;n>=1;n--){let low=sub(sub(d(n),E[0]),mul(tt,a)),high=sub(sub(d(n),E[1]),mul(tt,z));if(high[0]<=0n)return null;a=div(one,low);z=div(one,high);if(n<=M)arr[n]=[mul(t,a),mul(t,z)]}
 let c=[[one,one]];for(let n=1;n<=M;n++)c[n]=Imulpos(c[n-1],arr[n]);let r=div(t,sub(sub(d(M+1),E[1]),t));if(cmp(mul(q(2),r),one)>=0n)return null;return{c,r}}

const P=10n**24n;
function floor(a){let v=a[0]*P/a[1];if(a[0]<0n&&a[0]*P%a[1])v--;return q(v,P)}
function ceil(a){return neg(floor(neg(a)))}
const round=a=>[floor(a[0]),ceil(a[1])],R=a=>round(a),mn=(a,b)=>cmp(a,b)<=0n?a:b,mx=(a,b)=>cmp(a,b)>=0n?a:b;
function intervalCoeffs(b,E,M){let t=div(b,q(2)),tt=sq(t),J=M+16,arr=[],a=div(one,sub(d(J),E[0])),z=div(one,sub(sub(d(J),E[1]),t));for(let n=J-1;n>=1;n--){let lo=sub(sub(d(n),E[0]),mul(tt,a)),hi=sub(sub(d(n),E[1]),mul(tt,z));ck(hi[0]>0n,'tail positivity');[a,z]=R([div(one,lo),div(one,hi)]);if(n<=M)arr[n]=R([mul(t,a),mul(t,z)])}
let c=[[one,one]];for(let n=1;n<=M;n++)c[n]=R(Imulpos(c[n-1],arr[n]));let r=div(t,sub(sub(d(M+1),E[1]),t));ck(cmp(r,one)<0n,'geometric tail');return{c,r}}
const tally={vacuum:0,rhoThreshold:0,gram14:0,gramPD:0,pairImproved:0,globalImproved:0,positiveSubset:0,weakQuadratic:0,abelian:0,orbits:0,orbitPSD:0,fullTraceChecks:0,directSteps:0,partitionChecks:0};
function vacuum(b){let E=bracket(b),M=22,{c,r}=intervalCoeffs(b,E,M),S=c.reduce((s,v)=>Iadd(s,v),[zero,zero]),Z=c.reduce((s,v)=>Iadd(s,Imulpos(v,v)),[zero,zero]),T=div(mul(c[M][1],r),sub(one,r)),T2=div(mul(sq(c[M][1]),sq(r)),sub(one,sq(r)));Z[1]=add(Z[1],T2);let miss=mul(T,add(mul(q(2),S[1]),T)),A=[zero,zero];for(let j=0;j<M;j++)A=Iadd(A,Imulpos([q(2),q(2)],Imulpos(c[j],c[j+1])));
let rho=R([div(A[0],mul(q(2),Z[1])),div(add(A[1],miss),mul(q(2),Z[0]))]);let Vp=[zero,zero],Vm=[zero,zero];for(let j=0;j<=M;j++){let a=Imulpos(c[j],[q(j+1),q(j+1)]);Vp=Iadd(Vp,a);Vm=Iadd(Vm,j%2?Ineg(a):a)}
let Vtail=mul(c[M][1],add(div(mul(q(M+1),r),sub(one,r)),div(r,sq(sub(one,r)))));Vp[1]=add(Vp[1],Vtail);Vm=Iadd(Vm,[neg(Vtail),Vtail]);ck(Vm[0][0]>0n,'positive antipode');let density=floor(sq(div(Vm[0],Vp[1])));tally.vacuum++;return{E,rho,density,c,r,T,T2,miss,Vp,Vm,Vtail}}
function pd3(x,r){let a=sub(x,q(3)),b=sub(x,add(q(2),mul(q(2),r))),c=sub(x,add(one,mul(q(3),r))),r2=sq(r);
return a[0]>0n&&b[0]>0n&&sub(sub(mul(mul(a,b),c),mul(q(3),mul(r2,b))),mul(q(12),mul(r2,a)))[0]>0n}
const pop=i=>i.toString(2).split('1').length-1, sizes=Array.from({length:14},(_,i)=>4-pop(i+1));
function pdExact(A){let B=A.map(a=>a.slice());for(let k=0;k<B.length;k++){if(B[k][k][0]<=0n)return false;let v=B[k][k];for(let i=k+1;i<B.length;i++)for(let j=i;j<B.length;j++){B[i][j]=sub(B[i][j],div(mul(B[k][i],B[k][j]),v));B[j][i]=B[i][j]}}return true}
function pd14(x,r){tally.gram14++;let A=sizes.map((a,i)=>sizes.map((b,j)=>i===j?mul(q(a),sub(x,q(a))):((i+1)|(j+1))===15?neg(mul(q(a*b),r)):zero));return pdExact(A)}
function gramBracket(r){if(!r[0])return[q(3),q(3)];let lo=3n*D,hi=8n*D;ck(pd3(q(hi,D),r),'upper bracket');while(hi-lo>1n){let m=(lo+hi)/2n;if(pd3(q(m,D),r))hi=m;else lo=m}return[q(lo,D),q(hi,D)]}

const stats={vacuum:0,stronger:0,positive:0,ratio:0,partition:0,cyclic:0,orbits:0,orbitPSD:0,coordinate:0,properMarginal:0,idempotence:0,orthogonality:0,blockVariance:0,induction:0,pairComparison:0,rayleigh:0,witness:0,trace:0,sharpBlock:0,crossover:0,crossoverPD:0};
let head=[];
for(let b of [q(0),q(1,1000),q(3,16),q(1),q(2),q(3),q(4),q(6),q(8),q(9),q(10),q(11),q(23,2),q(12),q(20),q(30),q(50),q(100)]){
let v=vacuum(b),{rho,density}=v,g=gramBracket(rho[1]),subset=sub(q(4),g[1]),prior=mx(density,mx(sub(one,mul(q(3),rho[1])),subset)),block=sub(one,rho[1]),best=mx(prior,block);
ck(block[0]>0n&&cmp(block,density)>=0n,'positive block dominates density');stats.positive++;if(cmp(block,prior)>0n)stats.stronger++;
// Upper bound as radical in exact rho lower endpoint; check best <= upper by squaring.
ck(cmp(sq(sub(q(2),best)),add(one,mul(q(3),sq(rho[0]))))>=0n,'cert upper');
let rr=num(rho[0]),upper=(3*(1-rr)*(1+rr))/(2+Math.sqrt(1+3*rr*rr)),ratio=3*(1+rr)/(2+Math.sqrt(1+3*rr*rr));ck(ratio>=1-1e-12&&ratio<=1.5+1e-12,'ratio');stats.ratio++;
let rec={type:'vacuum',beta:F(b),energy:enc(v.E),rho:enc(rho),c:v.c.map(enc),tail:F(v.r),T:F(v.T),T2:F(v.T2),miss:F(v.miss),Vp:enc(v.Vp),Vm:enc(v.Vm),endpointTail:F(v.Vtail),density:F(density),subset:F(subset),block:F(block),best:F(best),upperRadicand:F(add(one,mul(q(3),sq(rho[0])))),upper,ratio};
rows.push(rec);head.push({beta:num(b),rho:rho.map(num),prior:num(prior),block:num(block),best:num(best),upper,ratio});stats.vacuum++;
}
// Exact crossover between subset and block certificates: det((3+r)I-B)=r(2-7r-7r^2).
function cross(r){return sub(sub(q(2),mul(q(7),r)),mul(q(7),sq(r)))}
for(let i=1;i<1000;i++){let r=q(i,1000),x=add(q(3),r),sign=cross(r)[0]>0n;ck(pd3(x,r)===sign&&pd14(x,r)===sign,'analytic crossover determinant');stats.crossoverPD++}
let bl=4n*100000000n,bh=6n*100000000n,bd=100000000n,crossRows=[];
while(bh-bl>1n){let bm=(bl+bh)/2n,b=q(bm,bd),v=vacuum(b),r=v.rho,sign=cross(r[1])[0]>0n?1:cross(r[0])[0]<0n?-1:0;ck(sign!==0,'crossover sign resolved');if(sign>0)bl=bm;else bh=bm;stats.crossover++;crossRows.push({beta:F(b),rho:enc(r),sign,E:enc(v.E),c:v.c.map(enc),r:F(v.r),T:F(v.T),T2:F(v.T2),miss:F(v.miss)})}
const crossover=[F(q(bl,bd)),F(q(bh,bd))];rows.push({type:'crossover',crossover,records:crossRows});
// exact finite abelian general n radical upper: lambda_max=sum P_i = (n+sqrt((n-2)^2+4(n-1)r^2))/2.
function radical(n,r){return add(q((n-2)**2),mul(q(4*(n-1)),sq(r)))}
function topBracket(n,r){let lo=BigInt(n-1)*D,hi=BigInt(n)*D+1n,t=radical(n,r);while(hi-lo>1n){let m=(lo+hi)/2n;if(cmp(sq(sub(mul(q(2),q(m,D)),q(n))),t)>0n)hi=m;else lo=m}return q(hi,D)}
function partitions(n,max=n,p=[]){if(n===0)return[p];let res=[];for(let j=Math.min(n,max);j>=1;j--)res.push(...partitions(n-j,j,p.concat(j)));return res}
for(let n=2;n<=12;n++)for(let k of [0,1,10,25,50,75,90,99,999]){
let r=q(k,k===999?1000:100),x=topBracket(n,r),part=partitions(n,n-1);for(let d0 of part){let A=d0.map((a,i)=>d0.map((b,j)=>i===j?mul(q(a),sub(x,q(a))):neg(mul(q(a*b),r))));ck(pdExact(A),'partition PSD');stats.partition++}
rows.push({type:'partition',n,r:F(r),upperTop:F(x),parts:part});
}
const mod=(x,n)=>(x%n+n)%n;
function jacobi(A){A=A.map(r=>r.slice());let n=A.length;if(n===1)return [A[0][0]];for(let it=0;it<100*n*n;it++){let p=0,k=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>m){m=Math.abs(A[i][j]);p=i;k=j}if(m<1e-13)break;let t=.5*Math.atan2(2*A[p][k],A[k][k]-A[p][p]),c=Math.cos(t),s=Math.sin(t),a=A[p][p],d=A[k][k],b=A[p][k];for(let j=0;j<n;j++)if(j!==p&&j!==k){let u=A[p][j],v=A[k][j];A[p][j]=A[j][p]=c*u-s*v;A[k][j]=A[j][k]=s*u+c*v}A[p][p]=c*c*a-2*c*s*b+s*s*d;A[k][k]=s*s*a+2*c*s*b+c*c*d;A[p][k]=A[k][p]=0}return A.map((r,i)=>r[i]).sort((a,b)=>a-b)}

function models(N,m){return Array.from({length:N},(_,j)=>j===0?one:m===0?zero:m===1?q(1,10):m===2?q(4,5):m===3?(j===1||j===N-1?q(2,5):zero):q((Math.min(j,N-j)%2?1:-1)*(1+Math.min(j,N-j)),10*N))}
for(let N of [2,3,4,5,6,7,8])for(let m=0;m<5;m++)for(let n=2;n<=7;n++){
if(N**(n-1)>5000)continue;
let b=models(N,m),bn=b.map(num),rho=b.slice(1).reduce((a,v)=>mx(a,q(abs(v[0]),v[1])),zero),r=num(rho),w=Array.from({length:N},(_,x)=>bn.reduce((s,v,k)=>s+v*Math.cos(2*Math.PI*x*k/N),0));ck(Math.min(...w)>0,'positive density');
let x=topBracket(n,rho),target=(n+Math.sqrt((n-2)**2+4*(n-1)*r*r))/2,largest=0,tr=[n,n*n],blocks=[];
for(let k=1;k<N**(n-1);k++){let z=[0,...Array.from({length:n-1},(_,i)=>Math.floor(k/N**i)%N)],vals=[...new Set(z)],d0=vals.map(v=>z.filter(t=>t===v).length);
let A=vals.map((v,i)=>vals.map((u,j)=>i===j?mul(q(d0[i]),sub(x,q(d0[i]))):neg(mul(q(d0[i]*d0[j]),b[mod(u-v,N)]))));ck(pdExact(A),'orbit PSD');stats.orbitPSD++;
let G=vals.map((v,i)=>vals.map((u,j)=>Math.sqrt(d0[i]*d0[j])*bn[mod(u-v,N)])),ev=jacobi(G);largest=Math.max(largest,ev.at(-1));tr[0]+=ev.reduce((s,v)=>s+v,0);tr[1]+=ev.reduce((s,v)=>s+v*v,0);stats.orbits++;blocks.push({z,d:d0,ev});
}
ck(Math.abs(largest-target)<1e-10,'exact abelian eigenvalue');stats.cyclic++;rows.push({type:'cyclic',N,n,m,b:b.map(F),rho:F(rho),w,target,largest,tr,blocks});
}
// Direct coordinate-space oracle using integer weights, no characters for marginal/projection/variance identities.
// N=2,3,4,6 have rational cosines for symmetric Fourier coefficients. Use exact integer reference weights from DFT.
function cosineRat(N,k){k=mod(k,N);const tables={2:[2,-2],3:[2,-1,-1],4:[2,0,-2,0],6:[2,1,-1,-2,-1,1]};return q(tables[N][k],2)}
function direct(N,n,m){
let b=models(N,m),rho=b.slice(1).reduce((a,v)=>mx(a,q(abs(v[0]),v[1])),zero),r=num(rho);
let w0=Array.from({length:N},(_,x)=>b.reduce((s,v,k)=>add(s,mul(v,cosineRat(N,k*x))),zero)),den=w0.reduce((a,v)=>a*v[1]/gcd(a,v[1]),1n),w=w0.map(v=>v[0]*(den/v[1]));ck(w.every(v=>v>0n),'integer positive weights');
let V=N**n,D0=BigInt(V)*den,all=(1<<n)-1,maskList=Array.from({length:all},(_,i)=>i),xs=Array.from({length:V},(_,p)=>Array.from({length:n},(_,j)=>Math.floor(p/N**j)%N)),ws=xs.map(a=>w[mod(a.reduce((s,v)=>s+v,0),N)]);
let groups=maskList.map(S=>xs.map(a=>a.reduce((s,v,i)=>s+((S>>i)&1?v*N**i:0),0))),counts=maskList.map(S=>BigInt(N**pop(S)));
function buckets(S,f=null){let v=new Map(),g=groups[S];for(let p=0;p<V;p++)v.set(g[p],(v.get(g[p])||0n)+ws[p]*(f?f[p]:1n));return v}
for(let S of maskList){let a=buckets(S);ck(a.size===Number(counts[S])&&[...a.values()].every(t=>t*counts[S]===D0),'proper margin');stats.properMarginal++}
function apply(S,f){let a=buckets(S,f);return groups[S].map(k=>counts[S]*a.get(k))} // D0 P_S f
function energy(S,f){let a=buckets(S,f);return D0*f.reduce((s,v,i)=>s+ws[i]*v*v,0n)-counts[S]*[...a.values()].reduce((s,v)=>s+v*v,0n)} // D0^2 * E Var(f|S)
let singles=Array.from({length:n},(_,i)=>1<<i),leaves=singles.map(S=>all^S),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([singles[i],singles[j]]);
let trows=[];
for(let k=0;k<6;k++){
let f=xs.map((a,p)=>BigInt(((p+13)*(k+7)+p*p*3+(a[0]+k)*a.at(-1)*11)%97-48)),vals=maskList.map(S=>energy(S,f)),var0=vals[0],L=leaves.reduce((s,S)=>s+vals[S],0n);ck(L*rho[1]>=(rho[1]-rho[0])*var0,'global coordinate inequality');stats.rayleigh++;
let P0=apply(0,f),p1=singles.map(S=>apply(S,f));
for(let S of (n<=4?maskList:[0,...singles,...leaves])){let p=apply(S,f),pp=apply(S,p);ck(pp.every((t,i)=>t===p[i]*D0),'projection idempotence');stats.idempotence++}
if(n>=3){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=apply(singles[i],p1[j]);ck(a.every((t,k)=>t===P0[k]*D0),'singleton orthogonality');stats.orthogonality++}
let B=singles.reduce((s,u)=>s+vals[u],0n);ck(B>=BigInt(n-1)*var0,'leave-one block gap');stats.blockVariance++;
for(let u of singles){let part=leaves.filter(S=>S&u).reduce((s,S)=>s+vals[S],0n);ck(part*rho[1]>=(rho[1]-rho[0])*vals[u],'conditional induction');stats.induction++}
}
for(let [u,v] of pairs){let S=all^u^v;ck((vals[all^u]+vals[all^v])*rho[1]>=(rho[1]-rho[0])*vals[S],'pair comparison');stats.pairComparison++}
if(n===4){
let B=pairs.reduce((s,[u,v])=>s+vals[all^u^v],0n);ck(B>=3n*var0,'two-link block gap');stats.blockVariance++;
// Explicit centered 2-coordinate sector projections D_{ij} = P_{ij}-P_i-P_j+P_0.
let Dp=pairs.map(([u,v])=>apply(u|v,f).map((t,k)=>t-p1[singles.indexOf(u)][k]-p1[singles.indexOf(v)][k]+P0[k]));
function sector([u,v],f){let a=apply(u|v,f),b=apply(u,f),c=apply(v,f),d=apply(0,f);return a.map((x,i)=>x-b[i]-c[i]+d[i])}
for(let i=0;i<pairs.length;i++){let p=Dp[i];ck(sector(pairs[i],p).every((t,k)=>t===p[k]*D0),'pair sector idempotence');stats.idempotence++;
for(let S of singles){let a=apply(S,p);ck(a.every(t=>t===0n),'pair-singleton perpendicular');stats.orthogonality++}
for(let j=i+1;j<pairs.length;j++)if((pairs[i][0]|pairs[i][1])&(pairs[j][0]|pairs[j][1])){ck(sector(pairs[j],p).every(t=>t===0n),'overlap sectors perpendicular');stats.orthogonality++}
}
trows.push({k,var0:String(var0),L:String(L),B:String(B),leave1:String(singles.reduce((s,u)=>s+vals[u],0n))});
}else trows.push({k,var0:String(var0),L:String(L),leave1:String(singles.reduce((s,u)=>s+vals[u],0n))});
}
// Direct top eigenfunction (not Fourier orbit diagonalization) and all-state trace comparison.
let k=b.findIndex((z,j)=>j>0&&cmp(q(abs(z[0]),z[1]),rho)===0n),br=b[k],target=(n+Math.sqrt((n-2)**2+4*(n-1)*r*r))/2;
let vv=xs.map(a=>Math.cos(2*Math.PI*k*a[0]/N)),hh=xs.map(a=>Math.cos(2*Math.PI*k*mod(a.slice(1).reduce((s,v)=>s+v,0),N)/N)),bv=num(br),coef=bv===0?0:(target-(n-1))/((n-1)*bv);
let f=vv.map((v,i)=>v+coef*hh[i]),a=Array(V).fill(0);
for(let S of leaves){let g=groups[S],map=new Map();for(let p=0;p<V;p++)map.set(g[p],(map.get(g[p])||0)+Number(ws[p])*f[p]);for(let p=0;p<V;p++)a[p]+=Number(counts[S])*map.get(g[p])/Number(D0)}
let res=a.reduce((s,v,p)=>Math.max(s,Math.abs(v-target*f[p])),0);ck(res<1e-10,'coordinate witness');stats.witness++;
let traceNum=leaves.reduce((s,S)=>s+ws.reduce((t,v)=>t+v*counts[S],0n),0n);ck(traceNum===BigInt(n*N**(n-1))*D0,'direct trace');let trace=Number(traceNum/D0);stats.trace++;
let sing=xs.map(a=>BigInt(2*a[0]-(N-1))),S0=energy(0,sing);ck(S0>0n,'nonconstant singleton');if(n>=3){ck(singles.reduce((s,S)=>s+energy(S,sing),0n)===BigInt(n-1)*S0,'sharp leave-one block');stats.sharpBlock++;}if(n===4){ck(pairs.reduce((s,[u,v])=>s+energy(all^u^v,sing),0n)===3n*S0,'sharp pair block');stats.sharpBlock++;}
stats.coordinate++;rows.push({type:'coordinate',N,n,m,V,weights:w.map(String),den:String(den),rho:F(rho),trows,target,res,trace});
}
for(let N of [2,3,4,6])for(let n=2;n<=6;n++)if(N**n<=4096)for(let m=0;m<5;m++)direct(N,n,m);
let payload=JSON.stringify(rows);console.log(JSON.stringify({result:'pass',stats,exactInertiaCalls:out.exact_count_calls,crossover,headline:head,fullRecords:rows.length,fullBytes:payload.length}));if(full)console.log(payload);
```

```json
{"result":"pass","stats":{"vacuum":18,"stronger":11,"positive":18,"ratio":18,"partition":2331,"cyclic":175,"orbits":97910,"orbitPSD":97910,"coordinate":90,"properMarginal":1910,"idempotence":5880,"orthogonality":7650,"blockVariance":540,"induction":1830,"pairComparison":3450,"rayleigh":540,"witness":90,"trace":90,"sharpBlock":90,"crossover":28,"crossoverPD":999},"exactInertiaCalls":7928,"crossover":["597514673/100000000","298757337/50000000"],"headline":[{"beta":0,"rho":[0,0],"prior":1,"block":1,"best":1,"upper":1,"ratio":1},{"beta":0.001,"rho":[0.0000416666665762419,0.00004166666657624537],"prior":0.999999997395,"block":0.9999583333334238,"best":0.999999997395,"upper":0.9999999973958335,"ratio":1.0000416657984845},{"beta":0.1875,"rho":[0.007811904032393425,0.007811904032394077],"prior":0.99990734535,"block":0.9921880959676059,"best":0.99990734535,"upper":0.9999084654223723,"ratio":1.0077811550916027},{"beta":1,"rho":[0.041576583023629154,0.04157658302363263],"prior":0.997205167821,"block":0.9584234169763673,"best":0.997205167821,"upper":0.9974104345407528,"ratio":1.0406782815129643},{"beta":2,"rho":[0.08262065883426033,0.08262065883426731],"prior":0.987720582066,"block":0.9173793411657327,"best":0.987720582066,"upper":0.9898126313407886,"ratio":1.0789567487785432},{"beta":3,"rho":[0.1226382144850612,0.12263821448507173],"prior":0.968534963558,"block":0.8773617855149283,"best":0.968534963558,"upper":0.977688699584979,"ratio":1.114350676911642},{"beta":4,"rho":[0.16120578824949658,0.16120578824951073],"prior":0.93305031186,"block":0.8387942117504893,"best":0.93305031186,"upper":0.9617505509293903,"ratio":1.1465870143789927},{"beta":6,"rho":[0.23276359018178835,0.23276359018180987],"prior":0.765027578612,"block":0.7672364098181902,"best":0.7672364098181902,"upper":0.9217900636968018,"ratio":1.2014420221730746},{"beta":8,"rho":[0.2958129651278551,0.2958129651278841],"prior":0.478946752698,"block":0.704187034872116,"best":0.704187034872116,"upper":0.8763826581023232,"ratio":1.2445310900412174},{"beta":9,"rho":[0.32406133208291404,0.32406133208294674],"prior":0.328067238142,"block":0.6759386679170533,"best":0.6759386679170533,"upper":0.8532449080758098,"ratio":1.2623111364601989},{"beta":10,"rho":[0.35020463078515857,0.3502046307851949],"prior":0.182266134955,"block":0.6497953692148052,"best":0.6497953692148052,"upper":0.8304146673841589,"ratio":1.2779633508123682},{"beta":11,"rho":[0.37435091768969264,0.3743509176897325],"prior":0.044102174499,"block":0.6256490823102675,"best":0.6256490823102675,"upper":0.8081880061329534,"ratio":1.2917592768594695},{"beta":11.5,"rho":[0.3857151960868023,0.385715196086844],"prior":0.026055706108622748,"block":0.6142848039131561,"best":0.6142848039131561,"upper":0.7973659586238043,"ratio":1.298039530758891},{"beta":12,"rho":[0.3966299114629293,0.39662991146297266],"prior":0.022540934808236157,"block":0.6033700885370273,"best":0.6033700885370273,"upper":0.7867622409431557,"ratio":1.3039463770084079},{"beta":20,"rho":[0.5239128855853761,0.5239128855854425],"prior":0.0026175595118199573,"block":0.47608711441455764,"best":0.47608711441455764,"upper":0.6496466628888622,"ratio":1.3645541818279194},{"beta":30,"rho":[0.6110681255052953,0.6110681255053798],"prior":0.0002536219329090689,"block":0.3889318744946202,"best":0.3889318744946202,"upper":0.5439049611973586,"ratio":1.3984581796079145},{"beta":50,"rho":[0.6992473692878735,0.6992473692879759],"prior":0.000005104364820173988,"block":0.30075263071202407,"best":0.30075263071202407,"upper":0.429382080081844,"ratio":1.4276918511573673},{"beta":100,"rho":[0.7876256462533894,0.7876256462535052],"prior":2.7996090212022204e-9,"block":0.21237435374649485,"best":0.21237435374649485,"upper":0.3085324490525371,"ratio":1.4527763998314753}],"fullRecords":383,"fullBytes":8883274}
```