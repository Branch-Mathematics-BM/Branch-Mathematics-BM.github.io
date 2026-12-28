# Run 553 — Exact nonlinear lifted Root elimination and sharp conflict witness
Dec 28, 2026, 21:00 UTC. Conditional structural theorem and exact replay; no observations.

## Motivation and domain
Run 552 derived a four-coordinate nonlinear feature lift from an explicitly assumed anisotropic equation of state. This run separates the algebraic receiver from physics and derives its exact admissible set, including singular pivots, continuous branches, finite roots, and conflict witnesses. BM Tree combines equations, Root exports the common parameter set, Passport declares domain and record identities. No SHGD premise needed; no claim that ordinary linear algebra or resultants originated in BM. Frozen BM V1 §§2–6,9,22 unchanged.

Let c,u be real, 0<c<2, 0<u<min(1/2,1−c/2), and v=(1,c+c²,u,uc). Each record i is a rational row (α_i,β_i,γ_i,δ_i) specifying dot(row_i,v)=0. Set A_i(c)=α_i+β_i(c+c²), B_i(c)=γ_i+δ_i c, so record is A_i+B_i u=0. This is one particular nonlinear feature domain; arbitrary nonlinear and physical domains need different gates. The domain chosen matches transformed bounds of Run 552 before optional metric inequalities. Conventional comparators: Gilbert Strang, Introduction to Linear Algebra, fundamental row-space/nullspace identity (author resource https://math.mit.edu/~gs/LectureNotes/linearalgebra5_6Great.pdf); standard Sylvester/resultant and Sturm algorithms, official Maple documentation https://www.maplesoft.com/support/help/view.aspx?path=resultant and https://www.maplesoft.com/support/help/maple/view.aspx?cid=76&path=sturm.

## Exact elimination with exceptional fibres
At fixed c, if all B_i(c)=0 then require all A_i(c)=0, and in that case every u allowed by domain passes (vertical fibre). Otherwise choose any j with B_j(c)≠0. Necessarily u=−A_j/B_j. Substitution yields equivalently E_ij=A_i B_j−A_j B_i=0 for every i. The domain inequalities at this candidate are equivalent to:
−A_j B_j>0; (B_j+2A_j)B_j>0; ((2−c)B_j+2A_j)B_j>0.
Derive each by multiplying the original inequalities by B_j²>0; this works for either sign of B_j. Also 0<c<2. No divide-by-zero admission allowed. This supplies a complete necessary and sufficient graph gate.

Algorithm: if every B_i polynomial is identically zero, use gcd of A_i. If all A_i identically zero, entire domain; otherwise real admitted roots c of gcd(A_i) give vertical fibres. If some B_j is a nonzero polynomial, choose it once. It has at most one real root because degree ≤1. Evaluate any exceptional c of B_j inside (0,2) using the original fixed-c gate above. Away from this exceptional c all constraints reduce to the pivot resultants E_ij and inequalities. This is a complete decomposition, not just a necessary elimination.

If some E_ij is nonzero, use gcd g of all E_ij, ignoring zeros. Each E_ij degree≤3, so there are at most three graph candidates c (including roots rejected by B_j or domain signs). And every accepted point elsewhere obeys all equations. The exceptional pivot zero requires separate handling and can be vertical, a single point, or empty. If it is admitted, all E_ij vanish there (because A_j=0 necessary for original equations), so it is already a root of g, although not counted as graph candidate. Therefore with nonzero g there are at most three admitted distinct c, possibly a vertical fibre; if no vertical fibre at most three total parameter pairs.

If all E_ij identically zero, there is no finite-root bound. For the graph, form product of nonzero B_j and the three guard polynomials; if any guard identically zero, strict inequality fails everywhere on graph. Otherwise real roots partition (0,2) into open sign cells. A sign is constant on each cell by continuity and nonvanishing; evaluate at one rational interior point. At any root of the product, at least one strict guard or B_j fails, so no graph point there. Evaluate pivot zero separately. Thus exact admitted graph sectors and vertical/singleton branches. A rational sample represents a whole sign cell only because all signs are proven constant, not because a grid substitutes for proof.

## Exact algebraic sign implementation
Rational polynomial Euclidean gcd, squarefree reduction and signed Sturm chain as Run 551. Count distinct roots in (a,b) by V(a)−V(b)−1 if p(b)=0 (and V at roots drops zero entries). To isolate each root, split at rational midpoints, recording exact midpoint roots separately, counting each open half by Sturm. If a subinterval contains just one root, tighten both ends strictly inward until separated from neighboring pieces or discover exact midpoint. Distinct finite roots guarantee termination and rational separating gaps. For sign of polynomial p at an isolated root of g: if gcd(g,p) has root in same isolating interval, sign 0; otherwise refine g bracket until p has no zero in it or endpoints. Continuity gives sign at rational endpoint; if midpoint equals root evaluate directly. This terminates because distinct real roots have positive separation. Graph guard product uses same exact isolation and samples in gaps. Full output records defining polynomial and rational bracket, not rounded root approximations. Code supports exact finite rational coefficients and strict domain above.

## Sharp finite count
Let h=c+c², row1 u=59/384+h/16; row2 −1/384−(25/192)h+cu=0. Substitution yields
(1/16)(c−1/4)(c−1/3)(c−1/2)=0.
All three roots admit domain u; degree bound sharp. Other example u=c+c², cu=1/64 produces c³+c²=1/64. Strictly increasing on (0,2), there is exactly one positive root, lying between 0 and 1/4; u<5/16 and c<1/4 ensure full domain. It is irrational: rational root of 64c³+64c²−1 would be 1/d for d dividing 64, but d³=64(d+1) impossible for d=1,2,4,8,16,32,64. Also u bound c=1/4,cu=5/64 gives rational root. Exceptional example (2c−1)u=0 admits vertical c=1/2, not graph; adding 1−4u=0 leaves one point. With (2c−1)u+1=0, pivot zero is contradictory and graph never fits strict u-range.

## Sharp conflict witness and retention
For fixed domain, ordinary linear nullspace identity says any row-space basis (≤4 actual independent rows, or derived row combinations) defines exactly the same set on feature surface. A minimal inconsistent collection therefore contains ≤4 original records; rank 4 always impossible since v₀=1; rank 3 unique normalized null line requires feature and domain checks. Sharp: take c1=1/4,c2=1/2 and u1=1/8,u2=1/4. Four feature points affinely independent: the rectangle's mixed difference has only uc component nonzero, while changing c changes c+c² and changing u changes u; hence affine dimension 3. Matrix F with these four rows invertible. Define row r_i as column i of F^{-1} transposed, so r_i·v_j=δ_ij. Then all four equalities r_i·v=0 imply v=0, contradicting first coordinate 1; every proper subset admits omitted vertex. The replay computes exact functional rows for eight distinct rational rectangles and checks all 16 subsets. Thus 4 sharp even though underlying surface has two parameters. This argument does not bound witnesses when separately labelled domain constraints may also be removed.
Row space sufficient for a conjunction, not named deletion: two unit-cost rows u=1/4 and u=1/8 require one deletion; duplicated independent labels each require two. Both have same row span. Do not delete provenance when receiving contract includes repairs.

## Independent verification
350 deterministic arbitrary rational/integer row systems, 160 planted rational common pairs, 14 explicit domain/degenerate/irrational/cubic fixtures, 128 subset systems from eight rational rectangles. Exact row-space basis equivalence, independent rank3/4 linear null-line decoding, pointwise 48 rational query checks per contract via direct rows versus pivot equations. Known cubic and sharp fixtures supply exact expected counts, not random grid-based global proof. 652 contracts, 31,296 point comparisons, 372 independent linear rank oracles, 652 basis comparisons, 320 feasible (112 continuous,208 finite),332 infeasible,33,368 assertions; full652 rows plus 8 sharp ledgers / 306,854 ASCII bytes. No novelty/performance claim; synthetic mathematical inputs only.

## Reproduction
Save as replay.js, run node replay.js or node replay.js --full. Rationals serialize as integer or numerator/denominator strings; null count means infinitely many feasible parameter pairs, 0 means empty, positive count exact finite pair count. Root records hold a defining polynomial p and isolating bounds l,r (equal only for exact rational root); graph sectors refer to indices of sorted boundary roots, with null interval end 0 or 2. All source records retained.

```js
"use strict";
const abs=x=>x<0n?-x:x;function ig(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero div");if(d<0n){n=-n;d=-d}let g=ig(n,d);this.n=n/g;this.d=d/g}add(x){x=q(x);return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}sub(x){x=q(x);return new Q(this.n*x.d-x.n*this.d,this.d*x.d)}mul(x){x=q(x);return new Q(this.n*x.n,this.d*x.d)}div(x){x=q(x);return new Q(this.n*x.d,this.d*x.n)}neg(){return new Q(-this.n,this.d)}sgn(){return this.n<0n?-1:this.n>0n?1:0}eq(x){return !this.sub(x).sgn()}gt(x){return this.sub(x).sgn()>0}toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x),f=(n,d)=>new Q(n,d),mid=(a,b)=>a.add(b).div(2),sq=x=>x.mul(x),sum=(...a)=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(...a.map((x,i)=>x.mul(b[i])));
function tr(a){a=a.slice();while(a.length&&!a.at(-1).sgn())a.pop();return a}
function add(a,b){return tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||q(0)).add(b[i]||0)))}
const scale=(a,z)=>tr(a.map(x=>x.mul(z))), sub=(a,b)=>add(a,scale(b,-1));
function mul(a,b){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(q(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=c[i+j].add(a[i].mul(b[j]));return tr(c)}
function qr(a,b){if(!b.length)throw Error("zero poly");a=a.slice();let o=Array(Math.max(0,a.length-b.length+1)).fill(q(0));while(a.length>=b.length){let k=a.length-b.length,z=a.at(-1).div(b.at(-1));o[k]=z;for(let j=0;j<b.length;j++)a[j+k]=a[j+k].sub(z.mul(b[j]));a=tr(a)}return [tr(o),a]}
const monic=a=>a.length?scale(a,q(1).div(a.at(-1))):[];
function gcd(a,b){while(b.length)[a,b]=[b,qr(a,b)[1]];return monic(a)}
const der=a=>a.slice(1).map((z,i)=>z.mul(i+1)),sf=a=>a.length?monic(qr(a,gcd(a,der(a)))[0]):[];
const evalP=(p,x)=>p.reduceRight((s,v)=>s.mul(x).add(v),q(0));
function sturm(p){p=sf(p);if(p.length<2)return [p];let b=der(p),out=[p,b];while(b.length){let c=scale(qr(p,b)[1],-1);if(!c.length)break;out.push(c);p=b;b=c}return out}
function V(s,x){let last=0,v=0;for(let p of s){let z=evalP(p,x).sgn();if(z){if(last&&last!==z)v++;last=z}}return v}
function nOpen(p,a,b){if(p.length<2)return 0;let s=sturm(p);return V(s,a)-V(s,b)-(evalP(p,b).eq(0)?1:0)}
const z=q(0),two=q(2);
function isolate(p){p=sf(p);let out=[];if(p.length<2)return out;
function rec(l,r,n){if(!n)return;if(n===1){let L=l,R=r;while(!L.gt(l)||!r.gt(R)){let m=mid(L,R);if(evalP(p,m).eq(0)){out.push({p,l:m,r:m});return}if(nOpen(p,L,m))R=m;else L=m}out.push({p,l:L,r:R});return}
let m=mid(l,r),k=nOpen(p,l,m);rec(l,m,k);if(evalP(p,m).eq(0))out.push({p,l:m,r:m});rec(m,r,nOpen(p,m,r))}
rec(z,two,nOpen(p,z,two));return out}
function signAt(p,root){if(!p.length)return 0;let {l,r,p:g}=root;if(l.eq(r))return evalP(p,l).sgn();if(nOpen(gcd(g,p),l,r))return 0;
while(nOpen(p,l,r)||evalP(p,l).eq(0)||evalP(p,r).eq(0)){let m=mid(l,r);if(evalP(g,m).eq(0))return evalP(p,m).sgn();if(nOpen(g,l,m))r=m;else l=m}
return evalP(p,l).sgn()}
const feature=(c,u)=>[q(1),c.add(sq(c)),u,c.mul(u)];
const domain=(c,u)=>c.gt(0)&&two.gt(c)&&u.gt(0)&&f(1,2).gt(u)&&q(1).sub(c.div(2)).gt(u);
const direct=(rows,c,u)=>domain(c,u)&&rows.every(r=>dot(r,feature(c,u)).eq(0));
function ab(r){return [tr([r[0],r[1],r[1]]),tr([r[2],r[3]])]}
function atC(rows,c){if(!c.gt(0)||!two.gt(c))return {kind:"none"};let A=rows.map(r=>{let [a,b]=ab(r);return [evalP(a,c),evalP(b,c)]}),p=A.findIndex(([a,b])=>!b.eq(0));
if(p<0)return {kind:A.every(([a])=>a.eq(0))?"vertical":"none"};
let u=A[p][0].neg().div(A[p][1]);return {kind:domain(c,u)&&A.every(([a,b])=>a.add(b.mul(u)).eq(0))?"point":"none",u}}
function eliminate(rows){let AB=rows.map(ab),pivot=AB.findIndex(([a,b])=>b.length),points=[],sectors=[],exception=null;
if(pivot<0){let g=AB.reduce((g,[a])=>gcd(g,a),[]);if(!g.length)return {mode:"unrestricted",exists:true,count:null};let roots=isolate(g);return {mode:"vertical-only",g,roots,exists:roots.length>0,count:roots.length?null:0}}
let [a,b]=AB[pivot],minors=AB.map(([A,B])=>sub(mul(A,b),mul(a,B))),g=minors.reduce(gcd,[]);
let guards=[scale(mul(a,b),-1),mul(add(b,scale(a,2)),b),mul(add(mul([two,q(-1)],b),scale(a,2)),b)];
if(b.length===2){let c=b[0].neg().div(b[1]);if(c.gt(0)&&two.gt(c))exception={c,...atC(rows,c)}}
let continuum=exception?.kind==="vertical",count=exception?.kind==="point"?1:0;
if(g.length){let roots=isolate(g);for(let root of roots){let bs=signAt(b,root),signs=guards.map(x=>signAt(x,root)),pass=bs!==0&&signs.every(s=>s>0);if(pass)count++;points.push({root,bs,signs,pass})}}
else if(guards.every(p=>p.length)){let h=sf(guards.reduce((p,x)=>mul(p,x),b)),roots=isolate(h);
for(let i=0;i<=roots.length;i++){let l=i?roots[i-1].r:z,r=i<roots.length?roots[i].l:two;if(!r.gt(l))throw Error("nonseparated");let x=mid(l,r),signs=guards.map(p=>evalP(p,x).sgn()),pass=signs.every(s=>s>0)&&!evalP(b,x).eq(0);if(pass)continuum=true;sectors.push({left:i?i-1:null,right:i<roots.length?i:null,x,signs,pass})}
return {mode:"graph",pivot,g,b,a,guards,exception,roots,sectors,exists:continuum||count>0,count:continuum?null:count}}
return {mode:g.length?"finite":"empty-graph",pivot,g,b,a,guards,exception,points,exists:continuum||count>0,count:continuum?null:count}}
function rref(A,n=4){A=A.map(r=>r.slice());let i=0,piv=[];for(let j=0;j<n&&i<A.length;j++){let k=A.findIndex((r,k)=>k>=i&&!r[j].eq(0));if(k<0)continue;[A[i],A[k]]=[A[k],A[i]];let p=A[i][j];A[i]=A[i].map(x=>x.div(p));for(let k=0;k<A.length;k++)if(k!==i&&!A[k][j].eq(0)){let b=A[k][j];A[k]=A[k].map((x,h)=>x.sub(b.mul(A[i][h])))}piv.push(j);i++}return {rank:i,piv,A}}
function linOracle(R){let r=rref(R);if(r.rank===4)return false;if(r.rank!==3)return null;let j=[0,1,2,3].find(i=>!r.piv.includes(i)),v=Array(4).fill(z);v[j]=q(1);r.piv.forEach((p,i)=>{v[p]=r.A[i][j].neg()});if(v[0].eq(0))return false;v=v.map(x=>x.div(v[0]));let u=v[2];if(u.eq(0))return false;let c=v[3].div(u);return v[1].eq(c.add(sq(c)))&&direct(R,c,u)}
const stats={assertions:0,contracts:0,grid:0,rankOracle:0,rankBasis:0,solutions:0,continuous:0,finite:0,empty:0,sharp:0,explicit:0},rows=[],sharp=[];
function ck(b,m){stats.assertions++;if(!b)throw Error(m)}
function run(R,tag,expected){R=R.map(r=>r.map(q));let v=eliminate(R),r=rref(R),o=linOracle(R);
if(expected!==undefined){ck(v.count===expected,"expected "+tag+" got "+v.count);stats.explicit++}
if(o!==null){ck(v.exists===o,"rank oracle "+tag);stats.rankOracle++}
let basis=r.A.slice(0,r.rank),bb=eliminate(basis);ck(bb.exists===v.exists&&bb.count===v.count,"basis "+tag);stats.rankBasis++;
for(let c of [f(1,8),f(1,4),f(1,3),f(1,2),f(3,4),q(1),f(3,2),f(7,4)])for(let u of [f(1,16),f(1,8),f(1,4),f(3,8),f(7,16),f(1,2)]){let D=direct(R,c,u),a=atC(R,c),E=domain(c,u)&&(a.kind==="vertical"||a.kind==="point"&&a.u.eq(u));ck(D===E,"point gate");if(D)ck(v.exists,"solution missed");stats.grid++}
stats.contracts++;if(v.exists){stats.solutions++;if(v.count===null)stats.continuous++;else stats.finite++}else stats.empty++;
rows.push({tag,R,rank:r.rank,result:v});return v}
let seed=553;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
for(let i=0;i<350;i++){let n=1+rnd(6),R=Array.from({length:n},()=>Array.from({length:4},()=>rnd(9)-4));run(R,"random")}
for(let i=0;i<160;i++){let c=f(1+rnd(7),8),u=f(1+rnd(3),8),v=feature(c,u),R=Array.from({length:1+rnd(5)},()=>{let r=[z,q(rnd(9)-4),q(rnd(9)-4),q(rnd(9)-4)];r[0]=dot(r,v).neg();return r});let a=run(R,"planted");ck(a.exists,"planted root")}
run([],"all",null);run([[1,0,0,0]],"constant contradiction",0);
run([[-1,1,0,0]],"irrational vertical",null);run([[1,1,0,0]],"no positive vertical",0);
run([[-1,0,4,0]],"constant graph",null);run([[0,0,1,0]],"u zero boundary",0);run([[-1,0,2,0]],"u half boundary",0);
run([[0,0,-1,2]],"pivot vertical",null);
run([[0,0,-1,2],[1,0,-4,0]],"pivot point",1);
run([[1,0,-1,2]],"vertical false positive",0);

run([[0,-1,1,0],[f(-1,64),0,0,1]],"irrational cubic",1);
run([[0,-1,1,0],[f(-5,64),0,0,1]],"rational cubic",1);
run([[0,-1,1,0],[f(1,64),0,0,1]],"negative cubic",0);
let triple=run([[f(-59,384),f(-1,16),1,0],[f(-1,384),f(-25,192),0,1]],"sharp three graph roots",3);
for(let c of [f(1,4),f(1,3),f(1,2)]){let u=f(59,384).add(f(1,16).mul(c.add(sq(c))));ck(direct(rows.at(-1).R,c,u),"three explicit roots")}
for(let t=0;t<8;t++){let C=[f(1+t,32),f(9+t,32)],U=[f(1,8),f(1,4)],P=C.flatMap(c=>U.map(u=>({c,u,v:feature(c,u)}))), F=P.map(x=>x.v), rr=rref(F.map((r,i)=>r.concat(Array.from({length:4},(_,j)=>q(i===j?1:0)))));
ck(rr.rank===4,"affine independent");let R=Array.from({length:4},(_,i)=>rr.A.map(r=>r[4+i]));for(let i=0;i<4;i++)for(let j=0;j<4;j++)ck(dot(R[i],F[j]).eq(i===j?1:0),"facet coordinates");
let results=[];for(let mask=0;mask<16;mask++){let S=R.filter((_,i)=>(mask>>i)&1),v=run(S,"facet subset");ck(v.exists===(mask!==15),"sharp full vs proper");if(mask!==15){let j=[0,1,2,3].find(i=>!(mask>>i&1));ck(direct(S,P[j].c,P[j].u),"omitted point")};results.push({mask,exists:v.exists,count:v.count})}
stats.sharp++;sharp.push({P,R,results})}
const E1=[[f(-1,4),0,1,0],[f(-1,8),0,1,0]],E2=[E1[0],E1[0],E1[1],E1[1]];
function minDel(R){let m=R.length,b=m;for(let mask=0;mask<(1<<m);mask++){let S=R.filter((_,i)=>!(mask>>i&1)),n=m-S.length;if(n<b&&eliminate(S.map(r=>r.map(q))).exists)b=n}return b}
ck(minDel(E1)===1&&minDel(E2)===2,"loss of deletion provenance");
let result={run:553,scope:"exact rational row constraints on v=(1,c+c^2,u,uc), 0<c<2, 0<u<min(1/2,1-c/2); exact algebraic sign partition",stats,sharpExamples:sharp.length,threeRoots:triple.count,repairCounterexample:{min:[1,2],E1,E2}};
if(process.argv.includes("--full")){result.rows=rows;result.sharp=sharp}
console.log(JSON.stringify(result));
```

## Compact result
```json
{"run":553,"scope":"exact rational row constraints on v=(1,c+c^2,u,uc), 0<c<2, 0<u<min(1/2,1-c/2); exact algebraic sign partition","stats":{"assertions":33368,"contracts":652,"grid":31296,"rankOracle":372,"rankBasis":652,"solutions":320,"continuous":112,"finite":208,"empty":332,"sharp":8,"explicit":14},"sharpExamples":8,"threeRoots":3,"repairCounterexample":{"min":[1,2],"E1":[["-1/4",0,1,0],["-1/8",0,1,0]],"E2":[["-1/4",0,1,0],["-1/4",0,1,0],["-1/8",0,1,0],["-1/8",0,1,0]]}}
```
