# Run 629 — General stochastic finite-stage receivers on reachable law hulls

## Why and source boundary

Run 628 derived a finite-stage survival-coordinate Passport receipt from a particular threshold and consumption contract. Frozen V1 §§3–5 require exact receiver behavior and lawful continuation. BM-REF-036–038 already give the full-carrier stochastic evidence, invariant effect row space and normalized update; BM-REF-088 already uses prefix/suffix spaces for an order witness, and BM-REF-624/645/719 give deterministic finite-horizon Hankel constructions. The difference investigated here is a finite public stage graph whose next stage is selected by the observed outcome, restricted initial laws and reachable conditional prior hulls, and simultaneous local normalization/reduction. We do not claim the standard weighted-automaton rank method, linear filtering, or matrix rank as new mathematics. This result unifies those methods for the stated native receiver contract. No physical or calibrated real-world law is asserted.

## 1. Native public stages and stochastic instruments

Let S be a finite directed acyclic stage graph, with initial stage s0. Each stage has n_s finite hidden states and a known set of available actions, selected by public stage only. At s, action a has finitely many observable outcomes y and a public successor t=t(s,a,y), with an n_t by n_s matrix M_{s,a,y} having nonnegative entries. Instrument normalization is Σ_y 1_t^T M_{s,a,y}=1_s^T for each s,a. Terminal stages have no further actions. The public stage and action/outcome history are known; no extra hidden availability, noise mode or observations. Let P0 be a nonempty set of normalized initial laws. The finite generator fixtures below allow its convex hull, including mixtures not individually observed. At a given s, the stagewise receiver is required to work on the declared reachable-law hull, not just a finite list of realized prior vectors. No inference is made about laws outside this domain.

For a native path of actions and outcomes w from s0 to s, write x_w=M_w p, p∈P0, in unnormalized coordinates. Its probability is ℓ_w=1^T x_w. If positive the conditional law is x_w/ℓ_w. A zero-likelihood branch does not have a conditional law. The empty prefix is included. Paths not following the public stage graph are excluded. A suffix v starts at the current stage and follows edge labels; its likelihood row is e_v=1^T M_v, with the empty suffix e_empty=1_s^T. Observed probabilities for adaptive policies are constructed from native suffix paths; public policy decisions may depend on the full observed history, not hidden truth.

## 2. Forward reachable span and normalized hull

Define U_s=span{x_w : w ends at s, p∈P0}. In topological order start U_s0=span P0 and propagate M_e U_s into each U_t, summing contributions at a merged stage. Include P0 at s0, no other starting laws. Linear maps commute with span, so induction on the graph gives precisely the actual prefix span. Every native vector is nonnegative; a zero mass is the zero vector and does not contribute. A stage with U_s={0} cannot be reached under the declared initial laws. It requires no active receipt.

For a nonempty stage let X_s=conv{x_w/ℓ_w : ℓ_w>0} or a declared convex set with that same affine hull and nonnegative normalized laws. For the successor update theorem take the exact convex hull (or an invariant domain explicitly checked). Then

    aff X_s = U_s ∩ { x : 1_s^T x=1 }.

Indeed normalized reachable vectors span the same U_s, as each nonzero prefix differs by a positive scalar. A linear combination of them having mass one has coefficients summing to one, hence is an affine combination. The reverse inclusion follows immediately. Thus dim aff X_s=dim U_s−1 when nonempty. This formula concerns affine hull and is not a claim that every point in the affine subspace is a nonnegative law or a reachable conditional belief.

## 3. Backward effects and exact transcript quotient

In reverse topological order define

    V_s = span({1_s^T} ∪ { v M_e : e=(s,a,y,t), v∈V_t }).

Induction gives exactly the span of native suffix likelihood rows: a nonempty suffix decomposes into one edge followed by a lawful suffix, and the empty suffix is present. There is no need to retain all words when a basis suffices. For p,q in X_s, all native suffix event probabilities agree iff (p−q) annihilates V_s. In one direction every chosen word's likelihood is an effect; in the other a fixed path can be asked by choosing its actions along the prescribed outcomes and choosing arbitrary valid actions off that path. Equality of adaptive traces follows because their probabilities are the same word effects, multiplied by policy randomization if any. Conditional continuation probabilities are ratios of longer-word probabilities to the positive evidence, with identically impossible paths on both laws when evidence is zero. This is equality of observable probability laws, not hidden world identification.

For bases U (columns) of U_s and V (rows) of V_s, set r_s=rank(VU). This depends on each reachable law hull, not just the full native carrier. Equivalently let H_s be the finite matrix whose columns are actual reachable nonzero prefix weights and rows actual native suffix likelihoods (empty suffix included). Each entry is the joint prefix/suffix path probability for its specified initial law and native actions. Replacing either actual generating set by a spanning basis preserves rank, hence rank H_s=r_s. For infinite P0 the finite-dimensional rank means the supremum over finite submatrices and is attained by finite spanning subsets. Normalizing each nonzero column changes rank by a nonzero scalar only. Independent prefix/suffix generation does not require that all suffixes be executed in one policy.

## 4. Minimum affine probabilistic receipt

For nonempty stages the constant row is nonzero on U_s, so r_s≥1. Choose rows W_s of V_s whose restrictions to U_s form a basis and whose first row is 1_s^T. The full homogeneous receiver W_s x has r_s coordinates, the first being 1 on normalized beliefs. It recovers every native suffix probability by linear combination. Therefore r_s−1 free affine real coordinates suffice on X_s. They describe the observable quotient, not necessarily the full belief.

They are necessary even with arbitrary decoding on the convex hull X_s. Let T_s=U_s∩ker 1_s^T be the tangent linear space of its affine hull. The full effect map restricted to T_s has rank r_s−1: removing the independent constant direction accounts for one dimension. Consider an affine encoder R:X_s→R^k, k<r_s−1. On T_s its linear part cannot have kernel contained in the effect kernel, since that containment would imply rank(R|T_s)≥r_s−1. Pick z in ker(R|T_s) for which some native effect does not vanish. A point in the relative interior of X_s admits sufficiently small perturbations in both directions ±εz, so both laws lie in X_s, share receipt, and give different effect values. This contradicts exact recovery. The relative-interior fact follows by choosing affinely independent members spanning aff X_s and using an interior point of their simplex, whose small relative ball lies in X_s. No closedness is needed.

If instead the domain is the original nonconvex subset of reachable beliefs and arbitrary nonlinear decoding is allowed, this rank lower bound does not follow. In particular, a domain consisting only of the three point masses e1,e2,e3 with three distinct noiseless terminal outputs gives r=3, yet the scalar affine code R(p)=p2+2p3 maps them to 0,1,2 and an arbitrary lookup decoder recovers the outputs. It is not an exact code on their convex hull: e2 and (e1+e3)/2 collide. If one requires affine decoding of all effects on the original nonconvex set, the equality of affine maps extends to its affine hull and the same rank lower bound applies. The result is not a binary-bit claim; real affine coordinates and finite discrete labels are different resources. For a homogeneous linear receipt with linear decoding on unnormalized reachable masses (or their conic hull), the analogous rank lower bound is r_s, including mass.

## 5. Stage-local exact update

For every edge e=(s,a,y,t) between nonempty stages, M_e U_s⊆U_t. Each row of W_t M_e lies in V_s, so its restriction to U_s has a unique representation in the restricted row basis W_s. Stack those coefficients into C_e:

    W_t M_e x = C_e W_s x  for every x∈U_s.

This equality need not hold on the ambient full carrier. The unnormalized receiver advances linearly. Given normalized receipt z=W_s p (z1=1), the outcome probability is (C_e z)_1. If positive,

    z' = C_e z / (C_e z)_1.

The first coordinate returns to one. If zero, the branch is impossible and no posterior is defined. If t is unreachable, M_e U_s={0}, hence that edge has identically zero evidence under the declared domain. This gives one exact finite-stage execution engine; it preserves arbitrary adaptive transcript laws because the correct conditional law and evidence descend at every step. For p in X_s=conv normalized reachable laws, the positive-evidence posterior belongs to X_t: applying M_e to a convex combination, dropping zero components and dividing by mass gives a convex combination of those constituent posteriors with weights proportional to their input weights times evidence. Thus the convex carrier closes locally. A different declared convex enlargement requires a separate closure check. Unknown/revised instruments or hidden status-dependent policies require new U,V and a new contract; no silent scope change.

### Worked reset example

Three hidden states at s1 can, if considered in isolation, be distinguished by two deterministic binary probes of state {2,3} and state {3}; the full effect rank is 3. Suppose every path from the permitted initial stage that reaches s1 resets its state to e1, so U_s1=span{e1}. Then restricted rank is 1 and zero free affine coordinates suffice at s1: all later law predictions are known from public stage alone. The full-carrier rank would require two unnecessary coordinates. At a merged stage reached from different outcomes, by contrast, union the spans of all admissible branches before selecting the local basis; ignoring one branch can lose a required distinction. The replay includes this reset control and an unreachable-stage control.

## 6. Exact replay and comparison

The synthetic instrument generator uses seven public nodes (one root, two per next layer), depth three, 2–4 native states per node, two actions and two outcomes on each nonterminal node; outcome and action select successors. Nonnegative integer matrices have column totals across outcomes equal to four, so the actual probabilities are numerator/4. Priors are integer mass vectors divided by four. Independent native path listing traverses the instruments directly and calculates suffix event probabilities by action/outcome words. Forward/backward spaces use separate basis recursions. BigInt fraction-free elimination checks span ranks, and an independently computed expanding nonzero-minor rank checks the native Hankel. Scaling rows by positive powers of four and columns by positive evidence denominators preserves rank. Reduced matrix coefficients are computed by exact Cramer row replacement on an invertible restriction minor; stored integer coefficients are divided by the displayed determinant and by four for an actual instrument step. For normalized coordinates both factors cancel, while evidence includes them. Native path replay compares the scaled update, positive-evidence ratio, zero-evidence handling and adaptive policies, with extra unnormalized sums producing convex-mixture posterior controls. The test representation of unnormalized masses is integer-scaled, never floating probability approximation. The exact counts below describe these fixtures only, not security, physical or performance guarantees.

The rank method is a standard reachable/observable realization technique, and the normalization is ordinary Bayesian conditioning. The new integration here relative to the earlier handbook scope is the public outcome-dependent graph, restricted law hull, stage-specific restricted rank, exact local instrument update including zero evidence, and the explicit convex versus nonconvex lower-bound boundary. No general optimal nonlinear encoding, infinite-time rank closure, or advantage over standard filtering algorithms has been shown.

## 7. Reproduction

Save the following program as run629.js and execute with Node.js. The --full switch emits all instrument numerators, priors, stage counts/ranks, basis rows, reduced maps and policy leaf weights. The compact result is the exact original summary. The full replay gives synthetic fixtures only; no personal records or external measurements.


```js
// Run 629: integer-scaled finite stochastic instrument; Node.js [--full].
let seed=6292026,checks=0,rankChecks=0,updateChecks=0,zero=0,policyChecks=0,prefixCount=0,suffixCount=0,stages=0,restricted=0,empty=0,mixes=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(c,m){checks++;if(!c)throw Error(m)}
const D=4n, one=n=>Array(n).fill(1n),sum=v=>v.reduce((a,b)=>a+b,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])), mv=(M,x)=>M.map(r=>dot(r,x)),rm=(v,M)=>M[0].map((_,j)=>sum(v.map((x,i)=>x*M[i][j]))),tr=A=>A.length?A[0].map((_,i)=>A.map(r=>r[i])):[];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function canon(v){let g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v}
function rank(A){if(!A.length)return 0;let C=A.map(r=>r.slice()),i=0;for(let j=0;j<C[0].length&&i<C.length;j++){let p=C.findIndex((r,k)=>k>=i&&r[j]!==0n);if(p<0)continue;[C[p],C[i]]=[C[i],C[p]];for(let k=i+1;k<C.length;k++)if(C[k][j]){let a=C[i][j],b=C[k][j];C[k]=canon(C[k].map((v,l)=>a*v-b*C[i][l]))}i++}return i}
function basis(rows){let b=[];for(let r of rows)if(rank([...b,r])>b.length)b.push(r);return b}
function det(A){if(A.length===0)return 1n;if(A.length===1)return A[0][0];return sum(A[0].map((a,j)=> (j%2?-a:a)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))))}
// Independent minor-based rank: extend a nonzero minor by one row and column.
function minorRank(A){if(!A.length||!A[0].length)return 0;let R=[],C=[];while(true){let found=false;for(let i=0;i<A.length&&!found;i++)if(!R.includes(i))for(let j=0;j<A[0].length&&!found;j++)if(!C.includes(j)){let r=[...R,i],c=[...C,j];if(det(r.map(ii=>c.map(jj=>A[ii][jj])))!==0n){R=r;C=c;found=true}}if(!found)return R.length}}
function unit(n,i){return Array.from({length:n},(_,j)=>i===j?D:0n)}
function randomLaw(n){let x=Array(n).fill(0n);for(let z=0;z<4;z++)x[rnd(n)]++;return x}
function make(i){let n=Array.from({length:7},()=>2+rnd(3)),actions=Array.from({length:7},()=>[]);if(i===0)n=Array(7).fill(3);
for(let s=0;s<5;s++){let depth=s===0?0:s<3?1:2;let next=depth===0?1:depth===1?3:5;
for(let a=0;a<2;a++){let t=i===1&&s===0?[1,2]:[next+(a%2),next+((a+1)%2)],M=t.map(v=>Array.from({length:n[v]},()=>Array(n[s]).fill(0n)));
for(let j=0;j<n[s];j++)for(let b=0;b<4;b++){let y=rnd(2),k=rnd(n[t[y]]);if(i===0&&s===0){y=0;k=0}if(i===0&&s===1){y=(a===0?+!!j:+(j===2));k=0}if(i%9===1&&s===0){y=0;k=0}if(i%13===2&&s===0){y=0}k=k%n[t[y]];M[y][k][j]++}
actions[s].push(t.map((z,y)=>({t:z,M:M[y]})));}}
let P=i===0?Array.from({length:n[0]},(_,j)=>unit(n[0],j)):Array.from({length:1+rnd(4)},()=>randomLaw(n[0]));if(i%5===0)P=Array.from({length:n[0]},(_,j)=>unit(n[0],j));return {n,actions,P}}
let full=[];
for(let i=0;i<96;i++){let {n,actions,P}=make(i);let native=Array.from({length:7},()=>[]),prefix=Array.from({length:7},()=>[]),U=Array.from({length:7},()=>[]),V=Array.from({length:7},()=>[]),W=Array.from({length:7},()=>[]),words=Array.from({length:7},()=>[]),edges=Array.from({length:7},()=>[]);P.forEach((x,j)=>native[0].push({x,w:'p'+j}));
// Independent native path listing and compressed forward recursion.
for(let s=0;s<7;s++){prefix[s]=native[s].filter(o=>sum(o.x)>0n);prefixCount+=prefix[s].length;for(let a=0;a<actions[s].length;a++){for(let j=0;j<n[s];j++)ok(sum(actions[s][a].flatMap(e=>e.M.map(r=>r[j])))===D,'instrument');for(let y=0;y<2;y++){let e=actions[s][a][y];for(let o of prefix[s])native[e.t].push({x:mv(e.M,o.x),w:o.w+'/'+a+y})}}}
U[0]=basis(P);for(let s=0;s<7;s++){U[s]=basis(U[s]);for(let a of actions[s])for(let e of a)U[e.t].push(...U[s].map(x=>mv(e.M,x)))}
function directWords(s){let out=[[]];for(let a=0;a<actions[s].length;a++)for(let y=0;y<2;y++)for(let w of directWords(actions[s][a][y].t))out.push([[a,y],...w]);return out}
function actual(s,x,w){for(let [a,y] of w){let e=actions[s][a][y];x=mv(e.M,x);s=e.t}return sum(x)}
for(let s=6;s>=0;s--){let v=[one(n[s])];for(let a of actions[s])for(let e of a)for(let w of V[e.t])v.push(rm(w,e.M));V[s]=basis(v);words[s]=directWords(s);suffixCount+=words[s].length;
let nativeEffects=words[s].map(w=>Array.from({length:n[s]},(_,j)=>actual(s,unit(n[s],j).map(z=>z/D),w)));
ok(rank(nativeEffects)===V[s].length&&rank([...nativeEffects,...V[s]])===V[s].length,'backward');
let p=prefix[s].map(o=>o.x);ok(rank(p)===U[s].length&&rank([...p,...U[s]])===U[s].length,'forward');if(!p.length){empty++;ok(U[s].length===0,'empty support');continue}stages++;
let evalr=r=>U[s].map(x=>dot(r,x));let wr=[];for(let v0 of V[s])if(rank([...wr.map(evalr),evalr(v0)])>wr.length)wr.push(v0);W[s]=wr;
let H=words[s].map(w=>p.map(x=>actual(s,x,w)));let hRank=minorRank(H);rankChecks++;ok(hRank===wr.length&&rank(H)===wr.length,'native Hankel');if(hRank<V[s].length)restricted++;
ok(wr[0].every(v=>v===1n),'constant first');for(let j=0;j<wr.length;j++)ok(rank(wr.slice(0,j).map(evalr))===j,'prefix rank');
}
if(i===0)ok(V[1].length===3&&W[1].length===1,'reset example');if(i===1)ok(U[2].length===0&&W[2].length===0,'unreachable stage');
// Reduced matrices on reachable subspace using exact Cramer coefficients.
for(let s=0;s<7;s++){if(!W[s].length)continue;let E=W[s].map(w=>U[s].map(x=>dot(w,x))),cols=basis(tr(E));let selected=[];for(let j=0;j<E[0].length;j++)if(rank([...selected.map(k=>tr(E)[k]),tr(E)[j]])>selected.length)selected.push(j);
let B=E.map(r=>selected.map(j=>r[j])),dd=det(B);ok(dd!==0n&&B.length===W[s].length,'basis minor');
for(let a=0;a<actions[s].length;a++){edges[s][a]=[];for(let y=0;y<2;y++){let e=actions[s][a][y],target=W[e.t];let C=target.map(w=>{let z=rm(w,e.M),evalZ=selected.map(j=>dot(z,U[s][j]));return B.map((_,k)=>det(B.map((r,j)=>j===k?evalZ:r)))});
edges[s][a][y]={t:e.t,C,dd};let tests=prefix[s].map(o=>o.x);if(tests.length>1){tests.push(tests[0].map((v,j)=>v+tests[tests.length-1][j]));mixes++}
for(let x of tests){let v=mv(W[s],x),xn=mv(e.M,x),mass=sum(xn);if(!mass)zero++;if(!target.length){ok(mass===0n,'empty successor');continue;}let nativeV=mv(target,xn),rx=mv(C,v);for(let j=0;j<rx.length;j++){ok(rx[j]===dd*nativeV[j],'reduced numerator');updateChecks++;if(mass)ok(rx[j]*mass===rx[0]*nativeV[j],'normalized ratio')}ok(rx[0]===dd*mass,'evidence');}
}}}
// Independently walk adaptive policy selected by history code. Track common rational scale for reduced coordinates.
let pol=[];
for(let z=0;z<P.length;z++)for(let k=0;k<4;k++){let leaves=[];function walk(s,x,v,den,history){let mass=sum(x);if(!mass){ok(v.length===0||v.every(q=>q===0n),'zero trace');return}
ok(v.every((q,j)=>q===den*dot(W[s][j],x)),'adaptive reduced trace');policyChecks++;
if(!actions[s].length){leaves.push([history,mass.toString()]);return}let a=(k+history.split('1').length+s)%2;for(let y=0;y<2;y++){let e=actions[s][a][y],r=edges[s][a][y];walk(e.t,mv(e.M,x),mv(r.C,v),den*r.dd,history+y)}}
walk(0,P[z],mv(W[0],P[z]),1n,'');ok(sum(leaves.map(l=>BigInt(l[1])))===D**4n,'policy total');pol.push({z,k,leaves});}
full.push({i,n,P,actions,counts:prefix.map(p=>p.length),ranks:W.map(w=>w.length),forward:U.map(b=>b.length),backward:V.map(b=>b.length),W,edges,pol});
}
let compact={run:629,seed:6292026,fixtures:96,checks,stages,empty,prefixCount,suffixCount,rankChecks,restricted,updateChecks,zero,policyChecks,mixes,reset:full[0].ranks,resetBackward:full[0].backward};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

```

## Original compact result

```json
{"run":629,"seed":6292026,"fixtures":96,"checks":102322,"stages":671,"empty":1,"prefixCount":19079,"suffixCount":13344,"rankChecks":671,"restricted":105,"updateChecks":29650,"zero":377,"policyChecks":13630,"mixes":1852,"reset":[1,1,1,2,2,1,1],"resetBackward":[1,3,3,3,3,1,1]}
```
