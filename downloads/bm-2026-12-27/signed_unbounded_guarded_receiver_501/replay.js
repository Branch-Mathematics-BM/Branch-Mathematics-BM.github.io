// Run 501: exact guarded signed common-denominator forecasts.
const full=process.argv.includes('--full'),records=[],stats={contracts:0,circuitSubsets:0,circuitRays:0,pointChecks:0,closedOnly:0,emptyDefined:0,undefinedChecks:0,undefinedButNoCurrent:0,endpointChecks:0,betterChecks:0,unboundedSides:0,finiteEndpointsNotAttained:0,faceChecks:0,facePointChecks:0,nonzeroRecessionTagEssential:0,zeroImageTagEssential:0,signedCancellationTagEssential:0,nonextremeBaseTagEssential:0,marginalFalse:0,clippingMerges:0,slopedFaces:0};
const check=(q,m)=>{if(!q)throw Error(m)},sum=a=>a.reduce((x,y)=>x+y,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),add=(a,b)=>a.map((v,i)=>v+b[i]),scale=(a,c)=>a.map(v=>v*c),zero=n=>Array(n).fill(0n),unit=(n,i)=>zero(n).map((v,j)=>i===j?1n:0n),all=n=>(1n<<BigInt(n))-1n;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function prim(v){let d=v.reduce(gcd,0n);return d?v.map(x=>x/d):v.slice()}
const key=v=>v.join(','),json=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?v.toString():v),eq=(a,b)=>json(a)===json(b),union=R=>R.reduce((a,r)=>a|r.t,0n);
function choose(A,k,fn,i=0,p=[]){if(k===0){fn(p);return}for(let j=i;j<=A.length-k;j++)choose(A,k-1,fn,j+1,[...p,A[j]])}
function det(A){if(!A.length)return 1n;if(A.length===1)return A[0][0];return sum(A[0].map((v,j)=>(j%2?-1n:1n)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))))}
let seed=0x501c0de;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
// Independent oracle: every positive null circuit of equality rows E in coefficient space.
// Enumerate supports of size <= number of rows+1; cofactors of independent rows.
function circuits(E,n){const out=new Map(),I=Array.from({length:n},(_,i)=>i);
 for(let k=1;k<=Math.min(n,E.length+1);k++)choose(I,k,S=>{
  let r=null;choose(E,k-1,H=>{if(r)return;const A=H.map(h=>S.map(j=>h[j])),v=S.map((_,j)=>(j%2?-1n:1n)*det(A.map(a=>a.filter((_,l)=>j!==l))));stats.circuitSubsets++;if(v.some(x=>x!==0n))r=v});
  if(!r||r.some(x=>x===0n)||!(r.every(x=>x>0n)||r.every(x=>x<0n)))return;
  if(r[0]<0n)r=scale(r,-1n);let v=zero(n);S.forEach((j,i)=>v[j]=r[i]);v=prim(v);
  if(E.some(h=>dot(h,v)!==0n))return;out.set(key(v),v)
 });stats.circuitRays+=out.size;return [...out.values()]}
function oracle(R,E,mask,positive=[],extraSlack=false){
 let n=R.length,ts=R.map(r=>r.t),rows=E;
 if(extraSlack){n++;ts.push(0n)}
 const V=circuits(rows,n);let active=0n,T=0n;for(const v of V)for(let j=0;j<n;j++)if(v[j]>0n){active|=1n<<BigInt(j);T|=ts[j]}
 let ok=V.length>0&&T===mask&&positive.every(h=>V.some(v=>dot(h,v)>0n));return{ok,active,T,rays:V.length}
}
function merge(R){let M=new Map();for(const r of R){let v=prim(r.v),k=key(v);if(M.has(k)){M.get(k).t|=r.t;stats.clippingMerges++}else M.set(k,{v,t:r.t})}return [...M.values()]}
function clip(R,h){let P=[],N=[],Z=[];for(let r of R){let d=dot(r.v,h);(d>0n?P:d<0n?N:Z).push([r,d])}
 let A=[...P,...Z].map(([r])=>r);for(let [p,c] of P)for(let [q,d] of N)A.push({v:add(scale(p.v,-d),scale(q.v,c)),t:p.t|q.t});return merge(A)}
const defined=(R,mask)=>R.some(r=>r.v[0]>0n)&&union(R)===mask;
function cutpoint(R,y,mask){let A=R;for(let j=1;j<y.length;j++){let h=zero(y.length);h[0]=-y[j];h[j]=y[0];A=clip(A,h);A=clip(A,scale(h,-1n))}return defined(A,mask)}
function pointeq(R,y){return y.slice(1).map((v,j)=>R.map(r=>y[0]*r.v[j+1]-v*r.v[0]))}
function rational(a,b){let d=gcd(a,b);return[a/d,b/d]}
function scalar(R,a,mask){const B=R.filter(r=>r.v[0]>0n),C=R.filter(r=>r.v[0]===0n),f=r=>dot(a,r.v.slice(1));if(!defined(R,mask))return{defined:false};
 const cmp=(p,q)=>f(p)*q.v[0]-f(q)*p.v[0];let l=B[0],u=B[0];for(let r of B){if(cmp(r,l)<0n)l=r;if(cmp(r,u)>0n)u=r}
 let Z=C.filter(r=>f(r)===0n),lo=C.some(r=>f(r)<0n)?null:rational(f(l),l.v[0]),hi=C.some(r=>f(r)>0n)?null:rational(f(u),u.v[0]);
 return{defined:true,lo,hi,loHit:lo!==null&&(union(Z)|union(B.filter(r=>cmp(r,l)===0n)))===mask,hiHit:hi!==null&&(union(Z)|union(B.filter(r=>cmp(r,u)===0n)))===mask}
}
function assess(id,R,c,ng){
 const d=R[0].v.length-1,mask=all(ng),g=R.map(r=>r.v[0]),A=merge(R),de=defined(A,mask),und=union(R.filter((r,j)=>g[j]===0n))===mask&&R.some((r,j)=>g[j]===0n&&c[j]>0n);
 check(de===oracle(R,[],mask,[g]).ok,'defined');check(und===oracle(R,[g],mask,[c]).ok,'undefined');const massTagged=merge(R.map((r,j)=>({v:r.v,t:r.t|(c[j]>0n?1n<<BigInt(ng):0n)})));const zu=massTagged.filter(r=>r.v[0]===0n);check(zu.length>0&&union(zu)===all(ng+1)?und:!und,'compressed undefined');stats.undefinedChecks++;
 const rawUnd=oracle(R,[g],mask,[]).ok;if(rawUnd&&!und)stats.undefinedButNoCurrent++;if(!de)stats.emptyDefined++;
 const points=new Map(),addPoint=y=>{if(y[0]>0n){y=prim(y);points.set(key(y),y)}},B=R.filter(r=>r.v[0]>0n),C=R.filter(r=>r.v[0]===0n);
 for(let b of B)addPoint(b.v);
 for(let b of B)for(let q of C){addPoint(add(b.v,q.v));addPoint(add(b.v,scale(q.v,3n)))}
 for(let j=0;j<B.length;j++)for(let k=j+1;k<B.length;k++)addPoint(add(B[j].v,B[k].v));
 if(B.length){addPoint(R.map(r=>r.v).reduce(add));addPoint(B.map(r=>r.v).reduce(add))}
 for(let k=0;k<16;k++){addPoint([1n+BigInt(rnd(3)),...Array.from({length:d},()=>BigInt(rnd(13)-6))])}
 const tests=[],outFaces=[],ranges=[],normals=[];for(let j=0;j<d;j++)normals.push(unit(d,j),scale(unit(d,j),-1n));
 for(let j=0;j<12;j++){let a=Array.from({length:d},()=>BigInt(rnd(5)-2));if(a.some(v=>v!==0n))normals.push(a)}normals.push(zero(d));
 for(let a of normals){
  const res=scalar(A,a,mask),f=R.map(r=>dot(a,r.v.slice(1)));ranges.push({a,res});
  if(de)for(let side of ['lo','hi']){
   let q=res[side],sg=side==='lo'?-1n:1n;
   if(q===null){stats.unboundedSides++;
    // Test direct source feasibility beyond two far finite values on the unbounded side.
    for(let t of [8n,127n]){let h=f.map((z,j)=>sg*z-t*g[j]),row=[...h,-1n],gp=[...g,0n],sl=unit(R.length+1,R.length);check(oracle(R,[row],mask,[gp,sl],true).ok,'unbounded '+id);stats.betterChecks++}
   }else{
    let h=f.map((z,j)=>q[1]*z-q[0]*g[j]),p=oracle(R,[h],mask,[g]).ok;
    check(p===res[side+'Hit'],'endpoint '+id);if(!p)stats.finiteEndpointsNotAttained++;stats.endpointChecks++;
    const row=[...scale(h,sg),-1n],gp=[...g,0n],sl=unit(R.length+1,R.length);
    check(!oracle(R,[row],mask,[gp,sl],true).ok,'strict better '+id);stats.betterChecks++
   }
  }
  // Face test: finite supporting affine functional. Base equality and recession slope zero.
  if(!B.length||C.some(r=>dot(a,r.v.slice(1))>0n))continue;
  const fval=r=>dot(a,r.v.slice(1)),cmp=(p,q)=>fval(p)*q.v[0]-fval(q)*p.v[0];let top=B[0];for(let r of B)if(cmp(r,top)>0n)top=r;
  let BF=B.filter(r=>cmp(r,top)===0n),CF=C.filter(r=>fval(r)===0n),F=[...BF,...CF],hit=union(F)===mask;stats.faceChecks++;
  if(C.some(r=>fval(r)<0n))stats.slopedFaces++;
  let centers=[];
  for(let j=0;j<3;j++){let y=F.map((r,i)=>scale(r.v,BigInt(j===0?1:1+rnd(5)))).reduce(add);
   check(y[0]>0n,'face point');check(cutpoint(A,y,mask)===hit,'face tag rule '+id);check(oracle(R,pointeq(R,y),mask,[g]).ok===hit,'face oracle '+id);stats.facePointChecks++;addPoint(y);centers.push(prim(y))
  }outFaces.push({a,bound:rational(fval(top),top.v[0]),base:BF.map(r=>r.v),rec:CF.map(r=>r.v),hit,centers})
 }
 const marg=Array.from({length:d},(_,i)=>scalar(A,unit(d,i),mask));
 for(let y of points.values()){let P=pointeq(R,y),o=oracle(R,P,mask,[g]),pred=cutpoint(A,y,mask);check(pred===o.ok,'point '+id+' '+y);stats.pointChecks++;// Tag-free weak feasibility uses only positive denominator over circuits.
 const weak=circuits(P,R.length).some(v=>dot(g,v)>0n);if(weak&&!pred&&de)stats.closedOnly++;
 if(pred){
  const nonzero=R.filter(r=>r.v.some(v=>v!==0n)),norec=R.filter(r=>r.v[0]>0n||r.v.slice(1).every(v=>v===0n));
  if(!cutpoint(merge(norec),y,mask))stats.nonzeroRecessionTagEssential++;
  if(!cutpoint(merge(nonzero),y,mask))stats.zeroImageTagEssential++;
  // A weak representation with no nonzero recession vectors misses cancellation if
  // target equals a pure base and all tagged rec vectors are nonzero. Exact fixture checked separately.
 }
 if(de&&!pred&&marg.every((r,j)=>(r.lo===null||r.lo[0]*y[0]<=y[j+1]*r.lo[1])&&(r.hi===null||r.hi[0]*y[0]>=y[j+1]*r.hi[1])))stats.marginalFalse++;
 tests.push({y,hit:pred,weak,active:o.active});
 }
 stats.contracts++;records.push({id,ng,source:R,c,merged:A,defined:de,undefined:und,rawUndefined:rawUnd,tests,ranges,faces:outFaces});
}
function explicit(id,V,T,c,ng){assess(id,V.map((v,i)=>({v:v.map(BigInt),t:BigInt(T[i])})),c.map(BigInt),ng)}
explicit('open-positive-ray',[[1,0,0],[0,1,0]],[0,1],[1,1],1);
explicit('zero-image-guard',[[1,0,0],[0,0,0]],[0,1],[1,0],1);
explicit('lineality-two-way',[[1,0,0],[0,1,0],[0,-1,0]],[0,1,2],[1,1,1],2);
explicit('lineality-three-way',[[1,0,0],[0,1,0],[0,0,1],[0,-1,-1]],[0,1,2,4],[1,1,1,1],3);
explicit('nonextreme-base',[[1,0,0],[1,2,0],[1,1,0]],[0,0,1],[1,1,1],1);
explicit('finite-open-end',[[1,0,0],[1,1,0],[0,0,1]],[0,1,2],[1,1,1],2);
explicit('all-zero-current',[[0,0,0],[0,0,0]],[0,1],[0,0],1);
explicit('no-defined-guard',[[1,0,0],[0,1,0]],[0,0],[1,1],1);
explicit('signed-diagonal',[[1,-2,-2],[1,2,2],[0,1,1]],[0,0,0],[1,1,1],0);
explicit('duplicates-and-zero',[[2,2,-2],[1,1,-1],[0,0,0],[0,0,0]],[1,2,1,4],[1,1,0,0],3);
// Explicit cancellation at base, nonextreme tagged base essential.
for(let id of ['lineality-two-way','lineality-three-way','nonextreme-base']){
 const z=records.find(r=>r.id===id),y=id==='nonextreme-base'?[1n,1n,0n]:[1n,0n,0n];
 check(cutpoint(z.merged,y,all(z.ng)),'fixture attained');
 const R=id==='nonextreme-base'?z.source.slice(0,2):z.source.filter(r=>r.v[0]>0n);check(!cutpoint(merge(R),y,all(z.ng)),'fixture loss');
 if(id==='nonextreme-base')stats.nonextremeBaseTagEssential++;else stats.signedCancellationTagEssential++;
}
for(let i=0;i<160;i++){
 const d=i%5===0?3:2,n=3+rnd(4),ng=rnd(4),V=[],T=[],c=[];
 for(let j=0;j<n;j++){let g=BigInt(rnd(3)===0?0:1+rnd(3)),m=g>0n?1n:BigInt(rnd(2)),v=[g,...Array.from({length:d},()=>m?BigInt(rnd(9)-4):0n)];V.push(v);T.push(BigInt(rnd(1<<ng)));c.push(m)}
 explicit('synthetic-'+i,V,T,c,ng)
}
const raw=json(records),compact={result:'pass',stats,fullRecords:records.length,fullBytes:raw.length};console.log(json(compact));if(full)console.log(raw);

