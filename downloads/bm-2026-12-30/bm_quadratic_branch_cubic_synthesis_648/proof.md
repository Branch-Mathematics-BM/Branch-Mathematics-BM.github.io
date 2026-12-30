# Run 648 — Forced cubic Tree synthesis from quadratic Branches
December 30, 2026, 20:30 UTC. Derivation for the owner's explicit quadratic Branch/cubic Tree question. Extends the earlier mixed-degree law (Run 510) and standard FOIL/product expansion. Frozen BM V1 unchanged. The result is ordinary polynomial algebra and finite linear algebra used to design a typed BM Tree; no invention of a new algebra or physical validation is claimed.

## 1. Native contract
Fix d≥1 independent real variables x=(x_1,…,x_d), or rational variables over an infinite field of characteristic zero, and n declared quadratic Branches B_i(x)=Q_i(x)+L_i(x)+c_i. Here Q_i is homogeneous of degree 2 and nonzero, L_i homogeneous of degree 1 (possibly zero), c_i constant. Fix the admitted combining Tree
T_a(x)=Σ_{1≤i≤j≤n} a_ij B_i(x)B_j(x).
The coefficients a are freely selectable real or rational scalars, with one coefficient per unordered pair including squares. There are N=n(n+1)/2 choices. This is a specified product-sum Tree, not a universal rule requiring every BM Tree to have this architecture. If coefficients must be nonnegative, discrete, or otherwise restricted, solve the restricted feasibility problem instead. If variables live on an algebraic constraint rather than freely varying, equivalence modulo that constraint is a different question.

## 2. Derive homogeneous coefficient maps by multiplication
Each pair product has degrees 0 to 4, and expanding produces
degree 4: Q_iQ_j;
degree 3: Q_iL_j+L_iQ_j;
degree 2: Q_i c_j+c_i Q_j+L_iL_j;
degree 1: L_i c_j+c_i L_j;
degree 0: c_i c_j.
When i=j the degree 3 term is 2Q_iL_i. No coefficient doubling is imposed on off-diagonal products; each unordered pair appears once in the declared sum. For k=0,…,4, C_k is the matrix whose column for (i,j) is the coefficient list of degree k in that product, in a fixed monomial basis. Then the k-th homogeneous component of T_a has coefficient vector C_k a. Homogeneous components of a polynomial in independent variables are unique; vanishing of degree 4 is exactly C_4 a=0, not a test at a few sample points. Therefore:
degree(T_a)≤3 iff C_4 a=0 (include zero polynomial by convention);
degree(T_a)=3 iff C_4 a=0 and C_3 a≠0.
Quadratic Branches can generate a cubic Tree through exact cancellation of quartic terms. They need not do so. If every Branch is homogeneous quadratic, all L_i=0 and C_3=0, so cubic output is impossible for this particular combining Tree. This clarifies what forces use of the equation: the need to cancel high-degree contributions while retaining a specific lower-degree target.

## 3. Synthesize the leading cubic instead of guessing coefficients
Let W=C_3(ker C_4) be the linear space of cubic leading forms attainable with quartic cancellation. The mapping C_3 restricted to ker C_4 has kernel ker C_4∩ker C_3 = ker [C_4;C_3], in which semicolon denotes vertical stacking. By rank-nullity,
dim W = (N−rank C_4)−(N−rank[C_4;C_3]) = rank[C_4;C_3]−rank C_4.
The target coefficient space of degree 3 in d variables has dimension choose(d+2,3): monomials correspond to d nonnegative exponents summing to 3, counted by choosing d−1 separator positions in a row of 3 objects and d−1 separators. Thus dim W≤min(choose(d+2,3),N−rank C_4). A specified homogeneous cubic coefficient vector h is attainable as the degree-3 component of a degree≤3 Tree iff
[C_4;C_3]a=(0,h)
is consistent, equivalently its coefficient-matrix rank equals its augmented rank. For h≠0 this is a degree-exactly-3 Tree. If h=0 the result may be lower degree. A rational RREF solution gives a coefficient witness for rational data; the rank criterion is identical over the rationals and reals for rational entries, so real coefficients cannot rescue a rational inconsistent target. Any two solutions differ by an element of ker[C_4;C_3]. If a new Branch is added while preserving all prior Branches and allowed products, prior Trees remain available by zero coefficients on new pairs, so W cannot shrink. Adding a variable with old Branches unchanged embeds the previous cubic space into the larger coefficient space; it does not imply that new mixed-variable cubics are realizable. Arbitrary changes to the Branch functions or allowed product menu have no such monotonicity promise.

## 4. Pure cubic versus degree-three Tree and worked examples
Pure homogeneous cubic requires C_4 a=0, C_3 a=h and also C_2 a=C_1 a=C_0 a=0. Let D stack C_4,C_2,C_1,C_0. Pure cubic space W_p=C_3(ker D)⊆W has dimension rank[D;C_3]−rank D. Lower-degree independent corrections may enlarge this space but are not admitted by the core pair-product Tree unless declared.
Example 1 (owner's direction): B_1=x²+x, B_2=x².
B_1²−B_2²=2x³+x², exact cubic Tree but not homogeneous.
B_1B_2−B_2²=x³, pure cubic. Quartic terms cancel and x³ is retained. In coordinate order (B_1²,B_1B_2,B_2²), C_4=(1,1,1), C_3=(2,1,0), and rank rises from 1 to 2, predicting all univariate cubic leading forms.
Example 2: add y, B_3=y²+y, B_4=y². The products B_2(B_1−B_2), B_2(B_3−B_4), B_4(B_1−B_2), B_4(B_3−B_4) yield x³,x²y,xy²,y³ respectively; all four monomials independently realized, so pure and leading cubic dimensions are both 4. Merely adding y as a coordinate while keeping only the x Branches cannot produce y-dependent terms. More dimensions are not automatically more Branch capability.
Example 3 (leading vs pure failure): B_1=x²+x+1, B_2=x². B_1B_2−B_2²=x³+x², so degree three is possible. For a pure cubic combination a B_1²+b B_1B_2+c B_2², its constant coefficient is a, forcing a=0. Its x² coefficient then equals b, forcing b=0. Quartic cancellation then forces c=0. Thus the only pure homogeneous cubic vector is zero. This is an exact impossibility proof, not numerical absence. All listed Branches truly are quadratic.

## 5. Exact independent replay
Use monomial enumeration for d=1,2,3, n=2…6, integer/rational coefficients. For each pair product, separately compute a sparse dictionary convolution of full Branch terms, and compute each C_k coefficient by enumerating all monomial exponent splits between the two input Branches and looking up each coefficient. Compare exact rationals. RREF supplies nullspace bases of C_4 and D; verify zero products, dimensions via direct image of each basis, and stacked-rank identities. For target vectors (basis monomials, generated reachable combinations, random rational vectors), independently solve both the stacked system and the linear image of the nullspace; compare augmented rank consistency. Verify all coefficients and evaluate every witness by direct native Branch evaluation at five rational input points, comparing with its expanded polynomial, including pure-cubic target evaluation. Such evaluations are a replay check; the coefficient identity and rank proof establish the mathematical statement. Every output is derived from the declared input Branches. No fitted cubic target asserted reachable without the consistency test.

## 6. Results
Seed 6482026, 60 fixtures (5 named controls,55 generated), 666 admitted pair products, 13,710 exact coefficient comparisons, 513 nullspace basis checks, 804 target trials, 3,930 native witness evaluations, 24,740 assertions. 426 leading target trials consistent and 378 inconsistent; 360 pure target trials consistent (counts include zero targets). 38 fixtures support some nonzero cubic leading form, 26 span their full ambient cubic coefficient space, 15 have strictly smaller pure-cubic than leading-cubic space. All independent coefficient, rank, witness and evaluation checks agreed. Examples 1–3 have predicted dimensions (1,1), (4,4), (1,0), respectively; homogeneous control (0,0); x-only two-variable control (1,1) excludes x²y. Full replay retains Branch coefficients, allowed pair products, all homogeneous matrices, both nullspace bases, target inputs and exact witness coefficient/output polynomials. No claim of superior performance, novelty, or physical effect; general BM contracts should keep the Branch functions, product menu, and coefficient domain explicit.

## Standalone JavaScript replay
Node.js; --full includes all fixture outputs. Exact BigInt rational numerator/denominator strings.
```js
const full=process.argv.includes("--full");let seed=6482026,checks=0,products=0,coeffChecks=0,basisChecks=0,targetChecks=0,evalChecks=0,reachable=0,pureReachable=0,unreachable=0;const records=[];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>24)%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let u=a<0n?-a:a,v=b;while(v){let r=u%v;u=v;v=r}let g=u||1n;return[a/g,b/g]}
const z=q(0),one=q(1),add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],is0=a=>a[0]===0n,veq=(a,b)=>a.length===b.length&&a.every((x,i)=>eq(x,b[i])),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),z),mv=(A,x)=>A.map(r=>dot(r,x)),zeros=n=>Array(n).fill(z),key=e=>e.join(","),sum=e=>e.reduce((s,x)=>s+x,0);
function rref(A,n){let R=A.map(r=>r.slice()),p=[],i=0;for(let j=0;j<n&&i<R.length;j++){let k=R.findIndex((r,t)=>t>=i&&!is0(r[j]));if(k<0)continue;[R[i],R[k]]=[R[k],R[i]];let v=R[i][j];R[i]=R[i].map(x=>div(x,v));for(let t=0;t<R.length;t++)if(t!==i&&!is0(R[t][j])){let a=R[t][j];R[t]=R[t].map((x,l)=>sub(x,mul(a,R[i][l])))}p.push(j);i++}return{R,p}}
const rank=(A,n)=>rref(A,n).p.length;
function nullBasis(A,n){let {R,p}=rref(A,n);return Array.from({length:n},(_,i)=>i).filter(j=>!p.includes(j)).map(j=>{let x=zeros(n);x[j]=one;for(let i=0;i<p.length;i++)x[p[i]]=q(-R[i][j][0],R[i][j][1]);return x})}
function solve(A,b,n){let {R,p}=rref(A.map((r,i)=>r.concat([b[i]])),n);if(R.some(r=>r.slice(0,n).every(is0)&&!is0(r[n])))return null;let x=zeros(n);for(let i=0;i<p.length;i++)x[p[i]]=R[i][n];return x}
const transpose=(A,n)=>Array.from({length:n},(_,i)=>A.map(r=>r[i]));
function mons(d,k){if(d===1)return[[k]];let out=[];for(let a=k;a>=0;a--)for(let rest of mons(d-1,k-a))out.push([a,...rest]);return out}
const term=(e,c)=>({e,c:q(c)}),degree=t=>sum(t.e);
function evaluate(P,x){return P.reduce((s,{e,c})=>add(s,mul(c,e.reduce((v,k,i)=>{for(let j=0;j<k;j++)v=mul(v,x[i]);return v},one))),z)}
function convolution(A,B){let map=new Map;for(let x of A)for(let y of B){let e=x.e.map((v,i)=>v+y.e[i]),k=key(e),old=map.get(k)?.c||z;map.set(k,{e,c:add(old,mul(x.c,y.c))})}return [...map.values()].filter(t=>!is0(t.c))}
function fixture(name,d,B,control){
 let M=Array.from({length:5},(_,k)=>mons(d,k)),n=B.length,pairs=[];
 for(let p of B)ok(p.some(t=>degree(t)===2&&!is0(t.c))&&p.every(t=>degree(t)<=2),"quadratic branches");
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)pairs.push([i,j]);let N=pairs.length,C=M.map(m=>m.map(()=>zeros(N))),dict=[];
 // Independent coefficient formula for degree k: loop over all exponent splits and lookup coefficients.
 let map=B.map(p=>new Map(p.map(t=>[key(t.e),t.c])));
 for(let [a,[i,j]] of pairs.entries()){let prod=convolution(B[i],B[j]);dict.push(prod);products++;
  let direct=new Map(prod.map(t=>[key(t.e),t.c]));
  for(let k=0;k<=4;k++)for(let [u,g] of M[k].entries()){
   let s=z;
   for(let r=0;r<=2;r++)if(k-r>=0&&k-r<=2)for(let f of M[r]){let e=g.map((v,l)=>v-f[l]);if(e.every(v=>v>=0))s=add(s,mul(map[i].get(key(f))||z,map[j].get(key(e))||z))}
   C[k][u][a]=s;ok(eq(s,direct.get(key(g))||z),"independent monomial convolution");coeffChecks++;
  }
 }
 let lower=C[4].concat(C[2],C[1],C[0]),A=C[4],stack=A.concat(C[3]),pureStack=lower.concat(C[3]),K=nullBasis(A,N),K0=nullBasis(lower,N),r4=rank(A,N),rOther=rank(lower,N),rs=rank(stack,N),rp=rank(pureStack,N),dim=rs-r4,pdim=rp-rOther;
 ok(K.length===N-r4&&K0.length===N-rOther,"nullity");
 for(let [X,Y] of [[A,K],[lower,K0]])for(let v of Y){ok(mv(X,v).every(is0),"basis constraint");basisChecks++}
 let image=transpose(K.map(v=>mv(C[3],v)),M[3].length),pimage=transpose(K0.map(v=>mv(C[3],v)),M[3].length);
 ok(rank(image,K.length)===dim&&rank(pimage,K0.length)===pdim,"independent image rank");
 ok(pdim<=dim&&dim<=Math.min(M[3].length,N-r4),"dimension bounds");
 let tar=M[3].map((_,i)=>M[3].map((__,j)=>i===j?one:z));
 for(let k=0;k<3;k++){let v=K.map(()=>q(rnd(7)-3,1+rnd(3)));tar.push(mv(image,v));tar.push(M[3].map(()=>q(rnd(7)-3,1+rnd(3))))}
 for(let k=0;k<2;k++){let v=K0.map(()=>q(rnd(7)-3,1+rnd(3)));tar.push(mv(pimage,v))}
 let tests=[];
 function verify(a,target,pure){ok(mv(C[4],a).every(is0)&&veq(mv(C[3],a),target),"witness degree and target");if(pure)ok([0,1,2].every(k=>mv(C[k],a).every(is0)),"pure lower cancellation");let output=[];for(let k=0;k<=4;k++)for(let [i,e] of M[k].entries()){let v=dot(C[k][i],a);if(!is0(v))output.push({e,c:v})}
  // Evaluate native branch products independently of coefficient maps.
  for(let t=0;t<5;t++){let x=Array.from({length:d},()=>q(rnd(9)-4,1+rnd(4))),vals=B.map(b=>evaluate(b,x)),direct=pairs.reduce((s,[i,j],r)=>add(s,mul(a[r],mul(vals[i],vals[j]))),z);ok(eq(direct,evaluate(output,x)),"native evaluation");evalChecks++;if(pure)ok(eq(direct,evaluate(M[3].map((e,i)=>({e,c:target[i]})),x)),"pure witness eval")}
  return output
 }
 for(let h of tar){let b=zeros(A.length).concat(h),bp=zeros(lower.length).concat(h),a=solve(stack,b,N),p=solve(pureStack,bp,N),ai=solve(image,h,K.length),pi=solve(pimage,h,K0.length);ok((a!==null)===(ai!==null)&&(p!==null)===(pi!==null),"stack and image consistency");ok((a!==null)===(rank(stack.map((r,i)=>r.concat([b[i]])),N+1)===rs),"rank consistency");ok((p!==null)===(rank(pureStack.map((r,i)=>r.concat([bp[i]])),N+1)===rp),"pure rank consistency");ok(!p||a,"pure subset");targetChecks++;
 let av=a?verify(a,h,false):null,pv=p?verify(p,h,true):null;if(a)reachable++;else unreachable++;if(p)pureReachable++;tests.push({h,a,p,av,pv})}
 if(control==="pure zero")ok(dim===0&&pdim===0,"homogeneous no cubic");
 if(control==="univariate")ok(dim===1&&pdim===1,"univariate cubic");
 if(control==="full two")ok(dim===4&&pdim===4,"all two-var cubic");
 if(control==="x only")ok(dim===1&&pdim===1&&tests[1].a===null,"y terms impossible");
 if(control==="leading not pure")ok(dim===1&&pdim===0,"leading vs pure distinction");
 records.push({name,d,B,pairs,N,r4,rOther,dim,pdim,...(full?{M,C,K,K0,tests}:{})});
}
fixture("homogeneous quadratic only",1,[[term([2],1)],[term([2],2)]],"pure zero");
fixture("user univariate construction",1,[[term([2],1),term([1],1)],[term([2],1)]],"univariate");
fixture("two-variable full leading and pure cubic",2,[[term([2,0],1),term([1,0],1)],[term([2,0],1)],[term([0,2],1),term([0,1],1)],[term([0,2],1)]],"full two");
fixture("two variables but x only",2,[[term([2,0],1),term([1,0],1)],[term([2,0],1)]],"x only");
fixture("leading cubic exists but no pure cubic",1,[[term([2],1),term([1],1),term([0],1)],[term([2],1)]],"leading not pure");
for(let t=0;t<55;t++){let d=1+rnd(3),n=2+rnd(5),B=Array.from({length:n},()=>{let p=[...mons(d,2),...mons(d,1),...mons(d,0)].map(e=>({e,c:q(rnd(7)-3,1+rnd(3))})).filter(t=>!is0(t.c));if(!p.some(t=>degree(t)===2))p.push(term(mons(d,2)[0],1));return p});fixture("rational "+t,d,B,"")}
let summary={run:648,checks,fixtures:records.length,products,coeffChecks,basisChecks,targetChecks,evalChecks,reachable,pureReachable,unreachable,nonzeroCubic:records.filter(r=>r.dim>0).length,fullCubic:records.filter(r=>r.dim===mons(r.d,3).length).length,strictPureGap:records.filter(r=>r.pdim<r.dim).length};
console.log(JSON.stringify({summary,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
```

## Original compact result
```json
{"summary":{"run":648,"checks":24740,"fixtures":60,"products":666,"coeffChecks":13710,"basisChecks":513,"targetChecks":804,"evalChecks":3930,"reachable":426,"pureReachable":360,"unreachable":378,"nonzeroCubic":38,"fullCubic":26,"strictPureGap":15},"records":[{"name":"homogeneous quadratic only","d":1,"B":[[{"e":[2],"c":["1","1"]}],[{"e":[2],"c":["2","1"]}]],"pairs":[[0,0],[0,1],[1,1]],"N":3,"r4":1,"rOther":1,"dim":0,"pdim":0},{"name":"user univariate construction","d":1,"B":[[{"e":[2],"c":["1","1"]},{"e":[1],"c":["1","1"]}],[{"e":[2],"c":["1","1"]}]],"pairs":[[0,0],[0,1],[1,1]],"N":3,"r4":1,"rOther":2,"dim":1,"pdim":1},{"name":"two-variable full leading and pure cubic","d":2,"B":[[{"e":[2,0],"c":["1","1"]},{"e":[1,0],"c":["1","1"]}],[{"e":[2,0],"c":["1","1"]}],[{"e":[0,2],"c":["1","1"]},{"e":[0,1],"c":["1","1"]}],[{"e":[0,2],"c":["1","1"]}]],"pairs":[[0,0],[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]],"N":10,"r4":3,"rOther":6,"dim":4,"pdim":4},{"name":"two variables but x only","d":2,"B":[[{"e":[2,0],"c":["1","1"]},{"e":[1,0],"c":["1","1"]}],[{"e":[2,0],"c":["1","1"]}]],"pairs":[[0,0],[0,1],[1,1]],"N":3,"r4":1,"rOther":2,"dim":1,"pdim":1},{"name":"leading cubic exists but no pure cubic","d":1,"B":[[{"e":[2],"c":["1","1"]},{"e":[1],"c":["1","1"]},{"e":[0],"c":["1","1"]}],[{"e":[2],"c":["1","1"]}]],"pairs":[[0,0],[0,1],[1,1]],"N":3,"r4":1,"rOther":3,"dim":1,"pdim":0}]}
```
