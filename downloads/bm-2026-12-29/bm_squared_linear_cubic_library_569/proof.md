# Run 569 — Does a squared-linear Branch library lose cubic construction capacity?
December 29, 2026, 05:00 UTC. Public-safe derivation and deterministic replay. Scope: frozen BM V1 §§2–6, 9, 22 (https://branch-mathematics-bm.github.io/branch-mathematics.html), coefficient receivers from Run 568; no new native axiom. PM coefficient receipt and GURF response test only under the declared polynomial contract. Not a physical prediction.

## Why and result
A degree-two Branch need not be a general quadratic. Suppose hardware or software specifically exposes a single linear form squared per retained Branch. The Tree receives all five coordinate carriers separately and can multiply each quadratic by arbitrary target-specific linear forms and sum. We ask for one fixed library that can construct EVERY homogeneous cubic in five real variables, not a target-specific library, and not a sum of cubes with fixed coefficients. Seven unrestricted quadratic Branches suffice (Run 568); nine monomial-only Branches suffice and are necessary (including mixed monomials, which are not squares). Eight squared-linear Branches are necessary AND sufficient. The naive 35 coefficients / 5 carriers = 7 capacity argument is not sufficient. This is an application of the classical Alexander–Hirschowitz defect, with a self-contained lower bound here and explicit exact upper certificate. No benchmark, performance advantage, or new theorem of algebraic geometry is claimed.

## Contract, exact admission and dual response
Let x=(x0,...,x4), v_i real nonzero fixed vectors, q_i=(v_i^T x)^2, and Tree P(x)=sum_i (c_i^T x) q_i. Nonzero scalar multipliers on q_i can be absorbed into c_i. Choose monomials x_a x_b x_c, 0<=a<=b<=c<=4, lexicographic (35 rows). M has columns indexed (i,j), coefficients of x_j q_i; the coefficient vector p is attainable iff rank[M p]=rank M. Every cubic attainable iff rank M=35. The number of columns is 5m, hence m>=7. Given a feasible p, the entire target-specific multiplier fibre is c0+ker M (ordinary linear algebra). The coordinate carriers are not included in m. This is an output construction contract, not storage of an arbitrary cubic at each point.

For F(y)=sum_{|alpha|=3} f_alpha y^alpha, define <F,P>=F(partial_x)P(0)=sum_alpha alpha! f_alpha p_alpha. Here alpha! is product of the individual factorials; over R this pairing is nondegenerate. Since <F,(v^T x)^3>=3! F(v), differentiating with respect to v_j gives 3<F,x_j(v^T x)^2>=6 partial_j F(v). Thus the necessary and sufficient dual test for universal coverage is: no nonzero homogeneous cubic F with grad F(v_i)=0 for every i. Indeed a nonzero left annihilator is exactly such an F after invertible diagonal factorial scaling. For fixed library, every annihilator must have <F,P>=0; all together are also sufficient. Euler relation 3 F(v)=v^T grad F(v) means every such direction is a projective double point (for v nonzero). This is a rank criterion, not an inference from test examples.

## Universal obstruction for seven square Branches
On a nonempty open set of seven vector tuples, first five vectors form a basis; write sixth and seventh in that basis with all coordinates of sixth and seventh nonzero and with ratios of seventh to sixth pairwise distinct. Change vector coordinates by the basis and a nonsingular diagonal matrix to obtain the five coordinate axes (possibly scaled), all-ones vector, and p with nonzero pairwise distinct coordinates. Scaling direction vectors does not affect the space of linear multiples of their squares; invertible coordinate transformation preserves rank and pulls back the dual polynomial by its inverse. The conditions define a nonempty Euclidean open set (and the explicit tuple below belongs to it).

Construct polynomials f_i(t)=p_i prod_{j!=i}(p_j t-1). Let H be the 5 by 5 matrix with row i the coefficients of f_i in ascending powers. At t=1/p_i the other f_j vanish and f_i is nonzero; evaluations prove row independence and H invertible. At t=0, f(0)=p; the coefficients of t^4 are all prod p_j, so at infinity the projective direction is all-ones. Thus all seven directions lie on the transformed curve H(1,t,t²,t³,t⁴)^T with its point at infinity H e4. This construction works over R without guessing a curve from data.

Define D(y)=det [[y0,y1,y2],[y1,y2,y3],[y2,y3,y4]]=y0 y2 y4+2 y1 y2 y3-y0 y3²-y1² y4-y2³. D(1,0,1,0,2)=1, so nonzero. At (1,t,t²,t³,t⁴) the matrix is the outer product (1,t,t²)(1,t,t²)^T. At the point at infinity e4 the matrix also has rank one. All 2 by 2 cofactors vanish, so every first derivative of D vanishes there. By chain rule, F(v)=D(H^-1 v) has gradient zero on all seven normalized directions; undo the coordinate normalization to handle original tuples. F nonzero because H invertible. This explicitly annihilates all 35 columns for each tuple in the open set, so determinant M, a real polynomial in all inputs, vanishes on an open set. A polynomial zero on a nonempty open set is identically zero (successive univariate restrictions prove this). Consequently every seven-vector tuple, including coincident, nongeneric and degenerate tuples, has rank at most 34. No assumption about genericity of an actual library is needed for the lower bound. Fewer than seven are excluded by column count. This rederives the relevant classical geometric obstruction: Brambilla and Ottaviani, On the Alexander–Hirschowitz theorem, J. Pure Appl. Algebra 212 (2008), 1229–1251, §3, p. 7 of https://arxiv.org/pdf/math/0701409, DOI https://doi.org/10.1016/j.jpaa.2007.09.014. Their general theorem is not needed for this specific lower bound.

## Explicit upper construction and failure example
Take v0..v4=e0..e4, v5=(1,1,1,1,1), v6=(1,2,3,4,5), v7=(1,-1,2,-2,3). For first seven, H rows [1,-14,71,-154,120], [2,-26,118,-214,120], [3,-36,147,-234,120], [4,-44,164,-244,120], [5,-50,175,-250,120]; det H=34560. The integer polynomial D(adj(H)y) is a nonzero dual witness; its coefficients are listed in the replay. Dividing by 4777574400 gives the simpler certificate:
F0=-10 y0 y1 y2+45 y0 y1 y3-36 y0 y1 y4-45 y0 y2 y3+64 y0 y2 y4-18 y0 y3 y4+10 y1 y2 y3-18 y1 y2 y4+9 y1 y3 y4-y2 y3 y4.
It has grad F0=0 at all first seven vectors. For target P=x0 x1 x2, <F0,P>=-10, so impossible using these seven, even though every individual carrier is available. The 34 by 34 minor with row order and column order in the fixture has determinant -1327104: rank exactly 34. With eighth v7, all 35 rows and columns 0 through 32, 34 and 35 (zero-based; row order 0,1,2,3,4,5,15,16,17,18,9,19,25,26,27,12,22,28,31,32,14,24,30,33,34,6,13,8,20,29,7,10,11,23,21, obtainable by modular elimination) have a nonzero determinant, 131235840 in the computed row order. The integer determinant certifies rank 35, so every cubic has an exact coefficient solution, including P. A nonzero integer minor also means a rational target can be realized with rational coefficients: choose this subset of columns and solve its invertible rational system, set remaining multipliers to zero. This does not imply integral coefficients for all integral targets.

The three classes are not nested in a total order: mixed monomials are not squared linear forms; unrestricted quadratics contain both. Their universal minimum Branch counts for this specific d=5 contract are 7, 8 and 9 respectively, not bit width, and not a lower bound for a differently wired Tree, target-specific design, nonlinear general multipliers, finite samples, or a Tree that retains other degree-two data. For seven squared-linear outputs the defect is structural and dimension counting alone misses it. Full-rank eight libraries are nonempty open dense (a particular nonzero minor polynomial certifies density), but not every eight-library is full rank. For other dimensions one may consult the full Alexander–Hirschowitz theorem; not inferred from this test.

## Verification
Original dependency-free JavaScript, run with Node or equivalent JS engine, optionally --full. Exact BigInt arithmetic (Bareiss determinant, factorial pairing, symbolic polynomial expansion, exact adjugate and gradient); modular rank chooses minors, exact determinant certifies lower rank. Seeded fixtures: 81 distinct normalized/transformed tuples (first fixed, others with arbitrary invertible integer matrix); all 81 rank exactly 34 for seven, all extended to rank 35 with an explicit eighth within bounded search. 120 degenerate tuples checked modularly (not an exact rank estimate, lower obstruction is the proof). 2,835 vanishing-gradient component checks in 567 singularity tests and 4,860 exact factorial pairings, including arbitrary independent directions. 6,196 counted assertions (gradient group assertion checks its five components together). Unedited compact and full result are deterministic; BigInt encoded as decimal strings. Full output contains 201 raw groups. Finite replay supports the derived identities and exact construction, not the universal proof by enumeration.

```js
"use strict";
const d=5, pmod=1009, ix=Array.from({length:d},(_,i)=>i);
const mons=[]; for(let i=0;i<d;i++)for(let j=i;j<d;j++)for(let k=j;k<d;k++)mons.push([i,j,k]);
const key=a=>a.slice().sort((a,b)=>a-b).join("");
const index=new Map(mons.map((a,i)=>[key(a),i]));
const z=()=>Array(35).fill(0n), I=ix.map(i=>ix.map(j=>BigInt(i===j)));
let checks=0; const assert=(b,m)=>{checks++; if(!b)throw Error(m);};
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0n)));
const mv=(A,v)=>A.map(r=>r.reduce((s,a,k)=>s+a*v[k],0n));
const det=A=>{let M=A.map(r=>r.slice()), s=1n, old=1n,n=M.length;for(let k=0;k<n-1;k++){let r=k;while(r<n&&!M[r][k])r++;if(r===n)return 0n;if(r!==k){[M[r],M[k]]=[M[k],M[r]];s=-s;} let h=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=h*M[i][j]-M[i][k]*M[k][j];if(num%old)throw Error("nonexact Bareiss");M[i][j]=num/old;}M[i][k]=0n;}old=h;}return s*M[n-1][n-1];};
const adj=A=>A.map((r,i)=>r.map((_,j)=>(i+j)%2?-det(A.filter((_,k)=>k!==j).map(row=>row.filter((_,k)=>k!==i))):det(A.filter((_,k)=>k!==j).map(row=>row.filter((_,k)=>k!==i)))));
function matrix(vs){let A=mons.map(()=>Array(vs.length*d).fill(0n));vs.forEach((v,s)=>ix.forEach(j=>ix.forEach(a=>ix.forEach(b=>{A[index.get(key([j,a,b]))][s*d+j]+=v[a]*v[b];}))));return A;}
const mod=n=>Number((n%1009n+1009n)%1009n);
function inv(a){let b=1,e=pmod-2;while(e){if(e&1)b=b*a%pmod;a=a*a%pmod;e>>=1;}return b;}
function rank(A){let B=A.map(r=>r.map(mod)), rows=A.map((_,i)=>i), cols=[],r=0; for(let c=0;c<B[0].length&&r<B.length;c++){let s=r;while(s<B.length&&!B[s][c])s++;if(s===B.length)continue;[B[s],B[r]]=[B[r],B[s]];[rows[s],rows[r]]=[rows[r],rows[s]];let h=inv(B[r][c]);for(let j=c;j<B[0].length;j++)B[r][j]=B[r][j]*h%pmod;for(let i=r+1;i<B.length;i++){let k=B[i][c];for(let j=c;j<B[0].length;j++)B[i][j]=(B[i][j]-k*B[r][j]+pmod*pmod)%pmod;}cols.push(c);r++;}return {r,rows:rows.slice(0,r),cols};}
function minor(A,R){return det(R.rows.map(i=>R.cols.map(j=>A[i][j])));}
function fmap(p){return p.map((v,i)=>{let a=[v];p.forEach((w,j)=>{if(i!==j){let b=Array(a.length+1).fill(0n);a.forEach((x,k)=>{b[k]-=x;b[k+1]+=w*x;});a=b;}});return a;});}
const terms=[[1n,0,2,4],[2n,1,2,3],[-1n,0,3,3],[-1n,1,1,4],[-1n,2,2,2]];
function dual(A){const c=z();terms.forEach(([h,i,j,k])=>ix.forEach(a=>ix.forEach(b=>ix.forEach(e=>{c[index.get(key([a,b,e]))]+=h*A[i][a]*A[j][b]*A[k][e];}))));return c;}
function evalPoly(c,v){return mons.reduce((s,m,i)=>s+c[i]*m.reduce((a,j)=>a*v[j],1n),0n);}
function gradient(c,v){let g=Array(d).fill(0n);mons.forEach((m,i)=>m.forEach((j,a)=>{g[j]+=c[i]*m.filter((_,b)=>a!==b).reduce((s,k)=>s*v[k],1n);}));return g;}
const factorial=mons.map(m=>{let n=1n;for(let j of ix){let k=m.filter(i=>i===j).length;if(k===2)n*=2n;if(k===3)n*=6n;}return n;});
const pairing=(c,A,j)=>c.reduce((s,x,i)=>s+x*factorial[i]*A[i][j],0n);
let state=569;const rand=n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n;};
const randvec=()=>ix.map(()=>BigInt(rand(19)-9));
const rows=[],stats={generic:0,rank34:0,rank33orlessMod:0,rank35Eight:0,degenerate:0,gradientChecks:0,pairingChecks:0};
let cert=null;
for(let run=0;run<81;run++){
 let p=run===0?[1n,2n,3n,4n,5n]:[];while(p.length<d){let n=BigInt(1+rand(40));if(!p.includes(n))p.push(n);}
 let T=I;if(run>0){do{T=ix.map(randvec);}while(!det(T));}
 let vs=I.concat([ix.map(()=>1n),p]).map(v=>mv(T,v));
 let F=mul(T,fmap(p)), A=adj(F), D=det(F);assert(D!==0n,"F invertible");
 assert(mul(A,F).every((r,i)=>r.every((x,j)=>x===(i===j?D:0n))),"adjugate");
 let c=dual(A);assert(c.some(x=>x!==0n),"nonzero cubic");
 assert(evalPoly(c,mv(F,[1n,0n,1n,0n,2n]))===D**3n,"nonzero value");
 let M=matrix(vs), R=rank(M);assert(R.r<=34,"seven rank obstruction");
 let exact=minor(M,R);assert(exact!==0n && mod(exact)!==0,"rank certificate");
 stats.generic++;if(R.r===34)stats.rank34++;else stats.rank33orlessMod++;
 for(let i=0;i<7;i++){let g=gradient(c,vs[i]);assert(g.every(x=>x===0n),"singular");
 for(let j=0;j<d;j++){assert(pairing(c,M,i*d+j)===2n*g[j],"differential pairing");stats.pairingChecks++;stats.gradientChecks++;}}
 for(let t=0;t<5;t++){let v=randvec(),G=gradient(c,v),N=matrix([v]);ix.forEach(j=>{assert(pairing(c,N,j)===2n*G[j],"independent arbitrary pairing");stats.pairingChecks++;});}
 let v=run===0?[1n,-1n,2n,-2n,3n]:randvec(), tries=0, N,S;
 do{N=matrix(vs.concat([v]));S=rank(N);if(S.r===35)break;v=randvec();}while(++tries<100);
 let det8=S.r===35?minor(N,S):0n;
 if(S.r===35){assert(det8!==0n&&mod(det8)!==0,"eight exact certificate");assert(gradient(c,v).some(x=>x!==0n),"new square escapes obstruction");stats.rank35Eight++;}
 const row={kind:"normalized-transformed",run,p,T,vs,F,D,dual:c,rank7Mod:R.r,minor7:exact,minor7Rows:R.rows,minor7Cols:R.cols,eighth:v,rank8Mod:S.r,minor8:det8,minor8Cols:S.cols,attempts:tries+1};
 rows.push(row);if(run===0){assert(R.r===34&&S.r===35,"explicit certificate");cert=row;}
}
for(let run=0;run<120;run++){let vs=Array.from({length:7},randvec);if(run%3===0)vs[6]=vs[0];if(run%3===1)vs.forEach(v=>v[4]=0n);if(run%3===2)vs[6]=vs[5].map(x=>2n*x);let R=rank(matrix(vs));assert(R.r<=34,"degenerate seven");stats.degenerate++;rows.push({kind:"degenerate",run,vs,rankMod:R.r});}
const result={run:569,domain:"real homogeneous cubics in 5 variables; fixed squared linear Branch outputs with separate coordinate carriers",minimum:{unrestricted:7,squaredLinear:8,monomialOnly:9},stats,checks,certificate:cert,rawGroups:rows.length};
const stringify=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v);
if(process.argv.includes("--full"))console.log(stringify({result,rows}));else console.log(stringify(result));
```

## Original compact result
```json
{"run":569,"domain":"real homogeneous cubics in 5 variables; fixed squared linear Branch outputs with separate coordinate carriers","minimum":{"unrestricted":7,"squaredLinear":8,"monomialOnly":9},"stats":{"generic":81,"rank34":81,"rank33orlessMod":0,"rank35Eight":81,"degenerate":120,"gradientChecks":2835,"pairingChecks":4860},"checks":6196,"certificate":{"kind":"normalized-transformed","run":0,"p":["1","2","3","4","5"],"T":[["1","0","0","0","0"],["0","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","0"],["0","0","0","0","1"]],"vs":[["1","0","0","0","0"],["0","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","0"],["0","0","0","0","1"],["1","1","1","1","1"],["1","2","3","4","5"]],"F":[["1","-14","71","-154","120"],["2","-26","118","-214","120"],["3","-36","147","-234","120"],["4","-44","164","-244","120"],["5","-50","175","-250","120"]],"D":"34560","dual":["0","0","0","0","0","0","-47775744000","214990848000","-171992678400","0","-214990848000","305764761600","0","-85996339200","0","0","0","0","0","0","47775744000","-85996339200","0","42998169600","0","0","0","0","0","-4777574400","0","0","0","0","0"],"rank7Mod":34,"minor7":"-1327104","minor7Rows":[0,1,2,3,4,5,15,16,17,18,9,19,25,26,27,12,22,28,31,32,14,24,30,33,34,6,13,8,20,29,7,10,11,23],"minor7Cols":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,34],"eighth":["1","-1","2","-2","3"],"rank8Mod":35,"minor8":"131235840","minor8Cols":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,34,35],"attempts":1},"rawGroups":201}
```
