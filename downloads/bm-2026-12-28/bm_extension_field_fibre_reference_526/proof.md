# Run 526 — Exact restricted-translation extension-field continuation and feature dimensions
Date: 2026-12-28 07:30 UTC. Priorities 01A, 02, 03, 04, 05, 06. Public-safe mathematical derivations; no physical inference, no access control or cryptographic security claim.

## Why and native contract
Run 524 established exact monomial closure for prime fields where each unit shift generates the whole field. Extending that claim without a new proof is invalid: over F_(p^m), repeated +1 generates only the prime subfield F_p. We derive the exact distinctions forced by a concrete triangular Tree when the allowed actions are restricted. We also derive the minimum exact field-linear feature dimension, which is a separate obligation from the minimum binary Seed width. No result is inferred from a finite test pattern.

Pinned Branch Mathematics V1 (https://branch-mathematics-bm.github.io/branch-mathematics.html, canonical SHA-1 595ef7739f513d3dc944f733aca4e80327222636) supplies the state/interaction/receiver distinction; Run 524 is the prior prime-field boundary. For standard finite-field algebra see Andrew V. Sutherland, MIT 18.783 Lecture 3, https://math.mit.edu/classes/18.783/2023/LectureNotes3.pdf, Theorems 3.8–3.9 (subfields and quotient construction). The proofs below are algebraic specializations; no novelty claim against automata minimization, finite-field coding, or interpolation.

Take a prime p, positive m, q=p^m, field F=F_q, full native state (x,y)∈F². Let d≥1 be integer. Two total, deterministic native actions:
    X:(x,y)→(x+1,y)
    Y:(x,y)→(x,y+x^d).
The receiver output is y. All finite words, including the empty word, are permitted; word order visible. All exact outputs are required. Do not replace X by arbitrary field translations, restrict words, assume a reachable subdomain, or add x to the receiver without changing the contract.

## 1. Exact continuation class, constructive quotient, minimum bits
Define the profile P_d(x)=( (x+a)^d : a∈F_p ), in fixed prime-subfield order. Every permitted word acts on x by an accumulated shift a∈F_p; every Y adds precisely one term of this profile to y. Formally, for word w, y_w=y+Σ_(a∈F_p) n_w(a)(x+a)^d, with n_w(a) the number of Y actions following a net preceding X shift a, read in the prime field. Hence equal y and equal profiles imply equal output for every word.

Conversely, equality of empty-word output forces equal y. For each a∈F_p choose an integer number of X repetitions representing a; follow by one Y. Equality of those output values forces equality of (x+a)^d. This establishes the exact coarsest equivalence, not just a sufficient conservative representation:
    (x,y) ~ (x',y') iff y=y' and P_d(x)=P_d(x').
    K_d=|P_d(F_q)|; N=q K_d; b_min=ceil(log₂N).
Each output-equivalence class must have its own codeword. Conversely injectively label the qK_d classes, then use the following quotient transitions. X rotates the p-entry profile cyclically (the new entry at a is the old entry at a+1); Y adds entry zero to y. Both are well-defined on the profile equivalence. The receiver returns y. Fixed-width binary codes achieve exactly b_min by arbitrary class IDs. Unused bit strings need not denote lawful states; no claim of low-cost encoding, table-free execution or error protection follows.

For d>0 and any x, (x+a)^d=0 iff x+a=0. Consequently every x∈F_p has its own profile (one zero at a=−x); all x outside F_p have no zero, so K_d≥p+1 if m>1, K_d=p if m=1. Full native classes q² are the upper bound. The general equality test at each a is: both shifted values zero, or both nonzero and their ratio belongs to the group of d-th roots of unity. Since F_q^* is cyclic of order q−1, that group has h=gcd(d,q−1) members and can be tested by u^h=v^h, u=x+a,v=x'+a. This describes the exact fibres without claiming a universal closed expression for K_d. If gcd(d,q−1)=1, a=0 already separates all x; the converse is false (the remaining translations may separate).

For every d>0, the *different* action contract allowing additions x←x+a for all a∈F_q gives K=q: take a=−x, then zero distinguishes x from any x'≠x. Its exact code requires ceil(log₂q²). The case d=q−1 attains the restricted-profile lower bound, since every nonzero shifted value raised to q−1 is 1. When m>1, K=p+1, N=q(p+1); for m=1 all p singleton profiles. This is a sharp worst-case distinction boundary, not simply a rank bound.

## 2. Exact Frobenius-product class count
For d=p^k+1, k≥0 (reduce k modulo m for the field automorphism), let σ:x↦x^(p^k). Because σ fixes a∈F_p, the profile entries satisfy
    (x+a)^d = x σ(x) + a[x+σ(x)] + a².
Thus equality of the profile implies equality of product U=xσ(x) from a=0 and of sum V=x+σ(x) from a=1 after subtracting U+1. This works also in characteristic two. Conversely U,V determine the whole profile. Now x and σ(x) are the two roots, allowing repetition, of T²−VT+U. If another x' has the same U,V then it is either x or σ(x), by factorization over the field. For x' = σ(x) distinct from x, equality of V is equivalent to σ²(x)=x, and this also guarantees equality of U. Therefore non-singleton fibres are exactly unordered pairs {x,σ(x)} with σ²(x)=x≠σ(x).

Standard finite-field fact, also derivable as roots of X^(p^j)−X: the fixed field of σ has p^gcd(m,k) elements, and the fixed field of σ² has p^gcd(m,2k). In detail, in a finite field the Frobenius generates a cyclic Galois group of order m; the subgroup generated by its k-th power is also generated by its gcd(m,k)-th power, since integer powers modulo m have that gcd. Its fixed field is the corresponding unique subfield. This holds for k=0 using gcd(m,0)=m. Every element fixed by σ is a singleton. The elements fixed by σ² but not σ form disjoint two-element fibres; all others singleton. Consequently
    K = q − [p^gcd(m,2k) − p^gcd(m,k)]/2.
    N=qK and b_min=ceil(log₂N).
If m/gcd(m,k) is odd, gcd(m,2k)=gcd(m,k) and K=q; if it is even, the nontrivial pairs occur precisely inside the σ² fixed subfield. In the quadratic extension with k=1, K=(q+p)/2. Here U,V are the usual quadratic norm and trace; for general extensions they are merely the indicated product and sum, not the full field norm/trace in general.

Examples: F₄, d=3, K=3,N=12 versus 16 native states, both 4 bits. F₈, d=3, K=8,N=64, 6 bits. F₉, d=4, K=6,N=54, 6 bits versus 7; F₂₅, d=6, K=15,N=375, 9 bits versus 10. F₂₅₆, d=255, indicator profile K=3, N=768, 10 bits rather than 16. For any p=2 Frobenius-product example, K>q/2, so N>q²/2 and b_min=2m even if a substantial number of states coalesce. A smaller number of classes does not necessarily reduce a fixed binary bit width.

## 3. Exact minimum linear feature span: restricted translation
Here a different realization is required: z(x,y)∈F_q^r, every X,Y update is an r-dimensional field-linear map, and y is a linear readout. Coordinates may be arbitrary functions of the native state, not necessarily polynomial representations; no injectivity obligation except the specified output behavior. An affine realization allows constant offsets in actions/readout without charging an invariant constant coordinate.

Reduce d to D=1+((d−1) mod(q−1)), so 1≤D≤q−1 and x^d=x^D also at zero. Let D=Σ_i D_i p^i, 0≤D_i<p, and digit sum S=Σ_i D_i. The positive reduction is essential: zero exponent means the constant 1; a positive multiple of q−1 is the nonzero indicator.

Word outputs span V = span_F{ y, (x+a)^D : a∈F_p }. Necessity follows from the empty word and X^a Y minus empty output; sufficiency from the explicit word formula. V is invariant under pullbacks of X,Y, since X permutes translated powers and preserves y, Y fixes all x-only powers and sends y→y+x^D. A basis gives a closed linear realization. Any other linear realization must span every word output, so r≥dim V. For affine maps/readout, append constant 1: the minimum dimension is dim(V+span{1})−1. This follows by adding the constant to any candidate feature span and, conversely, choosing a basis of V+span{1} beginning with 1 and treating it as the free affine offset.

The functions of x in V are independent of y. To compute their rank, expand
    (x+a)^D = Σ_(l=0)^D C(D,l) x^(D−l) a^l.
In characteristic p, (1+T)^D=Π_i (1+T^(p^i))^(D_i). Binary or higher-digit choice of l_i≤D_i gives exactly one coefficient product Π_i C(D_i,l_i)≠0 mod p, whereas l with any digit exceeding D_i has coefficient zero, proving the Lucas criterion directly. All monomials x^(D−l) with 0≤l≤D are independent polynomial functions on F_q because D≤q−1 and degree below q cannot have q distinct roots unless zero.

Over a∈F_p, power a^l reduces to exponent c(l)=0 if l=0; c(l)=1+((l−1) mod(p−1)) otherwise. Group terms by c(l):
    H_c(x)=Σ_(l:c(l)=c, C(D,l)≠0) C(D,l)x^(D−l).
The nonzero H_c have disjoint nonempty monomial supports and hence are linearly independent. Furthermore the p×p matrix of evaluations a^c, 0≤c≤p−1, a∈F_p, is Vandermonde and nonsingular (also over F_q). The translated powers therefore span exactly all nonzero H_c.

For digit choices 0≤l_i≤D_i, the sum s_l=Σ l_i takes every integer between 0 and S (sum of integer intervals). For positive l, l and s_l are congruent modulo p−1, and s_l>0. Thus there are exactly min(p−1,S) distinct positive residue groups, plus c=0 (l=0). This proves
    rank span{(x+a)^D:a∈F_p}=1+min(p−1,S);
    r_hom=2+min(p−1,S).
The constant x^0 occurs only in the group containing l=D, with coefficient 1. It belongs to this span iff that group contains no other monomial, since different groups have disjoint supports. If S≤p−1, positive digit sum congruent to S within [1,S] must equal S; all l_i=D_i, hence l=D alone. If S>p−1, choose an allowed l with digit sum S−(p−1)>0. Then l<D and the group also contains a distinct monomial. Therefore
    1∈V iff S≤p−1,
    r_aff=r_hom−1 if S≤p−1, else r_hom.
In particular, p=2 gives homogeneous rank3 for every positive exponent, but affine rank2 only for reduced exponents with one set bit and rank3 otherwise. This is not a claim about the binary code width.

## 4. Full-shift linear feature comparison
If every field translation is a permitted action, the same word-span proof applies with a∈F_q. Because D≤q−1, the powers a^l are now independent for 0≤l≤D. Vandermonde interpolation isolates every nonzero-binomial monomial individually. There are exactly Π_i(D_i+1) such choices; the constant from l=D is present. Hence
    r_full,hom=1+Π_i(D_i+1),
    r_full,aff=Π_i(D_i+1).
For m=1 this reduces to r_hom=D+2, r_aff=D+1 as in the prime-field result. The restricted span is a subspace of the full-shift span, so the rank cannot increase when permitted translations are removed. On F₂₅₆ with d=255, full-shift hom257, aff256, restricted hom3, aff3; full code16 bits vs restricted10 bits. These are three separate measures: field-coordinate count for linear lift, binary fixed-code length for arbitrary exact finite execution, and native coordinate count (two field symbols). A three-coordinate field-linear lift can use more raw bits than a two-coordinate nonlinear native implementation. A performance improvement needs a separate implementation and benchmark.

## 5. Worked exact F₄ example
Represent F₄={0,1,α,α+1}, α²+α+1=0. For d=3, the nonzero elements all cube to 1. The ordered two-entry profile (x³,(x+1)³) is (0,1) at x=0, (1,0) at x=1, and (1,1) for both α and α+1. The continuation receiver never sees which of the latter two was present. The quotient X swaps first two profiles and fixes third, while Y increments y by the first profile entry (0 or 1). Hence 3×4=12 observable states, requiring 4 binary bits. This reduced receiver realization does not permit recovering x (or its exact quadratic extension component) later. Add full field translations or require x as an output and the discarded distinction becomes necessary. The two shifts x³ and (x+1)³ span two independent functions, their sum equals x²+x+1, not a constant on all F₄. With y, hom=aff=3. Full-shift features are y, x³, x², x, 1: hom5, aff4. These exact elementary examples are suitable for implementing the quotient, not a substitute for the general proof.

## 6. Reproducible independent verification
The Node.js program constructs fields by exhaustive irreducibility checks of monic polynomial divisors of degree ≤floor(m/2), polynomial digit coefficient arithmetic modulo p and exact multiplicative inverses via field powers. It tests all reduced positive exponents in 20 fields, p∈{2,3,5,7,11}, q≤256. It measures the rank of literal evaluated translated-power rows via independent exact field Gaussian elimination, adds the constant and compares the two dimension formulas. Full-shift comparator is also directly evaluated/ranked in selected finite fields; all reduced exponents for small fields, selected exponents for larger. Explicit native q²-state transition partitions start from the output y and iteratively refine by predecessor action outputs until stable (independently of predicted profiles). The stable partition is compared as a relation in both directions, not by arbitrary class label. Constructed quotient transition checks use every x from every exponent; additional pair tests use root-group equality, and the Frobenius special family is checked against every x,x' pair in each field. The 18,780,565 potential profile-pair universe is a combinatorial count, not a claim every pair was individually tested: actual ratio tests and Frobenius pair tests are counted separately.

No random sampling or outside inputs; field encodings and all results in the full ledger; raw native stable partition IDs saved for q≤27, refinement counts and histories for larger fields. Exact rational-free modular arithmetic, deterministic outputs, no external dependencies. Commands: node replay.js; node replay.js --full. Finite replay confirms the formulas on specified instances; general proofs above establish scope.

## 7. Framework and limitations
This is BM/Passport receiver synthesis using ordinary finite-field algebra and standard automata equivalence. The output obligation induces an exact quotient and determines the minimum code, not an arbitrary imposed 2-, 3- or 4-bit choice. The linear feature rank differs from finite binary information size, and a new required operation changes both. GURF may use these finite response fibres, but there is no new physical law. General triangular chains over restricted extension fields with additional actions, differently chosen shift subgroups, partial domains, nonlinear output or finite error budgets require new derivations. Do not conflate F_(p^m) with integers modulo p^m, claim that all exponent counts are equal to the real polynomial degree, or infer general security from the information quotient.

Verification: full replay 2,607,705 ASCII bytes, two byte-identical executions; raw collections {"fields":20,"contracts":1196,"frobenius":63,"native":150,"fullShift":137}.

## Runnable program
```js
"use strict";
const full=process.argv.includes("--full");
const ck=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function bits(n){let b=0,t=1;while(t<n){t*=2;b++}return b}
const rho=(d,q)=>1+(d-1)%(q-1);
function makeField(p,m){
 const q=p**m,mod=x=>(x%p+p)%p;
 const digits=(n,k)=>Array.from({length:k},()=>{let r=n%p;n=Math.floor(n/p);return r});
 const enc=a=>a.reduceRight((v,d)=>v*p+mod(d),0);
 function rem(a,b){a=a.slice();for(let i=a.length-1;i>=b.length-1;i--){let lead=a[i];if(lead)for(let j=0;j<b.length;j++)a[i-b.length+1+j]=mod(a[i-b.length+1+j]-lead*b[j])}return a.slice(0,b.length-1)}
 let poly=null,trials=0,divisorTests=0;
 for(let n=0;n<q;n++){let a=[...digits(n,m),1];if(m>1&&!a[0])continue;trials++;let ok=true;for(let k=1;k<=Math.floor(m/2)&&ok;k++)for(let b=0;b<p**k;b++){divisorTests++;if(rem(a,[...digits(b,k),1]).every(x=>!x)){ok=false;break}}if(ok){poly=a;break}}
 ck(poly!==null,"irreducible");
 const coordinates=Array.from({length:q},(_,n)=>digits(n,m));
 const add=new Uint16Array(q*q),neg=new Uint16Array(q),mul=new Uint16Array(q*q);
 for(let a=0;a<q;a++){neg[a]=enc(coordinates[a].map(x=>-x));for(let b=0;b<q;b++){
  add[a*q+b]=enc(coordinates[a].map((x,i)=>x+coordinates[b][i]));
  let v=Array(2*m-1).fill(0);for(let i=0;i<m;i++)for(let j=0;j<m;j++)v[i+j]=mod(v[i+j]+coordinates[a][i]*coordinates[b][j]);
  mul[a*q+b]=enc(rem(v,poly));
 }}
 const A=(a,b)=>add[a*q+b],M=(a,b)=>mul[a*q+b],S=(a,b)=>A(a,neg[b]);
 const powers=Array.from({length:q},(_,a)=>{let ar=new Uint16Array(q);ar[0]=1;for(let d=1;d<q;d++)ar[d]=M(ar[d-1],a);return ar});
 const pow=(a,d)=>d===0?1:powers[a][rho(d,q)];
 const inv=new Uint16Array(q);
 for(let a=1;a<q;a++){inv[a]=pow(a,q-2);ck(M(a,inv[a])===1,"field inverse")}
 function rank(rows){
  let z=rows.map(r=>Array.from(r));let r=0;
  for(let c=0;c<q&&r<z.length;c++){let j=r;while(j<z.length&&!z[j][c])j++;if(j===z.length)continue;[z[r],z[j]]=[z[j],z[r]];let u=inv[z[r][c]];for(let l=c;l<q;l++)z[r][l]=M(z[r][l],u);for(let k=r+1;k<z.length;k++){let t=z[k][c];if(t)for(let l=c;l<q;l++)z[k][l]=S(z[k][l],M(t,z[r][l]))}r++}
  return r
 }
 return {p,m,q,poly,trials,divisorTests,A,M,S,pow,rank,digits,powers}
}
const stats={fields:0,irreducibilityTests:0,inverses:0,contracts:0,profileValues:0,potentialProfilePairs:0,ratioChecks:0,rankChecks:0,affineRankChecks:0,fullShiftRankChecks:0,fullShiftSeparationChecks:0,frobeniusContracts:0,frobeniusFixedChecks:0,frobeniusPairChecks:0,indicatorContracts:0,coprimeContracts:0,noncoprimeInjective:0,nativeContracts:0,nativeStates:0,nativeTransitions:0,nativeRefinementRounds:0,quotientTransitions:0,bitSavings:0};
const raw={fields:[],contracts:[],frobenius:[],native:[],fullShift:[]},examples=[];
function profileGroups(F,d,translations){let map=new Map(),ids=[];for(let x=0;x<F.q;x++){let key=translations.map(a=>F.pow(F.A(x,a),d)).join(",");if(!map.has(key))map.set(key,map.size);ids.push(map.get(key))}return {count:map.size,ids}}
function equivalentPartitions(a,b){let f=new Map(),g=new Map();for(let i=0;i<a.length;i++){if(f.has(a[i])&&f.get(a[i])!==b[i]||g.has(b[i])&&g.get(b[i])!==a[i])return false;f.set(a[i],b[i]);g.set(b[i],a[i])}return true}
// Independent partition refinement on native q^2 states, no profile data in the transitions.
function refine(F,d){
 const q=F.q,n=q*q,X=new Int32Array(n),Y=new Int32Array(n);
 let c=new Int32Array(n);for(let x=0;x<q;x++)for(let y=0;y<q;y++){let i=x*q+y;c[i]=y;X[i]=F.A(x,1)*q+y;Y[i]=x*q+F.A(y,F.pow(x,d))}
 let count=q,rounds=0,transitions=0,history=[q];
 while(true){const h=new Map(),z=new Int32Array(n);for(let i=0;i<n;i++){let k=c[i]+","+c[X[i]]+","+c[Y[i]];if(!h.has(k))h.set(k,h.size);z[i]=h.get(k)}rounds++;transitions+=2*n;history.push(h.size);if(h.size===count){ck(equivalentPartitions(c,z),"stable partition");c=z;break}ck(h.size>count,"refinement count");c=z;count=h.size}
 return {ids:c,count,rounds,transitions,history}
}
for(const [p,m] of [[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[3,1],[3,2],[3,3],[3,4],[3,5],[5,1],[5,2],[5,3],[7,1],[7,2],[11,1],[11,2]]){
 const F=makeField(p,m),q=F.q,prime=Array.from({length:p},(_,i)=>i),all=Array.from({length:q},(_,i)=>i);
 stats.fields++;stats.irreducibilityTests+=F.divisorTests;stats.inverses+=q-1;
 if(full)raw.fields.push({p,m,q,poly:F.poly,trials:F.trials,divisorTests:F.divisorTests});
 let byD=new Map(),selected=new Set([1,q-1,rho(2,q),rho(3,q),rho(p+1,q),rho(Math.floor(q/2),q)]);
 for(let k=0;k<m;k++)selected.add(rho(p**k+1,q));
 for(let d=1;d<q;d++){
  const g=profileGroups(F,d,prime),K=g.count,N=q*K,B=bits(N),nativeBits=bits(q*q);
  const rows=prime.map(a=>all.map(x=>F.pow(F.A(x,a),d))),D=F.digits(d,m),sum=D.reduce((a,b)=>a+b,0);
  let rank=F.rank(rows),rank1=F.rank([...rows,all.map(()=>1)]),hom=1+rank,aff=rank1;
  // y adds an independent dimension. Affine rank is dim(span(W,1))-1, equal to rank1.
  ck(hom===2+Math.min(p-1,sum),"homogeneous rank");
  ck(aff===hom-(sum<=p-1?1:0),"affine rank");
  stats.rankChecks++;stats.affineRankChecks++;stats.contracts++;stats.profileValues+=p*q;
  let counts=Array(K).fill(0);for(const id of g.ids)counts[id]++;
  const samePairs=counts.reduce((z,a)=>z+a*(a-1)/2,0);
  // Verify profile equivalence and multiplicative root ratio using independently formed differences.
  // All pairs for q<=49; deterministic selected larger fields and exponents.
  if(q<=49||selected.has(d)){
   let h=gcd(d,q-1);
   for(let x=0;x<q;x++)for(let y=x+1;y<q;y++){
    let ok=true;
    for(const a of prime){let u=F.A(x,a),v=F.A(y,a);if(!u||!v){if(u!==v){ok=false;break}}else if(F.pow(u,h)!==F.pow(v,h)){ok=false;break}}
    ck(ok===(g.ids[x]===g.ids[y]),"root ratio equivalence");stats.ratioChecks++;
   }
  }
  stats.potentialProfilePairs+=q*(q-1)/2;
  if(gcd(d,q-1)===1){ck(K===q,"coprime exponent");stats.coprimeContracts++}else if(K===q)stats.noncoprimeInjective++;
  if(d===q-1){ck(K===(m===1?p:p+1),"indicator classes");stats.indicatorContracts++}
  if(B<nativeBits)stats.bitSavings++;
  // Construct exact quotient transitions for every x using equivalence classes.
  const xr=new Int32Array(K).fill(-1),yr=new Int32Array(K).fill(-1);
  for(let x=0;x<q;x++){let i=g.ids[x],j=g.ids[F.A(x,1)],v=F.pow(x,d);if(xr[i]===-1){xr[i]=j;yr[i]=v}else ck(xr[i]===j&&yr[i]===v,"quotient well-defined");stats.quotientTransitions+=2}
  byD.set(d,{K,N,B,ids:g.ids,hom,aff});
  if(full)raw.contracts.push({p,m,q,d,digits:D,sum,K,N,B,nativeBits,hom,aff,samePairs,counts,profileIds:g.ids,quotientX:Array.from(xr),quotientYIncrement:Array.from(yr)});
  // Selected full-shift comparator: all coordinates recover by zero location.
  if(q<=27||selected.has(d)){
   let h=profileGroups(F,d,all);ck(h.count===q,"all-shift separation");stats.fullShiftSeparationChecks+=q;
   if(q<=27||(q<=81&&selected.has(d))){
    let r=F.rank(all.map(a=>all.map(x=>F.pow(F.A(x,a),d)))),want=D.reduce((a,b)=>a*(b+1),1);
    ck(r===want,"full shift rank");stats.fullShiftRankChecks++;if(full)raw.fullShift.push({p,m,q,d,r,hom:r+1,aff:r,classes:q*q});
   }
  }
  // All d for small fields, selected d for larger fields up to q=125.
  if(q<=27||(q<=125&&selected.has(d))){
   let z=refine(F,d),expected=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)expected.push(g.ids[x]*q+y);
   ck(z.count===N&&equivalentPartitions(z.ids,expected),"native profile theorem");
   stats.nativeContracts++;stats.nativeStates+=q*q;stats.nativeRefinementRounds+=z.rounds;stats.nativeTransitions+=z.transitions;
   if(full)raw.native.push({p,m,q,d,count:z.count,history:z.history,rounds:z.rounds,transitions:z.transitions,partition:q<=27?Array.from(z.ids):undefined});
  }
 }
 for(let k=0;k<m;k++){
  let d=p**k+1,r=rho(d,q),o=byD.get(r),a=p**gcd(m,k),b=p**gcd(m,2*k),K=q-(b-a)/2;
  ck(o.K===K,"Frobenius count");
  let fixed1=0,fixed2=0,partners=0;
  for(let x=0;x<q;x++){let y=F.pow(x,p**k),z=F.pow(y,p**k);if(x===y)fixed1++;if(x===z)fixed2++;if(y!==x&&z===x)partners++;stats.frobeniusFixedChecks++;
   for(let v=0;v<q;v++){ck((o.ids[x]===o.ids[v])===(x===v||(z===x&&v===y)),"Frobenius pair");stats.frobeniusPairChecks++}
  }
  ck(fixed1===a&&fixed2===b&&partners===b-a,"fixed subfield count");stats.frobeniusContracts++;
  if(full)raw.frobenius.push({p,m,q,k,d,reduced:r,a,b,K,N:o.N,bits:o.B,hom:o.hom,aff:o.aff,partners});
  if(k===1&&(q<=25||q===64||q===81||q===256))examples.push({p,m,q,k,d,K,N:o.N,bits:o.B,hom:o.hom,aff:o.aff,indicator:byD.get(q-1).K,indicatorBits:byD.get(q-1).B});
 }
}
const result={run:526,scope:"finite field triangular two-coordinate execution; restricted prime-subfield shifts, exact quotient and feature ranks",stats,examples,full};
console.log(JSON.stringify(full?{...result,raw}:result));
```

## Original compact output
```json
{"run":526,"scope":"finite field triangular two-coordinate execution; restricted prime-subfield shifts, exact quotient and feature ranks","stats":{"fields":20,"irreducibilityTests":291,"inverses":1196,"contracts":1196,"profileValues":630226,"potentialProfilePairs":18780565,"ratioChecks":937996,"rankChecks":1196,"affineRankChecks":1196,"fullShiftRankChecks":137,"fullShiftSeparationChecks":11520,"frobeniusContracts":63,"frobeniusFixedChecks":6015,"frobeniusPairChecks":1076175,"indicatorContracts":20,"coprimeContracts":620,"noncoprimeInjective":347,"nativeContracts":150,"nativeStates":349735,"nativeTransitions":2701860,"nativeRefinementRounds":454,"quotientTransitions":372160,"bitSavings":52},"examples":[{"p":2,"m":2,"q":4,"k":1,"d":3,"K":3,"N":12,"bits":4,"hom":3,"aff":3,"indicator":3,"indicatorBits":4},{"p":2,"m":3,"q":8,"k":1,"d":3,"K":8,"N":64,"bits":6,"hom":3,"aff":3,"indicator":3,"indicatorBits":5},{"p":2,"m":4,"q":16,"k":1,"d":3,"K":15,"N":240,"bits":8,"hom":3,"aff":3,"indicator":3,"indicatorBits":6},{"p":2,"m":6,"q":64,"k":1,"d":3,"K":63,"N":4032,"bits":12,"hom":3,"aff":3,"indicator":3,"indicatorBits":8},{"p":2,"m":8,"q":256,"k":1,"d":3,"K":255,"N":65280,"bits":16,"hom":3,"aff":3,"indicator":3,"indicatorBits":10},{"p":3,"m":2,"q":9,"k":1,"d":4,"K":6,"N":54,"bits":6,"hom":4,"aff":3,"indicator":4,"indicatorBits":6},{"p":3,"m":4,"q":81,"k":1,"d":4,"K":78,"N":6318,"bits":13,"hom":4,"aff":3,"indicator":4,"indicatorBits":9},{"p":5,"m":2,"q":25,"k":1,"d":6,"K":15,"N":375,"bits":9,"hom":4,"aff":3,"indicator":6,"indicatorBits":8}],"full":false}
```
