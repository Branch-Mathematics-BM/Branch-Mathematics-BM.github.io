"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,vertices=0,elims=0,seed=6742026;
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
// regime r: center c+a*x, uncertainty b*u, gauge max(0,g+h*x), tolerance tau.
function local(r,L,robust){let {a,b,c,g,h,tau}=r;if(robust){tau-=Math.abs(b);b=0}
 let rows=[...box(3,1,1),...box(3,2,1),row([0,h,0,L-g]),row([1,-a,-b,c+tau]),row([-1,a,b,-c+tau])];return rows}
function fmLocal(r,L,mode){let rows=local(r,L,mode==="R"||mode==="RN");if(!["U","N"].includes(mode))rows=eliminate(rows,2);if(!["T","N","RN"].includes(mode))rows=eliminate(rows,1);return rows}
function manual(r,L,mode){let {a,b,c,g,h,tau}=r,keepX=["T","N","RN"].includes(mode),keepU=["U","N"].includes(mode),rob=["R","RN"].includes(mode);let lo=Q(-1),hi=Q(1);
 if(h>0)hi=min(hi,Q(L-g,h));else if(h<0)lo=max(lo,Q(L-g,h));else if(g>L)return [Array(2+Number(keepX)+Number(keepU)).fill(0n).map((x,j,A)=>j===A.length-1?-1n:x)];
 let d=1+Number(keepX)+Number(keepU),out=[];if(cmp(lo,hi)>0)return [[...Array(d).fill(0n),-1n]];
 if(rob&&tau<Math.abs(b))return [[...Array(d).fill(0n),-1n]];
 if(rob)tau-=Math.abs(b);else if(!keepU)tau+=Math.abs(b);
 let l=Q(c-tau),u=Q(c+tau);if(!keepX){let al=mul(Q(a),lo),ah=mul(Q(a),hi);l=add(l,min(al,ah));u=add(u,max(al,ah))}
 let vec=[1n,...(keepX?[-BigInt(a)]:[]),...(keepU?[-BigInt(b)]:[])];
 out.push([...vec.map(x=>x*u[1]),u[0]],[...vec.map(x=>-x*l[1]),-l[0]]);
 if(keepX){let v=Array(d).fill(0n);v[1]=BigInt(h);out.push([...v,BigInt(L-g)])}return out}
function rowsFor(rs,L,m,method){let d=1+Number(["T","N","RN"].includes(m))+Number(["U","N"].includes(m)),rows=box(d,0,16);
 for(let j=1;j<d;j++)rows.push(...box(d,j,1));for(let r of rs)rows.push(...method(r,L,m));return uniq(rows)}
function project(rows,d){for(let k=d-1;k>0;k--)rows=eliminate(rows,k);return interval(rows)}
function nativeScale(rs){let rows=[...box(4,0,16),...box(4,1,1),...box(4,2,1),row([0,0,0,-1,0]),row([0,0,0,1,6])];
 for(let {a,b,c,g,h,tau} of rs)rows.push(row([0,h,0,-1,-g]),row([1,-a,-b,0,c+tau]),row([-1,a,b,0,-c+tau]));
 let vr=vertexRange(uniq(rows),4,3);let perm=rows.map(r=>[r[3],r[0],r[1],r[2],r[4]]);let proj=project(perm,4); // project clips to +-16; scale within 0..6.
 ck(eq(vr?.range??null,proj),"native scale projection");return vr?.range[0]??null}
const R=(a,b,c,g=0,h=0,tau=0,w=1)=>({a,b,c,g,h,tau,w});
const fs=[
 {name:"shared law conflict",rs:[R(0,1,0,0,0,0,5),R(0,-1,0,0,0,0,3),R(0,0,1,0,0,0,2)]},
 {name:"shared state conflict",rs:[R(1,0,0,0,0,0,5),R(-1,0,0,0,0,0,3),R(0,0,1,0,0,0,2)]},
 {name:"four-regime sharp Helly",rs:[R(0,0,0,0,0,0,5),R(1,0,0,0,0,0,4),R(0,1,0,0,0,0,3),R(1,1,1,0,0,0,2)]},
 {name:"fractional scale",rs:[R(2,0,-1,2,1,0,5),R(0,0,0,1,0,0,2)]},
 {name:"robust tolerance",rs:[R(1,2,0,0,0,1,5),R(0,0,0,0,0,0,2)]},
 {name:"opposite gauge",rs:[R(0,0,0,2,2,0,2),R(0,0,0,2,-2,0,3)]}
];
for(let f=0;f<12;f++){let rs=Array.from({length:2+rnd(3)},()=>R(rnd(5)-2,rnd(5)-2,rnd(5)-2,rnd(4),rnd(5)-2,rnd(3),1+rnd(5)));fs.push({name:"seeded "+f,rs})}

fs.push(
 {name:"finite shared-law increment",rs:[R(1,1,0,1,1,0,5),R(1,-1,0,1,1,0,4),R(0,0,0,0,0,0,2)]},
 {name:"finite robust increment",rs:[R(1,1,0,1,1,1,5),R(0,0,0,0,0,0,2)]},
 {name:"robust shared state increment",rs:[R(0,1,0,2,2,1,5),R(0,-1,0,2,-2,1,3)]},
 {name:"fractional shared-law increment",rs:[R(2,1,1,1,1,0,5),R(2,-1,1,1,1,0,4),R(0,0,0,0,0,0,2)]}
);
const keepX=m=>["T","N","RN"].includes(m),keepU=m=>["U","N"].includes(m),rob=m=>["R","RN"].includes(m);
const dim=m=>2+Number(keepX(m))+Number(keepU(m));
// Coordinates are (L,t, [x], [u]); inequalities coeff*x<=rhs.
function sharedBox(m){let d=dim(m),A=[row([-1,...Array(d-1).fill(0),0]),bound(d,0,6),...box(d,1,16)];for(let j=2;j<d;j++)A.push(...box(d,j,1));return A}
function projectedLocal(r,m){let {a,b,c,g,h,tau}=r;if(rob(m)){tau-=Math.abs(b);b=0}
 let A=[...box(4,2,1),...box(4,3,1),row([-1,0,h,0,-g]),row([0,1,-a,-b,c+tau]),row([0,-1,a,b,-c+tau])];
 if(!keepU(m))A=eliminate(A,3);if(!keepX(m))A=eliminate(A,2);return A}
function closedLocal(r,m){let {a,b,c,g,h,tau}=r,kx=keepX(m),ku=keepU(m),d=dim(m);
 if(rob(m))tau-=Math.abs(b);else if(!ku)tau+=Math.abs(b);
 if(tau<0)return [row([...Array(d).fill(0),-1])];
 let v=[0,1,...(kx?[-a]:[]),...(ku?[-b]:[])], ret=[];
 if(kx){ret.push(row([...v,c+tau]),row([...v.map(x=>-x),-c+tau]),row([-1,0,h,...(ku?[0]:[]),-g]));return ret}
 ret.push(row([...v,c+Math.abs(a)+tau]),row([...v.map(x=>-x),-c+Math.abs(a)+tau]),row([-1,...Array(d-1).fill(0),Math.abs(h)-g]));
 if(a!==0&&h!==0){let s=Math.sign(a)*h;ret.push(row([-Math.abs(a),s,...(ku?[-s*b]:[]),s*c+Math.abs(h)*tau-Math.abs(a)*g]))}
 return ret}
function make(rs,m,method){return uniq([...sharedBox(m),...rs.flatMap(r=>method(r,m))])}
function fix(A,L){return A.map(r=>[...r.slice(1,-1).map(x=>x*L[1]),r.at(-1)*L[1]-r[0]*L[0]])}
function scaleCmp(a,b){return a===null?(b===null?0:1):b===null?-1:cmp(a,b)}
function eqQ(a,b){return scaleCmp(a,b)===0}
function half(a,b){return mul(add(a,b),Q(1,2))}
let records=[],subsetModes=0,saturatedImpossible=0,finiteStrict=0,permanentStrict=0,thresholds=0,midpoints=0,budgetChecks=0,conflictChecks=0,hellyChecks=0,scaleOrderChecks=0,fixedChecks=0,sourceNativeChecks=0;
let gaps={P_T:0,P_U:0,T_N:0,U_N:0,P_R:0,R_RN:0,N_RN:0},finiteGaps={...gaps},totalScaleCounts=0;
for(let {name,rs} of fs){let n=rs.length,all=(1<<n)-1,W=rs.reduce((s,r)=>s+r.w,0),select=m=>rs.filter((_,j)=>(m>>j)&1),weight=m=>select(m).reduce((s,r)=>s+r.w,0);
 let table={},poly={},native=[],edges=[Q(0),Q(6)];
 for(let m of modes){table[m]=[];poly[m]=[];
  for(let mask=0;mask<=all;mask++){let rr=select(mask),A=make(rr,m,projectedLocal),B=make(rr,m,closedLocal),d=dim(m),iv=project(A,d),vr=vertexRange(B,d,0);
   ck(eq(iv,vr?.range??null),"independent scale ranges "+name+" "+m+" "+mask);subsetModes++;
   let lam=iv?.[0]??null;table[m].push(lam);poly[m].push({A,B});
   if(lam===null)saturatedImpossible++;else {edges.push(lam);ck(vr.low[0][0]>=0n,"minimum witness");}
   if(m==="N"){let extra=nativeScale(rr);ck(eqQ(lam,extra),"old independent native scale");sourceNativeChecks++;native.push(extra)}
  }}
 for(let mask=0;mask<=all;mask++)for(let k of Object.keys(gaps)){let [a,b]=k.split("_"),z=scaleCmp(table[a][mask],table[b][mask]);ck(z<=0,"scale inclusion "+k);scaleOrderChecks++;if(z<0){gaps[k]++;if(table[b][mask]===null)permanentStrict++;else{finiteStrict++;finiteGaps[k]++}}}
 let levels=[...new Map(edges.map(q=>[q.join(","),q])).values()].sort(cmp),test=[...levels];thresholds+=levels.length;
 for(let j=1;j<levels.length;j++){test.push(half(levels[j-1],levels[j]));midpoints++}test.sort(cmp);
 let frontier={},outLevels=[];
 for(let m of modes){frontier[m]=Array.from({length:W+1},(_,h)=>{let best=null;for(let mask=0;mask<=all;mask++)if(W-weight(mask)<=h&&scaleCmp(table[m][mask],best)<0)best=table[m][mask];return best});totalScaleCounts+=frontier[m].length;}
 for(let L of test){let out={};for(let m of modes){let feas=[],intervals=[];
  for(let mask=0;mask<=all;mask++){let {A,B}=poly[m][mask],d=dim(m)-1,iv=project(fix(A,L),d),iv2=project(fix(B,L),d),yes=table[m][mask]!==null&&cmp(table[m][mask],L)<=0;
   ck(eq(iv,iv2),"fixed independent target interval");ck((iv!==null)===yes,"fixed threshold");fixedChecks++;feas.push(yes);intervals.push(iv)}
  let bad=[];for(let mask=1;mask<=all;mask++)if(!feas[mask]&&rs.every((_,j)=>!(mask&(1<<j))||feas[mask^(1<<j)])){bad.push(mask);ck(mask.toString(2).replace(/0/g,"").length<=dim(m),"Helly certificate");hellyChecks++}
  let del=W,ret=0,hit=W;for(let mask=0;mask<=all;mask++){if(feas[mask]&&W-weight(mask)<del){del=W-weight(mask);ret=mask}if(bad.every(b=>b&mask))hit=Math.min(hit,weight(mask))}
  ck(del===hit,"conflict repair");conflictChecks++;
  for(let h=0;h<=W;h++){let q=frontier[m][h];ck((del<=h)===(q!==null&&cmp(q,L)<=0),"exact budget frontier");budgetChecks++}
  out[m]={del,ret,bad,...(full?{intervals}:{})};
 }outLevels.push({L,vals:out})}
 if(name==="finite shared-law increment"){ck(eqQ(table.P[all],Q(0))&&eqQ(table.T[all],Q(0))&&eqQ(table.U[all],Q(1))&&eqQ(table.N[all],Q(1)),"finite law increment")}
 if(name==="finite robust increment"){ck(eqQ(table.N[all],Q(0))&&eqQ(table.R[all],Q(1))&&eqQ(table.RN[all],Q(1)),"finite robust increment")}
 if(name==="robust shared state increment"){ck(eqQ(table.R[all],Q(0))&&eqQ(table.RN[all],Q(2)),"robust state increment")}
 if(name==="fractional shared-law increment"){ck(eqQ(table.P[all],Q(0))&&eqQ(table.U[all],Q(1,2))&&eqQ(table.N[all],Q(1,2)),"fractional law increment")}
 if(name==="opposite gauge")ck(eqQ(table.P[all],Q(0))&&eqQ(table.T[all],Q(2))&&eqQ(table.U[all],Q(0))&&eqQ(table.N[all],Q(2)),"shared gauge increment");
 if(name==="fractional scale")ck(eqQ(table.P[all],Q(5,2))&&eqQ(table.N[all],Q(5,2)),"fractional source");
 records.push({name,rs,scaleAll:Object.fromEntries(modes.map(m=>[m,table[m][all]])),frontier,...(full?{scales:table,levels:outLevels}:{criticalLevels:levels})})
}
console.log(JSON.stringify({summary:{run:677,sourceAssertions:8148,checks,fixtures:fs.length,regimes:fs.reduce((s,f)=>s+f.rs.length,0),systems,vertices,elims,subsetModes,saturatedImpossible,finiteStrict,permanentStrict,thresholds,midpoints,budgetChecks,conflictChecks,hellyChecks,scaleOrderChecks,fixedChecks,sourceNativeChecks,gaps,finiteGaps,totalScaleCounts},records},(_,v)=>typeof v==="bigint"?String(v):v));
