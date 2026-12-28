"use strict";
const full=process.argv.includes("--full"), ledger=[], c={systems:0,horizons:0,iterative:0,rank:0,stabilized:0,lateOutput:0,boxes:0,targets:0,coordinateFalse:0,reachable:0,bounded:0,unreachable:0,weightedFeasible:0,weightedNull:0,energyPerturb:0,minOutsideBox:0,clipFails:0,rank0:0,rank1:0,rank2:0};
function check(v,m){if(!v)throw Error(m)}
const add=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,k)=>a.map(x=>x*k), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), cross=(a,b)=>a[0]*b[1]-a[1]*b[0], mv=(A,x)=>A.map(r=>dot(r,x)), eq=(a,b)=>a.every((v,i)=>v===b[i]), zero=a=>a.every(x=>x===0), tr=A=>A[0].map((_,i)=>A.map(r=>r[i])), mm=(A,B)=>tr(tr(B).map(b=>mv(A,b))), basis=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]];
function rank(H){let p=H.find(h=>!zero(h));return !p?0:H.some(h=>cross(p,h)!==0)?2:1}
function rank2(H){let g=H.reduce((s,h)=>add(s,[h[0]*h[0],h[0]*h[1],h[1]*h[1]]),[0,0,0]);return g[0]+g[2]===0?0:g[0]*g[2]-g[1]*g[1]===0?1:2}
function solveColumns(H,u){return H.reduce((v,h,i)=>add(v,sc(h,u[i])),[0,0])}
function emit(row){if(full)ledger.push(row)}
for(const r of basis)for(const s of basis)for(const B of basis){const A=[r,s], x0=[2,-1], C=[[1,0],[0,1]];let P=B, stack=[], hist=[], xnorm=x0, rankHist=[];c.systems++;
for(let n=1;n<=4;n++){stack.unshift(P);P=mv(A,P);xnorm=mv(A,xnorm);let rk=rank(stack);check(rk===rank2(stack),"rank native");c.rank++;rankHist.push(rk);if(n>=3){check(rk===rankHist[1],"Cayley Hamilton");c.stabilized++}
let samples=[];for(let j=0;j<3;j++){let U=Array.from({length:n},(_,i)=>(i+j)%3-1), x=x0;for(const u of U)x=add(mv(A,x),sc(B,u));let direct=add(xnorm,solveColumns(stack,U));check(eq(x,direct),"native iteration");c.iterative++;samples.push([U,x,direct])}c.horizons++;hist.push([n,stack.slice(),rk,xnorm,samples]);}emit(["dynamics",A,B,x0,hist])}
const dA=[[0,1,0],[0,0,1],[0,0,0]], dB=[0,0,1];let p=dB, out=[];for(let n=1;n<=4;n++){out.push(p[0]);p=mv(dA,p)}check(eq(out,[0,0,1,0]),"delayed output");c.lateOutput=1;emit(["delayed",dA,dB,out]);
// independent geometric oracle: convex hull of explicitly enumerated box corners.
function hull(points){const a=[...new Map(points.map(p=>[p.join(","),p])).values()].sort((p,q)=>p[0]-q[0]||p[1]-q[1]);if(a.length<2)return a;
function chain(l){let h=[];for(const p of l){while(h.length>=2&&cross(add(h.at(-1),sc(h.at(-2),-1)),add(p,sc(h.at(-1),-1)))<=0)h.pop();h.push(p)}return h}
return chain(a).slice(0,-1).concat(chain(a.slice().reverse()).slice(0,-1))}
function contains(P,d){if(P.length===1)return eq(P[0],d);if(P.length===2){let x=add(d,sc(P[0],-1)),v=add(P[1],sc(P[0],-1));return cross(x,v)===0&&dot(x,v)>=0&&dot(x,v)<=dot(v,v)}return P.every((p,i)=>cross(add(P[(i+1)%P.length],sc(p,-1)),add(d,sc(p,-1)))>=0)}
function inspan(H,d){const h=H.find(x=>!zero(x));return !h?zero(d):rank(H)===2||cross(h,d)===0}
function boundedGate(G,d){const r=rank(G);if(!inspan(G,d))return false;if(r===0)return true;const normals=r===1?[G.find(h=>!zero(h))]:G.filter(h=>!zero(h)).map(h=>[-h[1],h[0]]);return normals.every(z=>Math.abs(dot(z,d))<=G.reduce((s,h)=>s+Math.abs(dot(z,h)),0))}
function minSolution(H,w,d){const r=rank(H);if(!inspan(H,d))return null;if(!r)return [H.map(()=>0),1];
const m=H.map((h,i)=>sc(h,12/w[i]));let g=[0,0,0];for(let i=0;i<H.length;i++)g=add(g,[H[i][0]*m[i][0],H[i][0]*m[i][1],H[i][1]*m[i][1]]);
if(r===1){let k=g[0]?0:1;return [m.map(h=>h[k]*12*d[k]),12*(k===0?g[0]:g[2])]}
let det=g[0]*g[2]-g[1]*g[1], z=[g[2]*d[0]-g[1]*d[1],g[0]*d[1]-g[1]*d[0]];return [m.map(h=>dot(h,z)),det]}
function kernelWitnesses(H){const r=rank(H), k=H.length, i=H.findIndex(h=>!zero(h));let result=[];if(!r)return H.map((_,j)=>H.map((_,t)=>+(j===t)));let j=r===2?H.findIndex(h=>cross(H[i],h)!==0):-1;for(let t=0;t<k;t++)if(t!==i&&t!==j){let z=H.map(()=>0);if(r===1){let a=H[i][0]?0:1;z[t]=H[i][a];z[i]=-H[t][a]}else{z[t]=cross(H[i],H[j]);z[i]=-cross(H[t],H[j]);z[j]=-cross(H[i],H[t])}result.push(z)}return result}
let sets=[];for(let k=1;k<=3;k++){for(let n=0;n<9**k;n++){let a=n,H=[];for(let i=0;i<k;i++){H.push(basis[a%9]);a=Math.floor(a/9)}sets.push(H)}}let seed=264991;function random(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
for(let i=0;i<512;i++)sets.push(Array.from({length:4},()=>basis[random(9)]));sets.push([[1,1],[1,-1]],[[1,0],[1,0]]);
for(let idx=0;idx<sets.length;idx++){let H=sets[idx],k=H.length,r=rank(H),w=H.map((_,i)=>1+((idx+i)%4)),b=H.map((_,i)=>(idx+2*i)%3);if(idx===sets.length-2){b=[1,1];w=[1,1]}if(idx===sets.length-1){b=[1,2];w=[1,1]}let G=H.map((h,i)=>sc(h,b[i])),P=hull(Array.from({length:2**k},(_,m)=>solveColumns(G,G.map((_,i)=>(m>>i&1)?1:-1)))),Z=kernelWitnesses(H), rows=[];check(r===rank2(H),"independent rank");check(Z.length===k-r,"kernel size");c["rank"+r]++;c.boxes++;for(const z of Z)check(zero(solveColumns(H,z)),"null witness");
for(let a=-4;a<=4;a++)for(let v=-4;v<=4;v++){let d=[a,v],bound=boundedGate(G,d),oracle=contains(P,d),coords=d.every((x,j)=>Math.abs(x)<=G.reduce((s,h)=>s+Math.abs(h[j]),0));check(bound===oracle,"bounded support vs corners");c.targets++;if(bound)c.bounded++;if(coords&&!bound)c.coordinateFalse++;
let sol=minSolution(H,w,d),reach=rank(H.concat([d]))===r;check(!!sol===reach,"reachability");let energy=null,outside=false,clipOK=null;
if(sol){c.reachable++;let [u,D]=sol;if(D<0){u=sc(u,-1);D=-D}check(D>0&&eq(solveColumns(H,u),sc(d,D)),"min solution feasibility");c.weightedFeasible++;const wu=u.map((x,i)=>x*w[i]);energy=[dot(wu,u),D*D];for(const z of Z){check(dot(wu,z)===0,"stationarity");c.weightedNull++;let p=add(u,sc(z,D));check(dot(p,p.map((x,i)=>x*w[i]))===energy[0]+D*D*dot(z,z.map((x,i)=>x*w[i])),"strict energy Pythagoras");c.energyPerturb++}
outside=u.some((x,i)=>Math.abs(x)>b[i]*D);if(bound&&outside){c.minOutsideBox++;let cl=u.map((x,i)=>Math.max(-b[i]*D,Math.min(b[i]*D,x)));clipOK=eq(solveColumns(H,cl),sc(d,D));if(!clipOK)c.clipFails++}}
else c.unreachable++;
rows.push([d,bound,oracle,coords,reach,sol,energy,outside,clipOK]);}emit(["box",H,b,w,P,Z,rows])}
// Non-diagonal SPD W=[[2,1],[1,3]], equality u+v=1. W^-1 H^T proportional [2,1], optimum (2/3,1/3).
const W=[[2,1],[1,3]], u=[2,1];check(dot([1,-1],mv(W,u))===0&&dot([1,1],u)===3,"SPD example");emit(["nondiagonal",W,u,3,dot(u,mv(W,u)),[1,-1]]);
console.log(JSON.stringify({run:516,counts:c,witnesses:{lateOutput:out,coordinateFalse:{H:[[1,1],[1,-1]],bounds:[1,1],target:[2,2]},clip:{H:[[1,0],[1,0]],bounds:[1,2],target:[3,0],unconstrained:[1.5,1.5],clip:[1,1.5],feasible:[1,2]},SPD:{W,u:[2,1],den:3}},...(full?{ledger}:{})}));
