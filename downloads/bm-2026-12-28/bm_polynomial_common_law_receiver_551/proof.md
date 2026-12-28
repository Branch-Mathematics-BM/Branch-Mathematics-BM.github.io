# Run 551 — Exact common-law polynomial Root and corruption budget
Dec 28, 2026, 20:00 UTC research cycle. Verified conditional structural mathematics; standard algebra comparator, not new polynomial theory or physical prediction.

## Why this test
Run 550 produced a quadratic condition on a constant EOS label. A pointwise candidate does not establish a common law across independent readings. Here we derive a general exact algebraic receiver for a finite list of polynomial equations in ONE common real parameter, including what must be retained for later weighted record deletion. This is a BM Tree whose Branches provide equations, and a Root whose receiving contract is common-real-parameter admission; Passport specifies the allowed interval, record IDs and repair budget. GURF can report completion fibres; SHGD does not supply these assumptions. Frozen V1 §§2–6,9,22 remains unchanged. No observational data opened.

## Domain and standard comparison
Finite records indexed i, each p_i in Q[x], common nondegenerate real interval I with finite rational endpoints and specified open/closed status, costs c_i >=0. The mathematics also extends to any nonempty real interval for the existential and witness statements, but the replay uses rational endpoints. Each record is an exact equality; p_i=0 means identically zero/unconstrained, nonzero constant means impossible. Deleting a record removes its entire equation; a record label contributes its cost once. No tolerance, statistical uncertainty, arbitrary multivariate polynomial or variable law. Standard Euclidean polynomial gcd, squarefree decomposition and Sturm real-root counting; official Maple implementation documentation https://www.maplesoft.com/support/help/maple/view.aspx?cid=76&path=sturm (Sturm counts distinct roots in (a,b]; output equivalence, not implementation benchmark).

## Derived gate
Let g=gcd(p_1,...,p_n) over Q, monic or any nonzero scalar multiple, gcd of all zeros is 0. A common real root is a root of g: each p_i is divisible by g; Bézout gives g=sum u_i p_i, so both inclusions hold. Then A_I=I intersect Z(g), Z(0)=R. For nonzero g, remove multiplicity by g_sf=g/gcd(g,g'); use squarefree roots. For h=g_sf nonconstant, Sturm chain h,h', negative successive remainders. V(t) counts sign changes after dropping zeros. At an internal chain zero the adjacent nonzero signs are opposite by the remainder identity, so variation does not jump; at a simple zero of h the first two signs produce a drop by one. Therefore V(a)-V(b) counts roots in (a,b] (endpoint zero is evaluated by omitting zero). Add 1 if left endpoint included and h(a)=0, subtract 1 if right endpoint excluded and h(b)=0. Constant count 0. All-zero returns the entire interval, not a finite count. Integer arithmetic implementation uses positive leading-coefficient scaling of remainders; clearing denominators and removing positive content do not change signs.

## Sharp conflict size
If the full contract has no solution, some nonzero anchor polynomial has at most d roots in I (degree <=d). If none, that record alone is contradictory. For each of its admitted roots choose another record excluding that root. Those records plus anchor are already inconsistent, at most d+1. Bound sharp: choose distinct r_0,...,r_d in I and p_i=product_{j != i}(x-r_j). Every proper subset admits the root of an omitted record, but all d+1 have empty intersection. For d=0 this is one nonzero constant. For d=2 use roots 0,1,2: p0=(x-1)(x-2), p1=x(x-2), p2=x(x-1). Each pair passes (2,1,0 respectively for pair 01,02,12), all fail. This statement does not depend on coefficients being rational except the sharp construction may choose rational roots in a nondegenerate interval. It is not a universal relation-count rule for multivariate constraints.

## Exact cost and receiver implementation
Write N for labels with nonzero p_i, S=sum_{i in N} c_i, and M(x)={i in N:p_i(x)=0}. Required removal cost C(x)=sum_{i in N minus M(x)} c_i. Necessity: every violated record must be deleted. Sufficiency: deleting exactly those records works; nonnegative costs make extra removal unnecessary. Thus A_B={x in I:C(x)<=B}. Generic complement of all nonzero roots has cost S, and since I has positive length it is nonempty (finite union of roots). If B>=S, all I admitted. Otherwise A_B is a finite root union, and min cost is min(S, min over admitted roots C(x)); empty root union contributes no candidate. For trusted nonzero anchor a, only its admitted roots are allowed and min is +infinity if none; no deletion of anchor allowed.

No individual algebraic root approximations needed. Let U be squarefree lcm of nonzero records; constant factors can be discarded. Begin with U tagged by empty satisfaction mask. For each i in N, split each nonconstant factor f into gcd(f,p_i) tagged with i and f/gcd(f,p_i) not tagged; discard constants. Induction: factors remain squarefree, pairwise coprime, product U up to scalar; every root of a factor has exactly its tag's satisfaction set across the processed records. After all records, count admitted roots of each factor by Sturm. A part may group irrational conjugates or several real roots with identical tags; no irreducible factorization required. Count admitted roots at B<S by summing counts of factors with C(f)<=B; the roots are disjoint. The exact set may be exported as a union of polynomial zero sets intersected with I, not a numeric hull. When trusted anchor is present restrict to parts whose tag contains it. A future deletion cost can be recomputed from tags and retained record costs; ordinary conjunction alone is not sufficient: A={x,x-1}, B={x,x,x-1,x-1} with separate unit-cost IDs both have gcd 1 yet min repairs 1 and 2. Zero-equation labels never affect cost, constants always violate. The mask partition is sufficient for the stated receiver, not asserted minimal for every possible future task.

## Independent finite replay
Exact integer polynomial arithmetic and squarefree Sturm; independent oracle uses explicitly constructed pairwise-coprime rational factors (six linear, x^2-2, x^2-3, x^2+1) and algebraic sign comparisons via squaring, never numeric approximations. Compare every keep-subset gcd root count against explicit factor incidence; budget feasibility also compared to exhaustive deletion subsets. Includes repeated factors, irrational roots, negative-discriminant factors, constants, zero equations, zero costs, endpoint cases, sharp conflicts through degree 5 and provenance loss. The deterministic fixtures do not represent a distribution of observed physical laws. 530 contracts; 14,038 subset checks, 4,413 budgets, 1,957 anchor checks, 21,978 assertions; 6 sharp conflict constructions. Full replay is 530 rows, 257,494 ASCII bytes including newline. No optimized performance comparison or novelty claim.

## Reproduction
Save the following as replay.js. No dependencies. Run node replay.js for compact result and node replay.js --full for complete JSON raw ledger. Coefficients ascending, BigInt serialized as decimal strings; null count means entire interval and null trusted-anchor cost means infeasible. A subset mask identifies retained equations, and signature masks identify nonzero equations satisfied. The interval endpoint pairs are numerator/positive denominator. All raw outputs are synthetic.

```js
"use strict";
// Polynomial coefficient arrays, ascending order; exact BigInt integer arithmetic.
// Rational input is cleared record-by-record; interval endpoints are rational pairs.
const abs=x=>x<0n?-x:x, ig=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function tr(a){a=a.slice();while(a.length&&a.at(-1)===0n)a.pop();return a}
const deg=a=>a.length-1;
function prim(a,pos=false){a=tr(a);if(!a.length)return a;let g=a.reduce((g,v)=>ig(g,v),0n);if(pos&&a.at(-1)<0n)g=-g;return a.map(x=>x/g)}
function mul(a,b){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return tr(c)}
function rem(a,b){if(!b.length)throw Error("zero divisor");a=tr(a);while(a.length>=b.length){let k=a.length-b.length, h=b.at(-1), z=a.at(-1)*(h<0n?-1n:1n);a=a.map(v=>v*abs(h));for(let j=0;j<b.length;j++)a[j+k]-=z*b[j];a=prim(a)}return a}
function gcd(a,b){a=prim(a,true);b=prim(b,true);while(b.length)[a,b]=[b,prim(rem(a,b),true)];return a}
function div(a,b){let q=Array(Math.max(0,a.length-b.length+1)).fill(0n);a=a.slice();while(a.length>=b.length){let k=a.length-b.length,h=b.at(-1);if(a.at(-1)%h)throw Error("noninteger quotient");let z=a.at(-1)/h;q[k]=z;for(let j=0;j<b.length;j++)a[j+k]-=z*b[j];a=tr(a)}if(a.length)throw Error("nonexact quotient");return tr(q)}
const der=a=>a.slice(1).map((v,i)=>v*BigInt(i+1)), sf=a=>a.length?prim(div(prim(a,true),gcd(a,der(a))),true):[];
const sign=x=>x<0n?-1:x>0n?1:0;
function ev(a,[n,d]){n=BigInt(n);d=BigInt(d);let v=0n,e=1n;for(let i=a.length-1;i>=0;i--){v=v*n+a[i]*e;e*=d}return sign(v)}
function chain(a){a=sf(a);if(a.length<2)return [a];let b=der(a),s=[a,b];while(b.length){let c=rem(a,b).map(x=>-x);if(!c.length)break;s.push(c);a=b;b=c}return s}
function varAt(s,x){let last=0,v=0;for(let p of s){let z=ev(p,x);if(z){if(last&&last!==z)v++;last=z}}return v}
function count(a,I){if(!a.length)return null;if(a.length===1)return 0;let s=chain(a),n=varAt(s,I.l)-varAt(s,I.r);if(I.lc&&ev(a,I.l)===0)n++;if(!I.rc&&ev(a,I.r)===0)n--;return n}
const has=(m,i)=>(m>>i)&1;
function cost(m,c){return c.reduce((s,v,i)=>s+(has(m,i)?v:0),0)}
function parts(P,I){let out=[],U=[1n],nz=0;for(let i=0;i<P.length;i++)if(P[i].length){nz|=1<<i;let p=sf(P[i]);U=prim(mul(U,div(p,gcd(U,p))),true)}
if(U.length>1)out=[{f:U,m:0}];
for(let i=0;i<P.length;i++){if(!P[i].length)continue;let next=[];for(let {f,m} of out){let g=gcd(f,P[i]),h=div(f,g);if(g.length>1)next.push({f:g,m:m|(1<<i)});if(h.length>1)next.push({f:h,m})}out=next}
return {nz,parts:out.map(({f,m})=>({f,m,n:count(f,I)})).filter(x=>x.n>0)}}
function common(P,I,keep=(1<<P.length)-1){let g=[];for(let i=0;i<P.length;i++)if(has(keep,i))g=gcd(g,P[i]);return count(g,I)}
// Independent oracle: specified pairwise-coprime factors with explicit rational/algebraic roots.
// root descriptor [numerator,denominator] or signed sqrt of positive nonsquare.
const F=[{p:[2n,1n],r:[[-2,1]]},{p:[1n,2n],r:[[-1,2]]},{p:[0n,1n],r:[[0,1]]},{p:[-1n,2n],r:[[1,2]]},{p:[-1n,1n],r:[[1,1]]},{p:[-2n,1n],r:[[2,1]]},{p:[-2n,0n,1n],r:[-2,2]},{p:[-3n,0n,1n],r:[-3,3]},{p:[1n,0n,1n],r:[]}];
function cmp(r,[a,b]){if(Array.isArray(r))return sign(BigInt(r[0])*BigInt(b)-BigInt(a)*BigInt(r[1]));let t=Math.sign(r);if(t>0&&a<=0)return 1;if(t<0&&a>=0)return -1;return t*sign(BigInt(Math.abs(r))*BigInt(b)*BigInt(b)-BigInt(a)*BigInt(a))}
function inI(r,I){let l=cmp(r,I.l),h=cmp(r,I.r);return (l>0||l===0&&I.lc)&&(h<0||h===0&&I.rc)}
let seed=551;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const stats={contracts:0,assertions:0,subsetChecks:0,budgetChecks:0,anchorChecks:0,sharpCases:0,irrationalContracts:0,repeatContracts:0,zeroContracts:0,constantContracts:0,emptyReality:0,repairLossCases:0},rows=[],sharp=[];
function ck(c,m){stats.assertions++;if(!c)throw Error(m)}
function serialize(x){return JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v)}
function run(M,C,I,rep){let P=M.map((m,i)=>{if(m===-1)return [];let p=[BigInt(i%2?-2:3)];for(let j=0;j<F.length;j++)if(has(m,j)){p=mul(p,F[j].p);if(rep[i]&&j===rep[i]-1)p=mul(p,F[j].p)}return p});let n=P.length,all=(1<<n)-1, {nz,parts:A}=parts(P,I), N=F.map(f=>f.r.filter(r=>inI(r,I)).length), oracle=new Map;
for(let j=0;j<F.length;j++){let m=0,seen=false;for(let i=0;i<n;i++)if(M[i]>=0&&has(M[i],j)){seen=true;m|=1<<i}if(seen&&N[j])oracle.set(m,(oracle.get(m)||0)+N[j])}
let actual=new Map;for(let {m,n} of A)actual.set(m,(actual.get(m)||0)+n);
ck(actual.size===oracle.size&&[...oracle].every(([m,z])=>actual.get(m)===z),"factor signature");
let costs=A.map(x=>cost(nz^x.m,C)),S=cost(nz,C),best=Math.min(S,...costs),oracleBest=Math.min(S,...[...oracle.keys()].map(m=>cost(nz^m,C)));ck(best===oracleBest,"min");
let minimal=null, subsetCounts=[];
for(let keep=0;keep<=all;keep++){let g=common(P,I,keep), req=keep&nz, expected=req===0?null:[...oracle].reduce((s,[m,z])=>s+((m&req)===req?z:0),0);ck(g===expected,"gcd Sturm vs factor oracle");stats.subsetChecks++;subsetCounts.push(g);if(g===0){let k=cost(keep,Array(n).fill(1));minimal=minimal===null?k:Math.min(minimal,k)}}
let d=Math.max(0,...P.map(deg));if(subsetCounts[all]===0){ck(minimal<=d+1,"witness upper");stats.emptyReality++}
let budgets=[];for(let B=0;B<=S;B++){let countA=B>=S?null:A.reduce((s,x)=>s+(cost(nz^x.m,C)<=B?x.n:0),0);
let countO=B>=S?null:[...oracle].reduce((s,[m,z])=>s+(cost(nz^m,C)<=B?z:0),0);
let possibleByDeletion=false;for(let e=0;e<=all;e++)if(cost(e,C)<=B&&subsetCounts[all^e]!==0){possibleByDeletion=true;break}
ck(countA===countO&&(countA===null||countA>0)===possibleByDeletion,"budget");stats.budgetChecks++;budgets.push(countA)}
let anchors=[];for(let i=0;i<n;i++)if(P[i].length){let a=Math.min(Infinity,...A.filter(x=>has(x.m,i)).map(x=>cost(nz^x.m,C))),o=Math.min(Infinity,...[...oracle.keys()].filter(m=>has(m,i)).map(m=>cost(nz^m,C)));ck(a===o,"trusted anchor");stats.anchorChecks++;anchors.push([i,Number.isFinite(a)?a:null])}
stats.contracts++;if(M.some(m=>m>=0&&(m&192)))stats.irrationalContracts++;if(rep.some(Boolean))stats.repeatContracts++;if(M.includes(-1))stats.zeroContracts++;if(M.includes(0))stats.constantContracts++;
rows.push({factorMasks:M,costs:C,interval:I,repeat:rep,polynomials:P,signature:A,subsetCounts,minimalConflict:minimal,minimumRepair:best,budgetRootCounts:budgets,anchors});
}
const endpoints=[[-3,1],[-2,1],[-3,2],[-1,1],[-1,2],[0,1],[1,2],[1,1],[3,2],[2,1],[3,1]];
for(let z=0;z<480;z++){let n=2+rnd(5),M=[],C=[],rep=[];for(let i=0;i<n;i++){let u=rnd(12),m=u===0?-1:u===1?0:1<<rnd(F.length);if(m>0){if(rnd(3))m|=1<<rnd(F.length);if(rnd(4)===0)m|=1<<rnd(F.length)}M.push(m);C.push(rnd(5));let bits=F.map((_,j)=>j+1).filter(j=>m>0&&has(m,j-1));rep.push(bits.length&&rnd(3)===0?bits[rnd(bits.length)]:0)}
let a=rnd(endpoints.length-1),b=a+1+rnd(endpoints.length-a-1);run(M,C,{l:endpoints[a],r:endpoints[b],lc:!!rnd(2),rc:!!rnd(2)},rep)}
// Force all endpoint choices, irrational-only and all-zero/constant cases.
for(let l=0;l<endpoints.length-1;l++)for(let lc of [false,true])for(let rc of [false,true])run([511,192,63,-1,0],[2,1,3,4,0],{l:endpoints[l],r:endpoints[l+1],lc,rc},[7,8,2,0,0]);
for(let d=0;d<=5;d++){let m=(1<<(d+1))-1,M=Array.from({length:d+1},(_,i)=>m^(1<<i));run(M,Array(d+1).fill(1),{l:[-3,1],r:[3,1],lc:true,rc:true},Array(d+1).fill(0));let q=rows.at(-1);ck(q.minimalConflict===d+1&&q.minimumRepair===1,"sharp");stats.sharpCases++;sharp.push({d,records:M,minimalConflict:q.minimalConflict})}
for(let M of [[-1,-1],[-1,0],[4,16],[4,4,16,16]])run(M,M.map(()=>1),{l:[-3,1],r:[3,1],lc:true,rc:true},M.map(()=>0));
let A=rows.at(-2),B=rows.at(-1);ck(A.subsetCounts.at(-1)===0&&B.subsetCounts.at(-1)===0&&A.minimumRepair===1&&B.minimumRepair===2,"lost provenance");stats.repairLossCases++;
let result={run:551,method:"exact signed primitive remainder, gcd, squarefree Sturm, labelled coprime partition; independent explicit root/factor oracle",stats,sharp,repairCounterexample:{A:[4,16],B:[4,4,16,16],minimum:[1,2]},scope:"finite rational polynomials, nondegenerate rational-ended real interval, exact zero test, independent records with nonnegative integer costs"};
if(process.argv.includes("--full"))result.rows=rows;
console.log(serialize(result));
```

## Compact result
```json
{"run":551,"method":"exact signed primitive remainder, gcd, squarefree Sturm, labelled coprime partition; independent explicit root/factor oracle","stats":{"contracts":530,"assertions":21978,"subsetChecks":14038,"budgetChecks":4413,"anchorChecks":1957,"sharpCases":6,"irrationalContracts":409,"repeatContracts":378,"zeroContracts":220,"constantContracts":95,"emptyReality":503,"repairLossCases":1},"sharp":[{"d":0,"records":[0],"minimalConflict":1},{"d":1,"records":[2,1],"minimalConflict":2},{"d":2,"records":[6,5,3],"minimalConflict":3},{"d":3,"records":[14,13,11,7],"minimalConflict":4},{"d":4,"records":[30,29,27,23,15],"minimalConflict":5},{"d":5,"records":[62,61,59,55,47,31],"minimalConflict":6}],"repairCounterexample":{"A":[4,16],"B":[4,4,16,16],"minimum":[1,2]},"scope":"finite rational polynomials, nondegenerate rational-ended real interval, exact zero test, independent records with nonnegative integer costs"}
```
