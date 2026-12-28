// Run 531: exact rational finite robust vector receiver.
const full=process.argv.includes("--full"), rows=[];
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)), pop=n=>{let s=0;while(n){n&=n-1;s++}return s}, ids=(b,n)=>A(n,i=>i).filter(i=>b>>i&1);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1};
const safe=n=>{if(!Number.isSafeInteger(n))throw Error("unsafe integer "+n);return n};
const Q=(a,b=1)=>{safe(a);safe(b);if(!b)throw Error("zero denom");let g=gcd(a,b)*(b<0?-1:1);return [a/g,b/g]};
const cmp=(a,b)=>Math.sign(safe(a[0]*b[1])-safe(b[0]*a[1])), add=(a,b)=>Q(safe(a[0]*b[1]+b[0]*a[1]),safe(a[1]*b[1])), mul=(a,b)=>Q(safe(a[0]*b[0]),safe(a[1]*b[1]));
const max=(a,b)=>cmp(a,b)>=0?a:b, min=(a,b)=>cmp(a,b)<=0?a:b;
const sq=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2, dist=(p,c)=>Q(safe((p[0]*c[2]-c[0])**2+(p[1]*c[2]-c[1])**2),safe(c[2]**2));
const center=(x,y,d)=>{let g=gcd(gcd(x,y),d)*(d<0?-1:1);return [x/g,y/g,d/g]};
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function circle(a,b,c){
 const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],d=2*(ux*vy-uy*vx);
 if(d===0)return null;
 const q=ux*ux+uy*uy,r=vx*vx+vy*vy;
 return center(a[0]*d+q*vy-r*uy,a[1]*d+ux*r-vx*q,d);
}
// Direct candidate center enumeration, exact rational distances.
function ball(P){let best=null;
 function offer(c){const r=P.map(p=>dist(p,c)).reduce(max,Q(0));if(!best||cmp(r,best.r)<0)best={c,r};}
 for(let i=0;i<P.length;i++){offer([...P[i],1]);for(let j=0;j<i;j++){
  offer(center(P[i][0]+P[j][0],P[i][1]+P[j][1],2));
  for(let k=0;k<j;k++){const c=circle(P[i],P[j],P[k]);if(c)offer(c);}
 }}
 return best;
}
// Independent exact radius for <=3 points via side lengths and triangle area.
function small(P){
 if(P.length<=1)return Q(0);
 const a=sq(P[0],P[1]);if(P.length===2)return Q(a,4);
 const b=sq(P[0],P[2]),c=sq(P[1],P[2]),l=Math.max(a,b,c),z=orient(...P);
 return l>=a+b+c-l?Q(l,4):Q(safe(a*b*c),safe(4*z*z));
}
function diam(P){return Math.max(0,...P.flatMap(p=>P.map(q=>sq(p,q))))}
function admitted(P){return Q(Math.min(...P.map(p=>Math.max(...P.map(q=>sq(p,q))))))}
function coordBox(P){const c=[0,1].map(i=>Math.min(...P.map(p=>p[i]))+Math.max(...P.map(p=>p[i])));return P.map(p=>dist(p,center(...c,2))).reduce(max,Q(0))}
let certificates=0;
function cert(P,b){
 const active=P.filter(p=>cmp(dist(p,b.c),b.r)===0),[x,y,d]=b.c;
 // Exact barycentric positive weights of <=3 active points; check variance lower bound.
 for(let i=0;i<active.length;i++)for(let j=i;j<active.length;j++)for(let k=j;k<active.length;k++){
  const a=active[i],v=active[j],w=active[k];let weights=null;
  if(i===j&&j===k){if(a[0]*d===x&&a[1]*d===y)weights=[Q(1),Q(0),Q(0)]}
  else if(i===j||j===k){
   const s=i===j?w:v;
   if(x*2===(a[0]+s[0])*d&&y*2===(a[1]+s[1])*d)weights=i===j?[Q(1,2),Q(0),Q(1,2)]:[Q(1,2),Q(1,2),Q(0)];
  }else{
   const ux=v[0]-a[0],uy=v[1]-a[1],vx=w[0]-a[0],vy=w[1]-a[1],z=ux*vy-uy*vx;
   if(z){let p=Q((x-a[0]*d)*vy-(y-a[1]*d)*vx,d*z),q=Q(ux*(y-a[1]*d)-uy*(x-a[0]*d),d*z);weights=[add(Q(1),Q(-add(p,q)[0],add(p,q)[1])),p,q]}
  }
  if(weights&&weights.every(p=>p[0]>=0)){
   const pts=[a,v,w];for(let j=0;j<2;j++){const z=weights.map((p,i)=>mul(p,Q(pts[i][j]))).reduce(add,Q(0));if(cmp(z,Q(b.c[j],d)))throw Error("center certificate")}
   let r=Q(0);for(let i=0;i<3;i++)for(let j=0;j<i;j++)r=add(r,mul(mul(weights[i],weights[j]),Q(sq(pts[i],pts[j]))));
   if(cmp(r,b.r))throw Error("variance certificate");certificates++;return {pts,weights};
  }
 }
 throw Error("no active certificate");
}
const reps=E=>{E=[...new Set(E)].sort((a,b)=>a-b);let q=[2*E[0]-1];for(let j=0;j<E.length;j++){q.push(2*E[j]);if(j)q.push(E[j-1]+E[j]);}q.push(2*E.at(-1)+1);return q.sort((a,b)=>a-b)};
// y2 is twice measurement; exact closed interval membership.
function candidate(obs,b,k,y2){let z=0;for(let i=0;i<obs.length;i++)if(obs[i].filter((a,j)=>Math.abs(y2[j]-2*a)>2*b[j]).length<=k)z|=1<<i;return z;}
function arrangement(obs,b,k){const m=b.length,R=A(m,j=>reps(obs.flatMap(a=>[a[j]-b[j],a[j]+b[j]]))),map=new Map();let cells=0;
 function go(y){if(y.length===m){let z=candidate(obs,b,k,y);if(!map.has(z))map.set(z,y);cells++;return;}for(const u of R[y.length])go([...y,u]);}go([]);return {map,cells,R};
}
// Independent exact joint certificate: choose <= k bad coords per world.
// For each coordinate remaining interval endpoints max(lower)<=min(upper).
let maskAttempts=0,conflictChecks=0;
function joint(obs,b,k,W){
 const m=b.length,all=A(1<<m,i=>i).filter(i=>pop(i)===k),chosen=[];
 let lo=A(m,()=>-Infinity),hi=A(m,()=>Infinity),result=null;
 function go(j,lo,hi){if(j===W.length){const y2=lo.map((l,i)=>Number.isFinite(l)?l+hi[i]:0);result={bad:[...chosen],y2};return true;}
  for(const bad of all){maskAttempts++;const nl=lo.map((l,i)=>bad>>i&1?l:Math.max(l,obs[W[j]][i]-b[i])),nh=hi.map((h,i)=>bad>>i&1?h:Math.min(h,obs[W[j]][i]+b[i]));
   if(nl.some((l,i)=>l>nh[i]))continue;chosen.push(bad);if(go(j+1,nl,nh))return true;chosen.pop();
  }return false;
 }
 go(0,lo,hi);
 if(result){
  if(W.some(i=>!(candidate(obs,b,k,result.y2)>>i&1)))throw Error("witness");
  for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)for(let l=0;l<m;l++){
   if(Math.abs(obs[W[i]][l]-obs[W[j]][l])>2*b[l]&&!((result.bad[i]|result.bad[j])>>l&1))throw Error("conflict cover");conflictChecks++;
  }
 }return result;
}
let seed=5312026;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8},ri=n=>rand()%n;
let contracts=0,cells=0,receipts=0,subsets=0,pairTests=0,jointTests=0,pairFalse=0,tripleFalse=0,cliqueFalse=0,globalPairMiss=0,globalCliqueOver=0,admissionPenalty=0,boxPenalty=0,emptyReceipts=0,zeroKChecks=0,smallChecks=0,globalWitnesses=0,localPairMiss=0,endpointCells=0,endpointChecks=0,endpointAdmissionUnder=0;
function run(obs,b,k,T,label){
 const n=obs.length,{map,cells:cc,R}=arrangement(obs,b,k);cells+=cc;contracts++;let best=Q(0),bestPair=Q(0),bestClique=Q(0),bestWitness=Q(0),bestAdm=Q(0),bestBox=Q(0),witness=[],local=[];
 // All native subset radii by exact support formula (<=3), compared to direct center search.
 const rad=new Map(),feas=new Map(),pairs=new Map();
 for(let mask=1;mask<(1<<n);mask++)if(pop(mask)<=3){
  const I=ids(mask,n),P=I.map(i=>T[i]);let r=small(P);rad.set(mask,r);smallChecks++;
  const j=joint(obs,b,k,I),literal=[...map.keys()].some(z=>(z&mask)===mask);
  if(!!j!==literal)throw Error("joint mismatch");jointTests++;feas.set(mask,!!j);
  if(I.length===2){
   const expected=obs[I[0]].filter((a,l)=>Math.abs(a-obs[I[1]][l])>2*b[l]).length<=2*k;
   if(expected!==!!j)throw Error("pair formula");pairTests++;pairs.set(mask,expected);
   if(j)bestPair=max(bestPair,r);
  }
  if(j&&cmp(r,bestWitness)>0){bestWitness=r;witness=I;}
 }
 for(let mask=1;mask<(1<<n);mask++){
  const I=ids(mask,n);let clique=true;
  for(let i=0;i<I.length;i++)for(let j=0;j<i;j++)if(!pairs.get((1<<I[i])|(1<<I[j])))clique=false;
  const truth=[...map.keys()].some(z=>(z&mask)===mask);
  // Compare independent bad-set enumeration even for >3 when pairwise compatible.
  if(I.length>3&&clique){const j=joint(obs,b,k,I);if(!!j!==truth)throw Error("higher subset mismatch");jointTests++;}
  if(!clique&&truth)throw Error("joint implies pairs");
  if(clique&&!truth){pairFalse++;if(I.length===3)tripleFalse++;else if(I.length>3)cliqueFalse++;}
  if(k===0){if(clique!==truth)throw Error("box Helly");zeroKChecks++}
  if(clique&&I.length<=3)bestClique=max(bestClique,rad.get(mask));
  subsets++;
 }
 for(const [mask,y2] of map){
  if(!mask){emptyReceipts++;continue}
  receipts++;const I=ids(mask,n),P=I.map(i=>T[i]),B=ball(P),D=diam(P),C=cert(P,B),ad=admitted(P),box=coordBox(P);
  let r=Q(0),support=0;for(const [s,v] of rad)if((s&mask)===s&&cmp(v,r)>0){r=v;support=s}
  if(cmp(B.r,r))throw Error("support mismatch");if(cmp(B.r,Q(D,4))<0||cmp(B.r,Q(D,3))>0)throw Error("Jung");
  if(cmp(B.r,Q(D,4))>0)localPairMiss++;
  if(cmp(ad,B.r)<0||cmp(box,B.r)<0)throw Error("constrained result");
  if(cmp(ad,B.r)>0)admissionPenalty++;
  if(cmp(box,B.r)>0)boxPenalty++;
  best=max(best,B.r);bestAdm=max(bestAdm,ad);bestBox=max(bestBox,box);
  if(full)local.push({mask,y2,ball:B,cert:C,diam2:D,ad,box,support});
 }
 // For unconstrained Euclidean center, radius is monotone under adjoining candidates.
 // Closed intervals admit endpoint reduction; no such monotonicity for admitted-center radius.
 let endpointBest=Q(0),endpointAdm=Q(0),E=b.map((v,j)=>[...new Set(obs.flatMap(a=>[2*(a[j]-v),2*(a[j]+v)]))]);
 const cache=new Map();
 function endpoint(y){if(y.length===b.length){endpointCells++;const mask=candidate(obs,b,k,y);if(!mask)return;let v=cache.get(mask);if(!v){const P=ids(mask,n).map(i=>T[i]);v={r:ball(P).r,ad:admitted(P)};cache.set(mask,v)}endpointBest=max(endpointBest,v.r);endpointAdm=max(endpointAdm,v.ad);return;}for(const z of E[y.length])endpoint([...y,z]);}
 endpoint([]);if(cmp(endpointBest,best))throw Error("endpoint radius");endpointChecks++;if(cmp(endpointAdm,bestAdm)<0)endpointAdmissionUnder++;
 if(cmp(best,bestWitness))throw Error("global support");globalWitnesses++;
 if(cmp(best,bestPair)>0)globalPairMiss++;
 if(cmp(bestClique,best)>0)globalCliqueOver++;
 if(full)rows.push({label,obs,b,k,T,cellCount:cc,representatives:R,receiptCount:map.size,global:best,globalPair:bestPair,cliqueBound:bestClique,globalAdmitted:bestAdm,globalBox:bestBox,endpointRadius:endpointBest,endpointAdmitted:endpointAdm,witness,local,subsets:[...feas].map(([s,v])=>({mask:s,admitted:v,r:rad.get(s)}))});
 return {best,bestPair,bestClique,bestAdm,bestBox,endpointBest,endpointAdm,receiptCount:map.size};
}
const acute=[[0,0],[4,0],[2,3]];
const tripleJoint=run([[0,0],[0,0],[0,0]],[0,0],0,acute,"acute common data");
if(cmp(tripleJoint.best,Q(169,36))||cmp(tripleJoint.bestPair,Q(4)))throw Error("acute example"); // box y=1.5, not minimax
const tripleFalseEx=run([[0,0],[1,1],[2,2]],[0,0],1,acute,"three ternary words pairwise but not joint");
if(cmp(tripleFalseEx.best,Q(4))||cmp(tripleFalseEx.bestClique,Q(169,36)))throw Error("ternary example");
const binaryFour=run([[0,0,0],[1,1,0],[1,0,1],[0,1,1]],[0,0,0],1,[[0,0],[2,0],[0,2],[2,2]],"binary four pairwise/triple but not quadruple");
const cover=joint([[0,0,0],[1,1,0],[1,0,1],[0,1,1]],[0,0,0],1,[0,1,2,3]);
if(cover)throw Error("binary quad");
for(let omit=0;omit<4;omit++)if(!joint([[0,0,0],[1,1,0],[1,0,1],[0,1,1]],[0,0,0],1,A(4,i=>i).filter(i=>i!==omit)))throw Error("binary triple");
const endpointEx=run([[0],[0],[-2],[2]],[1],0,[[-1,0],[1,0],[0,0],[0,0]],"endpoint-only admitted center failure");
if(cmp(endpointEx.bestAdm,Q(4))||cmp(endpointEx.endpointAdm,Q(1))||cmp(endpointEx.best,Q(1)))throw Error("endpoint example");
for(let t=0;t<360;t++){
 let n=3+ri(4),m=2+ri(3),obs=A(n,()=>A(m,()=>ri(5)-2)),b=A(m,()=>ri(3)),T=A(n,()=>[ri(9)-4,ri(9)-4]);
 for(let k=0;k<=Math.min(2,m);k++)run(obs,b,k,T,"seeded "+t);
}
// Pure geometry exhaustive distinct subsets on a 3x3 grid, plus all ordered triples with repeats.
const grid=A(9,i=>[i%3,Math.floor(i/3)]);let geoSets=0,geoTriples=0;
for(let mask=1;mask<512;mask++){const P=ids(mask,9).map(i=>grid[i]),B=ball(P);let r=Q(0);
 for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){r=max(r,small([P[i],P[j]]));for(let k=0;k<j;k++)r=max(r,small([P[i],P[j],P[k]]));}
 if(cmp(B.r,r))throw Error("geo support");cert(P,B);geoSets++;if(full)rows.push({kind:"geometry",mask,ball:B,supportRadius:r});
}
for(let i=0;i<9;i++)for(let j=0;j<9;j++)for(let k=0;k<9;k++){const P=[grid[i],grid[j],grid[k]];if(cmp(ball(P).r,small(P)))throw Error("repeat triple");geoTriples++;}
const result={run:531,contracts,cells,receipts,emptyReceipts,subsets,pairTests,jointTests,maskAttempts,conflictChecks,pairFalse,tripleFalse,cliqueFalse,zeroKChecks,smallChecks,certificates,globalWitnesses,globalPairMiss,globalCliqueOver,localPairMiss,admissionPenalty,boxPenalty,endpointCells,endpointChecks,endpointAdmissionUnder,geoSets,geoTriples,examples:{tripleJoint,tripleFalseEx,binaryFour,endpointEx}};
console.log(JSON.stringify(full?{result,rows}:result));
