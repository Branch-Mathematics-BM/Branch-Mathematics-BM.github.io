# Run 511 — Geometry, orientation and range receivers

2026-12-28 00:00 UTC. Verified in the declared exact real Euclidean contract. Purpose: derive ordinary geometry and geometric receiver equations that distinguish actual dimension, shape, orientation, position, and coupled range predictions. This extends the human-readable Branch Mathematics equation handbook, not the definition of arithmetic or a physical gravity law.

## 1. Standard native geometry
In real Euclidean space, for two nonzero vectors u,v define their angle θ∈[0,π] by cos θ=(u·v)/(||u||||v||). The Cauchy–Schwarz inequality ensures validity. Expanding (u−v)·(u−v) gives the cosine rule c²=a²+b²−2ab cos θ, with a=||u||, b=||v||, c=||u−v||. In the plane the oriented determinant Δ=u₁v₂−u₂v₁ satisfies Δ²=||u||²||v||²−(u·v)² by direct expansion; hence area of the triangle with vectors u,v is |Δ|/2=ab sin θ/2. The sine law for a nondegenerate Euclidean triangle follows by equating the three area expressions: a/sin A=b/sin B=c/sin C. If a or b is zero, the angle at their common origin via division is undefined although distance and area remain defined. A zero-area triangle is not assigned a sine-law expression with zero denominator. Expanding the area identity with squared sides A=a²,B=b²,C=c² yields 16 area²=2(AB+BC+CA)−A²−B²−C² (equivalent to Heron's formula). In real d-space the Gram determinant of k vectors gives the square of their k-dimensional parallelepiped volume if k≤d; prove by orthogonal reduction (QR) or determinant of the Gram matrix, with volume zero for dependence. For d independent vectors in oriented R^d, signed determinant is signed d-dimensional parallelepiped volume; simplex volume is its magnitude divided by d!, by the elementary simplex integral. Length² and volume carry different units. Distances, unsigned area, and oriented area are different tasks.

## 2. Full distance list and forced Euclidean dimension
Let labelled points p₀,...,p_n have squared distances D_ij. A symmetric real hollow matrix D is realizable as squared distances in R^d iff the n×n anchored matrix G_ij=(D_i0+D_j0−D_ij)/2 (i,j≥1) is PSD and rank G≤d. Necessity: with p₀ translated to zero, G is the Gram matrix of differences. Sufficiency: spectral factorization G=VᵀV in rank r coordinates (or any Gram factor) gives p₀=0, p_i=column i of V. Diagonal G_ii=D_i0; expanding differences reconstructs every D_ij exactly. Zero or negative candidate squared distances are treated by this gate: zero may mean coincident labelled points, negative impossible. Minimum embedding dimension is rank G; dependence or duplication reduces it. If the contract demands distinct labels at distinct positions, additionally require all off-diagonal D_ij>0. An arbitrary list of pairwise distances need not be a valid global Euclidean configuration.

For example distances squared all equal 2 among four distinct points are a regular tetrahedron of affine rank 3; each triangle is valid in a plane, but all four cannot fit together in R². Gram entries anchored at one vertex are 2 on diagonal and 1 off; G=I+11ᵀ positive definite. Thus individual triangle admissibility is weaker than joint dimensional realization. The conventional baseline is classical Schoenberg Euclidean distance matrix theory, summarized in the original technical review by Dokmanić et al., Euclidean Distance Matrices: Essential Theory, Algorithms and Applications, https://arxiv.org/abs/1502.07541 and the anchored Gram characterization in https://link.springer.com/article/10.1186/1029-242X-2014-491. This chapter uses an anchored rather than centered Gram; no novelty claim.

## 3. Exact shape receiver versus oriented and absolute pose
If two labelled lists have identical full distance matrices, their anchored Grams coincide. Map each difference vector of the first list to its corresponding second-list vector and extend linearly on their spans. Equal Grams imply any linear dependence is mapped to a dependence (zero norm remains zero), and all inner products are preserved. Therefore the map is a well-defined linear isometry on spans. Extend orthonormal bases of the spans to full bases in R^d to get an orthogonal Q; restore translation t. Thus full distances are a complete invariant for labelled configurations up to the Euclidean group (Q∈O(d), translations). They are not generally sufficient for absolute pose or signed orientation. A task descends through the complete distance receiver exactly if invariant under every allowed Euclidean motion, assuming the full native domain; restricted or gauge-fixed domains may differ.

If affine rank r=d≥1, any distance congruence Q is fixed on the whole span, and a reflection yields a second proper-motion class. Fix a labelled independent d-tuple of difference vectors, e.g. the lexicographically first independent tuple selected from G. Its signed determinant transforms by det Q. Its nonzero magnitude is determined by the Gram minor; its sign is not. Thus a single exact sign bit resolves the two classes when the receiver's task is *all* proper-motion invariants. It is necessary if the task distinguishes the two and otherwise unnecessary. If r<d, any improper extension of the span isometry can be followed by reflection in a complementary direction that fixes every target difference and reverses determinant; hence one proper-motion class and no separate orientation sign required. Signed d-volume is zero in this latter case. This is not a claim that arbitrary scalar geometry tasks, unlabelled point sets, absolute positions, physical chirality, or noise always use one bit.

Native example: in the plane, triangle vertices (0,0),(3,0),(0,4) have squared distances (9,16,25) and signed double area +12; reflection of the third point to (0,−4) preserves those distances and area 6 but reverses sign. Orientation requires the side choice if an oriented receiver task needs it. Rigid translation remains undetermined even after fixing sign.

## 4. Exact location from anchor range receipts
Known anchors a₀,...,a_n in R^d; unknown point X. Let x=X−a₀, v_i=a_i−a₀, q_i=||X−a_i||². All q_i must be nonnegative. The reference reading q₀ gives ||x||²=q₀. Subtracting gives v_i·x=(q₀+||v_i||²−q_i)/2=b_i. Put S=span{v_i}, r=dim S, k=d−r. Consistency requires the linear equations on S admit a solution p∈S; it is unique on S because differences that are both in S and orthogonal to S vanish. Choose an independent anchor basis; Gram solve its linear coefficients and check remaining anchors (redundant readings constrain consistency rather than add dimension). Then x=p+h, h∈S^⊥, ||h||²=ρ=q₀−||p||². These conditions are necessary and sufficient by substitution. Negative ρ means empty; ρ=0 singleton; ρ>0 with k=0 empty; ρ>0,k=1 gives exactly two points; ρ>0,k≥2 gives a sphere S^{k−1} in the hidden subspace of radius sqrt ρ. The complete location fibre thus follows from native geometry, not a guessed architecture. If anchor span full and all readings consistent, position is determined; fewer anchors can sometimes determine it when ρ=0.

## 5. A new distance receiver: exact range and joint coupling
For a prospective anchor a, w=a−a₀, w_⊥=projection to S^⊥, define c=q₀+||w||²−2w·p, L=2 sqrt(ρ)||w_⊥||. On a nonempty fibre, its squared reading q(a)=c−2w_⊥·h. If ρ=0 or w_⊥=0, q(a)=c. Otherwise if k=1, only c−L,c+L are possible; if k≥2, every q(a) in [c−L,c+L] is possible. Cauchy–Schwarz gives the bound; aligned/opposed hidden vectors attain endpoints. For k≥2 the second perpendicular direction permits any inner product between, using the fixed-length sphere. In k=1, the sphere is two points. Exactly one independent anchor component can reduce the remaining hidden dimension by one: with prescribed q, solve w_⊥·h=(c−q)/2. Its minimum-norm solution is h₀=(c−q)w_⊥/(2||w_⊥||²), and remaining norm² is ρ−||h₀||² on its orthogonal complement. A new measurement may be inconsistent or redundant; it does not automatically yield position.

For m proposed anchors let W be the matrix with their w_⊥ rows (choose orthonormal coordinates of S^⊥), t=(c−q)/2. All readings together require W h=t and ||h||²=ρ. If t∉im W there is no completion. Otherwise unique minimum-norm solution h₀=Wᵀ(WWᵀ)^+t and norm² η=tᵀ(WWᵀ)^+t, where ^+ denotes the Moore–Penrose inverse. Proof by orthogonal decomposition: h₀ lies in row span of W; if t is in image then WWᵀ(WWᵀ)^+t=t. All solutions h=h₀+z with z∈ker W are orthogonal components. Therefore the joint reading is possible iff t∈im W, η≤ρ, and if rank W=k then η=ρ; when rank W<k any residual nonnegative norm is possible. Exact joint image in the independent row coordinates is a filled ellipsoid if rank W<k, its boundary if rank W=k; a zero-radius sphere is a point. The shared hidden source forces coupling even when every new range separately passes. A single new direction formula is the m=1 case; numerical matrix inverse should not substitute for a rank-aware pseudoinverse in a singular case.

Example: reference anchor at origin, q₀=1 in R² yields unit circle. New anchors (1,0) and (0,1) each admit squared reading 0 separately (point at that anchor); jointly 0,0 requires x=y=1, norm²=2: impossible. More subtle distinction: with d=1, anchor 0, q₀=4 and new anchor 1, possible readings 1 and 9, not 5. The interval bound alone would falsely accept 5. In d=2 with same anchor and reference reading, all readings 1..9 are achievable. This is a sharp receiver dependence on actual geometric dimension, not a physical inference.

## 6. Reproducible independent verification
Generated deterministic integer point sets and squared reading candidates; exact BigInt determinants and reduced rational arithmetic. Compare PSD/embedding rank via all principal minors vs exact rational Schur elimination/reconstruction, coordinate-native affine ranks, signed determinants under reflection, and distance matrices. For range and query gates compare exact orthogonal projections (basis Gram and rational solve) independently to augmenting the full anchor distance matrix and testing PSD/rank via principal minors. The two-query joint gate uses explicit rank-0/1/2 residual Gram solve, not an assumed floating inverse, and compares to augmented matrix. Candidate distance matrices include invalid signed values; all negative results retained. Direct triangle squared-distance/determinant identities independently checked. Counts: 1,800 matrices (1,309 PSD, 491 rejected), 1,200 native coordinate lists/reflection checks (845 full-rank, 355 rank-deficient); 553,000 principal minors including augmented queries; 5,400 range contracts (3,020 feasible), 27,000 prospective single queries (4,699 feasible); 5,400 joint two-query contracts (128 feasible), 371 individually feasible pairs jointly rejected; 144 deliberately constructed endpoint interior rejections, 2,401 triangle checks (289 zero area). All comparisons passed. Full 10945 records/5038514 bytes generated twice with exact equality. Counts are selected synthetic cases, not prevalence. Run `node replay.js --full` for the raw ledger or `node replay.js` for compact summary.

BM role: native geometric measurement Branches, complete distance or anchored range Tree receiver, Root may carry only the needed invariant, retaining orientation/pose exactly when required. GURF role: exact completion fibre and joint response, including two isolated endpoints rather than a spurious interval and coupled response conflicts. Passport role: separately determine whether the proposed observation and graft are authorized; mathematical sufficiency does not grant permission. SHGD: no new physical law is required or established. This is exact Euclidean geometry, not general relativity, an empirical range sensor assessment, a deployment, or a universal speed claim. Classical linear algebra, trigonometry, and distance geometry are the comparison baseline.

## Replay program
```js
"use strict";
const full=process.argv.includes("--full"),rows=[];
const put=x=>{if(full)rows.push(x)},assert=(x,m)=>{if(!x)throw Error(m)};
let seed=61228;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n},ri=n=>rnd(2*n+1)-n;
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>Number((a[0]*b[1]>b[0]*a[1]))-Number((a[0]*b[1]<b[0]*a[1])),str=a=>a[0]+"/"+a[1];
const zero=Q(0),sum=a=>a.reduce(add,zero),qdot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),minus=(a,b)=>a.map((x,i)=>x-b[i]),sq=a=>dot(a,a),dist=(a,b)=>sq(minus(a,b));
function det(A){const n=A.length;if(!n)return 1n;if(n===1)return BigInt(A[0][0]);let s=0n;for(let i=0;i<n;i++)s+=(i%2?-1n:1n)*BigInt(A[0][i])*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i)));return s}
const gram=V=>V.map(v=>V.map(w=>dot(v,w)));
function principal(A){let good=true,r=0,counts=0;for(let mask=1;mask<(1<<A.length);mask++){let I=A.map((_,i)=>i).filter(i=>(mask>>i)&1),v=det(I.map(i=>I.map(j=>A[i][j])));counts++;if(v<0n)good=false;if(v>0n)r=Math.max(r,I.length)}return {good,r:good?r:null,counts}}
function schur(A){let B=A.map(r=>r.map(x=>Q(x))),rank=0,n=A.length,terms=[];
 while(true){if(B.some((r,i)=>r[i][0]<0n))return {good:false,r:null};
 let k=B.findIndex((r,i)=>r[i][0]>0n);if(k<0){if(B.some(r=>r.some(x=>x[0]!==0n)))return {good:false,r:null};break}
 let v=B.map(r=>r[k]),p=B[k][k];terms.push({v,p});B=B.map((r,i)=>r.map((x,j)=>sub(x,div(mul(v[i],v[j]),p))));rank++;
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)assert(cmp(sum(terms.map(({v,p})=>div(mul(v[i],v[j]),p))),Q(A[i][j]))===0,"Schur reconstruction");
 return {good:true,r:rank};
}
function distMat(P){return P.map(a=>P.map(b=>dist(a,b)))}
function anchored2(D){return D.slice(1).map((r,i)=>D.slice(1).map((_,j)=>D[i+1][0]+D[j+1][0]-r[j+1]))}
function basis(V){let I=[];for(let i=0;i<V.length;i++)if(det(gram([...I.map(j=>V[j]),V[i]]))>0n)I.push(i);return I}
function proj(V,I,B){let A=gram(I.map(i=>V[i])), rhs=I.map(i=>B[i]),den=det(A),co=rhs.map((_,j)=>sum(rhs.map((q,k)=>{let minor=A.filter((_,i)=>i!==k).map(r=>r.filter((_,l)=>l!==j));return mul(q,Q((k+j)%2?-det(minor):det(minor),den))})));return co}
function state(P,R,d){const V=P.slice(1).map(p=>minus(p,P[0])),I=basis(V),B=V.map((v,i)=>Q(R[0]+sq(v)-R[i+1],2)),co=proj(V,I,B),p=Array.from({length:d},(_,j)=>sum(I.map((i,k)=>mul(co[k],Q(V[i][j]))))),cons=V.every((v,i)=>cmp(qdot(p,v.map(x=>Q(x))),B[i])===0),rho=sub(Q(R[0]),qdot(p,p)),k=d-I.length,good=R.every(x=>x>=0)&&cons&&rho[0]>=0n&&(k>0||rho[0]===0n);return {V,I,p,rho,k,good,cons}}
function residualDirection(S,P,a,R0,q){
 const w=minus(a,P[0]),co=proj(S.V,S.I,S.V.map(v=>Q(dot(v,w)))),wp=w.map((_,j)=>sum(S.I.map((i,k)=>mul(co[k],Q(S.V[i][j]))))),W=w.map((x,i)=>sub(Q(x),wp[i])),center=sub(Q(R0+sq(w)),mul(Q(2),qdot(S.p,w.map(x=>Q(x)))));return {W,t:div(sub(center,Q(q)),Q(2))};
}
function joint2(S,P,a,b,R0,q1,q2){
 if(!S.good||q1<0||q2<0)return {ok:false};
 const A=residualDirection(S,P,a,R0,q1),B=residualDirection(S,P,b,R0,q2),g=qdot(A.W,A.W),h=qdot(A.W,B.W),j=qdot(B.W,B.W),D=sub(mul(g,j),mul(h,h)),t=A.t,u=B.t;let r,n;
 if(D[0]>0n){r=2;n=div(add(sub(mul(j,mul(t,t)),mul(Q(2),mul(h,mul(t,u)))),mul(g,mul(u,u))),D);}
 else if(g[0]>0n){r=1;if(cmp(mul(g,u),mul(h,t))!==0)return {ok:false};n=div(mul(t,t),g);}
 else if(j[0]>0n){r=1;if(t[0]!==0n)return {ok:false};n=div(mul(u,u),j);}
 else {r=0;if(t[0]||u[0])return {ok:false};n=zero;}
 let diff=sub(S.rho,n);return {ok:diff[0]>=0n&&(S.k>r||diff[0]===0n),rank:r,minNormSquared:str(n),remainingSquared:str(diff)};
}
function query(S,P,newA,q,R0){if(!S.good)return {ok:false,kind:"empty"};const w=minus(newA,P[0]),B=S.V.map(v=>Q(dot(v,w))),co=proj(S.V,S.I,B),wp=w.map((_,j)=>sum(S.I.map((i,k)=>mul(co[k],Q(S.V[i][j]))))),perp=sub(Q(sq(w)),qdot(wp,wp)),center=sub(Q(R0+sq(w)),mul(Q(2),qdot(S.p,w.map(x=>Q(x))))),delta=sub(Q(q),center),width=mul(Q(4),mul(S.rho,perp)),test=cmp(mul(delta,delta),width);let kind=width[0]===0n?"point":S.k===1?"two-endpoints":"interval";return {ok:q>=0&&(kind==="interval"?test<=0:test===0),kind,center:str(center),widthSquared:str(width),perpSquared:str(perp)}}
const st={distanceMatrices:0,edmAccepted:0,edmRejected:0,coordinateMatrices:0,principalMinors:0,geometryPairs:0,orientationFull:0,orientationRankDeficient:0,rangeContracts:0,rangeFeasible:0,rangeInfeasible:0,queries:0,queryFeasible:0,queryInfeasible:0,queryPoint:0,queryEndpoints:0,queryInterval:0,endpointInteriorRejected:0,jointContracts:0,jointFeasible:0,jointIndividuallyFeasibleButConflict:0,triangles:0,triangleDegenerate:0};
for(let k=0;k<1800;k++){let d=1+rnd(3),n=2+rnd(4),P=Array.from({length:n},()=>Array.from({length:d},()=>ri(3))),D=distMat(P),coords=k%3!==0;if(!coords){for(let i=0;i<n;i++)for(let j=0;j<i;j++)D[i][j]=D[j][i]=ri(10)}
 let G=anchored2(D),A=principal(G),B=schur(G);assert(A.good===B.good&&A.r===B.r,"PSD/rank");if(coords){assert(A.good&&A.r===basis(P.slice(1).map(p=>minus(p,P[0]))).length,"native rank");st.coordinateMatrices++}
 st.distanceMatrices++;st.principalMinors+=A.counts;if(A.good)st.edmAccepted++;else st.edmRejected++;put({lane:"distance",D,coords:coords?P:null,gram2:G,psd:A.good,rank:A.r});
 if(coords){let C=P.map(p=>p.map((x,i)=>i===0?-x+2:x-1)),DC=distMat(C),V=P.slice(1).map(p=>minus(p,P[0])),W=C.slice(1).map(p=>minus(p,C[0])),I=basis(V);assert(JSON.stringify(D)===JSON.stringify(DC),"reflection distances");let orient=null;if(I.length===d){let a=det(I.map(i=>V[i])),b=det(I.map(i=>W[i]));assert(a===-b&&a!==0n,"chirality");orient=[String(a),String(b)];st.orientationFull++}else st.orientationRankDeficient++;st.geometryPairs++;put({lane:"reflection",P,C,rank:I.length,orient})}
}
function oracle(P,R,d){const D=distMat(P);D.forEach((r,i)=>r.push(R[i]));D.push([...R,0]);const A=principal(anchored2(D));st.principalMinors+=A.counts;return A.good&&A.r<=d}
for(let k=0;k<900;k++){
 let d=1+rnd(3),n=1+rnd(4),rankCap=k%4===0?Math.max(0,d-1):d;
 let P=Array.from({length:n},()=>Array.from({length:d},(_,j)=>j<rankCap?ri(2):0)),X=Array.from({length:d},()=>ri(3));
 for(let t=0;t<6;t++){
 let R=t===0?P.map(p=>dist(p,X)):t===1?P.map(p=>dist(p,X)+1):t===2?P.map(()=>rnd(12)):t===3?P.map(p=>dist(p,X)-1):t===4?P.map(p=>dist(p,X)+(rnd(3)-1)):P.map(()=>ri(4));
 let S=state(P,R,d),ok=oracle(P,R,d);assert(S.good===ok,"range oracle");if(t===0)assert(ok,"native point");st.rangeContracts++;if(ok)st.rangeFeasible++;else st.rangeInfeasible++;
 let queries=[];for(let j=0;j<5;j++){
 let qA=Array.from({length:d},()=>ri(3)),q=j===0?dist(qA,X):rnd(22),G=query(S,P,qA,q,R[0]),N=oracle([...P,qA],[...R,q],d);assert(G.ok===N,"query oracle");st.queries++;if(N)st.queryFeasible++;else st.queryInfeasible++;if(S.good){if(G.kind==="point")st.queryPoint++;else if(G.kind==="two-endpoints")st.queryEndpoints++;else st.queryInterval++}
 queries.push({anchor:qA,q,gate:G,oracle:N});
 }
 const J1=queries[1],J2=queries[2],joint=joint2(S,P,J1.anchor,J2.anchor,R[0],J1.q,J2.q),Joracle=oracle([...P,J1.anchor,J2.anchor],[...R,J1.q,J2.q],d);
 assert(joint.ok===Joracle,"joint oracle");st.jointContracts++;if(Joracle)st.jointFeasible++;if(J1.oracle&&J2.oracle&&!Joracle)st.jointIndividuallyFeasibleButConflict++;
 put({lane:"ranges",joint:{first:1,second:2,gate:joint,oracle:Joracle},d,P,R,point:t===0?X:null,spanRank:S.I.length,projected:S.p.map(str),residualSquared:str(S.rho),consistent:S.cons,feasible:ok,queries});
 }
}
// Dedicated one-dimensional hidden fibre with two endpoint squared readings 1 and9; interval interior 5 impossible.
for(let r=1;r<=12;r++)for(let b=1;b<=12;b++){let P=[[0]],R=[r*r],S=state(P,R,1),center=r*r+b*b,G=query(S,P,[b],center,R[0]);assert(!G.ok&&G.kind==="two-endpoints"&&!oracle([...P,[b]],[...R,center],1),"two endpoints");st.endpointInteriorRejected++;put({lane:"endpoint-interior",r,b,center,G,endpoints:[(r-b)**2,(r+b)**2]})}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){let U=[a,b],V=[c,d],u=sq(U),v=sq(V),p=dot(U,V),delta=a*d-b*c;assert(dist(U,V)===u+v-2*p&&u*v-p*p===delta*delta,"trigonometry");let A=u,B=v,C=dist(U,V);assert(2*(A*B+B*C+C*A)-A*A-B*B-C*C===4*delta*delta,"Heron squared");st.triangles++;if(delta===0)st.triangleDegenerate++;put({lane:"triangles",U,V,sidesSquared:[A,B,C],dot:p,orientedDoubleArea:delta})}
const report={research:"BM geometric reconstruction and oriented receivers",checks:st};console.log(JSON.stringify(full?{report,rows}:report,null,full?0:2));

```

## Original result
```json
{
  "research": "BM geometric reconstruction and oriented receivers",
  "checks": {
    "distanceMatrices": 1800,
    "edmAccepted": 1309,
    "edmRejected": 491,
    "coordinateMatrices": 1200,
    "principalMinors": 553000,
    "geometryPairs": 1200,
    "orientationFull": 845,
    "orientationRankDeficient": 355,
    "rangeContracts": 5400,
    "rangeFeasible": 3020,
    "rangeInfeasible": 2380,
    "queries": 27000,
    "queryFeasible": 4699,
    "queryInfeasible": 22301,
    "queryPoint": 3544,
    "queryEndpoints": 6208,
    "queryInterval": 5348,
    "endpointInteriorRejected": 144,
    "jointContracts": 5400,
    "jointFeasible": 128,
    "jointIndividuallyFeasibleButConflict": 371,
    "triangles": 2401,
    "triangleDegenerate": 289
  }
}
```
