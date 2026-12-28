// Run 508 - exact standard equation references and finite branch construction.
// All inputs are generated here. No private or external measured data.
const full=process.argv.includes('--full'),rows=[],stats={systems:0,pairs:0,transitions:0,staticFailures:0,widthChecks:0,dimension:0,dimensionPairs:0,locality:0,foil:0,polySamples:0,interp:0,twoAmbiguous:0,geometry:0,nonorthogonal:0,slope:0,undefinedSlope:0,cubicContracts:0,cubicEval:0,degreeChecks:0,psdChecks:0,quadraticTrees:0,degreeSix:0,codeCases:0,codeChecks:0,contractChanges:0,graft:0,graftAmbiguous:0,deniedExport:0,graftLocal:0,treeRealizations:0,cycleNone:0,cycleMultiple:0,approx:0,addedGeometry:0,cylinderAmbiguity:0,robustContracts:0,robustProbes:0,robustGrid:0,robustFailures:0};
const ck=(c,m)=>{if(!c)throw Error(m)};
const catalog=[
{id:'BM-REF-013',name:'Tree realization',formula:'Real(N)= {x: x_out=phi_b(x_in), inputs∈D_b, for every interaction b}',domain:'typed network; actual native equations and admissible domains',meaning:'all interactions must hold in one joint assignment',example:'FOIL four product nodes feed sum; Boolean x=1-x cannot close',failure:'a cyclic network may have zero or multiple realizations',source:'Frozen V1 §2 architecture and native-sector integrity'},
{id:'BM-REF-014',name:'Root and lawful graft',formula:'D=D_E∩E^{-1}(A_P); G_{E,P}(x)=E(x) iff x∈D and ker(E|D)⊆ker(T|D) for the declared global export contract',domain:'declared deterministic export domain; receiver admission A_P includes all stated authorization/evidence gates; global admitted domain D fixed before evaluating',meaning:'export accepted only if defined, authorized and sufficient for declared task',example:'volume-only export can answer volume but cannot recover cylinder radius',failure:'type alone or numerical sufficiency alone is not lawful admission; check provenance/authority separately',source:'Frozen V1 §2; PM receiver contract; additive finite specialization'},
{id:'BM-REF-015',name:'Seed initialization and quotient update',formula:'s0=q(x0); s_{t+1}=f_bar_a(s_t); output=D(s_t)',domain:'deterministic finite stable quotient; all future receiver tasks/transition availability retained',meaning:'initial state plus descended rules supports a complete declared future execution',example:'store the class of both stock counts, then withdraw via reduced lookup',failure:'if receipt loses available-operation distinction it is not a sufficient Seed for that task',source:'Frozen V1 §§4–5,9; Seed remains a named candidate structure except scoped native theorem'},
{id:'BM-REF-016',name:'Tree degree stability across lawful rebranching',formula:'B(x,t)=Σ(v_i^0+Σt_j u_ij)x^i; C_k(t) coefficients from ALG-REF-003; deg_x T≤2 for all t iff C_3..C_6 vanish at 0, ±e_i, e_i+e_j',domain:'real affine coefficient family; fixed quadratic outer rule, parameter t ranges R^p or a set with interior (probe polynomial outside range allowed symbolically)',meaning:'distinguish exact cancellation of currently coupled branches from cancellation stable throughout the declared change family',example:'shared cubic perturbation preserves (B1−B2)^2, independent cubic increments do not',failure:'testing one baseline or a coordinate-only scan misses mixed terms; restrictive nonlinear parameter domain changes test',source:'polynomial identity theorem and unisolvent quadratic test; additive BM degree contract'},
{id:'BM-REF-001',name:'Exact receiver recovery',formula:'T=D∘R iff ker R⊆ker T',domain:'sets; total deterministic maps; D lives on realized R(X)',meaning:'same receipt must give same requested answer',example:'R(a,b)=a+b can recover the total but not a',failure:'same sum from (1,2),(2,1), distinct a',source:'Frozen V1 §3; classical factorization'},
{id:'BM-REF-002',name:'Joint task obligations',formula:'E_Q=∩_{T∈Q} ker T',domain:'set-indexed task family',meaning:'merge only when all required answers agree',example:'sum and first component together recover both inputs',failure:'sum only cannot recover component',source:'Frozen V1 §3'},
{id:'BM-REF-003',name:'Autonomous update',formula:'R∘f=f_bar∘R iff ker R⊆ker(R∘f)',domain:'total deterministic transition; tagged applicability for partial f',meaning:'update receipt without re-reading native state',example:'count increment when no saturation uses current count',failure:'equal sums, decrement allowed on only one state',source:'Frozen V1 §5'},
{id:'BM-REF-004',name:'Exactification',formula:'E*=∩_{w∈A*}(f_w×f_w)^{-1}(E_Q∩ker R_legacy)',domain:'finite deterministic alphabet, all legal continuation words, including empty word; tagged partial failures',meaning:'coarsest future-safe equivalence',example:'two stock bins with same total but different withdrawal histories',failure:'current output partition need not be stable',source:'Frozen V1 §4; classical state minimization'},
{id:'BM-REF-005',name:'Minimum width',formula:'N=|X/E*|; b_min=ceil(log_2 N); ell_min=ceil(log_q N)',domain:'nonempty finite quotient, arbitrary fixed-length injective labels, q≥2; no mandated redundancy or regularity',meaning:'choose minimum symbol count from distinguishable behavior',example:'4, 5, 9 classes need 2, 3, 4 bits',failure:'5 classes cannot fit 4 binary codes; error correction may increase width',source:'V1 exactification + elementary pigeonhole'},
{id:'BM-REF-006',name:'Additional memory given known visible code',formula:'A_min=max_{r∈R(X)} |{[x]_{E*}:R(x)=r}|; b=ceil(log_2 A_min)',domain:'finite state, initializer can see native x, visible R known; E* includes legacy output',meaning:'reuse auxiliary labels across visible fibres',example:'visible total 2 with three stock allocations needs 2 extra bits',failure:'extra memory initialized from R alone cannot recover a missing distinction',source:'Frozen V1 §9'},
{id:'BM-REF-007',name:'Partial operation',formula:'T_tilde(x)=T(x) for x∈D_T, else ⊥',domain:'partial task/transition, definedness retained',meaning:'unavailable is different from numeric zero',example:'slope vertical undefined; flow withdrawal not allowed',failure:'zero slope is horizontal, not vertical',source:'Frozen V1 §§3,5'},
{id:'BM-REF-008',name:'Changing contract descent',formula:'E_v⊆(f×f)^(-1)(E_w)',domain:'typed transitions between finite or arbitrary carriers; preserve definedness',meaning:'current class must map to one next-contract class',example:'expiry of an old requirement can merge classes',failure:'later demanding first bin after storing only total',source:'Frozen V1 §5'},
{id:'BM-REF-009',name:'Dimension/refinement width',formula:'N_new=Σ_{C∈X/E_old} r_C; b_new=ceil(log_2 N_new)',domain:'new state space projects surjectively to old, retains every old behavior; r_C counts new classes mapping to C',meaning:'new dimension costs only when it creates a new required distinction',example:'two independent 3-valued coordinates, each needed =>9 classes=>4 bits',failure:'without retaining old task new quotient need not refine old',source:'V1 §4 + counting; additive result'},
{id:'BM-REF-010',name:'Branch-local interface',formula:'x_i~x_i′ iff B(x_i,c_-i)=B(x_i′,c_-i) for all lawful Cartesian contexts',domain:'independent Cartesian contexts; all local receiver behavior declared',meaning:'each branch must be substitutable independently',example:'parity of two bits needs one centralized bit but two local bits',failure:'correlated contexts may allow smaller interface',source:'Frozen V1 §§6,9'},
{id:'BM-REF-011',name:'Unrestricted approximate scalar recovery',formula:'e_min=max_r (max T(fibre_r)-min T(fibre_r))/2',domain:'finite nonempty fibres, scalar real output, absolute worst-case error, unrestricted decoder',meaning:'optimal decoder midpoint; half-range unavoidable',example:'same receipt with possible values 2,6 => output 4, max error 2',failure:'constrained decoder or vector norms change optimum',source:'V1 §7; classical Chebyshev radius'},
{id:'BM-REF-012',name:'Error-resilient binary width',formula:'b_min=min{b:A_2(b,d)≥N}; d=2t+e+1 for t errors and e known erasures',domain:'fixed binary block code, every listed corruption allowed, arbitrary codebook; A_2 maximum code size',meaning:'memory alone not enough; codewords must have disjoint receive sets',example:'2-bit width for 4 classes cannot correct 1 flipped bit; 5 bits can',failure:'plain ceil(log2 N) omits error model',source:'classical Hamming-distance criterion; additive BM placement'},
{id:'ALG-REF-001',name:'FOIL',formula:'(a+b)(c+d)=ac+ad+bc+bd',domain:'ring distributivity; preserve multiplication order in noncommutative rings',meaning:'four products combined by addition',example:'(x+2)(x+3)=x²+5x+6',failure:'retaining only value at x=0 loses coefficients',source:'classical distributivity'},
{id:'ALG-REF-002',name:'Polynomial product',formula:'c_k=Σ_{i+j=k} a_i b_j',domain:'univariate polynomials with commuting indeterminate over ring; retain coefficient multiplication order',meaning:'each output coefficient has all contributing products',example:'[2,1]*[3,1]=[6,5,1]',failure:'different degrees or leading cancellation must be retained',source:'classical convolution'},
{id:'ALG-REF-003',name:'Quadratic Tree on cubic Branches',formula:'C_k=Σ_{i+j=k}v_i^T A v_j+b^T v_k+c·1_{k=0}; degree≤2 iff C_3=C_4=C_5=C_6=0',domain:'real B(x)=Σ_{i=0}^3 v_i x^i; symmetric A; v_k=0 for k>3; x ranges an interval',meaning:'degree of actual composition, not merely maximum of branch degrees',example:'B=(x³+x,x³); A=[[1,-1],[-1,1]]; T=x²',failure:'A=I and any nonzero v3 yields degree six',source:'classical polynomial expansion; exact BM tree contract'},
{id:'ALG-REF-004',name:'Polynomial observation requirement',formula:'P(x)=Σ_j P(x_j)Π_{i≠j}(x-x_i)/(x_j-x_i)',domain:'field, degree≤d, d+1 distinct abscissae',meaning:'full polynomial behavior determined by d+1 samples',example:'quadratic needs three distinct points',failure:'two points admit the difference k(x-x1)(x-x2)',source:'classical Lagrange interpolation'},
{id:'GEO-REF-001',name:'Inner product and Euclidean norm',formula:'u·v=Σu_i v_i; ||u||²=u·u',domain:'real Euclidean vectors, same dimension, compatible units',meaning:'signed interaction and squared length',example:'(3,4)·(3,4)=25',failure:'different units require metric/scaling; non-Euclidean metric differs',source:'classical Euclidean inner product'},
{id:'GEO-REF-002',name:'Pythagoras with exact applicability',formula:'||u+v||²=||u||²+||v||²+2u·v; equality without cross-term iff u·v=0',domain:'real inner-product space; positive lengths for triangle',meaning:'right triangle formula applies only after orthogonality check',example:'u=(3,0),v=(0,4), c=5',failure:'u=v=(1,0), c²=4 not 2',source:'Euclid Elements I.47; inner product extension'},
{id:'GEO-REF-003',name:'Euclidean distance',formula:'d(p,q)=sqrt(Σ(q_i-p_i)²)',domain:'real Euclidean space, orthonormal coordinate system, common length units',meaning:'distance independent of coordinate translation',example:'(1,2) to (4,6) gives 5',failure:'oblique coordinates require metric/cross terms',source:'classical Euclidean metric'},
{id:'GEO-REF-004',name:'Slope and implicit line',formula:'m=Δy/Δx (Δx≠0); (x-x0)Δy=(y-y0)Δx',domain:'distinct points in real affine plane; slope chart only where Δx≠0',meaning:'implicit line handles vertical orientation',example:'(1,1),(1,5) => x=1; slope undefined',failure:'coincident points do not define a unique line',source:'classical analytic geometry'},
{id:'GEO-REF-005',name:'Square and circle',formula:'square A=a²,P=4a; circle A=πr²,C=2πr',domain:'nonnegative lengths in Euclidean plane, same length units; perimeter of zero shape degenerates',meaning:'size derived from shape and radius; units area vs length',example:'r=2 gives A=4π,C=4π',failure:'equal numerical value does not equate unlike dimensions',source:'classical Euclidean geometry'},
{id:'GEO-REF-006',name:'Right circular cylinder',formula:'V=πr²h; S_closed=2πr(r+h)',domain:'r,h>0; constant cross section perpendicular to axis; closed ends for S',meaning:'volume from cross-sectional area times height; surface adds two discs to unrolled rectangle',example:'r=2,h=12 and r=4,h=3 both V=48π,S=56π',failure:'V and S together need not determine r,h; open ends or varying radius change formula',source:'classical volume by Cavalieri/integration, area by development'},
{id:'GEO-REF-007',name:'Variable circular cross section / conical frustum',formula:'V=π∫_0^h r(z)^2 dz; linear r gives V=πh(a²+ab+b²)/3',domain:'r(z)≥0, integrable square; frustum uses linear radius and perpendicular circular cross sections',meaning:'shape-specific volume; preserve mean of squared radius, not square of mean',example:'a=1,b=3,h=3 gives V=13π, average radius shortcut 12π',failure:'equal mean radius does not determine volume when variance differs',source:'classical integration; exact receiver distinction'}
];
function uniqueKeys(a){let map=new Map();return a.map(v=>{let k=JSON.stringify(v);if(!map.has(k))map.set(k,map.size);return map.get(k)})}
const distinct=a=>new Set(a).size, bits=(n,q=2)=>{ck(n>0&&q>=2,'width input');let c=1,b=0;while(c<n){c*=q;b++}return b};
const range=n=>Array.from({length:n},(_,i)=>i),cart=(n,m)=>range(n**m).map(v=>range(m).map(i=>Math.floor(v/n**i)%n));
function refine(obs,F){let E=uniqueKeys(obs),stages=[E];for(;;){let G=uniqueKeys(E.map((v,i)=>[v,...F.map(f=>f[i]<0?-1:E[f[i]])]));if(JSON.stringify(E)===JSON.stringify(G))break;E=G;stages.push(E)}return{E,stages}}
function witness(obs,F,i,j){let Q=[[i,j,[]]],seen=new Set([i+','+j]);for(let k=0;k<Q.length;k++){let [a,b,w]=Q[k];if(JSON.stringify(obs[a])!==JSON.stringify(obs[b]))return w;for(let f=0;f<F.length;f++){let u=F[f][a],v=F[f][b];if((u<0)!==(v<0))return w.concat(f);if(u<0)continue;let key=u+','+v;if(!seen.has(key)){seen.add(key);Q.push([u,v,w.concat(f)])}}}return null}
function checkSys(obs,F,tag){let n=obs.length,{E,stages}=refine(obs,F),N=distinct(E),N0=distinct(stages[0]),witnesses=[],reps=range(N).map(v=>E.indexOf(v)),dec=reps.map(i=>obs[i]),fbar=F.map(f=>reps.map(i=>f[i]<0?-1:E[f[i]]));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let w=witness(obs,F,i,j);ck((w===null)===(E[i]===E[j]),'pair reachability vs refinement');if(w!==null){let a=i,b=j;for(let t of w){a=F[t][a];b=F[t][b];if(a<0||b<0)break}ck(a<0||b<0||JSON.stringify(obs[a])!==JSON.stringify(obs[b]),'witness actual failure');if(stages[0][i]===stages[0][j])stats.staticFailures++;witnesses.push([i,j,w])}stats.pairs++}
for(let i=0;i<n;i++){ck(JSON.stringify(dec[E[i]])===JSON.stringify(obs[i]),'decoder');for(let k=0;k<F.length;k++){ck(fbar[k][E[i]]===(F[k][i]<0?-1:E[F[k][i]]),'descent');stats.transitions++}}
for(let q of [2,3,4,5]){let b=bits(N,q);ck(q**b>=N&&(b===0||q**(b-1)<N),'minimal by capacity');stats.widthChecks++}
let row={tag,obs,F,stages,N0,N,b:bits(N),trits:bits(N,3),dec,fbar,witnesses};rows.push({type:'system',...row});stats.systems++;return row
}
for(let n=1;n<=4;n++)for(let map of cart(n+1,n))for(let obs of cart(2,n)){let f=map.map(v=>v===n?-1:v);checkSys(obs,[f],'exhaustive-partial')}
let seed=723491;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let t=0;t<280;t++){let n=4+rand(17),F=range(1+rand(3)).map(()=>range(n).map(()=>rand(n+1)-1)),obs=range(n).map(()=>[rand(1+Math.floor(n/2)),rand(3)]);checkSys(obs,F,'generated-multiple')}
const examples=[];
for(let cap=1;cap<=4;cap++){let X=cart(cap+1,2),idx=(a,b)=>a+(cap+1)*b,obs=X.map(([a,b])=>a+b),F=[X.map(([a,b])=>a>0?idx(a-1,b):-1),X.map(([a,b])=>b>0?idx(a,b-1):-1)],r=checkSys(obs,F,'two-stock-bins');
ck(r.N===X.length,'all allocation distinguishable');let maxExtra=Math.max(...range(2*cap+1).map(t=>X.filter(([a,b])=>a+b===t).length));examples.push({cap,currentClasses:r.N0,dynamicClasses:r.N,currentBits:bits(r.N0),dynamicBits:r.b,extraBits:bits(maxExtra)});}
for(let n=1;n<=4;n++)for(let m=1;m<=3;m++)for(let k=0;k<10;k++){
let old=range(n).map(()=>rand(n)),extra=cart(m,n),xs=range(n).flatMap(i=>range(m).map(j=>[i,j]));let o=xs.map(([i,j])=>old[i]),newObs=xs.map(([i,j])=>[old[i],k%3===0?0:k%3===1?j:rand(m+1)]),E0=uniqueKeys(o),E1=uniqueKeys(newObs),n0=distinct(E0),n1=distinct(E1),splits=range(n0).map(c=>distinct(E1.filter((v,i)=>E0[i]===c)));ck(splits.reduce((a,b)=>a+b,0)===n1,'dimension sum');
for(let i=0;i<xs.length;i++)for(let j=i+1;j<xs.length;j++){if(E1[i]===E1[j])ck(E0[i]===E0[j],'refinement');stats.dimensionPairs++}
rows.push({type:'dimension',n,m,k,old,newObs,n0,n1,splits,b0:bits(n0),b1:bits(n1)});stats.dimension++}
for(let n=2;n<=8;n++){let X=cart(2,n),y=X.map(a=>a.reduce((s,v)=>s^v,0));ck(distinct(y)===2,'central parity');let local=range(n).map(i=>distinct(uniqueKeys(range(2).map(u=>X.filter(a=>a[i]===0).map(a=>a.reduce((s,v,j)=>s^(j===i?u:v),0))))));ck(local.every(v=>v===2),'local parity');stats.locality++;rows.push({type:'locality',n,centralBits:1,localBits:n,local})}
// changing contracts: exhaustive equivalence pairs on finite size 3 and partial transitions
let parts=[];for(let p of cart(3,3)){let E=uniqueKeys(p);if(!parts.some(v=>JSON.stringify(v)===JSON.stringify(E)))parts.push(E)}
for(let E of parts)for(let G of parts)for(let f0 of cart(4,3)){let f=f0.map(x=>x===3?-1:x),ok=true;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(E[i]===E[j]&&((f[i]<0?-1:G[f[i]])!==(f[j]<0?-1:G[f[j]])))ok=false;let M=new Map(),a=true;for(let i=0;i<3;i++){let v=f[i]<0?-1:G[f[i]];if(M.has(E[i])&&M.get(E[i])!==v)a=false;M.set(E[i],v)}ck(a===ok,'contract transition');stats.contractChanges++;rows.push({type:'contract-change',E,G,f,ok})}
// FOIL and exact polynomial receiver, independent evaluation.
const vals=[-2,-1,0,1,2],pows=(x,a)=>a.reduceRight((s,v)=>s*x+v,0),polyRows=[];
const mulpoly=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
for(let a of vals)for(let b of vals)for(let c of vals)for(let d of vals){
ck((a+b)*(c+d)===a*c+a*d+b*c+b*d,'FOIL numeric');
let P=mulpoly([b,a],[d,c]),expected=[b*d,a*d+b*c,a*c];ck(String(P)===String(expected),'convolution');
let samples=vals.map(x=>pows(x,P));for(let i=0;i<vals.length;i++){let x=vals[i];ck(samples[i]===(a*x+b)*(c*x+d),'factored exact');stats.polySamples++}
let P0=samples[2],Pm=samples[1],Pp=samples[3];ck(P[0]===P0&&2*P[1]===Pp-Pm&&2*P[2]===Pp+Pm-2*P0,'3 sample inverse');stats.interp++;stats.foil++;
polyRows.push({a,b,c,d,P,samples})
}
for(let i=0;i<vals.length;i++)for(let j=i+1;j<vals.length;j++){let map=new Map();for(let a of polyRows){let k=[a.samples[i],a.samples[j]].join(','),P=String(a.P);if(map.has(k)&&map.get(k)!==P)stats.twoAmbiguous++;else map.set(k,P)}}
let byTriplet=new Map();for(let a of polyRows){let k=[a.samples[1],a.samples[2],a.samples[3]].join(',');ck(!byTriplet.has(k)||byTriplet.get(k)===String(a.P),'3 points exact fibre');byTriplet.set(k,String(a.P))}
rows.push({type:'foil',x:vals,polynomials:polyRows,coefficientClasses:distinct(polyRows.map(a=>String(a.P))),value0Classes:distinct(polyRows.map(a=>a.samples[2])),threeClasses:byTriplet.size});
// Euclidean geometry: independent norm law, right triangles, and slope domain.
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm2=a=>dot(a,a);
for(let n=1;n<=4;n++){let X=cart(5,n).map(a=>a.map(x=>x-2));for(let k=0;k<Math.min(X.length**2,8000);k++){let a=X[k%X.length],b=X[Math.floor(k/X.length)%X.length],c=a.map((v,i)=>v+b[i]),d=a.map((v,i)=>v-b[i]),L=norm2(c),R=norm2(a)+norm2(b);ck(L===R+2*dot(a,b)&&(L===R)===(dot(a,b)===0),'inner product and Pythagoras');ck(norm2(d)===R-2*dot(a,b),'distance');stats.geometry++;if(L!==R)stats.nonorthogonal++;rows.push({type:'geometry',a,b,lengthSquared:L,legSquares:R,cross:dot(a,b),distanceSquared:norm2(d)})}}
for(let x1 of vals)for(let y1 of vals)for(let x2 of vals)for(let y2 of vals){let X=x2-x1,Y=y2-y1,status=X===0&&Y===0?'coincident':X===0?'vertical':'finite';if(status!=='finite')stats.undefinedSlope++;for(let t of vals){let x=x1+t*X,y=y1+t*Y;ck((x-x1)*Y===(y-y1)*X,'implicit line exact');stats.slope++}rows.push({type:'slope',x1,y1,x2,y2,status,m:status==='finite'?[Y,X]:null})}
// Polynomial Tree with cubic vector branches and quadratic outer A. Independent finite-difference degree test.
function tree(B,A,b,c,tag){let m=B.length,vs=range(4).map(i=>B.map(a=>a[i])),C=Array(7).fill(0);
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let u=0;u<m;u++)for(let v=0;v<m;v++)C[i+j]+=vs[i][u]*A[u][v]*vs[j][v];
for(let i=0;i<4;i++)C[i]+=dot(b,vs[i]);C[0]+=c;
let S=range(7).map(k=>k-3),Y=S.map(x=>{let v=B.map(a=>pows(x,a));return dot(v,A.map(r=>dot(r,v)))+dot(b,v)+c});
for(let i=0;i<S.length;i++){ck(pows(S[i],C)===Y[i],'independent evaluation');stats.cubicEval++}
let diff=Y.slice(),degrees=[diff.slice()];while(diff.length>1){diff=diff.slice(1).map((v,i)=>v-diff[i]);degrees.push(diff)}
let d1=-1,d2=-1;for(let i=0;i<7;i++){if(C[i])d1=i;if(degrees[i].some(v=>v!==0))d2=i}
ck(d1===d2,'coefficient vs finite differences');stats.degreeChecks++;if(d1===2)stats.quadraticTrees++;if(d1===6)stats.degreeSix++;
if(tag==='PSD'){let condition=A.map(r=>dot(r,vs[3])).every(v=>v===0)&&A.map(r=>dot(r,vs[2])).every(v=>v===0)&&dot(b,vs[3])===0;ck((d1<=2)===condition,'PSD kernel criterion');stats.psdChecks++}
rows.push({type:'polynomial-tree',tag,B,A,b,c,C,S,Y,degree:d1,differences:degrees});stats.cubicContracts++;return C
}
let example=tree([[0,1,0,1],[0,0,0,1]],[[1,-1],[-1,1]],[0,0],0,'PSD');ck(String(example)==='0,0,1,0,0,0,0','cubic-to-quadratic example');
for(let t=0;t<3600;t++){let m=2+rand(3),B=range(m).map(()=>range(4).map(()=>rand(5)-2)),b=range(m).map(()=>rand(5)-2),c=rand(5)-2,psd=t%2===0,A;
if(psd){let L=range(m).map(()=>range(m).map(()=>rand(5)-2));if(t%10===0){L=range(m).map(()=>range(m).map((_,j)=>j===0?1:j===1?-1:0));B[1]=B[0].slice();B[0][1]+=1;b=Array(m).fill(0)}A=range(m).map(i=>range(m).map(j=>L.reduce((s,r)=>s+r[i]*r[j],0)))}
else{A=range(m).map(()=>Array(m).fill(0));for(let i=0;i<m;i++)for(let j=i;j<m;j++)A[i][j]=A[j][i]=rand(5)-2}
tree(B,A,b,c,psd?'PSD':'symmetric')}
for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)for(let w=-2;w<=2;w++){
let B=[[w,v+u,u,1],[w,v,u,1]],A=[[1,-1],[-1,1]],C=tree(B,A,[0,0],0,'PSD');ck(C[2]===u*u&&C.slice(3).every(x=>x===0),'exact cancellation family');
}
// Binary coding: exact maximum code sizes for b<=5 by clique search with all bit patterns, symmetry pins zero.
const pop=x=>{let z=0;while(x){z+=x&1;x>>=1}return z};
function codeMax(b,d){if(d===1)return{best:2**b,code:range(2**b),nodes:1};let best=[0],nodes=0;
function dfs(code,avail){nodes++;if(code.length+avail.length<=best.length)return;if(code.length>best.length)best=code.slice();for(let i=0;i<avail.length;i++){if(code.length+avail.length-i<=best.length)break;let v=avail[i];dfs(code.concat(v),avail.slice(i+1).filter(u=>pop(u^v)>=d))}}
dfs([0],range(2**b).filter(v=>pop(v)>=d));return{best:best.length,code:best,nodes}
}
let codeTable=[];for(let b=0;b<=5;b++)for(let d=1;d<=Math.max(1,b+1);d++){let r=codeMax(b,d);if(d===1)ck(r.best===2**b,'raw code');if(d===2&&b>=1)ck(r.best===2**(b-1),'parity code');if(d===3&&b>=1)ck(r.best*(b+1)<=2**b,'Hamming bound');
for(let i=0;i<r.code.length;i++)for(let j=i+1;j<r.code.length;j++){ck(pop(r.code[i]^r.code[j])>=d,'code witness');stats.codeChecks++}
codeTable.push({b,d,...r});stats.codeCases++}
ck(codeTable.find(x=>x.b===4&&x.d===3).best===2,'4 bits cannot correct one error for 4 states');ck(codeTable.find(x=>x.b===5&&x.d===3).best>=4,'5 bits suffice');
rows.push({type:'code',codeTable});
// Root admission: complete finite export/receiver gate replay. Decoder may be constructed only if whole export-domain fibre agrees.
for(let n=3,m=0;m<729;m++){let code=range(n).map(i=>Math.floor(m/3**i)%3),target=range(n).map(i=>Math.floor(m/3**(i+3))%3);
for(let mask=1;mask<8;mask++)for(let admit=0;admit<8;admit++){
let domain=range(n).filter(i=>(mask>>i)&1),allowed=range(3).filter(i=>(admit>>i)&1),D0=domain.filter(i=>allowed.includes(code[i])),sufficient=D0.every(i=>D0.every(j=>code[i]!==code[j]||target[i]===target[j]));
let possible=cart(3,3).some(D=>D0.every(i=>D[code[i]]===target[i]));ck(sufficient===possible,'export factorization brute decoder');
let roots=sufficient?D0:[],brute=possible?D0:[];
ck(String(roots)===String(brute),'graft gate');let local=D0.filter(i=>D0.every(j=>code[i]!==code[j]||target[i]===target[j]));for(let i of D0){let a=cart(3,3).some(D=>D0.filter(j=>code[i]===code[j]).every(j=>D[code[j]]===target[j]));ck(a===local.includes(i),'point-specific receiver fibre');stats.graftLocal++}if(!sufficient)stats.graftAmbiguous++;if(sufficient&&roots.length<domain.length)stats.deniedExport++;stats.graft++;rows.push({type:'graft',code,target,domain,allowed,D0,sufficient,roots,local})
}}
for(let p of cart(2,4))for(let q of cart(2,4)){// two Boolean interactions x=f(y,input), y=g(x,input), fixed input 0/1
for(let z of [0,1]){let actual=[];for(let x of [0,1])for(let y of [0,1])if(x===p[y+2*z]&&y===q[x+2*z])actual.push([x,y]);
let substitute=range(2).flatMap(x=>{let y=q[x+2*z];return x===p[y+2*z]?[[x,y]]:[]});ck(JSON.stringify(actual)===JSON.stringify(substitute),'joint Tree realization');stats.treeRealizations++;if(!actual.length)stats.cycleNone++;if(actual.length>1)stats.cycleMultiple++;rows.push({type:'tree-realization',p,q,z,actual})}}
for(let obs of cart(5,4))for(let R of [ [0,0,1,1],[0,0,0,0],[0,1,2,3] ]){let rs=distinct(R),centres=[],err=0;
for(let v=0;v<rs;v++){let a=obs.filter((_,i)=>R[i]===v),lo=Math.min(...a),hi=Math.max(...a),mid2=lo+hi,em=hi-lo,brute=Infinity;
for(let w=2*lo;w<=2*hi;w++)brute=Math.min(brute,Math.max(...a.map(t=>Math.abs(2*t-w))));ck(em===brute&&Math.max(...a.map(t=>Math.abs(2*t-mid2)))===em,'midpoint optimum');centres.push(mid2);err=Math.max(err,em);stats.approx++}rows.push({type:'approx',obs,R,centresTimes2:centres,errorTimes2:err})}
let cylGroups=new Map(),cylRows=[];for(let r=1;r<=12;r++)for(let h=1;h<=24;h++){let volume=r*r*h,surface=r*(r+h),key=volume+','+surface;
if(cylGroups.has(key)&&cylGroups.get(key)[0]!==r)stats.cylinderAmbiguity++;else cylGroups.set(key,[r,h]);
ck(volume===range(h).reduce(z=>z+r*r,0),'cross section summation');ck(surface*2===2*r*r+2*r*h,'closed surface');stats.addedGeometry++;cylRows.push({r,h,V_over_pi:volume,S_over_2pi:surface})}
ck(cylRows.filter(a=>a.V_over_pi===48&&a.S_over_2pi===28).length>=2,'explicit cylinder ambiguity');
let frustums=[];for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let h=1;h<=6;h++){
let f3=h*(a*a+a*b+b*b),simpsonScaled=h*(4*a*a+4*b*b+4*(a+b)**2); // Simpson for r(z)^2: (h/6)(a²+4((a+b)/2)²+b²). compare 24*V/pi.
let simpson24=4*h*(a*a+(a+b)**2+b*b);ck(8*f3===simpson24,'exact quadratic Simpson');ck(4*f3-3*h*(a+b)**2===h*(a-b)**2,'mean-radius bias');stats.addedGeometry++;frustums.push({a,b,h,Vtimes3_over_pi:f3,biasTimes12_over_pi:h*(a-b)**2})}
rows.push({type:'shape-receivers',cylRows,frustums});
// Robust degree condition on an affine family of cubic branch polynomials under fixed quadratic outer rule.
// Direct evaluations of degree >2 coefficient vector at a quadratic-unisolvent set of parameter probes.
function coeffOnly(B,A,b){let m=B.length,C=Array(7).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let u=0;u<m;u++)for(let v=0;v<m;v++)C[i+j]+=B[u][i]*A[u][v]*B[v][j];for(let i=0;i<4;i++)for(let u=0;u<m;u++)C[i]+=b[u]*B[u][i];return C}
function robust(base,U,A,b,tag){let p=U.length,m=base.length,Z=Array(p).fill(0),unit=i=>range(p).map(j=>i===j?1:0),P=[Z];
for(let i=0;i<p;i++){P.push(unit(i),unit(i).map(v=>-v));for(let j=0;j<i;j++)P.push(unit(i).map((v,k)=>v+unit(j)[k]))}
let evalB=t=>base.map((r,i)=>r.map((v,k)=>v+U.reduce((s,u,j)=>s+t[j]*u[i][k],0)));
let high=t=>coeffOnly(evalB(t),A,b).slice(3),vals=P.map(high),pass=vals.every(a=>a.every(x=>x===0));stats.robustProbes+=P.length;
// Independently expand polynomial in parameter t, using coefficient contractions and affine vector origins.
let terms=[],vs=range(4).map(i=>base.map(a=>a[i])),us=U.map(u=>range(4).map(i=>u.map(a=>a[i]))),quad=(x,y)=>dot(x,A.map(r=>dot(r,y)));
for(let k=3;k<=6;k++){let pairs=range(4).flatMap(i=>range(4).filter(j=>i+j===k).map(j=>[i,j])),c0=pairs.reduce((s,[i,j])=>s+quad(vs[i],vs[j]),0)+(k<=3?dot(b,vs[k]):0),linear=us.map(u=>pairs.reduce((s,[i,j])=>s+quad(u[i],vs[j])+quad(vs[i],u[j]),0)+(k<=3?dot(b,u[k]):0)),quadratic=us.map(u=>us.map(v=>pairs.reduce((s,[i,j])=>s+quad(u[i],v[j]),0)));
let mixed=[];for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)mixed.push(quadratic[i][j]+quadratic[j][i]);terms.push({c0,linear,diag:quadratic.map((a,i)=>a[i]),mixed});}
let exact=terms.every(a=>[a.c0,...a.linear,...a.diag,...a.mixed].every(v=>v===0));ck(pass===exact,'unisolvent criterion versus coefficient proof');
for(let z of cart(3,p).map(a=>a.map(v=>v-1))){let actual=high(z),want=terms.map(a=>{let q=a.c0+dot(a.linear,z)+dot(a.diag,z.map(x=>x*x)),k=0;for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)q+=a.mixed[k++]*z[i]*z[j];return q});ck(String(actual)===String(want),'parameter expansion replay');if(pass)ck(actual.every(v=>v===0),'robust certificate grid');stats.robustGrid++}
if(!pass)stats.robustFailures++;stats.robustContracts++;rows.push({type:'robust-tree-degree',tag,base,U,A,b,P,vals,terms,pass});return pass
}
let B0=[[0,1,0,1],[0,0,0,1]],A0=[[1,-1],[-1,1]],b0=[0,0];
ck(robust(B0,[[[0,0,0,1],[0,0,0,1]]],A0,b0,'shared cubic'),'shared change preserves cancellation');
ck(!robust(B0,[[[0,0,0,1],[0,0,0,0]]],A0,b0,'one cubic changes'),'independent change breaks cancellation');
// A mixed coefficient only: t1*t2*x^6; axis-only tests fail.
ck(!robust([[0,0,0,0],[0,0,0,0]],[[[0,0,0,1],[0,0,0,0]],[[0,0,0,0],[0,0,0,1]]],[[0,1],[1,0]],b0,'mixed coupling'),'mixed change detected');
for(let t=0;t<480;t++){let p=1+rand(4),m=2+rand(3),base=range(m).map(()=>range(4).map(()=>rand(5)-2)),U=range(p).map(()=>range(m).map(()=>range(4).map(()=>rand(5)-2))),A=range(m).map(()=>Array(m).fill(0)),b=range(m).map(()=>rand(3)-1);for(let i=0;i<m;i++)for(let j=i;j<m;j++)A[i][j]=A[j][i]=rand(5)-2;
if(t%5===0){base=B0.map(a=>a.slice());A=A0;b=b0;U=range(p).map(()=>{let a=range(4).map(()=>rand(5)-2);return [a.slice(),a.slice()]})}
robust(base,U,A,b,'affine continuation family')}
let summary={schema:'bm-reference-0.1',result:'pass',stats,equations:catalog.length,examples,foil:{coefficients:distinct(polyRows.map(a=>String(a.P))),value0:distinct(polyRows.map(a=>a.samples[2])),three:byTriplet.size},cubicExample:example,codeTable:codeTable.filter(x=>x.d===3).map(x=>[x.b,x.best]),fullRecords:rows.length+1};
let payload=JSON.stringify([{type:'registry',schema:'bm-reference-0.1',catalog},...rows]);summary.fullBytes=payload.length;console.log(JSON.stringify(summary));if(full)console.log(payload);
