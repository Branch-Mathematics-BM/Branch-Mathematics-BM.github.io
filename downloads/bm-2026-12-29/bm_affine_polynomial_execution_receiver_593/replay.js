"use strict";
const full=process.argv.includes("--full"), groups=[];
let checks=0, systems=0, pairChecks=0, scalarChecks=0, wordRankChecks=0, relationChecks=0, horizonHist={}, dimHist={}, special={};
function ck(v,msg){checks++;if(!v)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function primitive(v){let g=0n;for(const x of v)g=gcd(g,x);if(!g)return v;if(v.find(x=>x)<0n)g=-g;return v.map(x=>x/g);}
function add(B,row){let v=row.slice();for(const {p,r} of B)if(v[p]){const a=r[p],b=v[p];v=primitive(v.map((x,j)=>a*x-b*r[j]));}let p=v.findIndex(x=>x!==0n);if(p<0)return false;B.push({p,r:primitive(v)});B.sort((x,y)=>x.p-y.p);return true;}
function rank(rows){const B=[];for(const row of rows)add(B,row);return B.length;}
function allExp(n,d){let out=[];function rec(v,left){if(v.length===n){if(left===0)out.push(v);return;}for(let i=0;i<=left;i++)rec([...v,i],left-i);}for(let k=0;k<=d;k++)rec([],k);return out;}
function range(n,values){let arr=[[]];for(let i=0;i<n;i++)arr=arr.flatMap(v=>values.map(x=>[...v,x]));return arr;}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n);}
function same(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}
let seed=593;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const rand=()=>BigInt((rng()>>>16)%5-2);
function run(n,d,label,maps,H,expected=null,witness=null){
 systems++;const E=allExp(n,d), N=E.length,D=N-1,I=new Map(E.map((x,i)=>[x.join(","),i]));
 const zero=()=>Array(N).fill(0n), mon=(v)=>{let p=zero();p[I.get(v.join(","))]=1n;return p;};
 function mul(p,q){let s=zero();for(let i=0;i<N;i++)if(p[i])for(let j=0;j<N;j++)if(q[j]){const e=E[i].map((a,k)=>a+E[j][k]),k=I.get(e.join(","));if(k===undefined)throw Error("unexpected degree");s[k]+=p[i]*q[j];}return s;}
 function evaluate(p,x){return p.reduce((s,c,i)=>c?s+c*E[i].reduce((v,k,j)=>v*x[j]**BigInt(k),1n):s,0n);}
 function apply(f,x){return f.A.map((r,i)=>dot(r,x)+f.b[i]);}
 // Build each monomial pullback by exact product of affine polynomials.
 const pull=maps.map(f=>{const inpol=f.A.map((r,i)=>{let p=zero();p[0]=f.b[i];for(let j=0;j<n;j++){const e=Array(n).fill(0);e[j]=1;p[I.get(e.join(","))]=r[j];}return p;});return E.map(e=>{let p=mon(E[0]);for(let j=0;j<n;j++)for(let k=0;k<e[j];k++)p=mul(p,inpol[j]);return p;});});
 function compose(p,a){const out=zero();for(let i=0;i<N;i++)if(p[i])for(let j=0;j<N;j++)out[j]+=p[i]*pull[a][i][j];return out;}
 // Work modulo constants. Basis rows primitive integer, representing exact rational span.
 let B=[];for(const h of H)add(B,h.slice(1));const r0=B.length, ranks=[r0];let K=0;
 for(;;){const snap=B.map(x=>x.r.slice()),prev=B.length;for(let a=0;a<maps.length;a++)for(const r of snap)add(B,compose([0n,...r],a).slice(1));if(B.length===prev)break;K++;ranks.push(B.length);}
 const basis=B.map(x=>[0n,...x.r]),r=B.length;
 ck(K<=(r0?D-r0:0),"depth bound");if(expected){ck(r===expected.r,"known rank");if(expected.K!==undefined)ck(K===expected.K,"known horizon");}
 // Solve exact affine relation via triangular integer elimination.
 function relation(p){let v=p.slice(1),den=1n,c=Array(r).fill(0n);
  for(let i=0;i<r;i++){const piv=B[i].p,a=B[i].r[piv],b=v[piv];if(!b)continue;
   den*=a;c=c.map(t=>t*a);c[i]+=b;v=v.map((t,j)=>a*t-b*B[i].r[j]);
   let g=den;for(const t of c)g=gcd(g,t);for(const t of v)g=gcd(g,t);if(g>1n){den/=g;c=c.map(t=>t/g);v=v.map(t=>t/g);}
  }
  ck(v.every(x=>x===0n),"span");const c0=den*p[0];let rebuilt=zero();rebuilt[0]=c0;for(let i=0;i<r;i++)for(let j=0;j<N;j++)rebuilt[j]+=c[i]*basis[i][j];
  ck(same(rebuilt,p.map(t=>t*den)),"coefficient relation");relationChecks++;
  return {den,c0,c};
 }
 const decoder=H.map(relation),update=maps.map((_,a)=>basis.map(p=>relation(compose(p,a))));
 // Independently evaluate actual trajectories at simplex nodes; differencing
 // against zero gives an injective evaluation of polynomial classes.
 const nodes=E.map(e=>e.map(BigInt));const probe=n<=3?range(n,[-1n,0n,1n]):[];probe.push(...nodes);
 for(let k=0;k<8;k++)probe.push(Array.from({length:n},rand));
 const pts=[...new Map(probe.map(x=>[x.join(","),x])).values()];
 function receipt(x){return basis.map(p=>evaluate(p,x));}
 function eqRel(rel,z,actual){ck(rel.den*actual===dot(rel.c,z)+rel.c0,"exact direct affine readout");scalarChecks++;}
 for(const x of pts){const z=receipt(x);for(let i=0;i<H.length;i++)eqRel(decoder[i],z,evaluate(H[i],x));
  for(let a=0;a<maps.length;a++){const nx=apply(maps[a],x),nz=receipt(nx);for(let i=0;i<r;i++)eqRel(update[a][i],z,nz[i]);
   for(let i=0;i<N;i++){const val=nx.reduce((v,t,j)=>v*t**BigInt(E[i][j]),1n);ck(evaluate(pull[a][i],x)===val,"monomial pullback direct");scalarChecks++;}
  }
 }
 const cap=maps.length<=1?K+1:Math.min(K+1,maps.length===2?6:4);
 const wordGroups=[];let level=[[]],allWords=[],rowValues=[];
 function follow(x,w){for(const a of w)x=apply(maps[a],x);return x;}
 function read(x,w){return H.map(p=>evaluate(p,follow(x,w)));}
 for(let k=0;k<=cap;k++){
  for(const w of level){allWords.push(w);const v=nodes.map(x=>read(x,w));for(let h=0;h<H.length;h++)rowValues.push(v.slice(1).map(y=>y[h]-v[0][h]));}
  const actual=rank(rowValues);ck(actual===ranks[Math.min(k,K)],"independent word evaluation rank");wordRankChecks++;
  wordGroups.push({k,count:level.length,rank:actual});level=level.flatMap(w=>maps.map((_,a)=>[...w,a]));
 }
 // Full behavioral comparison through plateau only if cap covers K.
 const sigs=pts.map(x=>({x,z:receipt(x),read:allWords.flatMap(w=>read(x,w))}));
 for(let i=0;i<sigs.length;i++)for(let j=0;j<i;j++){const l=sigs[i],u=sigs[j],eq=same(l.z,u.z),agree=same(l.read,u.read);ck(!eq||agree,"receipt implies word equality");if(cap>=K)ck(eq===agree,"word signature iff receipt");pairChecks++;}
 if(witness){for(let k=0;k<witness.depth;k++)ck(same(read(witness.x,Array(k).fill(0)),read(witness.y,Array(k).fill(0))),"sharp prefix");ck(!same(read(witness.x,Array(witness.depth).fill(0)),read(witness.y,Array(witness.depth).fill(0))),"sharp difference");}
 if(expected)special[label]={r,K,D};
 horizonHist[K]=(horizonHist[K]||0)+1;dimHist[r]=(dimHist[r]||0)+1;
 groups.push({label,n,d,E,maps,H,pull,r0,r,K,ranks,basis,decoder,update,wordGroups,wordRankDepth:cap,points:sigs,witness});
}
function mk(n,d,terms){const E=allExp(n,d),I=new Map(E.map((e,i)=>[e.join(","),i]));const p=Array(E.length).fill(0n);for(const [e,c] of terms)p[I.get(e.join(","))]=BigInt(c);return p;}
function identity(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));}
function f(n,A,b){return {A:A.map(r=>r.map(BigInt)),b:b.map(BigInt)};}
for(let n=1;n<=7;n++){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(j===i+1))),b=Array(n).fill(0n),e=Array(n).fill(0);e[0]=1;
 run(n,1,"linear-shift-"+n,[{A,b}],[mk(n,1,[[e,1]])],{r:n,K:n-1},{x:Array(n).fill(0n),y:Array.from({length:n},(_,i)=>BigInt(i===n-1)),depth:n-1});
}
for(let d=1;d<=8;d++){let p=[1n];for(let j=0;j<d;j++){const q=Array(p.length+1).fill(0n);p.forEach((v,i)=>{q[i]-=v*BigInt(j);q[i+1]+=v;});p=q;}
 run(1,d,"falling-"+d,[f(1,[[1]],[1])],[p],{r:d,K:d-1},{x:[0n],y:[1n],depth:d-1});
}
run(2,2,"radial-rotation",[f(2,[[0,-1],[1,0]],[0,0])],[mk(2,2,[[[2,0],1],[[0,2],1]])],{r:1,K:0});
run(1,2,"square-reflection",[f(1,[[-1]],[0])],[[0n,0n,1n]],{r:1,K:0});
run(1,2,"square-translation",[f(1,[[1]],[1])],[[0n,0n,1n]],{r:2,K:1});
run(2,2,"constant-output",[f(2,[[0,1],[1,0]],[2,1])],[[7n,0n,0n,0n,0n,0n]],{r:0,K:0});
for(let n=1;n<=3;n++)for(let d=1;d<=3;d++){const E=allExp(n,d),A=identity(n).map((a,i)=>a.map(x=>x*BigInt([2,3,5][i])));run(n,d,"diagonal-vandermonde-"+n+"-"+d,[{A,b:Array(n).fill(0n)}],[E.map((_,i)=>BigInt(i!==0))],{r:E.length-1,K:E.length-2});}
for(let n=1;n<=3;n++)for(let d=1;d<=3;d++)for(let t=0;t<12;t++){const E=allExp(n,d),na=1+t%3,nh=1+t%2,maps=Array.from({length:na},()=>({A:Array.from({length:n},()=>Array.from({length:n},rand)),b:Array.from({length:n},rand)})),H=Array.from({length:nh},()=>E.map(rand));if(t===0)H.forEach(p=>p.fill(0n,1));run(n,d,"random-"+n+"-"+d+"-"+t,maps,H);}
const summary={run:593,checks,systems,pairChecks,scalarChecks,wordRankChecks,relationChecks,dimHist,horizonHist,special,fullGroups:groups.length};
const replacer=(k,v)=>typeof v==="bigint"?v.toString():v;
console.log(JSON.stringify(full?{summary,groups}:summary,replacer));
