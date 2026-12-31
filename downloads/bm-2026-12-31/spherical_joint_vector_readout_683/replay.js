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
const fixtures=[];
function fixture(name,d,k,rs,cut=false){let carrier=[];for(let i=0;i<d;i++)carrier.push(...box(d,i,1));if(cut)carrier.push(row([1,1,0]));fixtures.push({name,d,k,rs,carrier})}
const reg=(A,B,c=[0,0],tau=[0,0],g=[[0,A[0].map(()=>0)]],w=1)=>({A,B,c,tau,g,w});
const anchor=(d,k,c=[0,0],w=2)=>reg(Array.from({length:2},()=>Array(d).fill(0)),Array.from({length:2},()=>Array(k).fill(0)),c,[0,0],[[0,Array(d).fill(0)]],w);
fixture("opposite local components",1,1,[reg([[0],[0]],[[1],[-1]],[0,0],[0,0],[[0,[0]]],3),anchor(1,1,[1,1],2)]);
fixture("opposite shared state gauges",1,1,[reg([[1],[1]],[[1],[1]],[0,0],[0,0],[[1,[1]]],5),reg([[1],[1]],[[1],[1]],[0,0],[0,0],[[1,[-1]]],3),anchor(1,1)]);
fixture("two-dimensional coupled carrier",2,1,[reg([[1,0],[0,1]],[[0],[0]],[0,0],[0,0],[[0,[0,0]]],4),anchor(2,1,[1,1])],true);
fixture("fractional opposite law",2,1,[reg([[1,1],[1,1]],[[1],[1]],[1,1],[0,0],[[1,[1,0]],[1,[0,1]]],5),reg([[1,1],[1,1]],[[-1],[-1]],[1,1],[0,0],[[1,[1,0]],[1,[0,1]]],4),anchor(2,1)]);
fixture("robust tolerance rows",1,2,[reg([[1],[1]],[[2,-1],[1,0]],[0,0],[3,1],[[1,[1]]],4),anchor(1,2)]);
fixture("robust negative second row",1,2,[reg([[1],[1]],[[2,-1],[1,0]],[0,0],[3,0],[[1,[1]]],4),anchor(1,2)]);
fixture("full vector zonotope",1,2,[reg([[1],[-1]],[[1,1],[1,-1]],[0,0],[0,0],[[1,[1]]],5),anchor(1,2,[2,2])]);
fixture("point and segment",1,1,[anchor(1,1),reg([[0],[0]],[[0],[0]],[0,0],[1,0],[[5,[0]]],3)]);
seed=6832026;
for(let i=0;i<8;i++){let d=i%3===0?2:1,k=i%3===1?2:1;let r=reg(Array.from({length:2},()=>Array.from({length:d},()=>rnd(3)-1)),Array.from({length:2},()=>Array.from({length:k},()=>rnd(3)-1)),[rnd(3)-1,rnd(3)-1],[rnd(2),rnd(2)],[[1,Array.from({length:d},()=>rnd(3)-1)]],3);fixture("seeded "+i,d,k,[r,anchor(d,k,[rnd(3)-1,rnd(3)-1])],d===2&&i%2===0)}
let records=[];
for(let f of fixtures){
 let W=f.rs.reduce((s,r)=>s+r.w,0),N=1<<f.rs.length,weights=Array.from({length:N},(_,m)=>f.rs.reduce((s,r,i)=>s+(m>>i&1)*r.w,0)),raw={},scales={},allLevels=new Map([["0,1",Q(0)],["5,1",Q(5)],["1,2",Q(1,2)],["1,1",Q(1)]]);
 for(let m of modes){let A=f.rs.map(r=>native(f,r,m)),B=f.rs.map(r=>image(f,r,m)),sets=[],vs=[];for(let mask=0;mask<N;mask++){
 let a=uniq([...glob(f,m),...A.flatMap((v,i)=>mask>>i&1?v:[])]),b=uniq([...glob(f,m),...B.flatMap((v,i)=>mask>>i&1?v:[])]),aa=project(a,0),bb=project(b,0);
 ck(eq(aa,bb),"min range "+f.name+" "+m+" "+mask);subsetChecks++;let val=aa?aa[0]:null;vs.push(val);if(val)allLevels.set(val.join(","),val);sets.push({a,b,range:aa})
 }scales[m]=vs;raw[m]={A,B,sets}}
 // Quantifier nesting, all subsets.
 const le=(a,b)=>b===null||a!==null&&cmp(a,b)<=0;
 for(let s=0;s<N;s++)for(let [a,b] of [["P","T"],["P","U"],["T","N"],["U","N"],["P","R"],["T","RN"],["R","RN"],["N","RN"]]){
 let x=scales[a][s],y=scales[b][s];ck(le(x,y),"order");orderChecks++;if(x&&y&&cmp(x,y)<0)strict++;if(x&&y===null)impossible++
 }
 let levels=[...allLevels.values()].sort(cmp),mid=levels.slice(1).map((v,i)=>mul(add(v,levels[i]),Q(1,2))),tests=[...levels,...mid],fixedOut=[];
 for(let L of tests){
 let rowOut={L,modes:{}};
 for(let m of modes){
  let A=[],B=[],maxW=0;
  for(let s=0;s<N;s++){let v=raw[m].sets[s],a=project(plug(v.a,[L])),b=project(plug(v.b,[L]));ck(a===b,"fixed L");fixedChecks++;ck(a===(scales[m][s]!==null&&cmp(scales[m][s],L)<=0),"scale threshold");if(a)maxW=Math.max(maxW,weights[s]);A.push(a);B.push(b)}
  // Sample joint target values rather than comparing marginal target intervals.
  let points=[];
  for(let t of [[0,0],[1,1],[1,-1],[-1,1],[-1,-1],[2,2]]){let v=raw[m].sets[N-1],a=project(plug(v.a,[L,Q(t[0]),Q(t[1])])),b=project(plug(v.b,[L,Q(t[0]),Q(t[1])]));ck(a===b,"fixed target "+f.name+" "+m);fixedChecks++;points.push(a)}
  // Minimal conflicts hit by a deletion mask; independent check of weighted repair.
  let conflicts=[];for(let s=1;s<N;s++)if(!A[s]&&Array.from({length:f.rs.length},(_,i)=>i).every(i=>!(s>>i&1)||A[s^(1<<i)]))conflicts.push(s);
  let best=W;for(let del=0;del<N;del++){let ok=conflicts.every(s=>s&del);ck(ok===A[N-1-del],"conflict hit");repairChecks++;if(ok)best=Math.min(best,weights[del])}
  ck(best===W-maxW,"weighted repair");
  for(let h=0;h<=W;h++){let v=null;for(let s=0;s<N;s++)if(W-weights[s]<=h&&scales[m][s]!==null&&(v===null||cmp(scales[m][s],v)<0))v=scales[m][s];ck((best<=h)===(v!==null&&cmp(v,L)<=0),"budget dual");budgetChecks++}
  rowOut.modes[m]={feasible:A,points,conflicts,repair:best}
 }fixedOut.push(rowOut)}
 const want=(m,v)=>ck(v===null?scales[m][N-1]===null:scales[m][N-1]!==null&&cmp(scales[m][N-1],Q(...v))===0,"control "+f.name+" "+m);
 if(f.name==="opposite local components"||f.name==="two-dimensional coupled carrier")for(let m of modes)want(m,null);
 if(f.name==="fractional opposite law"){want("P",[0]);want("T",[0]);want("U",[1,2]);want("N",[1,2]);want("R",null);want("RN",null)}
 if(f.name==="opposite shared state gauges"){want("P",[0]);want("U",[1]);want("T",[1]);want("N",[1])}
 if(f.name==="robust tolerance rows"){want("P",[0]);want("R",[1]);want("RN",[1])}
 if(f.name==="robust negative second row"){want("R",null);want("RN",null)}
 records.push({name:f.name,d:f.d,k:f.k,regimes:f.rs,carrier:f.carrier,scales,levels:tests,fixed:fixedOut,localRows:Object.fromEntries(modes.map(m=>[m,{native:raw[m].A,image:raw[m].B}]))})
}
const stats={checks,localSystems,localVertices,hullCalls,hullPoints,facetTrials,hullRows,rankCounts,subsetChecks,fixedChecks,orderChecks,repairChecks,budgetChecks,strict,impossible,elims,fixtures:fixtures.length,regimes:fixtures.reduce((s,f)=>s+f.rs.length,0)};
let compact={run:683,stats,fixtures:records.map(r=>({name:r.name,scales:r.scales,levels:r.levels.length}))};
console.log(JSON.stringify(full?{...compact,records}:compact,(_,v)=>typeof v==="bigint"?v.toString():v));

