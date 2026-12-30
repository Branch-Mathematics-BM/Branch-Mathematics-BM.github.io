# Run 617 — Finite-time nonlinear polynomial state receiver with known vector resources
Date 2026-12-30 UTC. Conditional exact derivation and replay, staged unpublished.

## Why
Runs 602,605,608,611,614 derived finite-time or resource-typed affine state execution and denominator-aware control probes. A nonlinear polynomial state map can increase the degree required to carry a future readout through a Branch. Do not pretend the previous fixed-degree lift is invariant. Derive the horizon- and resource-dependent degree envelope, affine dimension, and probe reduction. Frozen BM V1 §§2–6,9 typed Branch, Tree, Seed interface, standard polynomial substitutions, exact linear realization and Hankel rank; no novelty claim about these existing mathematical techniques.

## 1. Contract
Initial x₀∈R^n known, finite integer command horizon N≥0, vector capacity B∈N₀^m. Public stage (j,b) means elapsed commands j and spent vector b≤B. Every command consumes one horizon step, even if cost zero. Each class a has known fixed c_a≥0, and independently available actual control u∈Ω_a where Ω_a nonempty. Admitted iff j<N and b+c_a≤B, irrespective of state. Destination t=(j+1,b+c_a). Total nonlinear map f_{a,u}:R^n→R^n with coordinates
f_{a,u,i}(x)=Σ_{|β|≤m_a} A_{a,i,β}(u)x^β/δ_a(u).
Here m_a≥1 is a declared degree bound (constant maps included), polynomial coefficients A degree≤e_a in control u, and polynomial δ_a(u) never zero on Ω_a; no rational dependence on state. Constant denominators allowed. Observations H_i(x) are polynomials degree≤d. Arbitrary stopping at any allowed stage; no hidden guards, changed law, cost depending on u/state, replenishment or unbounded free time. Actual u and resource stage are accessible to update; no stage bits counted.

## 2. Backward degree envelope and rectangular lift
For each stage s=(j,b), set D_s=d at j=N; otherwise
D_s=max(d, max_{a admitted at s} m_a D_{t(s,a)}).
With no admitted command the inner maximum contributes nothing. Backward induction gives finite D_s. This is a sufficient algebraic envelope, not a claim that all included monomials are necessary or actual composite degree always saturates it. Let φ_s(x) list monomials x^β for |β|≤D_s, beginning with1. Ambient dimension L_s=binom(n+D_s,D_s). Each observation plus constant corresponds to rows h_{s,i}, c_s. For each actual command:
φ_t(f_{a,u}(x))=K_{s,a}(u)φ_s(x).
Each destination monomial of degree k≤D_t substitutes into product of k map coordinates, producing polynomial in x of degree≤k m_a≤D_s with coefficients in control functions u^α/δ^k, |α|≤ke_a. Coefficient extraction gives unique matrix of dimensions L_t × L_s (polynomial identity on R^n), with constant row c_t K=c_s. Free resource steps still go to next time stage; matrices need not be square. For nonlinear polynomial x←x², H=x, horizon two future commands, safe D=4 at current stage and D=2,1 at later stages. The fixed degree-one lift does not capture x²,x⁴.

## 3. Stage-local actual-control probes
For link s→t of class a define ψ_{k,α}(u)=u^α/δ_a(u)^k for 0≤k≤D_t, |α|≤ke_a; includes1 and all control coefficient entries of K in its span. Let W=span{ψ(u):u∈Ω_a}. A basis of actual controls P⊆Ω_a of size dim W exists by finite dimension. If ψ(u)=Σ_v λ_v(u)ψ(v), then Σλ=1 and
K(u)=Σ_v λ_v(u)K(v).
Nonzero scaling g(u)=δ_a(u)^{D_t}ψ(u) preserves column rank; if g(u)=Σβ_v g(v), λ_v=β_v δ(v)^{D_t}/δ(u)^{D_t}. Negative denominators valid, zero excluded. These signed weights serve linear-space proofs, not physical mixtures, and must not execute a different-cost class. Each link's target degree controls its feature family; using a probe basis for a smaller stage degree need not suffice at a larger stage.

Scalar control δ=u^r on Ω=R if r=0, otherwise R∖{0}. For e=1 the feature exponents are E={i−rk:0≤k≤D_t,0≤i≤k}. Distinct powers (possibly negative) are linearly independent on Ω, by multiplying with a power to make polynomial then using polynomial identity. Thus rank equals |E|. For δ=u² and D_t=2, E={0,−1,−2,−3,−4}, rank5. A grid of full feature rank gives exact continuous-span certificates by expansion. Proof does not require a particular arbitrary grid to span; initial replay attempted a grid too small at degree 8, then narrowed finite fixtures to d=2,N≤2 and d=1,N≤3, with verified full ranks. General theorem unchanged.

## 4. Forward and reverse spaces
Define U_s=span{φ_s(x): x reachable at exact stage s}. Start U_(0,0)=span φ_start(x₀); other j=0 stages empty. Forward inductively
U_t = Σ_{s,a:t(s,a)=t} span_{u∈Ω_a} K_{s,a}(u)U_s.
Every prefix reaches an exact stage; linearity yields this equality even though combinations of reachable states need not themselves be reachable. Via stage-local probe spans the sum can be computed using only P_{s,a}. Consequently actual probes and full controls have the same forward spans, not generally the same actual states or paths. Empty stages omitted.

For nonempty U_s, define reverse row-restriction space
V_s=span( {c_s,h_{s,i}}|U_s ∪ ⋃_{a admitted,u} V_t K_{s,a}(u)|U_s).
At j=N just current rows. For each v∈V_t choose a representative row on full φ_t; restriction after pullback independent of representative because K U_s⊆U_t. Induction gives V_s exactly span of constant and all future suffix readout rows restricted to reachable U_s. Linear matrix span similarly replaces each u-family by actual probes. Hence full/probe reverse spaces equal too. With free cost loops, j still strictly increases, so finite one-pass forward/backward construction. No claim that a time-unbounded nonaffine free class has finite polynomial invariant closure.

## 5. Exact minimal affine execution dimension
Let r_s=dim V_s. On nonempty reachable set constant c_s is nonzero, so choose basis c_s first with r_s−1 other rows. Mutable coordinates y_s(x) evaluate these other rows. Every admitted readout is affine in y_s and, by definition of V_s, every destination basis row composed through K belongs to V_s. Extract its coefficients in the fixed basis (linear map of restricted row), giving
y_t(f_{a,u}(x))=F_{s,a}(u)y_s(x)+g_{s,a}(u)
on actual reachable states. F,g are rational linear combinations of ψ, denominator δ^{D_t} suffices. Updates generally rectangular in coordinate dimensions; no need to invert K. No numerical error guarantee.

Necessity: suppose arbitrary k mutable real functions of actual reachable x at stage s permit affine readouts and affine updates for each actual command and destination stage. A future sequence of these affine maps is affine in initial coordinates, so all future scalar readout functions plus constant span dimension≤k+1. Evaluations of row restrictions on spanning reachable features are injective as functions on the reachable set, hence their function-space dimension is r_s. Thus k≥r_s−1. Construction attains equality. Coordinate functions need not themselves be linear in original x for the lower bound. It is a minimal affine-execution dimension with stage/control supplied, not a memory-bit result or unrestricted nonlinear realization bound.

Define the Hankel matrix at stage s: rows constant and each affordable future stopping-word/readout; columns actual initial-to-s prefix states. Entry H_i(f_w(x)). Rank equals r_s by row restriction and spanning reachable features; actual probe prefixes/suffixes suffice by forward and backward equality. Finite N and finite probes give finite certificate. Duplicate states/words can be removed only without changing span. This verifies affine dimension independently by direct state evaluation, not by calling the lifted matrix the ground truth.

Example: one free reset class can set x to any of −2,−1,0,1,2 at stage j=1, with two future steps and also free square x←x², H=x. Constant, x, x², x⁴ rows on those five reachable states have exact rank4. Remaining suffixes involving reset give constants; others are precisely those powers. Minimal affine mutable dimension3, while ordinary nonlinear x itself is a single real coordinate using nonlinear update. Thus polynomial lift and affine rank do not establish universal compression or superior performance. Unbounded squaring produces distinct degrees x^{2^j} on a continuum, linearly independent by polynomial identity; cannot extend the finite-degree affine claim beyond finite time by analogy.

Deficient-probe counterexample at a destination with degree2: scalar u≠0, reset state (x₁,x₂)=(1/u²,u/u²); H=x₂²−3x₁x₂+2x₁²=(u−1)(u−2)/u⁴. Probes u=1,2 output zero; actual3 outputs2/81. Nonempty selected probes must span the actual feature functions for the universal guarantee (Run 614 reset construction). General particular-system probe counts can be smaller; no necessity claim for a fixed map or state dimension.

## 6. Exact finite replay
Node.js BigInt rational arithmetic, 24 deterministic systems, 72 cost classes, n=1 or2, horizon2 or3, resource caps up to (2,2), degree1/2 readouts, nonlinear and affine polynomial state updates; denominator 1,u,u², actual rational controls on full-rank grids with poles excluded. Per-stage exact rectangular coefficient matrices, actual native state evaluation against lift, stage-local Laurent rank and exact interpolation on all grid controls. Direct reachable states from full finite grids and probes, independent forward matrix spans; compare exact rank and membership. Reverse full/probe row restrictions; check all actual grid transitions against extracted affine update coordinates on every enumerated reachable state. Direct prefix/suffix observed output Hankel row rank from native polynomial maps with probe suffixes and full grid prefixes; theorem supplies continuum extension. Data include all systems, formulas (term exponent and two numerator coefficients), stage counts, exact ranks and probe lists. Full data are reproducible by the saved program; finite replay is not itself the proof of arbitrary controls/horizons. Initial underspan fixture correctly rejected, not counted as successful. No physics, deployment, performance or arbitrary guards.

489,653 exact assertions; 24 systems,72 classes,389 stage slots/196 reachable,152,028 native lift checks,23,078 exact interpolated matrix row checks,778 forward span checks,196 backward and196 direct Hankel checks,289,738 coordinate update checks,601 stage-links with fewer probes than full grid,601 rectangular ambient transitions,335 nonlinear stage-links,2,400 negative-denominator-input cases (negative u in nonconstant denominator classes, including even powers),48 excluded poles per system/class grid. Full output 55,010 ASCII bytes including newline. No claims of observed physical validation.

## Program

```js
// Run 617. Node.js; exact rational arithmetic; --full emits every fixture and result.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){d=-d;n=-n}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(b){b=q(b);return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 neg(){return new Q(-this.n,this.d)}
 sub(b){return this.add(q(b).neg())}
 mul(b){b=q(b);return new Q(this.n*b.n,this.d*b.d)}
 div(b){b=q(b);return new Q(this.n*b.d,this.d*b.n)}
 pow(n){return n<0?new Q(this.d**BigInt(-n),this.n**BigInt(-n)):new Q(this.n**BigInt(n),this.d**BigInt(n))}
 cmp(b){b=q(b);let z=this.n*b.d-b.n*this.d;return z<0n?-1:z>0n?1:0}
 toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}
}
const q=x=>x instanceof Q?x:new Q(x),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>q(x).mul(b[i]))),eq=(a,b)=>q(a).cmp(b)===0;



let count={assertions:0,systems:0,classes:0,stages:0,reachable:0,matrixChecks:0,probeChecks:0,forwardChecks:0,backChecks:0,updateChecks:0,hankelChecks:0,rankSavings:0,rectangular:0,nonlinear:0,negativeDen:0,poles:0},records=[];
function ck(v,msg){count.assertions++;if(!v)throw Error(msg)}
const zero=x=>eq(x,0),add=(a,b)=>a.map((v,i)=>v+b[i]),le=(a,b)=>a.every((v,i)=>v<=b[i]),key=(j,b)=>j+":"+b.join(","),vecKey=v=>v.join(","),pow=(x,e)=>x.pow(e),same=(a,b)=>a.length===b.length&&a.every((x,i)=>eq(x,b[i])),matvec=(A,v)=>A.map(r=>dot(r,v)),pull=(r,A)=>A[0].map((_,j)=>dot(r,A.map(a=>a[j]))),comb=(w,rows)=>rows[0].map((_,j)=>dot(w,rows.map(r=>r[j])));
class Basis{
 constructor(){this.orig=[];this.ech=[];this.piv=[];this.trans=[]}
 reduce(v){v=v.slice();let z=Array(this.orig.length).fill(q(0));for(let i=0;i<this.ech.length;i++){let t=v[this.piv[i]];if(zero(t))continue;v=v.map((x,j)=>x.sub(t.mul(this.ech[i][j])));z=z.map((x,j)=>x.add(t.mul(this.trans[i][j])))}return {v,z}}
 add(v){let {v:r,z}=this.reduce(v),p=r.findIndex(x=>!zero(x));if(p<0)return false;let f=r[p];this.orig.push(v);this.ech.push(r.map(x=>x.div(f)));this.piv.push(p);this.trans=this.trans.map(a=>a.concat(q(0)));this.trans.push(z.map(x=>x.neg().div(f)).concat(q(1).div(f)));return true}
 has(v){return this.reduce(v).v.every(zero)}
 coords(v){let u=this.reduce(v);ck(u.v.every(zero),"basis membership");return u.z}
 get rank(){return this.orig.length}
}
function basis(rows){let b=new Basis;for(let r of rows)b.add(r);return b}
const exp=(n,D)=>{if(n===0)return [[]];let r=[];for(let k=0;k<=D;k++)for(let a of exp(n-1,D-k))r.push([k,...a]);return r.sort((a,b)=>a.reduce((s,x)=>s+x,0)-b.reduce((s,x)=>s+x,0)||vecKey(a).localeCompare(vecKey(b)))};
const ph=(x,E)=>E.map(e=>e.reduce((s,v,j)=>s.mul(x[j].pow(v)),q(1)));
const polyMul=(A,B)=>{let C=new Map;for(let [ka,a] of A)for(let [kb,b] of B){let k=vecKey(add(ka.split(",").map(Number),kb.split(",").map(Number)));C.set(k,(C.get(k)??q(0)).add(a.mul(b)))}return C};
function numer(t,u){return q(t[1]).add(q(t[2]).mul(u))}
function native(a,u,x){return a.maps.map(P=>sum(P.map(t=>numer(t,u).mul(ph(x,[t[0]])[0]))).div(u.pow(a.den)))}
function lift(a,u,Ep,En){let n=a.maps.length,z=vecKey(Array(n).fill(0)),polys=a.maps.map(P=>new Map(P.map(t=>[vecKey(t[0]),numer(t,u).div(u.pow(a.den))])));return En.map(v=>{let P=new Map([[z,q(1)]]);v.forEach((k,i)=>{for(let j=0;j<k;j++)P=polyMul(P,polys[i])});return Ep.map(e=>P.get(vecKey(e))??q(0))})}
const unique=xs=>[...new Map(xs.map(x=>[JSON.stringify(x),x])).values()];
function newSystem(rep){
 let n=rep%5===0?2:1,N=n===2?2:rep%3===0?3:2,d=rep%4===0?2:1;if(n===2)d=1;if(d===2)N=2;
 let B=rep%4===0?[0,0]:rep%4===1?[1,1]:rep%4===2?[2,1]:[2,2];
 let x0=Array.from({length:n},(_,j)=>q((rep+j)%3-1)),classes=[];
 for(let a=0;a<3;a++){
 let m=a===0?2:a===1?(rep%3===0?2:1):1,den=(rep+a)%3,e=1,c=a===0?[0,0]:a===1?[1,0]:[0,1];
 if(rep%6===0&&a===2)c=[0,0];
 let maps=[];for(let i=0;i<n;i++){
 let E=exp(n,m),terms=[];for(let [j,v] of E.entries()){
 let deg=v.reduce((s,x)=>s+x,0),aa=((rep*3+a*7+i*5+j*3)%5)-2,bb=((rep+a*3+i+j*2)%3)-1;
 if(deg===m&&v[i]===m){aa=1;bb=(rep+a)%2}
 if(deg>0&&n===2&&j%3===0)bb=0;
 if(aa||bb)terms.push([v,aa,bb]);
 }maps.push(terms)}
 // The domain is continuous real except excluded poles; finite grid for exact replay.
 let controls=Array.from({length:13},(_,j)=>q(j-6)).filter(u=>den===0||!zero(u));if(den)count.poles++;
 classes.push({m,den,e,c,maps,controls});
 }let terms=exp(n,d).map((v,j)=>[v,((rep+j*3)%5)-2]);if(terms.every(t=>!t[1]))terms[terms.length-1][1]=1;
 return {n,N,B,d,x0,classes,terms}
}
function run(rep,S){
 let {n,N,B,d,x0,classes,terms}=S,stages=new Map;
 for(let j=N;j>=0;j--)for(let i=0;i<=B[0];i++)for(let k=0;k<=B[1];k++){let b=[i,k],D=d;if(j<N)for(let a of classes)if(le(add(b,a.c),B))D=Math.max(D,a.m*stages.get(key(j+1,add(b,a.c))).D);stages.set(key(j,b),{j,b,D,E:exp(n,D),full:[],probe:[],links:[]})}
 const h=s=>s.E.map(e=>q(terms.find(t=>vecKey(t[0])===vecKey(e))?.[1]??0)),H=x=>sum(terms.map(t=>q(t[1]).mul(ph(x,[t[0]])[0])));
 for(let s of stages.values())if(s.j<N)for(let [aidx,a] of classes.entries())if(le(add(s.b,a.c),B)){
 let dst=stages.get(key(s.j+1,add(s.b,a.c))),powers=[...new Set(Array.from({length:dst.D+1},(_,k)=>Array.from({length:k*a.e+1},(_,i)=>i-k*a.den)).flat())].sort((a,b)=>a-b),
 feat=u=>powers.map(p=>u.pow(p)),pb=new Basis,probes=[],all=a.controls.map(u=>({u,M:lift(a,u,s.E,dst.E)}));
 for(let o of all)if(pb.add(feat(o.u)))probes.push(o);
 ck(pb.rank===powers.length,"Laurent feature grid spans continuum");ck(probes.length<=all.length,"probe count");if(probes.length<all.length)count.rankSavings++;
 for(let o of all){let w=pb.coords(feat(o.u));ck(eq(sum(w),1),"affine combination");for(let i=0;i<o.M.length;i++){ck(same(comb(w,probes.map(v=>v.M[i])),o.M[i]),"rectangular lift interpolation");count.probeChecks++}if(a.den&&o.u.cmp(0)<0)count.negativeDen++}
 if(s.E.length!==dst.E.length)count.rectangular++;if(a.m>1)count.nonlinear++;
 s.links.push({aidx,dst,all,probes,powers})
 }
 let start=stages.get(key(0,[0,0]));start.full=[x0];start.probe=[x0];
 for(let j=0;j<=N;j++)for(let s of stages.values())if(s.j===j){
 s.full=unique(s.full);s.probe=unique(s.probe);s.U=basis(s.full.map(x=>ph(x,s.E)));s.Up=basis(s.probe.map(x=>ph(x,s.E)));ck(s.U.rank===s.Up.rank&&s.U.orig.every(v=>s.Up.has(v)),"same reachable span");count.forwardChecks++;
 if(!s.full.length)continue;
 for(let link of s.links){let a=classes[link.aidx];for(let o of link.all){for(let x of s.full){let v=native(a,o.u,x);ck(same(matvec(o.M,ph(x,s.E)),ph(v,link.dst.E)),"native lift");count.matrixChecks++;link.dst.full.push(v)}}for(let o of link.probes)for(let x of s.probe)link.dst.probe.push(native(a,o.u,x))}
 }
 // Independently build forward reachable linear closures by matrix transport, not raw state evaluation.
 let forward=new Map([[key(0,[0,0]),basis([ph(x0,start.E)])]]);for(let j=0;j<=N;j++)for(let s of stages.values())if(s.j===j){let P=forward.get(key(j,s.b))??basis([]);ck(P.rank===s.U.rank&&s.U.orig.every(v=>P.has(v)),"matrix forward equality");count.forwardChecks++;for(let l of s.links){let k=key(l.dst.j,l.dst.b),R=forward.get(k)??basis([]);for(let o of l.probes)for(let v of P.orig)R.add(matvec(o.M,v));forward.set(k,R)}}
 function buildV(s,typ){let R=new Basis,rows=[];let addR=r=>{if(R.add(s.U.orig.map(v=>dot(r,v))))rows.push(r)};addR(s.E.map((_,i)=>q(i===0?1:0)));addR(h(s));for(let l of s.links)for(let o of l[typ])for(let r of l.dst[typ+"V"]??[])addR(pull(r,o.M));return {R,rows}}
 // Direct suffix evaluation on native prefix states. Build independent vector basis by recursive word enumeration on probe controls.
 function nativeHankel(s){let b=new Basis;let cur=s.full;function visit(t,xs){b.add(xs.map(H));if(t.j===N)return;for(let l of t.links)for(let o of l.probes)visit(l.dst,xs.map(x=>native(classes[l.aidx],o.u,x)))}b.add(cur.map(()=>q(1)));visit(s,cur);return b}
 let rowsOut=[];
 for(let j=N;j>=0;j--)for(let s of stages.values())if(s.j===j&&s.full.length){
 let all=buildV(s,"all"),pro=buildV(s,"probes");s.allV=all.rows;s.probesV=pro.rows;ck(all.R.rank===pro.R.rank&&all.R.orig.every(v=>pro.R.has(v)),"backward probe span");count.backChecks++;
 let direct=nativeHankel(s);ck(direct.rank===pro.R.rank,"direct native Hankel rank");for(let r of pro.rows)ck(direct.has(s.full.map(x=>dot(r,ph(x,s.E)))),"direct native Hankel membership");count.hankelChecks++;
 for(let l of s.links)for(let o of l.all)for(let r of l.dst.probesV??[]){let v=pull(r,o.M),c=pro.R.coords(s.U.orig.map(x=>dot(v,x)));for(let x of s.full){let raw=dot(r,ph(native(classes[l.aidx],o.u,x),l.dst.E));ck(eq(raw,dot(c,pro.rows.map(b=>dot(b,ph(x,s.E))))),"affine coordinate update");count.updateChecks++}}
 rowsOut.push({j,b:s.b,D:s.D,ambient:s.E.length,raw:s.full.length,probeRaw:s.probe.length,U:s.U.rank,r:pro.R.rank,k:pro.R.rank-1,direct:direct.rank,links:s.links.map(l=>({class:l.aidx,dst:[l.dst.j,l.dst.b],powers:l.powers,probes:l.probes.map(o=>o.u),full:l.all.length}))});
 count.reachable++;
 }
 count.stages+=stages.size;count.classes+=classes.length;count.systems++;records.push({rep,S,stages:rowsOut});
}
for(let rep=0;rep<24;rep++)run(rep,newSystem(rep));
// Sharp finite affine-vs-nonlinear example: free reset from control, then square twice, current output x.
let nodes=[-2,-1,0,1,2].map(q),M=[nodes.map(()=>q(1)),nodes,nodes.map(x=>x.pow(2)),nodes.map(x=>x.pow(4))];ck(basis(M).rank===4,"rank four finite suffix functions");
let example={nodes,rows:M,rank:4,affineMutable:3,ordinaryNonlinearMutable:1,
 deficient:{sample:[1,2],actual:3,output:"(u−1)(u−2)/u^4",sampleOutputs:["0","0"],actualOutput:"2/81"}};
ck(eq(q(3).sub(1).mul(q(3).sub(2)).div(q(3).pow(4)),new Q(2,81)),"deficient probe witness");
console.log(JSON.stringify({run:617,count,example,records:process.argv.includes("--full")?records:records.slice(0,2)}));

```

## Compact result

```json
{"run":617,"count":{"assertions":489653,"systems":24,"classes":72,"stages":389,"reachable":196,"matrixChecks":152028,"probeChecks":23078,"forwardChecks":778,"backChecks":196,"updateChecks":289738,"hankelChecks":196,"rankSavings":601,"rectangular":601,"nonlinear":335,"negativeDen":2400,"poles":48},"example":{"nodes":["-2","-1","0","1","2"],"rows":[["1","1","1","1","1"],["-2","-1","0","1","2"],["4","1","0","1","4"],["16","1","0","1","16"]],"rank":4,"affineMutable":3,"ordinaryNonlinearMutable":1,"deficient":{"sample":[1,2],"actual":3,"output":"(u−1)(u−2)/u^4","sampleOutputs":["0","0"],"actualOutput":"2/81"}},"records":[{"rep":0,"S":{"n":2,"N":2,"B":[0,0],"d":1,"x0":["-1","0"],"classes":[{"m":2,"den":0,"e":1,"c":[0,0],"maps":[[[[0,0],-2,-1],[[0,1],1,1],[[1,0],-1,0],[[0,2],2,0],[[1,1],0,1],[[2,0],1,0]],[[[0,0],-2,0],[[0,1],1,-1],[[1,0],-1,1],[[0,2],1,0],[[1,1],0,-1],[[2,0],-2,1]]],"controls":["-6","-5","-4","-3","-2","-1","0","1","2","3","4","5","6"]},{"m":2,"den":1,"e":1,"c":[1,0],"maps":[[[[0,0],0,-1],[[0,1],-2,1],[[1,0],1,0],[[0,2],-1,0],[[1,1],2,1],[[2,0],1,1]],[[[0,1],-2,-1],[[1,0],1,1],[[0,2],1,0],[[1,1],2,-1],[[2,0],0,1]]],"controls":["-6","-5","-4","-3","-2","-1","1","2","3","4","5","6"]},{"m":1,"den":2,"e":1,"c":[0,0],"maps":[[[[0,0],2,-1],[[0,1],0,1],[[1,0],1,0]],[[[0,0],2,0],[[0,1],1,0],[[1,0],-2,1]]],"controls":["-6","-5","-4","-3","-2","-1","1","2","3","4","5","6"]}],"terms":[[[0,0],-2],[[0,1],1],[[1,0],-1]]},"stages":[{"j":2,"b":[0,0],"D":1,"ambient":3,"raw":617,"probeRaw":40,"U":3,"r":2,"k":1,"direct":2,"links":[]},{"j":1,"b":[0,0],"D":2,"ambient":6,"raw":25,"probeRaw":8,"U":6,"r":5,"k":4,"direct":5,"links":[{"class":0,"dst":[2,[0,0]],"powers":[0,1],"probes":["-6","-5"],"full":13},{"class":2,"dst":[2,[0,0]],"powers":[-2,-1,0],"probes":["-6","-5","-4"],"full":12}]},{"j":0,"b":[0,0],"D":4,"ambient":15,"raw":1,"probeRaw":1,"U":1,"r":1,"k":0,"direct":1,"links":[{"class":0,"dst":[1,[0,0]],"powers":[0,1,2],"probes":["-6","-5","-4"],"full":13},{"class":2,"dst":[1,[0,0]],"powers":[-4,-3,-2,-1,0],"probes":["-6","-5","-4","-3","-2"],"full":12}]}]},{"rep":1,"S":{"n":1,"N":2,"B":[1,1],"d":1,"x0":["0"],"classes":[{"m":2,"den":1,"e":1,"c":[0,0],"maps":[[[[0],1,0],[[1],-1,-1],[[2],1,1]]],"controls":["-6","-5","-4","-3","-2","-1","1","2","3","4","5","6"]},{"m":1,"den":2,"e":1,"c":[1,0],"maps":[[[[0],-2,0],[[1],1,0]]],"controls":["-6","-5","-4","-3","-2","-1","1","2","3","4","5","6"]},{"m":1,"den":0,"e":1,"c":[0,1],"maps":[[[[1],1,1]]],"controls":["-6","-5","-4","-3","-2","-1","0","1","2","3","4","5","6"]}],"terms":[[[0],-1],[[1],2]]},"stages":[{"j":2,"b":[0,0],"D":1,"ambient":2,"raw":120,"probeRaw":6,"U":2,"r":2,"k":1,"direct":2,"links":[]},{"j":2,"b":[0,1],"D":1,"ambient":2,"raw":59,"probeRaw":7,"U":2,"r":2,"k":1,"direct":2,"links":[]},{"j":2,"b":[1,0],"D":1,"ambient":2,"raw":134,"probeRaw":19,"U":2,"r":2,"k":1,"direct":2,"links":[]},{"j":2,"b":[1,1],"D":1,"ambient":2,"raw":67,"probeRaw":13,"U":2,"r":2,"k":1,"direct":2,"links":[]},{"j":1,"b":[0,0],"D":2,"ambient":3,"raw":12,"probeRaw":3,"U":3,"r":3,"k":2,"direct":3,"links":[{"class":0,"dst":[2,[0,0]],"powers":[-1,0],"probes":["-6","-5"],"full":12},{"class":1,"dst":[2,[1,0]],"powers":[-2,-1,0],"probes":["-6","-5","-4"],"full":12},{"class":2,"dst":[2,[0,1]],"powers":[0,1],"probes":["-6","-5"],"full":13}]},{"j":1,"b":[0,1],"D":2,"ambient":3,"raw":1,"probeRaw":1,"U":1,"r":1,"k":0,"direct":1,"links":[{"class":0,"dst":[2,[0,1]],"powers":[-1,0],"probes":["-6","-5"],"full":12},{"class":1,"dst":[2,[1,1]],"powers":[-2,-1,0],"probes":["-6","-5","-4"],"full":12}]},{"j":1,"b":[1,0],"D":2,"ambient":3,"raw":6,"probeRaw":5,"U":3,"r":3,"k":2,"direct":3,"links":[{"class":0,"dst":[2,[1,0]],"powers":[-1,0],"probes":["-6","-5"],"full":12},{"class":2,"dst":[2,[1,1]],"powers":[0,1],"probes":["-6","-5"],"full":13}]},{"j":0,"b":[0,0],"D":4,"ambient":5,"raw":1,"probeRaw":1,"U":1,"r":1,"k":0,"direct":1,"links":[{"class":0,"dst":[1,[0,0]],"powers":[-2,-1,0],"probes":["-6","-5","-4"],"full":12},{"class":1,"dst":[1,[1,0]],"powers":[-4,-3,-2,-1,0],"probes":["-6","-5","-4","-3","-2"],"full":12},{"class":2,"dst":[1,[0,1]],"powers":[0,1,2],"probes":["-6","-5","-4"],"full":13}]}]}]}
```
