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
let results=[],subsets=0,conflicts=0,gaps={P_T:0,P_U:0,T_N:0,U_N:0,P_R:0,R_RN:0,N_RN:0},scaleChecks=0,impossible=0;
for(let {name,rs} of fs){let n=rs.length,W=rs.reduce((s,r)=>s+r.w,0),all=(1<<n)-1,weight=m=>rs.reduce((s,r,j)=>s+((m>>j)&1?r.w:0),0),select=m=>rs.filter((_,j)=>(m>>j)&1);
 let scales=Array.from({length:all+1},(_,m)=>nativeScale(select(m))),levels=[];
 for(let L of [0,1,2,4,6]){let vals={},depths={};for(let mode of modes){let ary=[];for(let m=0;m<=all;m++){let A=rowsFor(select(m),L,mode,fmLocal),B=rowsFor(select(m),L,mode,manual),d=A[0].length-1,iv=project(A,d),vr=vertexRange(B,d,0);ck(eq(iv,vr?.range??null),"FM vs manual projection & vertices "+name+" "+mode);subsets++;ary.push(iv);
 if(mode==="N"){ck((iv!==null)===(scales[m]!==null&&cmp(scales[m],Q(L))<=0),"scale threshold");scaleChecks++}}
 let bad=[];for(let m=1;m<=all;m++)if(!ary[m]&&rs.every((_,j)=>!(m&(1<<j))||ary[m^(1<<j)])){bad.push(m);ck(mode==="P"||mode==="R"?m.toString(2).replace(/0/g,"").length<=2:mode==="N"?m.toString(2).replace(/0/g,"").length<=4:m.toString(2).replace(/0/g,"").length<=3,"Helly");conflicts++}
 let maxWeight=0,mask=0;for(let m=0;m<=all;m++)if(ary[m]&&weight(m)>maxWeight){maxWeight=weight(m);mask=m}
 let hit=W;for(let m=0;m<=all;m++)if(bad.every(b=>b&m))hit=Math.min(hit,weight(m));ck(hit===W-maxWeight,"hitting repair");
 vals[mode]={cost:W-maxWeight,mask,conflicts:bad,...(full?{intervals:ary}:{})};depths[mode]=vals[mode].cost}
 for(let k of Object.keys(gaps)){let [a,b]=k.split("_");ck(depths[a]<=depths[b],"mode order "+k);if(depths[a]<depths[b])gaps[k]++}
 if(!scales[all])impossible++;
 levels.push({L,vals})}
 if(name==="four-regime sharp Helly"){let d=levels[0].vals;ck(d.N.conflicts.length===1&&d.N.conflicts[0]===15&&d.N.cost===2&&d.T.cost===0&&d.U.cost===0,"sharp Helly control")}
 if(name==="shared law conflict"){let d=levels[0].vals;ck(d.P.cost===0&&d.U.cost===2&&d.T.cost===0,"law control")}
 if(name==="shared state conflict"){let d=levels[0].vals;ck(d.P.cost===0&&d.T.cost===2&&d.U.cost===0,"state control")}
 if(name==="fractional scale")ck(cmp(scales[all],Q(5,2))===0,"fractional scale control");
 if(name==="opposite gauge")ck(cmp(scales[all],Q(2))===0,"opposite gauge scale");
 results.push({name,rs,scaleAll:scales[all],...(full?{scales,levels}:{levels:levels.map(({L,vals})=>({L,costs:Object.fromEntries(modes.map(m=>[m,vals[m].cost]))}))})})}
console.log(JSON.stringify({summary:{run:674,checks,fixtures:fs.length,regimes:fs.reduce((s,f)=>s+f.rs.length,0),systems,vertices,elims,subsets,conflicts,gaps,scaleChecks,impossibleSaturatedLevelCounts:impossible},records:results},(_,v)=>typeof v==="bigint"?String(v):v));

