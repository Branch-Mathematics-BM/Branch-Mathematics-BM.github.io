"use strict";
let seed=4152026;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n);
const mv=(M,x)=>M.map(r=>dot(r,x));
const wedge=(x,y)=>x.flatMap((v,i)=>x.slice(i+1).map((_,j)=>v*y[i+j+1]-x[i+j+1]*y[i]));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function norm(x){let g=x.reduce(gcd,0n);return g?x.map(v=>v/g):x;}
function compile(M,a,b){
 const n=a.length,ij=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ij.push([i,j]);
 const C=M.map(T=>ij.map(([i,j])=>ij.map(([k,l])=>T[i][k]*T[j][l]-T[i][l]*T[j][k])));
 const piv=[],basis=[],q=[[wedge(a,b),""]];
 for(let i=0;i<q.length;i++){
  const [v,w]=q[i];let z=norm(v);
  for(const [k,u] of piv){if(z[k])z=norm(z.map((e,j)=>e*u[k]-z[k]*u[j]));}
  const k=z.findIndex(e=>e!==0n);if(k<0)continue;
  piv.push([k,z]);basis.push([v,w]);
  for(let t=0;t<M.length;t++)q.push([mv(C[t],v),String(t)+w]);
 }
 const mask=x=>x.reduce((s,v,i)=>s+(v?1<<i:0),0);
 const s0=mask(b),seen=new Set([s0]), supports=[[s0,""]];
 for(let i=0;i<supports.length;i++){
  const [s,w]=supports[i];
  for(let t=0;t<M.length;t++){
   let z=0;for(let r=0;r<n;r++)if(M[t][r].some((v,c)=>v&&(s&(1<<c))))z|=1<<r;
   if(!seen.has(z)){seen.add(z);supports.push([z,String(t)+w]);}
  }
 }
 return {basis,supports,mask};
}
const minlen=(x,y)=>x===null?y:y===null?x:Math.min(x,y);
function cert(C,x,y){
 let r=null,s=null;const w=wedge(x,y),xm=C.mask(x),ym=C.mask(y);
 for(const [v,label] of C.basis)if(dot(v,w)!==0n)r=minlen(r,label.length);
 for(const [v,label] of C.supports)if(Boolean(v&xm)!==Boolean(v&ym))s=minlen(s,label.length);
 return [r,s];
}
// Independent exhaustive direct integer word evaluation for ratios.
function allColumns(M,a,b,depth){
 const q=[[a,b,0]];for(let i=0;i<q.length;i++){
 const [u,v,d]=q[i];if(d<depth)for(const T of M)q.push([mv(T,u),mv(T,v),d+1]);}return q;
}
// Independent forward support-pair oracle; Boolean transitions evaluated as integer row products.
function supportOracle(M,b,x,y){
 const bin=v=>v.map(e=>e?1n:0n),row=(v,T)=>T[0].map((_,j)=>v.reduce((s,e,i)=>s+e*T[i][j],0n));
 const q=[[bin(x),bin(y),0]],seen=new Set();
 for(let i=0;i<q.length;i++){
  const [u,v,d]=q[i],k=u.join("")+"/"+v.join("");
  if(seen.has(k))continue;seen.add(k);
  if(Boolean(dot(u,b))!==Boolean(dot(v,b)))return d;
  for(const T of M)q.push([bin(row(u,T)),bin(row(v,T)),d+1]);
 }return null;
}
let stats={systems:0,pairs:0,ratioWordChecks:0,supportOracleCalls:0,equivalent:0,ratioOnlyFalseAccepts:0,definedOnlyFalseAccepts:0,emptyWordFalseAccepts:0,maxFirstRatioDisagreement:0,maxFirstDefinedDisagreement:0,basisRankHistogram:{},maxSupportSets:0,signatureComparisons:0,maxFirstRatioWithEqualSupport:0};
let late=null,lateSupport=null,lateDefinedRatio=null,full=[];
function run(M,a,b,states){
 const n=a.length,D=n*(n-1)/2,C=compile(M,a,b),cols=allColumns(M,a,b,D-1);
 stats.systems++;const k=C.basis.length;stats.basisRankHistogram[k]=(stats.basisRankHistogram[k]||0)+1;
 stats.maxSupportSets=Math.max(stats.maxSupportSets,C.supports.length);
 const scores=states.map(x=>cols.map(([u,v])=>[dot(x,u),dot(x,v)]));
 const signatures=states.map(x=>{
  const probs=C.basis.map(([_,w])=>{
   let u=a,v=b;for(let k=w.length-1;k>=0;k--){u=mv(M[Number(w[k])],u);v=mv(M[Number(w[k])],v);}
   const p=dot(x,u),q=dot(x,v),g=gcd(p,q);return q===0n?"U":(p/g)+"/"+(q/g);
  });
  return probs.join(",")+";"+C.supports.map(([v])=>Boolean(v&C.mask(x))?1:0).join("");
 });
 let rows=[];
 for(let i=0;i<states.length;i++)for(let j=i+1;j<states.length;j++){
  const x=states[i],y=states[j],out=cert(C,x,y);let r=null;
  for(let h=0;h<cols.length;h++){
   const [p,q]=scores[i][h],[s,t]=scores[j][h];stats.ratioWordChecks++;
   if(p*t!==s*q&&r===null)r=cols[h][2];
  }
  const s=supportOracle(M,b,x,y);stats.supportOracleCalls++;stats.pairs++;
  if(out[0]!==r||out[1]!==s)throw Error("oracle disagreement "+JSON.stringify([out,r,s]));
  stats.signatureComparisons++;if((signatures[i]===signatures[j])!==(r===null&&s===null))throw Error("signature mismatch");
  if(r===null&&s===null)stats.equivalent++;
  if(r!==null&&s===null&&r>stats.maxFirstRatioWithEqualSupport){stats.maxFirstRatioWithEqualSupport=r;lateDefinedRatio={M,a,b,x,y,firstRatioWordLength:r};}
  if(r===null&&s!==null)stats.ratioOnlyFalseAccepts++;
  if(r!==null&&s===null)stats.definedOnlyFalseAccepts++;
  const first=minlen(r,s);if(first!==null&&first>0)stats.emptyWordFalseAccepts++;
  if(r!==null&&r>stats.maxFirstRatioDisagreement){stats.maxFirstRatioDisagreement=r;late={M,a,b,x,y,firstRatioWordLength:r,firstDefinedWordLength:s};}
  if(s!==null&&s>stats.maxFirstDefinedDisagreement){stats.maxFirstDefinedDisagreement=s;lateSupport={M,a,b,x,y,firstDefinedWordLength:s,firstRatioWordLength:r};}
  if(typeof process!=="undefined"&&process.argv.includes("--full"))rows.push([i,j,r,s]);
 }
 if(typeof process!=="undefined"&&process.argv.includes("--full"))full.push({M,a,b,states,basis:C.basis,supports:C.supports,rows});
 return C;
}
const B=x=>x.map(BigInt),diag=x=>x.map((v,i)=>x.map((_,j)=>i===j?BigInt(v):0n));
const explicit1=[diag([1,1,2,2])],a1=B([1,0,1,0]),b1=B([1,1,1,1]),x1=B([1,1,0,0]),y1=B([0,0,1,1]);
const c1=run(explicit1,a1,b1,[x1,y1]);
const explicit2=[diag([1,0])],a2=B([1,1]),b2=B([1,1]),x2=B([1,0]),y2=B([0,1]);
const c2=run(explicit2,a2,b2,[x2,y2]);
const chain=[B([1,0,0,0]),B([1,0,0,0]),B([0,1,0,0]),B([0,0,1,0])];
run([chain],B([1,0,0,0]),B([1,1,1,1]),[B([0,0,1,0]),B([0,0,0,1])]);
for(let f=0;f<600;f++){
 const n=2+f%3,M=Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},()=>BigInt(rand(5)<2?1+rand(2):0))));
 const b=B(Array.from({length:n},()=>rand(3)?1:0)),a=b.map(v=>v*BigInt(rand(2)));
 const states=Array.from({length:(1<<n)-1},(_,i)=>B(Array.from({length:n},(_,j)=>((i+1)>>j)&1)));
 states.push(B(Array.from({length:n},()=>1+rand(3))));
 run(M,a,b,states);
}
const supportOnly=lateSupport;
const supportOnlyC=run(supportOnly.M,supportOnly.b,supportOnly.b,[supportOnly.x,supportOnly.y]);
const stringify=(x)=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v,2);
const output={seed:4152026,...stats,lateWitness:late,lateSupport,lateDefinedRatio,supportOnlyCertificate:cert(supportOnlyC,supportOnly.x,supportOnly.y),likelihoodExample:{certificate:cert(c1,x1,y1),emptyMasses:[dot(x1,b1),dot(y1,b1)],nextMasses:[dot(x1,mv(explicit1[0],b1)),dot(y1,mv(explicit1[0],b1))]},undefinedExample:{certificate:cert(c2,x2,y2),note:"cross-products vanish but one continuation is undefined"}};
if(typeof process!=="undefined"&&process.argv.includes("--full"))output.full=full;
console.log(stringify(output));
