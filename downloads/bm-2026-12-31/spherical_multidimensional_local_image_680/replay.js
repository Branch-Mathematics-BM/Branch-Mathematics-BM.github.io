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

let polySystems=0,polyVertices=0,supportRows=0,subsets=0,fixedChecks=0,orderChecks=0,hellyChecks=0,repairChecks=0,budgetChecks=0,nativeChecks=0,levels=0,midpoints=0,strict=0,permanent=0;
const G=8,T0=16;
const sub=(a,b)=>add(a,Q(-b[0],b[1])),neg=a=>Q(-a[0],a[1]);
const lcm=(a,b)=>a/gcd(a,b)*b;
const integer=r=>{let D=r.reduce((s,q)=>lcm(s,q[1]),1n);return norm(r.map(q=>q[0]*(D/q[1])))};
const R=(a,b,c=0,g=0,h=a.map(()=>0),tau=0,w=1,extra=[])=>({a,b,c,tau,w,gauges:[[g,h],...extra]});
const fixtures=[];
function F(name,d,k,rs,tri=false){let X=[];for(let j=0;j<d;j++)X.push(...box(d,j,1));if(tri)X.push(row([1,1,0]));fixtures.push({name,d,k,X,rs})}
F("coupled two-state gauge",2,1,[R([1,1],[0],0,0,[0,0],0,5,[[1,[1,0]],[1,[0,1]]]),R([0,0],[0],0,0,[0,0],0,2)]);
F("two-state law scale",2,1,[R([1,1],[1],1,1,[1,0],0,5,[[1,[0,1]]]),R([1,1],[-1],1,1,[1,0],0,4,[[1,[0,1]]]),R([0,0],[0],0,0,[0,0],0,2)]);
F("native Helly five state2",2,1,[R([0,0],[0],0,0,[0,0],0,5),R([1,0],[0],0,0,[0,0],0,4),R([0,1],[0],0,0,[0,0],0,3),R([0,0],[1],0,0,[0,0],0,2),R([1,1],[1],1,0,[0,0],0,1)]);
F("T Helly four",2,1,[R([0,0],[0]),R([1,0],[0]),R([0,1],[0]),R([1,1],[0],1)]);
F("triangle coupled carrier",2,1,[R([1,1],[0],0,0,[0,0],0,5),R([0,0],[0],1,0,[0,0],0,2)],true);
F("opposed multidimensional gauges",2,1,[R([0,0],[0],0,2,[1,1],0,5),R([0,0],[0],0,2,[-1,-1],0,3)]);
F("native Helly five law2",1,2,[R([0],[0,0],0,0,[0],0,5),R([1],[0,0],0,0,[0],0,4),R([0],[1,0],0,0,[0],0,3),R([0],[0,1],0,0,[0],0,2),R([1],[1,1],1,0,[0],0,1)]);
F("U Helly four",1,2,[R([0],[0,0]),R([0],[1,0]),R([0],[0,1]),R([0],[1,1],1)]);
F("law box norm and scale",1,2,[R([1],[2,-1],0,1,[1],3,5),R([0],[0,0],0,0,[0],0,2)]);
F("law vector opposing",1,2,[R([1],[1,1],0,1,[1],0,5),R([1],[-1,-1],0,1,[1],0,4),R([0],[0,0],0,0,[0],0,2)]);
F("degenerate image",2,1,[R([0,0],[1],0,2,[0,0],1,5),R([0,0],[0],0,0,[0,0],0,2)]);
for(let f=0;f<10;f++){let d=f%2?1:2,k=3-d,rs=Array.from({length:2+rnd(2)},()=>{let a=Array.from({length:d},()=>rnd(5)-2),b=Array.from({length:k},()=>rnd(5)-2),h=Array.from({length:d},()=>rnd(3)-1);return R(a,b,rnd(5)-2,rnd(4),h,rnd(4),1+rnd(5),rnd(2)?[[rnd(4),h.map(x=>-x)]]:[])});F("seeded "+f,d,k,rs,d===2&&f%4===0)}
// Rows use coordinates (L,t,x,u), followed by bound.
function xrows(f,r){let d=f.d;return uniq([...box(d+1,0,G).filter(z=>z[0]>0n),row([-1,...Array(d).fill(0),0]),...f.X.map(z=>[0n,...z]),...r.gauges.map(([g,h])=>row([-1,...h,-g]))])}
function points(f,r,delta){let rows=xrows(f,r),d=f.d+1,P=new Map;for(let ids of comb(rows.length,d)){polySystems++;let M=ids.map(i=>rows[i].slice(0,d)),D=det(M);if(!D)continue;let b=ids.map(i=>rows[i][d]),v=Array.from({length:d},(_,j)=>det(M.map((z,i)=>z.map((x,l)=>l===j?b[i]:x))));if(D<0n){D=-D;v=v.map(x=>-x)}if(!rows.every(z=>z.slice(0,d).reduce((s,a,j)=>s+a*v[j],0n)<=z[d]*D))continue;polyVertices++;let L=Q(v[0],D),s=Q(r.a.reduce((z,a,j)=>z+BigInt(a)*v[j+1],0n),D);for(let sign of [-1,1]){let p=[L,add(s,Q(sign*delta))];P.set(p.flat().join(","),p)}}return [...P.values()]}
function supports(P){if(!P.length)return [row([0,0,-1])];let rows=[],dirs=[[Q(1),Q(0)],[Q(-1),Q(0)],[Q(0),Q(1)],[Q(0),Q(-1)]],sc=(a,p)=>add(mul(a[0],p[0]),mul(a[1],p[1]));for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let z=[sub(P[j][1],P[i][1]),sub(P[i][0],P[j][0])];dirs.push(z,z.map(neg))}
 for(let a of dirs){if(a.every(v=>v[0]===0n))continue;let vs=P.map(p=>sc(a,p)),h=vs.reduce(max);if(a[0][0]&&a[1][0]&&vs.filter(v=>cmp(v,h)===0).length<2)continue;rows.push(integer([...a,h]))}let u=uniq(rows);supportRows+=u.length;return u}
const keepsX=m=>["T","N","RN"].includes(m),keepsU=m=>["U","N"].includes(m),rob=m=>["R","RN"].includes(m);
function dim(f,m){return 2+(keepsX(m)?f.d:0)+(keepsU(m)?f.k:0)}
function global(f,m){let n=dim(f,m),z=[...box(n,1,T0),bound(n,0,G),row([-1,...Array(n-1).fill(0),0])];if(keepsX(m))for(let x of f.X)z.push([0n,0n,...x.slice(0,-1),...Array(keepsU(m)?f.k:0).fill(0n),x.at(-1)]);if(keepsU(m))for(let j=0;j<f.k;j++)z.push(...box(n,n-f.k+j,1));return z}
function primitive(f,r,m){let n=2+f.d+f.k,z=[...global(f,"N")],b=rob(m)?r.b.map(()=>0):r.b,tau=r.tau-(rob(m)?r.b.reduce((s,x)=>s+Math.abs(x),0):0);
 for(let [g,h] of r.gauges)z.push(row([-1,0,...h,...Array(f.k).fill(0),-g]));
 z.push(row([0,1,...r.a.map(x=>-x),...b.map(x=>-x),r.c+tau]),row([0,-1,...r.a,...b,-r.c+tau]));return uniq(z)}
function fmLocal(f,r,m){let z=primitive(f,r,m);if(!keepsU(m))for(let j=0;j<f.k;j++)z=eliminate(z,2+f.d);if(!keepsX(m))for(let j=0;j<f.d;j++)z=eliminate(z,2);return z}
function imageLocal(f,r,m){let n=dim(f,m),u=keepsU(m)?r.b:[],mass=r.b.reduce((s,x)=>s+Math.abs(x),0),delta=r.tau+(rob(m)?-mass:keepsU(m)?0:mass);if(delta<0)return [row([...Array(n).fill(0),-1])];
 if(keepsX(m)){let z=r.gauges.map(([g,h])=>row([-1,0,...h,...Array(u.length).fill(0),-g]));return [...z,row([0,1,...r.a.map(x=>-x),...u.map(x=>-x),r.c+delta]),row([0,-1,...r.a,...u,-r.c+delta])]}
 let P=points(f,r,delta);return supports(P).map(([a,b,c])=>[a,b,...u.map(x=>-b*BigInt(x)),c+b*BigInt(r.c)])}
function projectIndex(z,n,k,reverse=false){let order=Array.from({length:n},(_,i)=>i).filter(i=>i!==k);if(!reverse)order.reverse();let current=Array.from({length:n},(_,i)=>i);for(let j of order){let l=current.indexOf(j);z=eliminate(z,l);current.splice(l,1)}return interval(z)}
function fixed(z,L){return z.map(r=>[...r.slice(1,-1).map(x=>x*L[1]),r.at(-1)*L[1]-r[0]*L[0]])}
function scaleLE(a,b){return b===null||a!==null&&cmp(a,b)<=0}
let replays=[];
for(let f of fixtures){let N=1<<f.rs.length,W=f.rs.reduce((s,r)=>s+r.w,0),weight=Array.from({length:N},(_,m)=>f.rs.reduce((s,r,i)=>s+((m>>i)&1)*r.w,0)),tables={},raw={},allLevels=new Map([["0,1",Q(0)],["8,1",Q(G)]]);
 for(let m of modes){let n=dim(f,m),A=f.rs.map(r=>fmLocal(f,r,m)),B=f.rs.map(r=>imageLocal(f,r,m)),sc=[],cache=[];for(let mask=0;mask<N;mask++){subsets++;let ra=uniq([...global(f,m),...A.flatMap((r,i)=>mask>>i&1?r:[])]),rb=uniq([...global(f,m),...B.flatMap((r,i)=>mask>>i&1?r:[])]),aa=projectIndex(ra,n,0),bb=projectIndex(rb,n,0,true);ck(eq(aa,bb),"scale "+f.name+" "+m+" "+mask);let l=aa?.[0]??null;if(l)allLevels.set(l.join(","),l);sc.push(l);cache.push([ra,rb]);if(m==="N"&&mask===N-1&&f.rs.length<=3&&f.name.indexOf("seeded")<0){let v=vertexRange(ra,n,0);ck(eq(v?.range??null,aa),"direct vertices");nativeChecks++}}
 tables[m]=sc;raw[m]={cache,localA:A,localB:B};}
 for(let mask=0;mask<N;mask++)for(let [a,b] of [["P","T"],["P","U"],["T","N"],["U","N"],["P","R"],["R","RN"],["N","RN"]]){let x=tables[a][mask],y=tables[b][mask];ck(scaleLE(x,y),"order");orderChecks++;if(x!==null&&y===null)permanent++;else if(x&&y&&cmp(x,y)<0)strict++}
 let keyLevels=[...allLevels.values()].sort(cmp),testLevels=[...keyLevels];levels+=keyLevels.length;for(let i=1;i<keyLevels.length;i++){testLevels.push(mul(add(keyLevels[i-1],keyLevels[i]),Q(1,2)));midpoints++}testLevels.sort(cmp);
 let output={name:f.name,d:f.d,k:f.k,X:f.X,rs:f.rs,scaleAll:Object.fromEntries(modes.map(m=>[m,tables[m].at(-1)])),frontier:{},criticalLevels:keyLevels,raw:{}};
 for(let m of modes){let n=dim(f,m),bounds=n;let budget=Array.from({length:W+1},(_,h)=>tables[m].filter((l,s)=>l&&W-weight[s]<=h).reduce((a,b)=>a===null?b:min(a,b),null));output.frontier[m]=budget;let levelRecords=[];
 for(let L of testLevels){let good=[],intervals=[];for(let mask=0;mask<N;mask++){let [a,b]=raw[m].cache[mask],aa=projectIndex(fixed(a,L),n-1,0),bb=projectIndex(fixed(b,L),n-1,0,true);ck(eq(aa,bb),"fixed range "+f.name+" "+m+" "+mask+" "+L);fixedChecks++;ck((aa!==null)===(tables[m][mask]!==null&&cmp(tables[m][mask],L)<=0),"fixed admission");good.push(aa!==null);intervals.push(aa)}
 let conflicts=good.map((g,i)=>!g&&Array.from({length:f.rs.length},(_,j)=>j).every(j=>!(i>>j&1)||good[i^(1<<j)])?i:-1).filter(i=>i>=0);for(let c of conflicts){ck(c.toString(2).replace(/0/g,"").length<=bounds,"Helly");hellyChecks++}
 let del=W-Math.max(...weight.filter((_,i)=>good[i]));for(let mask=0;mask<N;mask++){ck(good[mask]===!conflicts.some(c=>(c&mask)===c),"conflict repair");repairChecks++}for(let h=0;h<=W;h++){ck((del<=h)===(budget[h]!==null&&cmp(budget[h],L)<=0),"budget");budgetChecks++}
 levelRecords.push({L,intervals,conflicts,del})}
 output.raw[m]={scales:tables[m],projections:raw[m].localB,levels:levelRecords};}
 // explicit controls
 let a=output.scaleAll;function val(m,v){ck(v===null?a[m]===null:a[m]!==null&&cmp(a[m],v)===0,f.name+" control "+m)}
 if(f.name==="coupled two-state gauge")for(let m of modes)val(m,Q(1));
 if(f.name==="two-state law scale"){val("P",Q(0));val("T",Q(0));val("U",Q(1,2));val("N",Q(1,2));val("R",null);val("RN",null)}
 if(f.name.startsWith("native Helly five")){val("N",null);for(let mask=0;mask<N-1;mask++)ck(tables.N[mask]!==null,"sharp native");}
 if(f.name==="T Helly four"||f.name==="U Helly four"){let m=f.name[0];val(m,null);for(let mask=0;mask<N-1;mask++)ck(tables[m][mask]!==null,"sharp "+m)}
 if(f.name==="triangle coupled carrier")for(let m of modes)val(m,null);
 if(f.name==="opposed multidimensional gauges"){for(let m of ["P","U","R"])val(m,Q(0));for(let m of ["T","N","RN"])val(m,Q(2))}
 if(f.name==="law box norm and scale"){for(let m of ["P","T","U","N"])val(m,Q(0));for(let m of ["R","RN"])val(m,Q(1))}
 if(f.name==="law vector opposing"){for(let m of ["P","T"])val(m,Q(0));for(let m of ["U","N"])val(m,Q(1));for(let m of ["R","RN"])val(m,null)}
 replays.push(output)}
console.log(JSON.stringify({summary:{run:680,checks,fixtures:fixtures.length,regimes:fixtures.reduce((s,f)=>s+f.rs.length,0),polySystems,polyVertices,supportRows,systems,vertices,elims,subsets,levels,midpoints,fixedChecks,orderChecks,hellyChecks,repairChecks,budgetChecks,nativeChecks,strict,permanent},records:replays.map(({raw,...r})=>full?{...r,raw}:r)},(_,v)=>typeof v==="bigint"?String(v):v));

