// Run 478: circular phase receipt, exact winding frontier. Node.js, no dependencies.
const full=process.argv.includes("--full"),rows=[];let seed=478,counts={contracts:0,feasible:0,infeasible:0,strict:0,gridStates:0,gridTransitions:0,oracleBranches:0,oracleAccepts:0,degreeComparisons:0,witnesses:0,spliceWitnesses:0,spliceEdges:0,localFalseAccept:0,localExtraDegrees:0,localOnlyInfeasible:0,integerGridMiss:0,extremeStates:0,extremeTransitions:0,rootExtremeChecks:0},examples={};
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function assert(x,s){if(!x)throw Error(s)}
const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const unique=a=>[...new Set(a)].sort((x,y)=>x-y);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function bounds(I,D){return [I[0]*D+I[2],I[1]*D-I[3]]}
function inside(x,I,D){let [l,h]=bounds(I,D);return l<=x&&x<=h}
function grid(C,D,track=true){let {M,V,E}=C,n=V.length,P=M*D,A=V.map(v=>unique(v.flatMap(I=>range(...bounds(I,D))))),T=[];
for(let i=0;i<n;i++){let map=new Map(),[l,h]=bounds(E[i],D);for(let x of A[i]){let a=[];for(let y of A[(i+1)%n])for(let k=Math.ceil((l-y+x)/P);k<=Math.floor((h-y+x)/P);k++)a.push([y,k]);map.set(x,a)}T.push(map)}
let ans=new Map(),vis=0,tr=0;
for(let root of A[0]){let now=new Map([[root+":0",{x:root,k:0,ph:[root],lift:[]}]]);for(let i=0;i<n;i++){let next=new Map();for(let state of now.values()){for(let [y,j] of T[i].get(state.x)){if(i===n-1&&y!==root)continue;tr++;let k=state.k+j,key=y+":"+k;if(!next.has(key))next.set(key,{x:y,k,ph:[...state.ph,y],lift:[...state.lift,j]})}}vis+=next.size;now=next}
for(let w of now.values())if(!ans.has(w.k))ans.set(w.k,w)}
if(track){counts.gridStates+=vis;counts.gridTransitions+=tr}
return ans}
// Faster exact extrema-only receiver: future increments depend on current phase,
// not accumulated wrap. Interior global degrees follow from the splice theorem.
function extrema(C,D){let n=C.V.length,P=C.M*D,A=C.V.map(v=>unique(v.flatMap(I=>range(...bounds(I,D))))),T=[];
for(let i=0;i<n;i++){let map=new Map(),[l,h]=bounds(C.E[i],D);for(let x of A[i]){let es=[];for(let y of A[(i+1)%n]){let lo=Math.ceil((l-y+x)/P),hi=Math.floor((h-y+x)/P);if(lo<=hi)es.push([y,lo,hi])}map.set(x,es)}T.push(map)}
let min=Infinity,max=-Infinity;for(let r of A[0]){let now=new Map([[r,[0,0]]]);for(let i=0;i<n;i++){let next=new Map();for(let [x,[l,h]] of now)for(let [y,a,b] of T[i].get(x)){if(i===n-1&&y!==r)continue;let old=next.get(y)||[Infinity,-Infinity];next.set(y,[Math.min(old[0],l+a),Math.max(old[1],h+b)]);counts.extremeTransitions++}counts.extremeStates+=next.size;now=next}
if(now.has(r)){let [l,h]=now.get(r);min=Math.min(min,l);max=Math.max(max,h)}counts.rootExtremeChecks++}return min===Infinity?[]:range(min,max)}
// Independent oracle: enumerate chosen phase intervals and edge wraps, then
// Bellman-Ford over (integer constant, strict-count), lower bound ordering.
function possible(A,B,E,M,k){let lo=B[0]-A[1]+M*k,hi=B[1]-A[0]+M*k,ls=B[2]||A[3],hs=B[3]||A[2];let l=Math.max(lo,E[0]),h=Math.min(hi,E[1]);if(l<h)return true;if(l>h)return false;return !( (l===lo&&ls)||(l===hi&&hs)||(l===E[0]&&E[2])||(l===E[1]&&E[3]))}
function localKs(A,B,E,M){return range(Math.floor((E[0]-M)/M),Math.ceil((E[1]+M)/M)).filter(k=>possible(A,B,E,M,k))}
function bf(V,E,K,M){let n=V.length,z=n,g=[];for(let i=0;i<n;i++){let [l,h,ls,hs]=V[i];g.push([z,i,h,hs],[i,z,-l,ls]);let [L,H,Ls,Hs]=E[i],j=(i+1)%n;g.push([i,j,H-M*K[i],Hs],[j,i,-L+M*K[i],Ls])}
let p=Array(n+1).fill(0),s=Array(n+1).fill(0);
for(let pass=0;pass<=n;pass++){let changed=false;for(let [a,b,c,q] of g){let x=p[a]+c,y=s[a]+q;if(x<p[b]||(x===p[b]&&y>s[b])){p[b]=x;s[b]=y;changed=true}}if(!changed)return true;if(pass===n)return false}throw Error("BF")}
function oracle(C){let {M,V,E}=C,n=V.length,ans=new Set(),marg=[],branches=0,accept=0;
for(let i=0;i<n;i++)marg.push(unique(V[i].flatMap(A=>V[(i+1)%n].flatMap(B=>localKs(A,B,E[i],M)))));
let naive=new Set([0]);for(let ks of marg)naive=new Set([...naive].flatMap(a=>ks.map(k=>a+k)));
function recV(a){if(a.length<n){for(let I of V[a.length])recV([...a,I]);return}
let menus=a.map((I,i)=>localKs(I,a[(i+1)%n],E[i],M));
function recK(k,s){if(k.length===n){branches++;if(bf(a,E,k,M)){ans.add(s);accept++}return}for(let j of menus[k.length])recK([...k,j],s+j)}
recK([],0)}recV([]);counts.oracleBranches+=branches;counts.oracleAccepts+=accept;return {deg:unique([...ans]),naive:unique([...naive]),marg,branches,accept}}
function toLift(w,P){let k=0;return w.ph.map((x,i)=>{if(i>0)k+=w.lift[i-1];return x+k*P})}
function validate(C,D,u,m){let P=C.M*D,n=C.V.length;assert(u[n]-u[0]===m*P,"winding endpoint");for(let i=0;i<n;i++){assert(C.V[i].some(I=>{let r=((u[i]%P)+P)%P;return inside(r,I,D)||(r===0&&inside(P,I,D))}),"vertex");assert(inside(u[i+1]-u[i],C.E[i],D),"increment")}}
function splice(C,D,u,v,m,k){let P=C.M*D,n=C.V.length;assert(k>=m+2,"gap");let shift=-Math.ceil((v[0]-u[0])/P)*P;v=v.map(x=>x+shift);let d=v.map((x,i)=>x-u[i]);assert(-P<d[0]&&d[0]<=0&&d[n]>=P,"crossing");let j=d.findIndex(x=>x>=0),l=d.findIndex(x=>x>=P);assert(j>=0&&l>=j,"ordered crossings");let w=u.map((x,i)=>i<j?x:i<l?v[i]:x+P);validate(C,D,w,m+1);counts.spliceWitnesses++;counts.spliceEdges+=n;return {w,j,l,shift}}
function check(C,name){let n=C.V.length,D=n+2,hasStrict=[...C.V.flat(),...C.E].some(I=>I[2]||I[3]);if(hasStrict)counts.strict++;let scale=hasStrict?D:1;
let a=grid(C,scale),b=oracle(C),deg=unique([...a.keys()]);assert(eq(deg,b.deg),"oracle mismatch "+JSON.stringify({C,deg,b}));assert(eq(extrema(C,scale),deg),"extreme DP mismatch");counts.degreeComparisons+=new Set([...deg,...b.naive]).size;counts.contracts++;if(deg.length)counts.feasible++;else counts.infeasible++;
let diff=b.naive.filter(k=>!a.has(k));assert(deg.every(k=>b.naive.includes(k)),"local outer bound");if(diff.length){counts.localFalseAccept++;counts.localExtraDegrees+=diff.length;if(!deg.length){counts.localOnlyInfeasible++;if(!examples.localOnly)examples.localOnly={C,deg,naive:b.naive,marg:b.marg}}else if(!examples.extra)examples.extra={C,deg,naive:b.naive,marg:b.marg}}
let witness=[];for(let k of deg){let u=toLift(a.get(k),C.M*scale);validate(C,scale,u,k);counts.witnesses++;witness.push({degree:k,lift:u})}
let splices=[];if(deg.length){assert(deg.at(-1)-deg[0]+1===deg.length,"hole");let u=witness[0].lift,v=witness.at(-1).lift;for(let k=deg[0];k<deg.at(-1)-1;k++){let z=splice(C,scale,u,v,k,deg.at(-1));u=z.w;splices.push({degree:k+1,...z})}}
if(hasStrict){let integer=grid(C,1,false),miss=deg.filter(k=>!integer.has(k));if(miss.length){counts.integerGridMiss++;if(!examples.strictGrid)examples.strictGrid={C,deg,integer:unique([...integer.keys()]),scale,witness}}}
if(full)rows.push({name,C,scale,deg,local:b.naive,marg:b.marg,branches:b.branches,accept:b.accept,witness,splices});}
const pt=x=>[x,x,0,0],cl=(a,b)=>[a,b,0,0];
// Explicit strict-grid witness: x_i in (0,1), all differences 0.
check({M:4,V:[[[0,1,1,1]],[[0,1,1,1]],[[0,1,1,1]]],E:[pt(0),pt(0),pt(0)]},"strict interior");
check({M:4,V:[[pt(0)],[pt(2)]],E:[cl(-2,2),cl(-2,2)]},"half turn ambiguity");
check({M:4,V:[[pt(0)],[pt(2)]],E:[[-2,2,1,1],[-2,2,1,1]]},"strict half turn rejection");
check({M:4,V:[[cl(0,4)],[cl(0,4)],[cl(0,4)]],E:[cl(-9,9),cl(-9,9),cl(-9,9)]},"wide jump splice");
check({M:4,V:[[pt(0)],[pt(0),pt(2)],[pt(2)]],E:[pt(0),pt(0),cl(-4,4)]},"local pass, joint fail");
for(let t=0;t<620;t++){let M=3+rnd(5),n=3+rnd(4),V=[],E=[];for(let i=0;i<n;i++){let v=[],q=1+(rnd(5)===0?1:0);for(let j=0;j<q;j++){let l=rnd(M+1),h=l+rnd(M-l+1),s=l===h?0:+(rnd(6)===0),r=l===h?0:+(rnd(6)===0);v.push([l,h,s,r])}V.push(v);
let l=rnd(3*M+1)-Math.floor(1.5*M),h=l+rnd(2*M+1),s=l===h?0:+(rnd(5)===0),r=l===h?0:+(rnd(5)===0);E.push([l,h,s,r])}check({M,V,E},"random-"+t)}
// Counterexample outside convex-increment contract: all edges share one unknown law,
// either fixed increment 0 or M. Independent conditional receipts fine; union has holes.
const law0={M:4,V:[[pt(0)],[pt(0)],[pt(0)]],E:[pt(0),pt(0),pt(0)]};
const law1={...law0,E:[pt(4),pt(4),pt(4)]};check(law0,"shared law 0");check(law1,"shared law 1");
let conditionalUnion=unique([...grid(law0,1,false).keys(),...grid(law1,1,false).keys()]);assert(eq(conditionalUnion,[0,3]),"latent law hole");examples.lawHole={conditionalUnion,convexHull:[0,1,2,3],law0,law1};
console.log(JSON.stringify({counts,examples,...(full?{rows}: {})}));
