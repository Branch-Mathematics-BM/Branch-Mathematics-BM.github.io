// Run 524: exact prime-field reduced monomial closure plus independent native state rank.
const full=process.argv.includes("--full");
const counts={graphContracts:0,graphEdges:0,rankContracts:0,nativeRows:0,nativeStateEvaluations:0,signatureStates:0,monomialEvaluationChecks:0,capContracts:0,capIntervalChecks:0,formulaComparisons:0,realFormulaCollapses:0,effectiveDegreeAliases:0,coordinateRecovery:0};
const rows=[], check=(x,msg)=>{if(!x)throw Error(msg)};
const range=n=>Array.from({length:n},(_,i)=>i);
const rho=(k,p)=>k===0?0:1+(k-1)%(p-1);
const mod=(k,p)=>((k%p)+p)%p;
const key=x=>x.join(",");
function pow(x,d,p){let v=1;while(d){if(d%2)v=v*x%p;x=x*x%p;d=Math.floor(d/2)}return v}
function grid(p,n){let out=[[]];for(let j=0;j<n;j++)out=out.flatMap(v=>range(p).map(i=>[...v,i]));return out}
function graph(p,d){
 const n=d.length+1,start=range(n).map(i=>+(i===n-1)),Q=[start],seen=new Set([key(start)]);let edges=0;
 for(let c=0;c<Q.length;c++){let a=Q[c];for(let j=0;j<n;j++)for(let l=1;l<=a[j];l++){let b=a.slice();b[j]-=l;if(j)b[j-1]=rho(b[j-1]+rho(d[j-1],p)*l,p);edges++;check(b[j]<a[j]&&b.slice(j+1).every((x,i)=>x===a[j+1+i]),"DAG");let k=key(b);if(!seen.has(k)){seen.add(k);Q.push(b)}}}
 check(seen.has(key(range(n).map(()=>0))),"constant");
 for(let j=0;j<n;j++){check(seen.has(key(range(n).map(i=>+(i===j)))),"state coordinate");counts.coordinateRecovery++}
 check((Q.length===n+1)===d.every(x=>rho(x,p)===1),"sharp minimum");
 counts.graphContracts++;counts.graphEdges+=edges;
 return {Q,seen,edges}
}
function ranks(p,d,G){
 const n=d.length+1,X=grid(p,n),N=X.length,ix=new Map(X.map((a,i)=>[key(a),i]));
 const M=range(n).map(j=>X.map(x=>{let y=x.slice();y[j]=mod(y[j]+(j?pow(y[j-1],d[j-1],p):1),p);return ix.get(key(y))}));
 check(M.every(m=>new Set(m).size===N),"native action permutation");
 const inv=range(p).map(i=>i?range(p).find(j=>i*j%p===1):0);
 const B=Array(N).fill(null),Q=[],growth=[];
 function add(v){counts.nativeRows++;counts.nativeStateEvaluations+=N;v=Uint16Array.from(v);
  for(let k=0;k<N;k++)if(v[k]){let a=v[k];if(!B[k]){for(let l=k;l<N;l++)v[l]=v[l]*inv[a]%p;B[k]=v;Q.push(v);return true}
   const b=B[k];for(let l=k;l<N;l++)v[l]=mod(v[l]-a*b[l],p)}
  return false}
 add(X.map(x=>x[n-1]));growth.push(1);
 let c=0;while(c<Q.length){let stop=Q.length;for(;c<stop;c++)for(const m of M)add(m.map(i=>Q[c][i]));if(Q.length!==growth.at(-1))growth.push(Q.length)}
 check(Q.length===G.Q.length,"native rank");
 const signatures=new Set(X.map((_,i)=>Q.map(v=>v[i]).join(",")));
 check(signatures.size===N,"full-state distinction");counts.signatureStates+=N;
 // Evaluate candidate graph basis independently and ensure it lies in literal native row span.
 for(const a of G.Q){let v=X.map(x=>a.reduce((z,e,j)=>z*pow(x[j],e,p)%p,1));let before=Q.length;add(v);check(Q.length===before,"monomial span");counts.monomialEvaluationChecks++}
 counts.rankContracts++;return {rank:Q.length,states:N,growth,signatures:signatures.size}
}
function bits(p,n){let x=BigInt(p)**BigInt(n),b=0;while((1n<<BigInt(b))<x)b++;return b}
function cap(p,d,e,G){
 const a=rho(d,p),b=rho(e,p),m=Array(b+1).fill(-1);m[b]=0;
 for(let k=b-1;k>=0;k--){
  let naive=-1,fast=-1;
  for(let j=k+1;j<=b;j++){
   let r=-1;for(let i=0;i<=m[j];i++){r=Math.max(r,rho(i+a*(j-k),p));counts.capIntervalChecks++}
   const s=Math.min(p-1,rho(a*(j-k),p)+m[j]);check(r===s,"interval cap");naive=Math.max(naive,r);fast=Math.max(fast,s);
  }
  m[k]=fast;check(fast===naive&&m[k]===Math.min(p-1,a*(b-k)),"closed cap")
 }
 let t=Math.min(b,Math.floor((p-1)/a));
 let r=1+(b+1)+a*t*(t+1)/2+(b-t)*(p-1);
 check(r===G.Q.length&&r===1+m.reduce((s,x)=>s+x+1,0),"closed rank");
 for(let j=0;j<p;j++)for(let i=0;i<p;i++)check(G.seen.has(key([i,j,0]))===(j<=b&&i<=m[j]),"exact lower set");
 const nativeReal=1+(e+1)*(1+d*e/2);
 check(r<=nativeReal,"finite rank <= real");
 check((r===nativeReal)===(d*e<=p-1),"strict collapse boundary");
 counts.realFormulaCollapses+=+(r<nativeReal);counts.formulaComparisons++;counts.capContracts++;
 return {effective:[a,b],caps:m,closedRank:r,realRank:nativeReal}
}
function trial(p,d,literal){
 const G=graph(p,d),n=d.length+1,R=literal?ranks(p,d,G):null;
 const c=d.length===2?cap(p,d[0],d[1],G):null;
 const alias=d.map((x,j)=>x+(p-1)*(j+2));
 const H=graph(p,alias);check(H.seen.size===G.seen.size&&G.Q.every(x=>H.seen.has(key(x))),"effective alias");counts.effectiveDegreeAliases++;
 const row={prime:p,degrees:d,dimension:G.Q.length,affine:G.Q.length-1,native:n,bits:bits(p,n),edges:G.edges,rank:R,cap:c};if(full)row.monomials=G.Q;rows.push(row)
}
for(const p of [2,3,5,7,11,13,17,19]){
 for(let d=1;d<p;d++)for(let e=1;e<p;e++)trial(p,[d,e],p<=7);
 for(const [d,e] of [[p,p],[2,p+1],[p+2,3],[2,3],[2*p+1,3*p+2],[1001,137]])trial(p,[d,e],p<=11);
}
for(const p of [2,3,5,7])for(let d=1;d<=p+1;d++)trial(p,[d],true);
for(let n=1;n<=5;n++)trial(2,range(n).map(j=>j+2),true);
for(const p of [3,5,7])for(const d of [[1,1,1],[2,3,2],[p-1,p-1,p-1],[p+1,p+2,p+3],[2,1,2,1]])trial(p,d,p**(d.length+1)<=650);
const example=[2,3,5,7,11].map(p=>rows.find(r=>r.prime===p&&key(r.degrees)==="2,3")).map(({prime,dimension,affine,native,bits,cap})=>({prime,dimension,affine,native,bits,cap}));
// Extension-field boundary: F4 with only repeated unit translations, not all parameter shifts.
function mul4(a,b){let v=0;while(b){if(b&1)v^=a;b>>=1;a<<=1;if(a&4)a^=7}return v}
const X4=grid(4,2),I4=new Map(X4.map((x,i)=>[key(x),i]));
function classes4(allShift){const acts=[...range(allShift?4:2).map(k=>X4.map(([x,y])=>I4.get(key([x^k,y])))),X4.map(([x,y])=>I4.get(key([x,y^mul4(mul4(x,x),x)])))];let C=X4.map(x=>x[1]),growth=[new Set(C).size];while(1){const m=new Map(),D=C.map((c,i)=>{let k=[c,...acts.map(a=>C[a[i]])].join(",");if(!m.has(k))m.set(k,m.size);return m.get(k)});let r=m.size;C=D;if(r===growth.at(-1))break;growth.push(r)}return {classes:new Set(C).size,growth,tag:C}}
const extension={unitShift:classes4(false),allShifts:classes4(true)};check(extension.unitShift.classes===12&&extension.allShifts.classes===16,"extension field counterexample");

const summary={extension,run:524,scope:"prime fields; full-state exact polynomial functions; total triangular actions",counts,records:rows.length,example,sharpMaxThreeStateByPrime:[2,3,5,7,11,13,17,19].map(p=>({p,max:2+p*(p-1)}))};if(full)for(const r of rows)console.log(JSON.stringify(r));console.log(JSON.stringify(summary));
