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
function uniq(rows){let m=new Map;for(let r of rows){r=norm(r);if(r.slice(0,-1).every(x=>x===0n)&&r.at(-1)>=0n)continue;m.set(r.join(","),r)}return [...m.values()]}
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
function globals(f,mode){let n=D(f,mode),z=[];for(let j=0;j<f.m;j++)z.push(...box(n,j,T0));if(X(mode))for(let r of f.carrier)z.push([...blank(f.m).map(BigInt),...r.slice(0,-1),...blank(U(mode)?f.k:0).map(BigInt),r.at(-1)]);if(U(mode))for(let j=0;j<f.k;j++)z.push(...box(n,n-f.k+j,1));if(f.anchor)for(let j=0;j<f.m;j++){let a=unit(n,j);z.push(row([...a,f.anchor[j]]),row([...a.map(x=>-x),-f.anchor[j]]))}return z}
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
function run(f,ms=modes,doImage=f.m===2){ST.fixtures++;ST.regimes+=f.rs.length;let N=1<<f.rs.length,sizes=seq(N).map(s=>seq(f.rs.length).filter(i=>s>>i&1).length),w=seq(N).map(s=>f.rs.reduce((v,r,i)=>v+((s>>i&1)*r.w),0)),out={};
 for(let mode of ms){let A=f.rs.map(r=>local(f,r,mode)),B=doImage?f.rs.map(r=>image(f,r,mode)):null,Gg=globals(f,mode),n=D(f,mode),feasible=[],witnesses=[];
  for(let mask=0;mask<N;mask++){let S=f.rs.filter((r,i)=>mask>>i&1),Z=uniq([...Gg,...A.flatMap((r,i)=>mask>>i&1?r:[])]),ok=project(Z.length?Z:[row([...blank(n),0])]);feasible.push(ok);ST.subsets++;if(f.anchor)ST.fixed++;
   if(mode==="N"||mode==="RN"){let v=paired(f,S,mode);check(v===ok,"pair target elimination "+f.name);ST.paired++}
   if(B){let Z2=uniq([...Gg,...B.flatMap((r,i)=>mask>>i&1?plug(r.length?r:[row([...blank(n+1),0])],[Q(f.L)]):[])]);check(project(Z2.length?Z2:[row([...blank(n),0])])===ok,"joint image "+f.name+" "+mode);ST.image++}
   if(mask===N-1||sizes[mask]===f.rs.length-1){let q=witness(Z,n);check((q!==null)===ok,"back substitution");if(q)witnesses.push({mask,point:q.map(num)})}
  }
  let conflicts=seq(N).filter(s=>!feasible[s]&&seq(f.rs.length).every(i=>!(s>>i&1)||feasible[s^(1<<i)])),dim=(f.anchor?0:f.m)+(X(mode)?f.affineD:0)+(U(mode)?f.k:0),limit=dim+1,r=f.affineD+(mode==="N"?f.k:0);
  if(mode==="N"||mode==="RN")limit=Math.min(limit,2*(r+1));
  for(let s of conflicts){check(sizes[s]<=limit,"Helly regime bound "+f.name+" "+mode);ST.conflicts++}
  let repair=Math.min(...seq(N).filter(s=>feasible[N-1-s]).map(s=>w[s])),hitBest=Infinity;for(let del of seq(N)){let hit=conflicts.every(c=>c&del);check(hit===feasible[N-1-del],"weighted hit equivalence");ST.repair++;if(hit)hitBest=Math.min(hitBest,w[del])}check(repair===hitBest,"repair cost");
  if(f.sharp&&f.sharp.mode===mode){check(conflicts.length===1&&conflicts[0]===N-1&&sizes[N-1]===f.sharp.width,"sharp minimal conflict "+f.name);check(witnesses.length===f.rs.length,"all proper deletion witnesses");ST.sharp++;ST.properWitnesses+=witnesses.length;if(mode==="N"||mode==="RN")ST.sharpPairs++;if(f.anchor)ST.anchored++;if(f.affineD<f.d)ST.rankReduced++}
  if(f.expected&&mode in f.expected)check(feasible[N-1]===f.expected[mode],"control mode "+f.name);
  out[mode]={limit,feasible,conflicts,repair,witnesses};
 }
 for(let s=0;s<N;s++)for(let[a,b]of [["P","T"],["P","U"],["T","N"],["U","N"],["P","R"],["R","RN"],["N","RN"]])if(out[a]&&out[b]){check(!out[b].feasible[s]||out[a].feasible[s],"quantifier inclusion");ST.order++}
 results.push({name:f.name,m:f.m,d:f.d,k:f.k,affineD:f.affineD,anchor:f.anchor??null,L:f.L,carrier:f.carrier,regimes:f.rs,out});
}
// Explicit controls for all six modes, m=2.
for(let mode of ["P","R","T","U","RN"]){let f=fi("sharp "+mode,2,1,1),a=blank(1),b=blank(1);f.rs.push(single(f,0,a,b,0,5),single(f,1,a,b,0,4));
 if(mode==="P"||mode==="R")f.rs.push(regg(f,[[1],[1]],[[0],[0]],[0,1],[0,0],[[0,[0]]],2));
 else {let A=mode==="U"?[0]:[1],B=mode==="U"?[1]:[0];f.rs.push(single(f,0,A,B,0,3),single(f,1,A,B,1,2))}
 f.sharp={mode,width:f.rs.length};run(f)}
let joint=fi("five-regime native shared vector separation",2,1,1);
joint.rs.push(single(joint,0,[0],[0],0,5),single(joint,1,[0],[0],0,4),single(joint,0,[1],[0],0,3),single(joint,0,[0],[1],0,2),single(joint,1,[1],[1],1,1));
joint.sharp={mode:"N",width:5};joint.expected={P:true,T:true,U:true,N:false,R:false,RN:false};run(joint);
// Sharp native general count min(m+r+1,2(r+1)), r=d+k; no carrier degeneracy.
for(let m=1;m<=5;m++)for(let r=0;r<=3;r++){let d=Math.ceil(r/2),k=r-d,f=fi("native sharp m="+m+" r="+r,m,d,k),g=Math.min(m,r+1);
 for(let j=0;j<g;j++)f.rs.push(single(f,j,blank(d),blank(k),0,1+j));
 for(let i=0;i<r;i++){let a=blank(d),b=blank(k);if(i<d)a[i]=1;else b[i-d]=1;f.rs.push(single(f,i%g,a,b,0,3+i))}
 f.rs.push(single(f,r%g,seq(d).map(()=>-1),seq(k).map(()=>-1),1,2));
 f.sharp={mode:"N",width:g+r+1};run(f,["N"],false);
 // Fixed target: r independent hidden-zero equations and closing sum equal one.
 let q=fi("anchored m="+m+" r="+r,m,d,k);q.anchor=blank(m);
 for(let i=0;i<r;i++){let a=blank(d),b=blank(k);if(i<d)a[i]=1;else b[i-d]=1;q.rs.push(single(q,i%m,a,b,0,1+i))}
 q.rs.push(single(q,r%m,seq(d).map(()=>-1),seq(k).map(()=>-1),1,2));q.sharp={mode:"N",width:r+1};run(q,["N"],false);
}
// RN sharp reduced dimension with no uncertain amplitude, shared-state only.
for(let m=1;m<=4;m++)for(let d=0;d<=2;d++){let f=fi("robust native m="+m+" d="+d,m,d,1),g=Math.min(m,d+1);
 for(let j=0;j<g;j++)f.rs.push(single(f,j,blank(d),[0],0,2+j));
 for(let i=0;i<d;i++)f.rs.push(single(f,i%g,unit(d,i),[0],0,3+i));
 f.rs.push(single(f,d%g,seq(d).map(()=>-1),[0],1,1));f.sharp={mode:"RN",width:g+d+1};run(f,["RN"],false)}
let f=fi("affine carrier reduced and anchored",2,2,1);f.anchor=[0,0];f.carrier.push(row([1,0,0]),row([-1,0,0]));f.affineD=1;
f.rs.push(single(f,0,[0,1],[0],0,3),single(f,1,[0,0],[1],0,2),single(f,0,[0,-1],[-1],1,1));f.sharp={mode:"N",width:3};run(f,["N","P","T","U","RN"],true);
seed=6862026;for(let i=0;i<12;i++){let f=fi("seeded "+i,2,1+i%2,1+(i>>1)%2);f.L=i%3;
 for(let j=0;j<3;j++)f.rs.push(regg(f,seq(2).map(()=>seq(f.d).map(()=>rnd(3)-1)),seq(2).map(()=>seq(f.k).map(()=>rnd(3)-1)),seq(2).map(()=>rnd(3)-1),seq(2).map(()=>rnd(3)),[[rnd(3),seq(f.d).map(()=>rnd(3)-1)]],1+rnd(4)));
 run(f);
}
const compact={run:686,source:{run:683,assertions:21342,compactBytes:5670},summary:ST,sourceImage:{checks,localSystems,localVertices,hullCalls,hullPoints,facetTrials,hullRows,elims},controls:results.map(r=>({name:r.name,widths:Object.fromEntries(Object.entries(r.out).map(([m,v])=>[m,{limit:v.limit,conflicts:v.conflicts,repair:v.repair,full:v.feasible.at(-1)}]))}))};
console.log(JSON.stringify(full?{...compact,records:results}:compact,(_,v)=>typeof v==="bigint"?v.toString():v));
