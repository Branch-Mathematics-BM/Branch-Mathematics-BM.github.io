# Run 596 — Known-start affine polynomial execution: reachable feature rank and finite Hankel receipt

Date 2026-12-29 UTC. Exact conditional mathematical result, staged and independently replayed; not a physical prediction.

## Why this boundary matters
Run 593 derived the minimum affine-execution coordinates for all real initial states. A Tree that always starts from one known state may have a much smaller orbit under its permitted interactions. Retaining coordinates for unreachable distinctions wastes space. Derive exact minimum for the actual known-start contract instead of choosing a nominal number of dimensions or fitting an observed rank. This is a finite-dimensional linear realization of polynomial observations under affine actions; no assertion that BM invented reachability, observability, or Hankel rank. BM Frozen V1 §§2–6,9 are the structural interface, with Run 593 as the all-state baseline.

## Contract
x∈R^n, fixed x₀, finite action alphabet A (possibly empty), each total affine action f_a(x)=A_a x+b_a, every readout H_i polynomial degree≤d. Any finite action word allowed; actual past word is not supplied separately to the receiver. The domain O={f_w(x₀): w finite} includes x₀ and is forward invariant. Future output is H_i(f_v(x)) for any continuation v; no unknown law, changing action alphabet, hidden observation or guard. Goal: a real-valued Seed T on O with fixed affine update T(f_a x)=F_aT(x)+g_a and affine readout H(x)=CT(x)+e. This is a minimum coordinate theorem for that architecture, not bits or arbitrary nonlinear encoders; no full-state reconstruction required.

Let φ(x) be all monomials of total degree≤d in a fixed order including first entry 1. Its size D=binom(n+d,d). Affine substitution makes each monomial a polynomial no higher degree, giving unique D×D matrices K_a with φ(f_a x)=K_a φ(x). Let h_i be coefficient row, H_i=h_i φ. Constant row c=(1,0,...,0) satisfies c K_a=c. If a word is a₁...a_m in chronological order, K_w=K_{a_m}...K_{a₁}. These are exact ordinary polynomial coefficient identities.

## Forward reachable feature span
U=span{φ(f_w(x₀)) : w finite}=span{K_w φ(x₀)}. This is a vector subspace of R^D; it is not the actual nonlinear orbit. Start U₀=span φ(x₀) (dimension1). Iterate U_{j+1}=U_j+Σ_a K_a U_j. By induction this equals the span of words through length j+1. First plateau J has U_J=U_{J+1}; invariance gives every further word, so U_J=U. Before plateau each step adds at least one dimension, so J≤u−1 where u=dim U≤D. Basis can be selected from feature points at words length≤J; linear elimination builds it without enumerating all later states. This is a reachability calculation, not an assumption that an arbitrary point in U corresponds to a physical or actual state.

## Restricted future row space
Let V₀=span{c|U,h_i|U}⊂U*, with r₀≥1 since c evaluates to one on φ(O). Define V_{k+1}=V_k+Σ_a {v∘(K_a|U):v∈V_k}; because U invariant, restriction is well defined and any two representatives equal on U remain so after pullback. By induction V_k is precisely the restricted row span of all word readouts through length k plus c. First plateau K gives stable V=V_K; r=dim V, K≤r−r₀, r≤u. Select basis c,p₁,...,p_{r−1} of V. Then y_i=p_i φ(x), and y(x)=y(z) iff all future outputs agree: sufficiency because each row is in span, necessity because p_i are combinations of future rows and c. Current and future outputs only, not full state. This bounds sufficient future word length K; actual pair-separation horizon can be smaller.

## Affine realization and exact minimum
Since v_i∘K_a restricted to U belongs to V, expand
p_i K_a|U = g_{a,i} c|U + Σ_j F_{a,ij} p_j|U.
Similarly h_i|U=e_i c|U+Σ_j C_{ij}p_j|U.
Evaluate at reachable φ(x) to get y′=F_a y+g_a and H=Cy+e. Thus r−1 real coordinates attain the contract. Constant does not consume a mutable coordinate because its value is known.

For a lower bound let ANY k real functions T_j:O→R satisfy the required fixed affine update/readout, not necessarily polynomial, continuous, or injective. The span of functions {1,T₁,...,T_k} is invariant under every pullback on O and contains all H_i. Consequently it contains all H_i∘f_w and 1. The space of restrictions of linear forms to U injects into the space of functions on O via evaluation on φ(O): if a form vanishes on all features then it vanishes on their linear span U. Thus the future function space has dimension exactly r, and r≤k+1. Minimum k=r−1, even with nonpolynomial coordinate functions under the stated affine laws. If r=1, no mutable coordinate is needed and all readouts are constant over O. Different architecture (e.g. nonlinear update/readout) can require fewer.

## Finite prefix/suffix Hankel formula
Define matrix with columns labelled by past words w and rows by (i,v) future continuation words, entry A_{(i,v),w}=H_i(f_v(f_w(x₀))); append a constant row of ones. Choose all prefixes |w|≤J and suffixes |v|≤K, or spanning subsets, and keep the constant row. Factor A=R B with B columns φ(f_w(x₀)), span U, R future coefficient rows with restriction span V. Therefore rank A=r. Explicitly, B maps surjectively onto U and R|U has rank r, so the product image has dimension r. Infinite Hankel rank including constant also r as every column in U, each row in V. Exact minimum affine coordinate count = rank A−1, not necessarily rank of the unaugmented observation matrix minus one. Forward and backward plateaus can be found separately; no guessed truncation. If prefixes too short or suffixes too short, rank can understate required memory; upper bound D−1 each, generally tighter J≤u−1, K≤r−r₀. This is the known-start counterpart to Run 593: r≤r_global, and strict savings possible.

## Worked examples and sharp boundaries
1. f(x,y)=(2x,3y), H=x+y, x₀=(1,0). Globally H and H∘f=2x+3y span both linear coordinates; two mutable affine coordinates are necessary. On O={(2^t,0):t≥0}, H=x, update x′=2x, one coordinate exact. Homogeneous feature dimension D=3, u=2, r=2, J=1, K=0. A finite Hankel with constant and H, prefixes empty and a, is [[1,1],[1,2]], rank2. A zero-coordinate receiver cannot distinguish H at the two states. Starting (1,1) instead restores r=3 (Vandermonde distinct eigenvalues 1,2,3). This is a genuine domain-dependent coordinate saving, not a different algebraic law.
2. f(x,y)=(x+1,y+1), H=(x−y)^2, x₀=(0,0). Globally one coordinate; on orbit H=0, r=1 and zero coordinates. u=3, despite every future output constant. Forward feature rank is not required execution rank.
3. f(x)=−x, H=x⁴+x, x₀=2. O={2,−2}, H=18 or14; y=H, update y′=32−y, one mutable coordinate; globally H and H∘f require two independent nonconstant rows. A finite orbit can have a lower affine realization than its polynomial degree.
4. f(x)=x+1, x₀=0, H=x^d for integer d≥1. Features at x=0,...,d give ordinary Vandermonde full rank d+1; J=d because earlier single-action prefix columns fewer than d+1. Future rows (x+t)^d, t=0,...,d−1, along with constant, span all degree≤d: coefficients of x^d through x¹ form scaled Vandermonde on t with powers 0,...,d−1. Restrictions remain independent because a nonzero polynomial cannot vanish on all nonnegative integers. Thus r=d+1, r₀=2, K=d−1 by count of rows. Both rank depth bounds sharp. Yet H injective on nonnegative integer orbit, so actual future pair-separation horizon is zero; if nonlinear readout allowed, x alone suffices, affine x′=x+1. Do not equate semantic distinguishability with affine-execution row rank.
5. No actions, or every action fixes x₀: U span of one feature, r=1, zero mutable coordinates. Readouts are precomputable constants. Unknown initial state would be a different contract.

## Comparison and boundaries
Standard finite-dimensional realization / reachable-observable rank and Koopman polynomial invariant subspaces are the external comparators, e.g. prior pinned Brunton et al., https://arxiv.org/abs/1510.03007 and Sontag/Rouchaleau, https://sontaglab.org/FTPDIR/polynomialsystems76.pdf used in Run 593. Our exact specialization uses a declared known start, all permitted affine actions, polynomial outputs and a fixed affine receipt interface with known constant; it does not establish general novelty or superior runtime. Arbitrary nonlinear transition may increase polynomial degree and defeat finite monomial lift, even if some different nonlinear receipt exists. Unknown starts enlarge U. A source restriction such as arbitrary physical domain cannot be replaced by its linear feature span as a set of realizable states. Noise, floating-point conditioning, partial actions and hidden changes not covered. Real coordinates are not fixed-length bits. No physical prediction.

## Exact reproducible checks
Standalone JS uses exact BigInt integer polynomial multiplication, monomial lifts, fraction-free elimination with gcd normalization. Computes symbolic reachable feature basis using actual word tags, restricted future basis and global basis. Independently evaluates original affine action words directly (without symbolic transition lift), checks forward rank using all word prefixes through the first plateau, builds Hankel from direct evaluated spanning prefixes and all suffix words through first plateau, checks previous depth rank, and obtains exact rational readout/transition coefficients by integer elimination. Tests direct receipt execution and pairwise agreement on explicit original-state words. Exact checks include 11 worked systems (including sharp degrees 2–6 and empty actions) and 80 deterministic seeded systems, n=1–3, d=1–3 (n=3 d≤2), 1–2 actions, 1–3 readouts. 71,445 assertions, 91 systems, 23 strict reductions including 9 zero-coordinate cases, 513 direct prefix word columns, 507 direct observation rows, 27,503 exact relation checks, 32,170 pair comparisons. Histograms describe generated fixtures only. --full preserves source fixture, symbolic matrices, bases, word tags, directly evaluated Hankel, exact rational update/readout and test receipts. Full 91 groups / 313,105 ASCII bytes incl newline. Proof above general; finite replay independent action evaluation, not external peer review.

```js
"use strict";
const full=process.argv.includes("--full"),raw=[],hist={};let checks=0,systems=0,reductions=0,zero=0,wordRows=0,wordCols=0,relationChecks=0,pairChecks=0;
const A=(x,m)=>{checks++;if(!x)throw Error(m)};
const z=n=>Array(n).fill(0n),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),mul=(M,v)=>M.map(r=>dot(r,v)),rowmul=(r,M)=>M[0].map((_,i)=>r.reduce((s,v,j)=>s+v*M[j][i],0n));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function prim(v){let g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v;}
class Basis{constructor(){this.e=[];} add(v){v=prim(v.slice());for(const {p,b} of this.e)if(v[p]){let q=v[p],r=b[p];v=prim(v.map((x,i)=>r*x-q*b[i]));}let p=v.findIndex(x=>x!==0n);if(p<0)return false;this.e.push({p,b:v});return true;}}
function rank(rows){let b=new Basis();for(let v of rows)b.add(v);return b.e.length;}
function mono(n,d){let a=[];function rec(t,j,k){if(j===n){if(k===0)a.push(t);return;}for(let i=0;i<=k;i++)rec([...t,i],j+1,k-i);}for(let k=0;k<=d;k++)rec([],0,k);return a;}
const feature=(x,m)=>m.map(e=>e.reduce((a,k,j)=>a*x[j]**BigInt(k),1n));
function lift(f,m){let ix=new Map(m.map((e,i)=>[e.join(","),i])),n=f.b.length,D=m.length;return m.map(e=>{let v=z(D);v[0]=1n;for(let j=0;j<n;j++)for(let k=0;k<e[j];k++){let w=z(D);for(let i=0;i<D;i++)if(v[i]){w[i]+=v[i]*f.b[j];for(let s=0;s<n;s++)if(f.A[j][s]){let t=m[i].slice();t[s]++;let a=ix.get(t.join(","));if(a!==undefined)w[a]+=v[i]*f.A[j][s];}}v=w;}return v;});}
const apply=(f,x)=>mul(f.A,x).map((v,i)=>v+f.b[i]);
function act(x,w,F){for(let a of w)x=apply(F[a],x);return x;}
function words(a,k){let all=[[]],last=[[]];for(let i=0;i<k;i++){last=last.flatMap(w=>Array.from({length:a},(_,j)=>[...w,j]));all.push(...last);}return all;}
function combinations(rows,target){
 let k=rows.length,n=target.length,bb=[];
 for(let i=0;i<k;i++){let v=[...rows[i],...z(k)];v[n+i]=1n;for(const {p,b} of bb)if(v[p]){let q=v[p],r=b[p];v=prim(v.map((x,j)=>r*x-q*b[j]));}let p=v.slice(0,n).findIndex(x=>x!==0n);A(p>=0,"independent rows");bb.push({p,b:v});}
 let v=[...target,...z(k),1n];for(const {p,b} of bb)if(v[p]){let q=v[p],r=b[p];v=prim(v.map((x,j)=>r*x-q*(b[j]||0n)));}
 A(v.slice(0,n).every(x=>x===0n),"target span");let den=v[n+k],num=v.slice(n,n+k).map(x=>-x);A(den!==0n,"den");
 for(let j=0;j<n;j++){A(den*target[j]===num.reduce((s,c,i)=>s+c*rows[i][j],0n),"combination");relationChecks++;}
 return {den,num};
}
function run(label,n,d,F0,x00,H0){
 let F=F0.map(f=>({A:f.A.map(r=>r.map(BigInt)),b:f.b.map(BigInt)})),x0=x00.map(BigInt),m=mono(n,d),D=m.length,H=H0.map(r=>r.map(BigInt)),one=z(D);one[0]=1n;
 const K=F.map(f=>lift(f,m));let X=feature(x0,m);
 // Forward reachable feature basis by symbolic closure, storing actual words.
 let U=[],ub=new Basis();function addU(v,w){if(ub.add(v)){U.push({v,w});return true;}return false;}
 addU(X,[]);let j=0;for(;;){let size=U.length;for(const p of U.slice())for(let a=0;a<F.length;a++)addU(mul(K[a],p.v),[...p.w,a]);if(U.length===size)break;j++;}let u=U.length;
 A(j<=u-1,"forward horizon");
 for(const p of U){A(feature(act(x0,p.w,F),m).every((x,i)=>x===p.v[i]),"lift direct");for(let a=0;a<F.length;a++){let y=feature(apply(F[a],act(x0,p.w,F)),m);A(mul(K[a],p.v).every((x,i)=>x===y[i]),"lift action");A(rank([...U.map(z=>z.v),y])===u,"forward closure");}}
 const restrict=r=>U.map(p=>dot(r,p.v));
 function observable(restrictFn){let V=[],vb=new Basis();function add(r,w,h){let v=restrictFn(r);if(vb.add(v))V.push({r,v,w,h});}
 add(one,[],-1);H.forEach((r,i)=>add(r,[],i));let r0=V.length,k=0;
 for(;;){let size=V.length;for(const p of V.slice())for(let a=0;a<F.length;a++)add(rowmul(p.r,K[a]),[a,...p.w],p.h);if(V.length===size)break;k++;}
 A(k<=V.length-r0,"back horizon");return {V,r0,k};
 }
 let {V,r0,k}=observable(restrict),global=observable(x=>x),r=V.length;A(r<=u&&r<=global.V.length,"rank bounds");
 if(r<global.V.length)reductions++;if(r===1)zero++;
 // Independent direct prefix enumeration, with no symbolic lift matrices.
 let wp=words(F.length,j),directP=wp.map(w=>({w,x:act(x0,w,F)})),pb=new Basis(),P=[];
 for(let p of directP)if(pb.add(feature(p.x,m)))P.push(p);
 A(P.length===u,"independent forward rank");wordCols+=wp.length;
 if(j>0)A(rank(words(F.length,j-1).map(w=>feature(act(x0,w,F),m)))<u,"forward first plateau");
 let suff=words(F.length,k);
 function directRead(x,w,h){return h<0?1n:dot(H[h],feature(act(x,w,F),m));}
 let Hankel=[P.map(()=>1n)];for(let w of suff)for(let h=0;h<H.length;h++)Hankel.push(P.map(p=>directRead(p.x,w,h)));
 A(rank(Hankel)===r,"independent Hankel rank");wordRows+=Hankel.length;
 if(k>0){let M0=[P.map(()=>1n)];for(let w of words(F.length,k-1))for(let h=0;h<H.length;h++)M0.push(P.map(p=>directRead(p.x,w,h)));A(rank(M0)<r,"back first plateau");}
 let RB=V.map(p=>p.v),read=H.map(h=>combinations(RB,restrict(h))),trans=K.map(Ka=>V.map(p=>combinations(RB,restrict(rowmul(p.r,Ka)))));
 let test=words(F.length,Math.min(j+2,5)).map(w=>({w,x:act(x0,w,F)})),ys=test.map(p=>V.map(q=>directRead(p.x,q.w,q.h)));
 function evalRel(c,y){return dot(c.num,y);}
 for(let i=0;i<test.length;i++){let p=test[i],y=ys[i],phi=feature(p.x,m);A(y.every((v,h)=>v===dot(V[h].r,phi)),"direct receipt");A(y[0]===1n,"constant");
 for(let h=0;h<H.length;h++){A(evalRel(read[h],y)===read[h].den*directRead(p.x,[],h),"readout");relationChecks++;}
 for(let a=0;a<F.length;a++)for(let h=0;h<V.length;h++){let v=directRead(apply(F[a],p.x),V[h].w,V[h].h);A(evalRel(trans[a][h],y)===trans[a][h].den*v,"affine execution");relationChecks++;}
 }
 for(let i=0;i<test.length;i++)for(let b=0;b<i;b++){let eq=ys[i].every((v,h)=>v===ys[b][h]);let obs=suff.every(w=>H.every((_,h)=>directRead(test[i].x,w,h)===directRead(test[b].x,w,h)));A(eq===obs,"pair future");pairChecks++;}
 systems++;let hk=(global.V.length-1)+"/"+(r-1);hist[hk]=(hist[hk]||0)+1;
 if(full)raw.push({label,n,d,F:F0,x0:x00,H:H0,m,K,U,j,V,k,r0,globalRank:global.V.length,globalDepth:global.k,P,Hankel,read,trans,test,ys});
 return {u,r,j,k,global:global.V.length};
}
const f=(A,b)=>({A,b});
let examples={};
function ex(label,n,d,F,x,H){let m=mono(n,d);let rows=H.map(terms=>m.map(e=>terms.filter(t=>t[0].join(",")===e.join(",")).reduce((s,t)=>s+t[1],0)));return examples[label]=run(label,n,d,F,x,rows);}
let e=ex("diagonal-known-zero",2,1,[f([[2,0],[0,3]],[0,0])],[1,0],[[[[1,0],1],[[0,1],1]]]);A(e.r===2&&e.global===3,"strict rank");
e=ex("diagonal-on-line",2,2,[f([[1,0],[0,1]],[1,1])],[0,0],[[[[2,0],1],[[1,1],-2],[[0,2],1]]]);A(e.r===1&&e.global===2,"zero readout");
e=ex("fixed-point",2,2,[f([[2,0],[0,3]],[-1,-2])],[1,1],[[[[2,0],1],[[0,2],1]]]);A(e.u===1&&e.r===1,"fixed");
e=ex("quadratic-translation",1,2,[f([[1]],[1])],[0],[[[[2],1]]]);A(e.r===3&&e.k===1,"quadratic");
e=ex("reflection-orbit",1,4,[f([[-1]],[0])],[2],[[[[4],1],[[1],1]]]);A(e.u===2&&e.r===2&&e.global===3,"reflection");
e=ex("two-noncommuting",2,2,[f([[1,1],[0,1]],[1,0]),f([[1,0],[1,1]],[0,1])],[0,0],[[[[2,0],1],[[0,2],1]]]);A(e.r<=e.u,"noncommute");
for(let d=3;d<=6;d++){let e=ex("sharp-translation-"+d,1,d,[f([[1]],[1])],[0],[[[[d],1]]]);A(e.u===d+1&&e.j===d&&e.r===d+1&&e.k===d-1,"sharp horizons");}
e=ex("no-actions",2,2,[],[3,-2],[[[[2,0],1],[[0,2],1]]]);A(e.u===1&&e.r===1&&e.j===0&&e.k===0,"known singleton");
let seed=596;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}function val(){return rng()%5-2;}
for(let n=1;n<=3;n++)for(let d=1;d<=(n===3?2:3);d++)for(let it=0;it<10;it++){
 let F=Array.from({length:it%2+1},()=>f(Array.from({length:n},()=>Array.from({length:n},val)),Array.from({length:n},val))),x=Array.from({length:n},val),D=mono(n,d).length,H=Array.from({length:it%3+1},()=>Array.from({length:D},val));
 if(it===0){F=F.map(g=>f(g.A.map((row,i)=>row.map((v,j)=>i===n-1?0:j===n-1?0:v)),g.b.map((v,i)=>i===n-1?0:v)));x[n-1]=0;}
 run("seed:"+n+":"+d+":"+it,n,d,F,x,H);
}
const summary={run:596,checks,systems,reductions,zero,wordCols,wordRows,relationChecks,pairChecks,examples,hist};
console.log(JSON.stringify(full?{summary,groups:raw}:summary,(_,v)=>typeof v==="bigint"?v.toString():v));
```

## Compact exact result
```json
{"run":596,"checks":71445,"systems":91,"reductions":23,"zero":9,"wordCols":513,"wordRows":507,"relationChecks":27503,"pairChecks":32170,"examples":{"diagonal-known-zero":{"u":2,"r":2,"j":1,"k":0,"global":3},"diagonal-on-line":{"u":3,"r":1,"j":2,"k":0,"global":2},"fixed-point":{"u":1,"r":1,"j":0,"k":0,"global":5},"quadratic-translation":{"u":3,"r":3,"j":2,"k":1,"global":3},"reflection-orbit":{"u":2,"r":2,"j":1,"k":0,"global":3},"two-noncommuting":{"u":6,"r":6,"j":2,"k":2,"global":6},"sharp-translation-3":{"u":4,"r":4,"j":3,"k":2,"global":4},"sharp-translation-4":{"u":5,"r":5,"j":4,"k":3,"global":5},"sharp-translation-5":{"u":6,"r":6,"j":5,"k":4,"global":6},"sharp-translation-6":{"u":7,"r":7,"j":6,"k":5,"global":7},"no-actions":{"u":1,"r":1,"j":0,"k":0,"global":2}},"hist":{"2/1":4,"1/0":7,"4/0":1,"2/2":17,"5/5":9,"3/3":15,"4/4":1,"6/6":2,"1/1":10,"0/0":1,"3/1":1,"3/2":2,"5/2":2,"5/3":1,"4/3":1,"9/9":13,"9/3":1,"9/6":1,"6/5":2}}
```
