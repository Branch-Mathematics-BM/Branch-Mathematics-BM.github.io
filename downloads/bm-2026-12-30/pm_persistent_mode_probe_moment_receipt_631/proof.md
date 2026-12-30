# Run 631 — Persistent latent channel mode, nonconsuming probe moment receiver

## Why and native scope

Runs 622, 625 and 628 examine known memoryless capacity probes and consumption; Run 629 gives a general finite-stage stochastic instrument receiver on a public graph. Earlier shared-law diagnostics warned that a fixed unknown law is not the same as resampling one per observation. This run derives explicit coordinates for a persistent latent channel mode. It restricts to nonconsuming probes, so hidden capacity stays fixed. This is a declared submodel, not a replacement for the consuming-command law in Run 628. The result uses ordinary mixed Bernoulli probabilities, polynomial evaluation and finite-support interpolation. No novelty claim or real channel calibration follows.

Let L be hidden nonnegative integer capacity (possibly ∞), Z a member of a finite set of channel modes. A joint initial distribution of (L,Z) is arbitrary on a declared carrier; L and Z can be correlated. One latent mode and one capacity remain fixed for the entire run. There are m≥1 nonconsuming binary probes a=1,...,m, each with a positive integer threshold k_a and known row probabilities c_{z,a}^+ and c_{z,a}^- in [0,1] for a positive observation conditional on truthful comparison 1[L≥k_a]. The conditional observation probabilities are

    θ_a(L,Z) = c_{Z,a}^+ if L≥k_a, else c_{Z,a}^-.

Given the world and the chosen actions, channel emissions are independent Bernoulli trials with the corresponding parameters; formally, the conditional law of each next symbol given previous history and world is that row. No Attempt, consumption, recharge, hidden drift, extra observation, outcome-dependent availability or side information. All commands count equally. A policy selects probes based on public observed history and independent randomness.

The response vector θ=(θ_1,...,θ_m) has finitely many realized distinct values X={x_1,...,x_N}⊆[0,1]^m, even if L has infinite support: the finite threshold family induces finitely many nested truth bins and Z is finite. Only realized response vectors on the allowed world carrier count (not all Cartesian combinations if disallowed). Let p_i be the initial aggregate probability of response x_i. All worlds with the same θ give the same law of every transcript. This collapse concerns observable behavior, not recovery of the hidden capacity or physical mode.

## 1. Polynomial moments are exactly the finite-horizon law receipt

For a multi-index α∈N_0^m define |α|=Σ α_a, θ^α=∏ θ_a^{α_a}, and

    M_α(p) = E_p θ^α = Σ_i p_i x_i^α.
    I_T = {α : |α|≤T}.

The empty monomial M_0=1 is included. Powers with exponent zero are one, including at a zero coordinate. For initial response laws p,q, the following are equivalent:

1. All adaptive policy transcript laws using at most T commands agree.
2. M_α(p)=M_α(q) for every α∈I_T.

Proof of sufficiency: for a fixed realized path of actions a_j and symbols y_j, the conditional path probability at θ is the product of θ_{a_j} when y_j=1 and (1−θ_{a_j}) when y_j=0, possibly times policy factors independent of θ conditional on the path. This is a polynomial of total degree ≤T. Its expectation is determined by the listed moments. This holds for every path of any adaptive policy, including randomized choices, and determines its transcript law. Policy randomization may be averaged over the same independent randomness. For necessity, for each α perform the fixed probe word using a exactly α_a times and consider the event all observed symbols are positive. Its probability is M_α. The number of commands is |α|≤T, so equality of all transcript laws forces equality of these moments. The empty index is automatic for normalized priors. Thus adaptation cannot improve the equivalence relation through a horizon, although it may improve discrimination probability under a particular prior pair; this result does not determine optimal Bayes TV. It does not say that a single policy observes all moments within T.

## 2. Exact finite-stage update closure

At a public stage with T remaining probes keep M_α for α∈I_T. Probe a gives positive evidence probability M_{e_a} and negative probability 1−M_{e_a}. For a positive-probability outcome,

    positive: M'_α = M_{α+e_a}/M_{e_a},
    negative: M'_α = (M_α−M_{α+e_a})/(1−M_{e_a}),
    α∈I_{T−1}.

Proof: conditional Bayes weighting of response mass at x_i is x_{i,a} for a positive symbol and 1−x_{i,a} for a negative symbol, followed by dividing by evidence. Multiplying these factors by θ^α yields the displayed moments. All required indices have degree ≤T, so the representation advances without reconstructing the entire response law. If evidence is zero, that outcome is impossible under that law and has no posterior. The unnormalized version multiplies the response mass and replaces division with retaining evidence; the constant coordinate is then total mass, negative evidence is M_0−M_{e_a}, and update numerators are the same. If comparing two prior laws one must retain relative unnormalized likelihoods as well as any normalized receipt.

Because the moment rows obey linear relations on the finite declared response set, a basis including the constant can replace the complete monomial collection at each stage: reconstruct the moments linearly on the same carrier before applying these updates, then keep a next-stage basis. No claim is made of a single fixed stage-free compact coordinate set, or of exact finite numerical precision for arbitrary real prior probabilities.

Worked example: one nonconsuming probe and fixed latent θ, p mass 1/2 at 0 and 1/2 at 1, q mass 1 at 1/2. Both M_1=1/2, but M_2(p)=1/2 and M_2(q)=1/4. After the first positive outcome, at horizon T=2 the next M'_1 is M_2/M_1=1 under p and 1/2 under q. After a second positive, the transcript probabilities are 1/2 and 1/4. Both initial models have the same single-call status probabilities, yet persistent latent state yields distinct multi-call observations. An independent redraw of the whole θ before every probe would instead give second-positive-pair probability M_1²=1/4. Here L is fixed in both cases, so this example is also a channel-mode redraw contrast.

For a repeated probe a, fixed-world pair positivity minus independent whole-world redraw positivity equals M_{2e_a}−M_{e_a}²=Var(θ_a), nonnegative and strictly positive if θ_a varies with positive prior mass. Redrawing only latent Z conditional on an unchanged random capacity can retain some correlation through L; it is a different model and cannot blindly be equated with whole-world redraw. Distinct one-query row marginals alone do not specify the correlation of channel modes across calls.

Another example uses two capacity bins L=0,1, one Probe_1 and two modes z=0,1. Mode 0 has rows (false=0,true=1), mode 1 inverts them (false=1,true=0). The worlds (0,0) and (1,1) both have θ=0 and are forever observationally identical, despite different capacities. A law equally mixing those two worlds and another equally mixing (0,1),(1,0) have identical separate marginals of L and Z but distinct response distributions (the second law has θ=1). Even the first observed symbol distinguishes these correlated laws. This verifies why source marginals or averaged modes cannot substitute for the joint world law.

## 3. Affine dimension of the finite-horizon observable law

Let E_T be the matrix with rows indexed by I_T, columns by the distinct response points x_i, and entry x_i^α. Its constant row is all ones. By Section 1 the complete finite-horizon law is E_T p. Define r_T=rank E_T. The affine dimension of its range over the full probability simplex on the N actual points is exactly r_T−1. Indeed the domain tangent space is ker 1^T, and E_T restricted to it has rank r_T−1; the missing one dimension is the independent mass coordinate. More explicitly E_T maps the full vector space onto its r_T-dimensional range, and the image of the tangent space is exactly the mass-zero slice of that range because the first output coordinate is input mass. The simplex has relative interior, so its affine span is the whole mass-one slice and its image has the dimension claimed.

An exact affine probability-law encoder must have at least r_T−1 free real coordinates, even if its decoder is arbitrary. Otherwise its tangent kernel includes a direction with nonzero E_T output; a sufficiently small perturbation in that direction at the uniform prior stays inside the simplex, yielding two laws with same encoder but different moments. Keeping basis rows including the constant attains the bound. If only a nonconvex restricted subset of priors is allowed, this particular lower bound for arbitrary decoding does not follow; Run 629 establishes the corresponding convex reachable-hull qualification. If a convex restricted prior set with affine span given by U is declared, use rank of E_T evaluated on that span minus one; no ambient-rank claim.

For deterministic worlds only, at T≥1 equivalence is equality of response vectors: if two vectors differ at any component, the corresponding one-probe probability differs. Thus the deterministic-world behavioral receipt uses N labels, requiring ceil(log₂ N) fixed bits if unrestricted injective labels, and one label for T=0. This does not mean the noisy probes identify a label in one command, or that arbitrary real prior probabilities can be encoded in that many bits. A label for a world, a probabilistic moment coordinate, and a sample-size/confidence requirement remain different resources.

## 4. First horizon and sharp finite recovery

The first horizon at which p,q have different transcript laws is

    T_first = min{|α| : M_α(p)≠M_α(q)}; min empty = ∞.

This follows immediately from the exact equivalence. With N distinct response points, all infinite-horizon trace distinctions are already contained in the moments up to degree N−1. To prove this, choose a linear functional b·x separating all N points. Such b exists since the finitely many bad choices satisfy b·(x_i−x_j)=0, proper hyperplanes. For an explicit argument choose b=(1,t,t²,...,t^(m−1)); for each distinct difference the inner product is a nonzero polynomial in t and has finitely many roots. Choose a real t outside their finite union. For integer-grid response vectors one may instead choose a base larger than the grid numerator to give unique positional encodings.

Put z_i=b·x_i. The Lagrange polynomial

    P_i(x)=∏_{j≠i} (b·x−z_j)/(z_i−z_j)

has total degree N−1 and satisfies P_i(x_k)=δ_ik. Consequently E_p P_i=p_i, the mass at the i-th distinct response point. All p_i are linear combinations of moments of degree at most N−1, so r_{N−1}=N. If p,q differ at a response-point mass, they differ on a moment of degree ≤N−1. If they agree on every response-point mass they are equivalent under all policies. N=1 has no possible distinction between normalized response laws and the constant moment suffices.

This uniform horizon cannot be lowered for arbitrary N-point sets. Let d=N−1≥1 and choose one probe with possible parameter points θ_i=i/d, i=0,...,d. These can be realized by d+1 fixed latent modes with identical true and false row probabilities θ_i and a single fixed capacity. Define signed weights w_i=(-1)^i binom(d,i), and normalize their positive and negative parts separately (equal nonzero sums 2^(d−1)) to obtain priors p and q. For k<d,

    Σ_i w_i i^k=0,

and for k=d the sum equals (-1)^d d!. This follows from the d-th forward difference Δ^d f(0)=Σ_i (-1)^(d−i)binom(d,i)f(i): one difference lowers the degree by one, and applied to x^d successively reduces the leading coefficient by factors d,d−1,...,1. The signed sum for degree d is therefore nonzero. Dividing by d^k and the common mass normalization gives the same zero/nonzero claims for M_k(p)−M_k(q). Thus all policy traces through d−1 coincide, but d repeated positives distinguish, meaning T_first=d exactly. The proof covers arbitrary N; finite replay verifies examples, not a numerical induction. This worst-case degree is not an optimal bound for every response geometry: several probes may give full rank at lower T.

## 5. Exact replay and baseline comparison

The synthetic fixture generator uses capacities 0,1,2,3,∞; 1–3 probes, 1–3 fixed modes and integer channel numerators out of 8, prior masses out of 12, horizons 0–4 (three explicit controls use smaller capacity carriers). It generates monomial rows from response vectors and independently generates path likelihood numerators by the native threshold and fixed mode for every action/symbol word up to the tested horizon. Positive scaling by 8^degree preserves row span, so the independent path rows and monomial rows must have identical rank and span; replay uses exact BigInt elimination. It compares their evaluations on the two prior laws and on all deterministic world pairs. Each update numerator is compared to directly weighted priors with exact evidence, including impossible outcomes. The adaptive policy replay advances integer unnormalized moments against native threshold-driven weighted beliefs, checks leaf masses using independent native path products, and verifies total mass. Separating positional coordinates and Lagrange products check exact response-point indicators and aggregated masses; the explicit sharp construction is separately replayed for N=2,...,12 using exact binomial weights and finite differences. A repeated-probe whole-response-redraw difference is checked as the nonzero variance numerator. These counts describe finite synthetic fixtures, not a measured population or any fitted probability law.

This is standard polynomial moment/interpolation and Bayesian-filter mathematics, placed into the finite-stage Passport/BM receiver contract for fixed latent channel modes. It identifies what must be stored and which distinctions cannot exist under the declared observations. It neither establishes a real security system, nor validates a physical law, nor resolves query-optimal identification under noise. Consuming actions, correlated observations beyond a fixed world, unknown channels, persistent mode transitions or feedback that changes the world require a new calculation (the general instrument formulation of Run 629 is one appropriate baseline). Do not apply the nonconsuming moment recurrence to Attempt without deriving its state transition.

## 6. Reproduction

Save the program below as run631.js and execute with Node.js. The --full switch emits original capacity/mode/channel fixtures, native response coordinates, priors, moment outputs and stage update numerators, adaptive policy leaf weights, ranks and the finite-difference controls. All integer quantities are serialized as decimal strings to retain their precision. No personal or external observational data is embedded.


```js
// Run 631: persistent latent-mode probe moments. Node.js [--full].
const D=8n,Q=12n;
let seed=6312026,checks=0,horizons=0,rankChecks=0,wordRows=0,momentRows=0,posteriorChecks=0,zeroEvidence=0,adaptiveNodes=0,adaptiveLeaves=0,pointPairs=0,duplicates=0,rankDeficits=0,invisible=0,delayed=0,sharpChecks=0,interpolationChecks=0,redrawMismatch=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,m){checks++;if(!v)throw Error(m)}
const sum=a=>a.reduce((s,v)=>s+v,0n),prod=a=>a.reduce((s,v)=>s*v,1n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),degree=a=>a.reduce((s,v)=>s+v,0);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function normalize(a){let g=a.reduce(gcd,0n);return g?a.map(v=>v/g):a}
function basis(rows){let b=[];for(let row of rows){let r=row.slice();for(let {p,v} of b)if(r[p]){let a=v[p],c=r[p];r=normalize(r.map((x,i)=>a*x-c*v[i]))}let p=r.findIndex(x=>x!==0n);if(p>=0)b.push({p,v:normalize(r)})}return b}
function indices(m,T){let r=[];function rec(a,left){if(a.length===m){r.push(a);return}for(let i=0;i<=left;i++)rec([...a,i],left-i)}rec([],T);return r.sort((a,b)=>degree(a)-degree(b)||a.join(',').localeCompare(b.join(',')))}
function mon(x,a){return prod(x.map((t,i)=>t**BigInt(a[i])))}
function plus(a,j){return a.map((v,i)=>i===j?v+1:v)}
function point(f,l,z){return f.ks.map((k,a)=>BigInt(f.channel[z][a][l>=k?1:0]))}
function worlds(f){return f.L.flatMap(l=>f.channel.map((_,z)=>({l,z,theta:point(f,l,z)})))}
function nativeRow(f,W,w){return W.map(({l,z})=>prod(w.map(([a,y])=>{let v=BigInt(f.channel[z][a][l>=f.ks[a]?1:0]);return y?v:D-v})))}
function words(m,T){let all=[[]],level=[[]];for(let t=1;t<=T;t++){level=level.flatMap(w=>Array.from({length:m},(_,a)=>[[...w,[a,0]],[...w,[a,1]]]).flat());all.push(...level)}return all}
function law(n){let a=Array(n).fill(0n);for(let i=0n;i<Q;i++)a[rnd(n)]++;return a}
function unit(n,i){return Array.from({length:n},(_,j)=>i===j?Q:0n)}
const fixtures=[
{name:'persistent vs averaged',L:[0],ks:[1],channel:[[[0,0]],[[4,4]],[[8,8]]],p:[6n,0n,6n],q:[0n,12n,0n]},
{name:'same response different capacity',L:[0,1],ks:[1],channel:[[[0,8]],[[8,0]]],p:[12n,0n,0n,0n],q:[0n,0n,0n,12n]},
{name:'equal separate marginals, changed correlation',L:[0,1],ks:[1],channel:[[[0,8]],[[8,0]]],p:[6n,0n,0n,6n],q:[0n,6n,6n,0n]}
];
for(let i=0;i<102;i++){let m=1+rnd(3),z=1+rnd(3),L=[0,1,2,3,Infinity],ks=Array.from({length:m},()=>1+rnd(5)),channel=Array.from({length:z},()=>Array.from({length:m},()=>[rnd(9),rnd(9)]));let n=L.length*z,p=law(n),q=i%11===0?p.slice():law(n);if(i%9===0){p=unit(n,rnd(n));q=unit(n,rnd(n))}
fixtures.push({name:'generated '+i,L,ks,channel,p,q})}
let full=[];
for(let f of fixtures){let {p,q}=f,W=worlds(f),m=f.ks.length,Theta=W.map(w=>w.theta),N=new Set(Theta.map(t=>t.join(','))).size;duplicates+=W.length-N;
let allT=[];for(let T=0;T<=4;T++){horizons++;let A=indices(m,T),R=A.map(a=>Theta.map(t=>mon(t,a)));let S=words(m,T),B=S.map(w=>nativeRow(f,W,w));momentRows+=R.length;wordRows+=B.length;let e=basis(R),k=basis(B);rankChecks++;ok(e.length===k.length&&basis([...e.map(x=>x.v),...k.map(x=>x.v)]).length===e.length,'native word row space');
let mp=R.map(r=>dot(r,p)),mq=R.map(r=>dot(r,q)),bp=B.map(r=>dot(r,p)),bq=B.map(r=>dot(r,q));
let sameM=mp.every((v,i)=>v===mq[i]),sameW=bp.every((v,i)=>v===bq[i]);ok(sameM===sameW,'law quotient');if(sameM)invisible++;if(e.length<N)rankDeficits++;
for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){let eqM=R.every(r=>r[i]===r[j]),eqW=B.every(r=>r[i]===r[j]);ok(eqM===eqW&&(T===0||eqM===(Theta[i].join(',')===Theta[j].join(','))),'world distinction');pointPairs++}
let stage=[];if(T>0){let sub=indices(m,T-1);for(let prior of [p,q])for(let a=0;a<m;a++)for(let y of [0,1]){let n=Theta.map((t,i)=>prior[i]*(y?t[a]:D-t[a])),Z=sum(n),directZ=dot(nativeRow(f,W,[[a,y]]),prior);ok(Z===directZ,'evidence');if(!Z)zeroEvidence++;
let vals=sub.map(alpha=>{let now=dot(Theta.map(t=>mon(t,alpha)),prior),shift=dot(Theta.map(t=>mon(t,plus(alpha,a))),prior);let expected=y?shift:D*now-shift,actual=dot(Theta.map(t=>mon(t,alpha)),n);ok(expected===actual,'moment numerator update');posteriorChecks++;if(Z)ok(actual*Z===expected*sum(n),'posterior ratio');return expected});stage.push({a,y,Z,vals});}}
allT.push({T,rank:e.length,same:sameM,mp,mq,stage});}
let earliest=allT.find(t=>!t.same)?.T??null;if(earliest&&earliest>1)delayed++;
// Distinct response points recovered by a single formal separating linear form and Lagrange products.
// base D+1 gives exact distinct encodings of integer coordinates.
let keys=Theta.map(t=>sum(t.map((v,j)=>v*(D+1n)**BigInt(j)))),keySet=[...new Set(keys)];ok(keySet.length===N,'linear separator');
for(let k of keySet){let denom=prod(keySet.filter(z=>z!==k).map(z=>k-z));let vals=keys.map(x=>prod(keySet.filter(z=>z!==k).map(z=>x-z)));for(let j=0;j<W.length;j++){ok(vals[j]===(keys[j]===k?denom:0n),'Lagrange indicator');interpolationChecks++}ok(dot(vals,p)===denom*sum(p.filter((_,j)=>keys[j]===k)),'p point mass');ok(dot(vals,q)===denom*sum(q.filter((_,j)=>keys[j]===k)),'q point mass')}
let sameInf=keySet.every(k=>sum(p.filter((_,j)=>keys[j]===k))===sum(q.filter((_,j)=>keys[j]===k)));if(sameInf)ok(earliest===null,'infinite equivalence');
for(let a=0;a<m;a++){let first=dot(Theta.map(t=>t[a]),p),second=dot(Theta.map(t=>t[a]**2n),p);if(second*Q!==first**2n)redrawMismatch++}
// Independent adaptive native path vs descending unnormalized moment receipt, T=4.
let policies=[];for(let prior of [p,q])for(let k=0;k<3;k++){let leaves=[];let n=4;let current=Object.fromEntries(indices(m,n).map(a=>[a.join(','),dot(Theta.map(t=>mon(t,a)),prior)]));
function visit(weights,receipt,t,hist,seq){adaptiveNodes++;let I=indices(m,t);for(let a of I)ok(receipt[a.join(',')]===dot(Theta.map(th=>mon(th,a)),weights),'adaptive receipt');if(!t){adaptiveLeaves++;let mass=sum(weights);ok(mass===dot(nativeRow(f,W,seq),prior),'native leaf likelihood');leaves.push([hist,mass]);return}
let action=(k+hist.split('1').length+t)%m;for(let y of [0,1]){let M={};for(let a of indices(m,t-1)){let v=receipt[a.join(',')],sv=receipt[plus(a,action).join(',')];M[a.join(',')]=y?sv:D*v-sv}let next=weights.map((w,i)=>{let {l,z}=W[i],v=BigInt(f.channel[z][action][l>=f.ks[action]?1:0]);return w*(y?v:D-v)});visit(next,M,t-1,hist+y,[...seq,[action,y]])}}
visit(prior,current,4,'',[]);ok(sum(leaves.map(l=>l[1]))===Q*D**4n,'adaptive total');policies.push({k,leaves})}
full.push({name:f.name,L:f.L.map(l=>Number.isFinite(l)?l:'infinity'),ks:f.ks,channel:f.channel,p,q,N,earliest,sameInf,Theta,allT,policies});
}
ok(full[0].earliest===2&&full[0].allT[1].same&&!full[0].allT[2].same,'mixture delay');
ok(full[1].sameInf&&full[1].N===2,'same response distinct capacity');
ok(full[2].earliest===1,'correlation control');
function choose(n,k){let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}
function factorial(n){let a=1n;for(let i=1;i<=n;i++)a*=BigInt(i);return a}
let sharp=[];
for(let N=2;N<=12;N++){let d=N-1,A=Array.from({length:N},(_,i)=>BigInt(i)),v=A.map((_,i)=>(i%2?-1n:1n)*choose(d,i));let p=v.map(x=>x>0n?x:0n),q=v.map(x=>x<0n?-x:0n);ok(sum(p)===sum(q),'balanced masses');let result=[];for(let k=0;k<=d;k++){let a=dot(A.map(i=>i**BigInt(k)),v);ok(a===(k===d?(d%2?-1n:1n)*factorial(d):0n),'sharp finite differences');sharpChecks++;result.push(a)}sharp.push({N,denominator:d,p,q,deltaNumerators:result})}
const compact={run:631,seed:6312026,fixtures:fixtures.length,checks,horizons,rankChecks,wordRows,momentRows,posteriorChecks,zeroEvidence,adaptiveNodes,adaptiveLeaves,pointPairs,duplicates,rankDeficits,invisible,delayed,sharpChecks,interpolationChecks,redrawMismatch,controls:full.slice(0,3).map(f=>({name:f.name,N:f.N,earliest:f.earliest,sameInf:f.sameInf,ranks:f.allT.map(t=>t.rank)})),sharp};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

```

## Original compact result

```json
{"run":631,"seed":6312026,"fixtures":105,"checks":147494,"horizons":525,"rankChecks":525,"wordRows":67869,"momentRows":3720,"posteriorChecks":18420,"zeroEvidence":116,"adaptiveNodes":19530,"adaptiveLeaves":10080,"pointPairs":28175,"duplicates":558,"rankDeficits":215,"invisible":174,"delayed":1,"sharpChecks":77,"interpolationChecks":5685,"redrawMismatch":152,"controls":[{"name":"persistent vs averaged","N":3,"earliest":2,"sameInf":false,"ranks":[1,2,3,3,3]},{"name":"same response different capacity","N":2,"earliest":null,"sameInf":true,"ranks":[1,2,2,2,2]},{"name":"equal separate marginals, changed correlation","N":2,"earliest":1,"sameInf":false,"ranks":[1,2,2,2,2]}],"sharp":[{"N":2,"denominator":1,"p":["1","0"],"q":["0","1"],"deltaNumerators":["0","-1"]},{"N":3,"denominator":2,"p":["1","0","1"],"q":["0","2","0"],"deltaNumerators":["0","0","2"]},{"N":4,"denominator":3,"p":["1","0","3","0"],"q":["0","3","0","1"],"deltaNumerators":["0","0","0","-6"]},{"N":5,"denominator":4,"p":["1","0","6","0","1"],"q":["0","4","0","4","0"],"deltaNumerators":["0","0","0","0","24"]},{"N":6,"denominator":5,"p":["1","0","10","0","5","0"],"q":["0","5","0","10","0","1"],"deltaNumerators":["0","0","0","0","0","-120"]},{"N":7,"denominator":6,"p":["1","0","15","0","15","0","1"],"q":["0","6","0","20","0","6","0"],"deltaNumerators":["0","0","0","0","0","0","720"]},{"N":8,"denominator":7,"p":["1","0","21","0","35","0","7","0"],"q":["0","7","0","35","0","21","0","1"],"deltaNumerators":["0","0","0","0","0","0","0","-5040"]},{"N":9,"denominator":8,"p":["1","0","28","0","70","0","28","0","1"],"q":["0","8","0","56","0","56","0","8","0"],"deltaNumerators":["0","0","0","0","0","0","0","0","40320"]},{"N":10,"denominator":9,"p":["1","0","36","0","126","0","84","0","9","0"],"q":["0","9","0","84","0","126","0","36","0","1"],"deltaNumerators":["0","0","0","0","0","0","0","0","0","-362880"]},{"N":11,"denominator":10,"p":["1","0","45","0","210","0","210","0","45","0","1"],"q":["0","10","0","120","0","252","0","120","0","10","0"],"deltaNumerators":["0","0","0","0","0","0","0","0","0","0","3628800"]},{"N":12,"denominator":11,"p":["1","0","55","0","330","0","462","0","165","0","11","0"],"q":["0","11","0","165","0","462","0","330","0","55","0","1"],"deltaNumerators":["0","0","0","0","0","0","0","0","0","0","0","-39916800"]}]}
```
