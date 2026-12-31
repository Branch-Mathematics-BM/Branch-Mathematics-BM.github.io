"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,vertices=0,elims=0,seed=6802026;
const ck=(x,m)=>{checks++;if(!x)throw Error(m)};
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]};
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const row=a=>a.map(BigInt);
const norm=r=>{let g=r.reduce((a,b)=>gcd(a,b),0n);return g?r.map(x=>x/g):r};
function uniq(rows){let m=new Map;for(let r of rows){r=norm(r);let a=r.slice(0,-1),g=a.reduce((p,x)=>gcd(p,x),0n);if(!g){if(r.at(-1)<0n)return [r.map((x,j)=>j===r.length-1?-1n:0n)];continue}let k=a.map(x=>x/g).join(","),v=m.get(k);if(!v||r.at(-1)*v.g<v.r.at(-1)*g)m.set(k,{r,g})}return [...m.values()].map(v=>v.r)}
function eliminate(rows,k){elims++;let P=rows.filter(r=>r[k]>0n),N=rows.filter(r=>r[k]<0n),Z=rows.filter(r=>r[k]===0n).map(r=>r.filter((_,j)=>j!==k));
 for(let p of P)for(let n of N)Z.push(p.map((v,j)=>v*(-n[k])+n[j]*p[k]).filter((_,j)=>j!==k));return uniq(Z)}
function interval(rows){let lo=Q(-16),hi=Q(16);for(let [a,b] of rows){if(!a){if(b<0n)return null;continue}let x=Q(b,a);if(a>0n)hi=min(hi,x);else lo=max(lo,x)}return cmp(lo,hi)<=0?[lo,hi]:null}
const bound=(d,k,b)=>[...Array.from({length:d},(_,j)=>BigInt(j===k?1:0)),BigInt(b)];
function box(d,k,b){let r=bound(d,k,b);return [r,r.map((x,j)=>j===d?x:-x)]}
function det(a){let d=a.length;if(d===0)return 1n;if(d===1)return a[0][0];let s=0n;for(let j=0;j<d;j++)s+=(j%2?-1n:1n)*a[0][j]*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
function* comb(n,k,s=0,p=[]){if(!k){yield p;return}for(let i=s;i<=n-k;i++)yield*comb(n,k-1,i+1,[...p,i])}
function vertexRange(rows,d,k){let lo=null,hi=null,low=null,high=null;for(let ids of comb(rows.length,d)){systems++;let M=ids.map(i=>rows[i].slice(0,d)),D=det(M);if(!D)continue;let b=ids.map(i=>rows[i][d]),v=Array.from({length:d},(_,j)=>det(M.map((r,i)=>r.map((x,l)=>l===j?b[i]:x))));if(D<0n){D=-D;v=v.map(x=>-x)}
 if(!rows.every(r=>r.slice(0,d).reduce((s,a,j)=>s+a*v[j],0n)<=r[d]*D))continue;vertices++;let z=Q(v[k],D);if(lo===null||cmp(z,lo)<0){lo=z;low=v.map(x=>Q(x,D))}if(hi===null||cmp(z,hi)>0){hi=z;high=v.map(x=>Q(x,D))}}
 return lo===null?null:{range:[lo,hi],low,high}}
const eq=(a,b)=>a===null||b===null?a===b:a.every((v,j)=>cmp(v,b[j])===0);
const modes=["P","T","U","N","R","RN"];


const G=5,T0=12,sub=(a,b)=>add(a,Q(-b[0],b[1])),lcm=(a,b)=>a/gcd(a,b)*b;
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),diff=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nonzero=a=>a.some(v=>v!==0n);
let localSystems=0,localVertices=0,hullCalls=0,hullPoints=0,facetTrials=0,hullRows=0,rankCounts=[0,0,0,0],subsetChecks=0,fixedChecks=0,orderChecks=0,repairChecks=0,budgetChecks=0,strict=0,impossible=0;
function verticesOf(rows,d){let P=new Map;for(let ids of comb(rows.length,d)){localSystems++;let M=ids.map(i=>rows[i].slice(0,d)),D=det(M);if(!D)continue;let b=ids.map(i=>rows[i][d]),v=Array.from({length:d},(_,j)=>det(M.map((r,i)=>r.map((x,l)=>l===j?b[i]:x))));if(D<0n){D=-D;v=v.map(x=>-x)}if(rows.every(r=>dot(r.slice(0,d),v)<=r[d]*D)){localVertices++;let p=v.map(x=>Q(x,D));P.set(p.flat().join(","),p)}}return [...P.values()]}
const signs=d=>Array.from({length:2**d},(_,i)=>Array.from({length:d},(_,j)=>(i>>j&1)?1:-1));
function hull3(P){
 hullCalls++;if(!P.length)return [row([0,0,0,-1])];let D=P.flat().reduce((s,q)=>lcm(s,q[1]),1n),pts=[...new Map(P.map(p=>{let v=p.map(q=>q[0]*(D/q[1]));return[v.join(","),v]})).values()];hullPoints+=pts.length;
 let p=pts[0],ds=pts.map(v=>diff(v,p)),v=ds.find(nonzero),n=v&&ds.map(w=>cross(v,w)).find(nonzero),rank=!v?0:!n?1:ds.some(w=>dot(n,w)!==0n)?3:2;rankCounts[rank]++;
 let out=new Map,axes=[row([1,0,0]),row([0,1,0]),row([0,0,1])];
 function insert(a,b){let r=norm([...a.map(x=>D*x),b]);out.set(r.join(","),r)}
 function support(a){if(!nonzero(a))return;let vs=pts.map(x=>dot(a,x));insert(a,vs.reduce((x,y)=>x>y?x:y));insert(a.map(x=>-x),-vs.reduce((x,y)=>x<y?x:y))}
 function facet(a,j){if(!nonzero(a))return;facetTrials++;let b=dot(a,pts[j]),plus=false,minus=false;for(let v of pts){let s=dot(a,v)-b;if(s>0n)plus=true;if(s<0n)minus=true;if(plus&&minus)return}if(!plus)insert(a,b);if(!minus)insert(a.map(x=>-x),-b)}
 for(let a of axes)support(a);
 if(rank===1)for(let a of axes)support(cross(v,a));
 if(rank===2){support(n);for(let [i,j] of comb(pts.length,2))facet(cross(n,diff(pts[j],pts[i])),i)}
 if(rank===3)for(let [i,j,k] of comb(pts.length,3))facet(cross(diff(pts[j],pts[i]),diff(pts[k],pts[i])),i);
 let rs=[...out.values()];hullRows+=rs.length;for(let r of rs)ck(pts.every(p=>dot(r.slice(0,3),p)<=r[3]*D),"hull row validity");return rs
}
const X=(m)=>["T","N","RN"].includes(m),U=m=>["U","N"].includes(m),R=m=>["R","RN"].includes(m);
function dim(f,m){return 3+(X(m)?f.d:0)+(U(m)?f.k:0)}
function glob(f,m){let n=dim(f,m),z=[bound(n,0,G),row([-1,...Array(n-1).fill(0),0]),...box(n,1,T0),...box(n,2,T0)];if(X(m))for(let r of f.carrier)z.push([0n,0n,0n,...r.slice(0,-1),...Array(U(m)?f.k:0).fill(0n),r.at(-1)]);if(U(m))for(let j=0;j<f.k;j++)z.push(...box(n,n-f.k+j,1));return z}
function native(f,r,m){let n=dim(f,"N"),z=glob(f,"N");for(let [g,h] of r.g)z.push(row([-1,0,0,...h,...Array(f.k).fill(0),-g]));for(let j=0;j<2;j++){let b=R(m)?r.B[j].map(()=>0):r.B[j],tau=r.tau[j]-(R(m)?r.B[j].reduce((s,v)=>s+Math.abs(v),0):0);
 for(let s of [-1,1])z.push(row([0,s*(j===0),s*(j===1),...r.A[j].map(v=>-s*v),...b.map(v=>-s*v),tau+s*r.c[j]]))}
 if(!U(m))for(let j=0;j<f.k;j++)z=eliminate(z,3+f.d);if(!X(m))for(let j=0;j<f.d;j++)z=eliminate(z,3);return uniq(z)}
function image(f,r,m){
 let tau=r.tau.map((t,j)=>t-(R(m)?r.B[j].reduce((s,v)=>s+Math.abs(v),0):0)),n=dim(f,m);
 if(tau.some(t=>t<0))return [row([...Array(n).fill(0),-1])];
 let localLaw=!U(m)&&!R(m),K;
 if(X(m))K=[[Q(0),...Array.from({length:f.d},()=>Q(0))]];
 else {let rows=[bound(f.d+1,0,G),row([-1,...Array(f.d).fill(0),0]),...f.carrier.map(z=>[0n,...z]),...r.g.map(([g,h])=>row([-1,...h,-g]))];K=verticesOf(rows,f.d+1)}
 let P=[];
 for(let x of K)for(let u of (localLaw?signs(f.k):[Array(f.k).fill(0)]))for(let e of signs(2)){
  let y=[0,1].map(j=>add(r.A[j].reduce((s,v,i)=>add(s,mul(Q(v),x[i+1])),Q(0)),Q(r.B[j].reduce((s,v,i)=>s+v*u[i],0)+tau[j]*e[j])));
  P.push([x[0],...y])
 }
 let z=[];
 if(X(m))for(let [g,h] of r.g)z.push(row([-1,0,0,...h,...Array(U(m)?f.k:0).fill(0),-g]));
 for(let [l,p,q,b] of hull3(P)){
 // In the shared-x case the dummy L=0 is only a device for computing the 2D law/error image.
 // Discard the dummy scale coefficient; substitute y=t-c-Ax-Bu.
 let coeff=[X(m)?0n:l,p,q];if(X(m))for(let i=0;i<f.d;i++)coeff.push(-p*BigInt(r.A[0][i])-q*BigInt(r.A[1][i]));
 if(U(m))for(let i=0;i<f.k;i++)coeff.push(-p*BigInt(r.B[0][i])-q*BigInt(r.B[1][i]));
 z.push([...coeff,b+p*BigInt(r.c[0])+q*BigInt(r.c[1])])
 }return uniq(z)
}
// Exact elimination; choose a small pair-product first, retaining designated coordinate if any.
function project(z,keep=-1){let ids=Array.from({length:z[0].length-1},(_,i)=>i);while(ids.some(i=>i!==keep)){let best=-1,cost=Infinity;for(let i=0;i<ids.length;i++)if(ids[i]!==keep){let p=0,n=0;for(let r of z){p+=r[i]>0n;n+=r[i]<0n}let c=p*n;if(c<cost){cost=c;best=i}}z=eliminate(z,best);ids.splice(best,1);if(z.some(r=>r.slice(0,-1).every(x=>!x)&&r.at(-1)<0n))return keep===-1?false:null;if(!z.length)return keep===-1?true:[Q(0),Q(G)]}
 if(keep===-1)return !z.some(r=>r[0]<0n);return interval(z)}
function plug(z,vals){return z.map(r=>{let D=vals.reduce((s,q)=>lcm(s,q[1]),1n);return [...r.slice(vals.length,-1).map(x=>x*D),r.at(-1)*D-vals.reduce((s,q,i)=>s+r[i]*q[0]*(D/q[1]),0n)]})}

// New work: fixed-scale arbitrary vector dimension, exact projection and native shared-target pair constraints.
const seq=n=>Array.from({length:n},(_,i)=>i),mid=x=>x.reduce((s,v)=>s+v,0),num=q=>q.map(String).join("/"),submask=(a,b)=>(a&b)===a;
let ST={assertions:0,fixtures:0,regimes:0,subsets:0,paired:0,image:0,fixed:0,conflicts:0,repair:0,sharp:0,sharpPairs:0,properWitnesses:0,anchored:0,rankReduced:0,order:0,fullWitnesses:0},results=[];
function check(x,m){ST.assertions++;if(!x)throw Error(m)}
const blank=n=>Array(n).fill(0),unit=(n,i)=>seq(n).map(j=>i===j?1:0);
function fi(name,m,d,k){let carrier=[];for(let j=0;j<d;j++)carrier.push(...box(d,j,1));return {name,m,d,k,carrier,rs:[],L:0,affineD:d}}
function regg(f,A,B,c,tau,g=[[0,blank(f.d)]],w=1){return {A,B,c,tau,g,w}}
function single(f,j,a,b,c,w=1){let A=seq(f.m).map(()=>blank(f.d)),B=seq(f.m).map(()=>blank(f.k)),C=blank(f.m),tau=seq(f.m).map(()=>16);A[j]=a;B[j]=b;C[j]=c;tau[j]=0;return regg(f,A,B,C,tau,[[0,blank(f.d)]],w)}
const D=(f,mode)=>f.m+(X(mode)?f.d:0)+(U(mode)?f.k:0);
function globals(f,mode){let n=D(f,mode),z=[];for(let j=0;j<f.m;j++)z.push(...box(n,j,T0));if(X(mode))for(let r of f.carrier)z.push([...blank(f.m).map(BigInt),...r.slice(0,-1),...blank(U(mode)?f.k:0).map(BigInt),r.at(-1)]);if(U(mode))for(let j=0;j<f.k;j++)z.push(...box(n,n-f.k+j,1));if(f.anchor)for(let j=0;j<f.m;j++){let a=unit(n,j);z.push(row([...a,f.anchor[j]]),row([...a.map(x=>-x),-f.anchor[j]]))}if(f.agg){let a=[...f.agg.a,...blank(n-f.m)];z.push(row([...a,f.agg.q]),row([...a.map(x=>-x),-f.agg.q]))}return z}
function local(f,r,mode){let n=f.m+f.d+f.k,z=globals(f,"N");for(let [g,h] of r.g)z.push(row([...blank(f.m),...h,...blank(f.k),f.L-g]));for(let j=0;j<f.m;j++){let tau=r.tau[j]-(R(mode)?mid(r.B[j].map(Math.abs)):0),B=R(mode)?blank(f.k):r.B[j];for(let s of [-1,1])z.push(row([...unit(f.m,j).map(v=>s*v),...r.A[j].map(v=>-s*v),...B.map(v=>-s*v),tau+s*r.c[j]]))}
 if(!U(mode))for(let j=0;j<f.k;j++)z=eliminate(z,f.m+f.d);if(!X(mode))for(let j=0;j<f.d;j++)z=eliminate(z,f.m);return uniq(z)}
// Independent pair constraints after eliminating shared target components algebraically.
// Global target box is the dummy interval [-T0,T0], or the externally pinned singleton.
// Native gauge and carrier rows retained. Shared affine mode N, or RN after robust reduction.
function paired(f,S,mode){let robust=mode==="RN",n=f.d+(robust?0:f.k),z=[];
 for(let r of f.carrier)z.push([...r.slice(0,-1),...blank(robust?0:f.k).map(BigInt),r.at(-1)]);
 if(!robust)for(let j=0;j<f.k;j++)z.push(...box(n,f.d+j,1));
 for(let r of S)for(let[g,h] of r.g)z.push(row([...h,...blank(robust?0:f.k),f.L-g]));
 for(let j=0;j<f.m;j++){
 let q=[{a:blank(n),c:f.anchor?f.anchor[j]:0,t:f.anchor?0:T0},...S.map(r=>({a:[...r.A[j],...(robust?[]:r.B[j])],c:r.c[j],t:r.tau[j]-(robust?mid(r.B[j].map(Math.abs)):0)}))];
 for(let l of q)for(let u of q)z.push(row([...l.a.map((v,i)=>v-u.a[i]),u.c-l.c+l.t+u.t]));}
 return project(uniq(z).length?uniq(z):[row([...blank(n),0])]);}
// Feasible witness construction using exact Fourier–Motzkin backward substitution.
// Targets and retained states are bounded by global rows; zero choice only when unconstrained.
function witness(rows,n){let layers=[],idx=seq(n),z=uniq(rows);
 while(idx.length){if(z.some(r=>r.slice(0,-1).every(v=>!v)&&r.at(-1)<0n))return null;
  let best=0,score=Infinity;for(let j=0;j<idx.length;j++){let p=0,k=0;for(let r of z){p+=r[j]>0n;k+=r[j]<0n}if(p*k<score){score=p*k;best=j}}
  layers.push({rows:z,ids:idx.slice(),j:best});z=eliminate(z,best);idx.splice(best,1);
 }if(z.some(r=>r.at(-1)<0n))return null;let W=Array(n);
 for(let t=layers.length-1;t>=0;t--){let {rows,ids,j}=layers[t],lo=null,hi=null;for(let r of rows){let a=r[j];if(!a)continue;let rest=ids.reduce((s,k,l)=>l===j?s:add(s,mul(Q(r[l]),W[k])),Q(0)),q=mul(sub(Q(r.at(-1)),rest),Q(1,a));if(a>0n){if(hi===null||cmp(q,hi)<0)hi=q}else if(lo===null||cmp(q,lo)>0)lo=q}if(lo&&hi&&cmp(lo,hi)>0)throw Error("back substitution");W[ids[j]]=lo??hi??Q(0);}
 check(rows.every(r=>cmp(r.slice(0,n).reduce((s,v,j)=>add(s,mul(Q(v),W[j])),Q(0)),Q(r[n]))<=0),"witness satisfies native rows");ST.fullWitnesses++;return W;
}

// Single hard aggregate equality a·t=q, exact endpoint elimination.
const M={subsets:0,endpointComparisons:0,pairOnlyGaps:0,endpointRows:0,overlapRows:0,sumStages:0,endpointCandidates:0,endpointPruned:0,fixedHidden:0,reconstructed:0,sharp:0,sharpProper:0,hardEmpty:0,conflicts:0,repair:0,fixtures:0,regimes:0,image:0,order:0};
function carrierRows(f,S,mode){let rob=mode==="RN",n=f.d+(rob?0:f.k),z=[];for(let r of f.carrier)z.push([...r.slice(0,-1),...blank(rob?0:f.k).map(BigInt),r.at(-1)]);if(!rob)for(let j=0;j<f.k;j++)z.push(...box(n,f.d+j,1));for(let r of S)for(let[g,h]of r.g)z.push(row([...h,...blank(rob?0:f.k),f.L-g]));return z}
function endpoints(f,S,mode){let rob=mode==="RN",n=f.d+(rob?0:f.k);return seq(f.m).map(j=>[{v:blank(n),l:-T0,u:T0,id:-1},...S.map((r,i)=>{let d=r.tau[j]-(rob?mid(r.B[j].map(Math.abs)):0);return {v:[...r.A[j],...(rob?[]:r.B[j])],l:r.c[j]-d,u:r.c[j]+d,id:i}})])}
function tighten(L,high){let D=new Map;for(let x of L){let k=x.v.join(","),old=D.get(k);if(!old||(high?x.c>old.c:x.c<old.c))D.set(k,x)}M.endpointPruned+=L.length-D.size;return [...D.values()]}
function affineSum(f,ep,n,lower){let sums=[{v:blank(n),c:0,ids:[]}];for(let j=0;j<f.m;j++){
 let a=f.agg.a[j];if(!a)continue;let list=ep[j].map(r=>({v:r.v.map(v=>a*v),c:a*(lower?(a>0?r.l:r.u):(a>0?r.u:r.l)),ids:r.id<0?[]:[r.id]}));
 list=tighten(list,lower);let terms=sums.flatMap(x=>list.map(y=>({v:x.v.map((v,i)=>v+y.v[i]),c:x.c+y.c,ids:[...new Set([...x.ids,...y.ids])]})));M.endpointCandidates+=terms.length;M.sumStages++;sums=tighten(terms,lower);
 }return sums}
function expanded(f,S,mode){let n=f.d+(mode==="RN"?0:f.k),z=carrierRows(f,S,mode),ep=endpoints(f,S,mode),over=[];
 for(let E of ep)for(let l of E)for(let u of E){over.push(row([...l.v.map((v,j)=>v-u.v[j]),u.u-l.l]));M.overlapRows++}
 let low=affineSum(f,ep,n,true),high=affineSum(f,ep,n,false),q=f.agg.q,ss=f.agg.a.filter(a=>a!==0).length;
 for(let v of [...low,...high])check(v.ids.length<=ss,"source arity");
 let A=[...low.map(x=>row([...x.v,q-x.c])),...high.map(x=>row([...x.v.map(v=>-v),x.c-q]))];M.endpointRows+=A.length;
 return {rows:uniq([...z,...over,...A]),carrier:z,ep,low,high}
}
function evalAff(v,h,c=0){return v.reduce((s,a,j)=>add(s,mul(Q(a),h[j])),Q(c))}
function holds(z,h){return z.every(r=>cmp(evalAff(r.slice(0,-1),h),Q(r.at(-1)))<=0)}
function direct(f,Z,h){
 if(!holds(Z.carrier,h))return null;let l=[],u=[];
 for(let ep of Z.ep){let L=ep.map(e=>evalAff(e.v,h,e.l)).reduce(max),U=ep.map(e=>evalAff(e.v,h,e.u)).reduce(min);if(cmp(L,U)>0)return null;l.push(L);u.push(U)}
 let t0=l.map((x,j)=>f.agg.a[j]>=0?x:u[j]),t1=u.map((x,j)=>f.agg.a[j]>=0?x:l[j]),lo=evalAff(f.agg.a,t0),hi=evalAff(f.agg.a,t1),q=Q(f.agg.q);
 if(cmp(lo,q)>0||cmp(q,hi)>0)return null;
 let delta=sub(hi,lo),lambda=cmp(lo,hi)===0?Q(0):mul(sub(q,lo),Q(delta[1],delta[0]));
 let t=t0.map((x,j)=>add(x,mul(lambda,sub(t1[j],x))));check(cmp(evalAff(f.agg.a,t),q)===0&&t.every((v,j)=>cmp(l[j],v)<=0&&cmp(v,u[j])<=0),"exact aggregate interpolated target");return {t,l,u,lo,hi}
}
function agRun(f,ms=modes,doImage=false){M.fixtures++;M.regimes+=f.rs.length;let N=1<<f.rs.length,sz=seq(N).map(s=>seq(f.rs.length).filter(i=>s>>i&1).length),wgt=seq(N).map(s=>f.rs.reduce((v,r,i)=>v+((s>>i&1)*r.w),0)),out={},support=f.agg.a.filter(a=>a!==0).length;
 for(let mode of ms){let n=D(f,mode),g=globals(f,mode),A=f.rs.map(r=>local(f,r,mode)),B=doImage?f.rs.map(r=>image(f,r,mode)):null,feasible=[],wit=[],expRows=[];
  for(let mask=0;mask<N;mask++){
   let S=f.rs.filter((_,i)=>mask>>i&1),z=uniq([...g,...A.flatMap((r,i)=>mask>>i&1?r:[])]),ok=project(z.length?z:[row([...blank(n),0])]);M.subsets++;feasible.push(ok);
   if(mode==="N"||mode==="RN"){
    let Z=expanded(f,S,mode),hn=f.d+(mode==="RN"?0:f.k);let test=project(Z.rows.length?Z.rows:[row([...blank(hn),0])]);check(ok===test,"aggregate expanded rows vs native "+f.name);M.endpointComparisons++;
    let po=paired(f,S,mode);check(!ok||po,"aggregate implies rectangular pair overlap");if(po&&!ok)M.pairOnlyGaps++;
    for(let h of [blank(hn).map(()=>Q(0)),blank(hn).map(()=>Q(-1)),blank(hn).map(()=>Q(1)),seq(hn).map(i=>Q(i%2?1:-1,2))]){let a=holds(Z.rows,h),b=direct(f,Z,h)!==null;check(a===b,"fixed hidden direct interval");M.fixedHidden++}
    if(mask===N-1||sz[mask]===f.rs.length-1){let h=witness(Z.rows,hn);check((h!==null)===ok,"expanded hidden witness");if(h){let v=direct(f,Z,h);check(v!==null&&holds(z,[...v.t,...h]),"lifted native witness");M.reconstructed++;wit.push({mask,h:h.map(num),t:v.t.map(num),aggregateRange:[num(v.lo),num(v.hi)]})}}
    if(full)expRows.push({mask,rows:Z.rows,low:Z.low,high:Z.high});
   }else if(mask===N-1||sz[mask]===f.rs.length-1){let a=witness(z,n);check((a!==null)===ok,"projected witness");if(a)wit.push({mask,point:a.map(num)})}
   if(B){let y=uniq([...g,...B.flatMap((r,i)=>mask>>i&1?plug(r.length?r:[row([...blank(n+1),0])],[Q(f.L)]):[])]);check(project(y.length?y:[row([...blank(n),0])])===ok,"joint image aggregate");M.image++}
  }
  let dim=(support?f.m-1:f.m)+(X(mode)?f.affineD:0)+(U(mode)?f.k:0),limit=dim+1;
  if(mode==="N"||mode==="RN"){let r=f.affineD+(mode==="N"?f.k:0);limit=Math.min(limit,Math.max(2,support)*(r+1))}
  const conflicts=seq(N).filter(s=>!feasible[s]&&seq(f.rs.length).every(i=>!(s>>i&1)||feasible[s^(1<<i)]));
  if(!feasible[0]){check(conflicts.length===1&&conflicts[0]===0,"hard aggregate carrier");M.hardEmpty++}
  for(let c of conflicts){check(sz[c]<=limit,"aggregate Helly width "+f.name);M.conflicts++}
  const repair=Math.min(...seq(N).filter(s=>feasible[N-1-s]).map(s=>wgt[s]));let best=Infinity;
  for(let s of seq(N)){let good=conflicts.every(c=>c&s);check(good===feasible[N-1-s],"retained conflict hitting");if(good)best=Math.min(best,wgt[s]);M.repair++}check(best===repair,"weighted repair");
  if(f.sharp&&f.sharp.mode===mode){check(conflicts.length===1&&conflicts[0]===N-1&&sz[N-1]===f.sharp.width,"sharp aggregate size "+f.name);check(wit.length===f.rs.length,"all proper deletion witnesses");M.sharp++;M.sharpProper+=wit.length}
  if(f.expected&&mode in f.expected)check(feasible[N-1]===f.expected[mode],"control "+f.name+mode);
  out[mode]={limit,feasible,conflicts,repair:Number.isFinite(repair)?repair:null,witnesses:wit,...(full?{expanded:expRows}:{})};
 }
 for(let s=0;s<N;s++)for(let [a,b]of [["P","T"],["P","U"],["T","N"],["U","N"],["P","R"],["R","RN"],["N","RN"]])if(out[a]&&out[b]){check(!out[b].feasible[s]||out[a].feasible[s],"quantifier inclusion");M.order++}
 results.push({name:f.name,m:f.m,d:f.d,k:f.k,affineD:f.affineD,agg:f.agg,L:f.L,carrier:f.carrier,regimes:f.rs,out});
}
function set(f,a,q){f.agg={a,q};return f}
function sharp(m,r,rob){let d=rob?r:Math.ceil(r/2),k=rob?1:r-d,f=set(fi((rob?"RN":"N")+" sharp "+m+" "+r,m,d,k),seq(m).map(()=>1),1);
 let g=m-1;for(let j=0;j<g;j++)f.rs.push(single(f,j,blank(d),blank(k),0,2+j));
 for(let i=0;i<r;i++){let A=blank(d),B=blank(k);if(i<d)A[i]=1;else B[i-d]=1;f.rs.push(single(f,g?i%g:0,A,B,g?0:1,3+i))}
 f.rs.push(single(f,m-1,seq(d).map(()=>1),seq(k).map(()=>rob?0:1),0,1));f.sharp={mode:rob?"RN":"N",width:m+r};return f}
for(let m=1;m<=4;m++)for(let r=0;r<=2;r++)agRun(sharp(m,r,false),["N"]);
agRun(sharp(5,1,false),["N"]);agRun(sharp(2,3,false),["N"]);
for(let m=1;m<=3;m++)for(let r=0;r<=2;r++)agRun(sharp(m,r,true),["RN"]);
let f=set(fi("aggregate joint native separation",2,1,1),[1,1],1);
f.rs.push(single(f,0,[0],[0],0,4),single(f,0,[1],[0],0,3),single(f,0,[0],[1],0,2),single(f,1,[1],[1],0,1));f.sharp={mode:"N",width:4};f.expected={P:true,T:true,U:true,N:false,R:false,RN:false};agRun(f,modes,true);
let q=set(fi("ordinary pair overlap but sum fails",2,0,0),[1,1],1);q.rs.push(single(q,0,[],[],0,2),single(q,1,[],[],0,1));q.sharp={mode:"N",width:2};agRun(q,["N","RN"]);
let sp=set(fi("sparse aggregate sharp pair-source width",5,1,0),[1,0,0,0,0],1);sp.rs.push(single(sp,1,[0],[],0),single(sp,1,[1],[],0),single(sp,2,[0],[],0),single(sp,2,[-1],[],1));sp.sharp={mode:"N",width:4};agRun(sp,["N"]);
let fractional=set(fi("signed aggregate fractional lift",2,0,0),[2,-1],1);fractional.rs.push(single(fractional,1,[],[],0));fractional.expected={N:true,RN:true};agRun(fractional,["N","RN"]);
let a=set(fi("signed aggregate with free coordinate",3,1,1),[2,-1,0],1);a.rs.push(single(a,0,[0],[0],0,3),single(a,1,[0],[0],0,2),single(a,2,[1],[1],1,1));agRun(a,["N","RN"]);
for(let [name,co,rhs]of [["zero aggregate tautology",[0,0],0],["zero aggregate contradiction",[0,0],1],["aggregate outside box",[1,-1],25],["aggregate corner",[1,1],24]]){let f=set(fi(name,2,1,1),co,rhs);f.rs.push(regg(f,[[1],[1]],[[0],[0]],[0,0],[1,1]));agRun(f,modes,true)}
let d=set(fi("reduced affine state carrier",2,2,1),[1,1],1);d.affineD=1;d.carrier.push(row([1,0,0]),row([-1,0,0]));d.rs.push(single(d,0,[0,0],[0],0),single(d,0,[0,1],[0],0),single(d,0,[0,0],[1],0),single(d,1,[0,1],[1],0));d.sharp={mode:"N",width:4};agRun(d,["N","RN"],true);
seed=6892026;for(let i=0;i<8;i++){let m=2+(i%2),f=set(fi("seeded "+i,m,1,1),seq(m).map(()=>rnd(5)-2),rnd(5)-2);f.L=i%3;
 for(let j=0;j<3;j++)f.rs.push(regg(f,seq(m).map(()=>seq(f.d).map(()=>rnd(3)-1)),seq(m).map(()=>seq(f.k).map(()=>rnd(3)-1)),seq(m).map(()=>rnd(3)-1),seq(m).map(()=>rnd(3)),[[rnd(3),seq(f.d).map(()=>rnd(3)-1)]],1+rnd(4)));agRun(f,m===2?modes:["N","RN"],m===2)}
const compact={run:689,source:{run:686,assertions:10978,compactBytes:12594},summary:{assertions:ST.assertions+checks,central:ST.assertions,supportRows:checks,backWitness:ST.fullWitnesses,...M},image:{localSystems,localVertices,hullCalls,hullPoints,facetTrials,hullRows,elims},controls:results.map(r=>({name:r.name,agg:r.agg,modes:Object.fromEntries(Object.entries(r.out).map(([m,v])=>[m,{limit:v.limit,conflicts:v.conflicts,repair:v.repair,full:v.feasible.at(-1)}]))}))};
console.log(JSON.stringify(full?{...compact,records:results}:compact,(_,v)=>typeof v==="bigint"?v.toString():v));
