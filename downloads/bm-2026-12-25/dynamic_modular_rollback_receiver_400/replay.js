"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4002026;const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,Math.floor(seed/4294967296*n));
const mod=(x,M)=>((x%M)+M)%M;
const ok=(b,m)=>{if(!b)throw Error(m);};
let counts={fixtures:0,edgeLifetimes:0,segmentPlacements:0,joins:0,cycleChecks:0,rollbackFrames:0,intervalComparisons:0,shiftPieces:0,peakPieces:0,times:0,componentPhaseChecks:0,globalCountChecks:0,bruteAssignments:0,bruteValid:0,witnesses:0,baselineActiveEdges:0,baselinePhaseCells:0,baselineVertexChecks:0};
function canon(A){A=A.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let B=[];for(const [a,b] of A){let z=B[B.length-1];if(z&&a<=z[1]+1)z[1]=Math.max(z[1],b);else B.push([a,b]);}return B;}
function arc(L,U,M){if(U<L)return [];if(U-L+1>=M)return [[0,M-1]];let a=mod(L,M),b=mod(U,M);return a<=b?[[a,b]]:[[0,b],[a,M-1]];}
function shift(A,d,M){let B=[];for(const [a,b] of A){let c=mod(a+d,M),e=c+b-a;if(e<M)B.push([c,e]);else B.push([c,M-1],[0,e-M]);}
 counts.shiftPieces+=B.length;return canon(B);}
function inter(A,B){let i=0,j=0,C=[];while(i<A.length&&j<B.length){counts.intervalComparisons++;let a=Math.max(A[i][0],B[j][0]),b=Math.min(A[i][1],B[j][1]);if(a<=b)C.push([a,b]);if(A[i][1]<B[j][1])i++;else j++;}return C;}
const card=A=>A.reduce((a,[l,h])=>a+BigInt(h-l+1),0n);
const has=(A,x)=>A.some(([a,b])=>a<=x&&x<=b);
function DSU(f){const n=f.L.length,M=f.M,par=Array.from({length:n},(_,i)=>i),sz=Array(n).fill(1),off=Array(n).fill(0),phase=f.L.map((a,i)=>arc(a,f.U[i],M)),bad=Array(n).fill(false);
 let product=1n,zeros=0,stack=[];
 const size=i=>bad[i]?0n:card(phase[i]);
 function insert(i){let z=size(i);if(!z)zeros++;else product*=z;}
 function remove(i){let z=size(i);if(!z)zeros--;else product/=z;}
 for(let i=0;i<n;i++)insert(i);
 function find(i){let p=0;while(par[i]!==i){p=mod(p+off[i],M);i=par[i];}return [i,p];}
 function add(u,v,a){let [r,p]=find(u),[s,q]=find(v);let d=mod(a+p-q,M);
 if(r===s){counts.cycleChecks++;stack.push({r,oldbad:bad[r],product,zeros});if(d!==0&&!bad[r]){remove(r);bad[r]=true;insert(r);}return;}
 if(sz[r]<sz[s]){[r,s]=[s,r];d=mod(-d,M);}
 counts.joins++;stack.push({r,s,oldbad:bad[r],oldphase:phase[r],oldsize:sz[r],product,zeros});remove(r);remove(s);
 par[s]=r;off[s]=d;sz[r]+=sz[s];bad[r]=bad[r]||bad[s];phase[r]=inter(phase[r],shift(phase[s],-d,M));counts.peakPieces=Math.max(counts.peakPieces,phase[r].length);insert(r);}
 function rollback(k){while(stack.length>k){let {r,s,oldbad,oldphase,oldsize,product:P,zeros:Z}=stack.pop();counts.rollbackFrames++;product=P;zeros=Z;bad[r]=oldbad;if(s!==undefined){par[s]=s;off[s]=0;sz[r]=oldsize;phase[r]=oldphase;}}}
 function local(v){let [r,p]=find(v);return bad[r]?[]:shift(phase[r],p,M);}
 function witness(){if(zeros)return null;return par.map((_,i)=>{let [r,p]=find(i),a=mod(phase[r][0][0]+p,M);return f.L[i]+mod(a-f.L[i],M);});}
 return {add,rollback,mark:()=>stack.length,count:()=>zeros?0n:product,local,witness};}
function independent(f,t){let n=f.L.length,M=f.M,adj=Array.from({length:n},()=>[]),active=f.E.filter(e=>e[0]<=t&&t<e[1]);counts.baselineActiveEdges+=active.length;
 for(const [, ,u,v,a] of active){adj[u].push([v,a]);adj[v].push([u,-a]);}
 let p=Array(n).fill(null),locals=Array(n),global=1n;
 for(let r=0;r<n;r++)if(p[r]===null){p[r]=0;let q=[r],bad=false;for(let i=0;i<q.length;i++){let u=q[i];for(const [v,a] of adj[u]){let b=mod(p[u]+a,M);if(p[v]===null){p[v]=b;q.push(v);}else if(p[v]!==b)bad=true;}}
 let A=[];if(!bad){let breaks=new Set([0,M]);for(const v of q)for(const [a,b] of arc(f.L[v]-p[v],f.U[v]-p[v],M)){breaks.add(a);breaks.add(b+1);}
 let B=[...breaks].sort((a,b)=>a-b);for(let j=0;j+1<B.length;j++){counts.baselinePhaseCells++;let x=B[j],yes=true;for(const v of q){counts.baselineVertexChecks++;let z=f.L[v]+mod(x+p[v]-f.L[v],M);if(z>f.U[v]){yes=false;break;}}
 if(yes)A.push([x,B[j+1]-1]);}A=canon(A);}
 global*=card(A);for(const v of q)locals[v]=shift(A,p[v],M);}
 return {locals,global,active};}
function brute(f,active){let n=f.L.length,M=f.M,x=[],a=0n;function walk(i){if(i===n){counts.bruteAssignments++;if(x.every((z,j)=>f.L[j]+mod(z-f.L[j],M)<=f.U[j])&&active.every(([, ,u,v,b])=>mod(x[v]-x[u]-b,M)===0)){a++;counts.bruteValid++;}return;}for(let r=0;r<M;r++){x[i]=r;walk(i+1);}}
 walk(0);return a;}
function run(f,small){counts.fixtures++;counts.edgeLifetimes+=f.E.length;let d=DSU(f),T=f.T,tree=Array.from({length:4*T+4},()=>[]),ledger=[];
 function place(i,l,r,a,b,e){if(b<=l||r<=a)return;if(a<=l&&r<=b){tree[i].push(e);counts.segmentPlacements++;return;}let m=(l+r)>>1;place(2*i,l,m,a,b,e);place(2*i+1,m,r,a,b,e);}
 for(const e of f.E)place(1,0,T,e[0],e[1],e);
 function walk(i,l,r){let k=d.mark();for(const [, ,u,v,a] of tree[i])d.add(u,v,a);
 if(r-l===1){counts.times++;let B=independent(f,l),g=d.count();ok(g===B.global,"global count");counts.globalCountChecks++;if(small)ok(g===brute(f,B.active),"brute global count");
 let local=[];for(let v=0;v<f.L.length;v++){let A=d.local(v);ok(JSON.stringify(A)===JSON.stringify(B.locals[v]),"local phase");counts.componentPhaseChecks++;local.push(A);}
 let x=d.witness();ok(!!x===(g>0n),"witness existence");if(x){ok(x.every((z,v)=>f.L[v]<=z&&z<=f.U[v])&&B.active.every(([, ,u,v,a])=>mod(x[v]-x[u]-a,f.M)===0),"absolute witness");counts.witnesses++;}
 ledger.push({t:l,count:g.toString(),local,witness:x});}
 else{let m=(l+r)>>1;walk(2*i,l,m);walk(2*i+1,m,r);}d.rollback(k);}
 walk(1,0,T);return {f,ledger};}
const worked={M:5,T:5,L:[0,2],U:[3,5],E:[[1,4,0,1,0],[2,3,0,1,1]]};
let a=run(worked,true),led=[a];
for(let z=0;z<240;z++){let n=2+rnd(4),M=2+rnd(5),T=4+rnd(5),L=[],U=[],E=[],p=[];
 for(let i=0;i<n;i++){L.push(rnd(12)-6);U.push(L[i]+rnd(M+3)-1);p.push(rnd(M));}
 for(let j=0;j<4+rnd(9);j++){let u=rnd(n),v=rnd(n),s=rnd(T),e=s+1+rnd(T-s),a=mod(p[v]-p[u]+(rnd(5)===0?1:0),M);E.push([s,e,u,v,a]);}
 led.push(run({M,T,L,U,E},true));}
const holes={M:25,T:3,L:Array.from({length:12},(_,i)=>2*i+2),U:Array.from({length:12},(_,i)=>2*i+25),E:Array.from({length:11},(_,i)=>[1,2,0,i+1,0])};let holeRun=run(holes,false);ok(holeRun.ledger[1].local[0].length===13,"fragment necessity");led.push(holeRun);
let n=128,M=1000000007,T=128,L=[],U=[],E=[],p=[];
 for(let i=0;i<n;i++){p.push(rnd(M));let x=p[i]+123456;L.push(x-rnd(10000000));U.push(x+rnd(10000000));}
 for(let j=0;j<1040;j++){let u=rnd(n),v=rnd(n),s=rnd(T),e=s+1+rnd(T-s),a=mod(p[v]-p[u],M);if(j%227===0){s=20;e=22;a=mod(a+1,M);}E.push([s,e,u,v,a]);}
const pre={...counts},big=run({M,T,L,U,E},false),large={vertices:n,modulus:M,times:T,edgeLifetimes:E.length,joins:counts.joins-pre.joins,cycleChecks:counts.cycleChecks-pre.cycleChecks,activeEdgesRebuilt:counts.baselineActiveEdges-pre.baselineActiveEdges,baselinePhaseCells:counts.baselinePhaseCells-pre.baselinePhaseCells,feasibleTimes:big.ledger.filter(v=>v.count!=="0").length};
let result={run:400,counts,worked:a,holes:{fixture:holes,joinedPhases:holeRun.ledger[1].local[0],joinedCount:holeRun.ledger[1].count},large,scope:"Exact common-modulus graph with fixed absolute integer bounds and offline edge lifetimes; local phase sets and global count of residue assignments, not integer lift count or online dynamic security claim."};
if(full){result.ledger=led;result.largeLedger=big;}
console.log(JSON.stringify(result,null,2));
