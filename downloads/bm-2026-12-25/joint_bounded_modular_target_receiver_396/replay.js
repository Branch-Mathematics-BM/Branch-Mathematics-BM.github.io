"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=3962026; function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
const fl=(a,b)=>Math.floor(a/b),ce=(a,b)=>-fl(-a,b),mod=(a,b)=>a-b*fl(a,b);
function ok(z,msg){if(!z)throw Error(msg);}
const dirs=[[1,0],[0,1],[1,1],[1,-1]];
function orient(a,b){if(!a&&!b)return [-1,0];let s=a?a:b;if(s<0){a=-a;b=-b;}return [dirs.findIndex(v=>v[0]===a&&v[1]===b),s];}
let counts={fixtures:0,assignments:0,validAssignments:0,cells:0,feasibleCells:0,events:0,queries:0,cellChecks:0,witnesses:0,marginalFalseAccepts:0,realRelaxationFalseAccepts:0,largeEvents:0,largeQueries:0};
function compile(f){
 const {M,L,U,E,q,t}=f,n=L.length,adj=Array.from({length:n},()=>[]);
 for(const [u,v,a] of E){adj[u].push([v,a]);adj[v].push([u,-a]);}
 const p=Array(n).fill(null),queue=[0];p[0]=0;
 for(let j=0;j<queue.length;j++){const u=queue[j];for(const [v,a] of adj[u]){
 let z=mod(p[u]+a,M);if(p[v]===null){p[v]=z;queue.push(v);}else if(p[v]!==z)return {p:null,cells:[]};}}
 ok(queue.length===n,"connected");ok(q.reduce((a,b)=>a+b,0)===0&&t.reduce((a,b)=>a+b,0)===0,"balanced");
 const C=[q.reduce((a,b,i)=>a+b*p[i],0),t.reduce((a,b,i)=>a+b*p[i],0)];
 const g=q.map((a,i)=>orient(a,t[i]));const low=L.map((a,i)=>ce(a-p[i],M)),high=U.map((a,i)=>fl(a-p[i],M));
 let bad=0,lo=[0,0,0,0],hi=[0,0,0,0],events=new Map();
 function add(i,sign){if(low[i]>high[i])bad+=sign;const [j,s]=g[i];if(j<0)return;lo[j]+=sign*(s>0?low[i]:-high[i]);hi[j]+=sign*(s>0?high[i]:-low[i]);}
 function ev(x,i,k){if(x>=M)return;if(!events.has(x))events.set(x,[]);events.get(x).push([i,k]);}
 for(let i=0;i<n;i++){add(i,1);ev(mod(L[i]-p[i]+M-1,M)+1,i,0);ev(mod(U[i]-p[i],M)+1,i,1);}
 const knots=[0,...[...events.keys()].sort((a,b)=>a-b),M],cells=[];
 for(let j=0;j+1<knots.length;j++){let r=knots[j];for(const [i,k] of events.get(r)||[]){add(i,-1);(k?high:low)[i]--;add(i,1);}
 if(!bad)cells.push({r,end:knots[j+1]-1,lo:lo.slice(),hi:hi.slice()});}
 return {p,C,g,cells,eventCount:[...events.values()].reduce((a,b)=>a+b.length,0),totalCells:knots.length-1};
}
function solveCell(cell,X,Y,integer=true){
 const [a,b,c,d]=cell.lo,[A,B,C,D]=cell.hi;
 const P=X-A,Phi=X-a,Q=Y-B,Qhi=Y-b;
 let cl=Math.max(c,d+Q,P-D,integer?ce(P+Q,2):(P+Q)/2);
 let ch=Math.min(C,Phi-d,D+Qhi,integer?fl(Phi+Qhi,2):(Phi+Qhi)/2);
 if(cl>ch)return null;
 let dl=Math.max(d,P-cl,cl-Qhi),dh=Math.min(D,Phi-cl,cl-Q);
 ok(dl<=dh,"elimination");
 return [X-cl-dl,Y-cl+dl,cl,dl];
}
function query(f,R,y,integer=true){
 if(!R.p)return null;const X=(y[0]-R.C[0])/f.M,Y=(y[1]-R.C[1])/f.M;
 if(!Number.isInteger(X)||!Number.isInteger(Y))return null;
 for(const cell of R.cells){counts.cellChecks++;let w=solveCell(cell,X,Y,integer);if(w)return {cell,w};}return null;
}
function witness(f,R,z){
 const r=z.cell.r,kk=f.L.map((a,i)=>ce(a-R.p[i]-r,f.M)),hh=f.U.map((a,i)=>fl(a-R.p[i]-r,f.M));
 const k=kk.slice(),rem=z.w.map((a,j)=>a-z.cell.lo[j]);
 for(let i=0;i<k.length;i++){let [j,s]=R.g[i];if(j<0)continue;if(s<0)k[i]=hh[i];let v=Math.min(rem[j],hh[i]-kk[i]);k[i]+=s*v;rem[j]-=v;}
 ok(rem.every(a=>a===0),"group lift");return k.map((a,i)=>R.p[i]+r+f.M*a);
}
const val=(f,x)=>[f.q.reduce((a,b,i)=>a+b*x[i],0),f.t.reduce((a,b,i)=>a+b*x[i],0)];
const valid=(f,x)=>x.every((a,i)=>f.L[i]<=a&&a<=f.U[i])&&f.E.every(([u,v,a])=>mod(x[v]-x[u]-a,f.M)===0);
function brute(f){let x=[],set=new Set(),phases=new Set();function rec(i){if(i===f.L.length){counts.assignments++;if(valid(f,x)){counts.validAssignments++;set.add(val(f,x).join(","));phases.add(mod(x[0],f.M));}return;}
 for(let a=f.L[i];a<=f.U[i];a++){x[i]=a;rec(i+1);}}rec(0);return {set,phases};}
function check(f){
 counts.fixtures++;let R=compile(f),B=brute(f);counts.events+=R.eventCount||0;counts.cells+=R.totalCells||0;counts.feasibleCells+=R.cells.length;
 for(let r=0;r<f.M;r++)ok(B.phases.has(r)===R.cells.some(c=>c.r<=r&&r<=c.end),"phase");
 let xs=new Set(),ys=new Set();for(const v of B.set){let [x,y]=v.split(",").map(Number);xs.add(x);ys.add(y);}
 const test=new Set(B.set);if(R.p){let bounds=u=>[u.reduce((s,a,i)=>s+Math.min(a*f.L[i],a*f.U[i]),0),u.reduce((s,a,i)=>s+Math.max(a*f.L[i],a*f.U[i]),0)];
 const [x0,x1]=bounds(f.q),[y0,y1]=bounds(f.t);
 for(let x=R.C[0]+f.M*ce(x0-R.C[0],f.M);x<=x1;x+=f.M)for(let y=R.C[1]+f.M*ce(y0-R.C[1],f.M);y<=y1;y+=f.M)test.add([x,y].join(","));
 test.add([R.C[0]+1,R.C[1]].join(","));}
 for(const v of test){counts.queries++;const y=v.split(",").map(Number),found=query(f,R,y);ok(!!found===B.set.has(v),"joint exact");
 if(found){const x=witness(f,R,found);ok(valid(f,x)&&val(f,x).join(",")===v,"witness");counts.witnesses++;}
 else {if(xs.has(y[0])&&ys.has(y[1]))counts.marginalFalseAccepts++;if(query(f,R,y,false))counts.realRelaxationFalseAccepts++;}}
 return {f,result:[...B.set].sort(),receipt:R};
}
let led=[];
const worked={M:5,L:[0,0,0,0],U:[5,0,5,0],E:[[0,1,0],[1,2,0],[2,3,0]],q:[1,-1,1,-1],t:[1,-1,-1,1]};
led.push(check(worked));
for(let z=0;z<600;z++){let n=2+rnd(5),M=2+rnd(7),L=[],U=[],E=[],q=[],t=[];
 for(let i=0;i<n;i++){L.push(rnd(9)-4);U.push(L[i]+rnd(6));if(i)E.push([rnd(i),i,rnd(M)]);}
 if(n>2&&rnd(3)===0)E.push([0,n-1,rnd(M)]);
 function balance(){let a=Array(n).fill(0),order=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[order[i],order[j]]=[order[j],order[i]];}
 let k=rnd(Math.floor(n/2)+1);for(let i=0;i<k;i++){a[order[i]]=1;a[order[i+k]]=-1;}return a;}
 q=balance();t=balance();led.push(check({M,L,U,E,q,t}));}
const n=512,M=1000000007, L=[],U=[],E=[],p=[],q=[],t=[];for(let i=0;i<n;i++){p.push(i===0?0:rnd(M));L.push(p[i]+1234-M*(1+rnd(100))-rnd(M));U.push(p[i]+1234+M*(1+rnd(100))+rnd(M));if(i)E.push([0,i,p[i]]);let v=dirs[Math.floor(i/2)%4],s=i%2?-1:1;q.push(v[0]*s);t.push(v[1]*s);}
const big={M,L,U,E,q,t},R=compile(big);counts.largeEvents=R.eventCount;
let bigSamples=[];for(let j=0;j<200;j++){let x=L.map((a,i)=>p[i]+1234+M*(ce(a-p[i]-1234,M)+rnd(fl(U[i]-p[i]-1234,M)-ce(a-p[i]-1234,M)+1)));let y=val(big,x),z=query(big,R,y);ok(z&&valid(big,witness(big,R,z))&&val(big,witness(big,R,z)).join(",")===y.join(","),"large witness");counts.largeQueries++;bigSamples.push(y);}
let result={run:396,counts,worked:{fixture:worked,attainable:led[0].result,impossible:[5,0],reason:"both marginals and real relaxation admit the point, but parity excludes it"},large:{vertices:n,modulus:M,cells:R.totalCells,feasibleCells:R.cells.length,events:R.eventCount,coefficientGroups:4,samples:bigSamples.slice(0,4)},scope:"Connected exact common-modulus graph; two balanced signed-unit targets. Finite synthetic verification, no deployment claim."};
if(full){result.ledger=led;result.large.samples=bigSamples;result.large.fixture=big;result.large.receipt=R;}
console.log(JSON.stringify(result,null,2));
