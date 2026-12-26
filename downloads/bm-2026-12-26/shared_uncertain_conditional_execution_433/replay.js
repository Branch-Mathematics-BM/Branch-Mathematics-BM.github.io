"use strict";
const ck=(ok,m)=>{if(!ok)throw Error(m)}, zero=n=>Array(n).fill(0n);
let checks={systems:0,pairs:0,constantPolynomialWords:0,constantCoefficientChecks:0,constantBasisChecks:0,switchingDirectWords:0,switchingBasisChecks:0,supportChecks:0,longerChecks:0,sharedEqual:0,switchEqual:0,strictGap:0};
let seed=4332026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
const add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0n), mv=(M,v)=>M.map(r=>dot(r,v));
const mat=(A,B,t)=>A.map((r,i)=>r.map((a,j)=>t===null?B[i][j]:a+t*B[i][j]));
const ext=(a,b)=>a.flatMap((x,i)=>b.slice(i+1).map((y,k)=>x*y-a[i+1+k]*b[i]));
function extmat(M){let ij=[];for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)ij.push([i,j]);return ij.map(([i,j])=>ij.map(([k,l])=>M[i][k]*M[j][l]-M[i][l]*M[j][k]));}
function spanBasis(Ms,a,b){
 let start=ext(a,b),basis=[],rows=[],C=Ms.map(extmat);
 function admit(v,w){let x=v.slice();for(let [p,r] of rows)if(x[p]){let z=x[p],k=r[p];x=x.map((u,i)=>k*u-z*r[i]);let d=x.reduce(gcd,0n);if(d)x=x.map(u=>u/d)}
 let p=x.findIndex(u=>u!==0n);if(p<0)return;let d=x.reduce(gcd,0n);x=x.map(u=>u/d);rows.push([p,x]);basis.push({v,w});}
 admit(start,[]);for(let k=0;k<basis.length;k++)for(let t=0;t<C.length;t++)admit(mv(C[t],basis[k].v),[t,...basis[k].w]);
 return basis;
}
const eq=(x,y,a,b)=>dot(x,a)*dot(y,b)===dot(x,b)*dot(y,a);
const defined=(x,b)=>dot(x,b)>0n;
const mask=v=>v.reduce((m,x,i)=>m+(x>0n?1<<i:0),0);
function supportBasis(Ms,b){
 let list=[{m:mask(b),w:[]}],seen=new Set([mask(b)]);
 for(let k=0;k<list.length;k++)for(let j=0;j<Ms.length;j++){
 let m=Ms[j].reduce((m,r,i)=>m+(r.some((v,h)=>v>0n&&(list[k].m>>h&1))?1<<i:0),0);
 if(!seen.has(m)){seen.add(m);list.push({m,w:[j,...list[k].w]})}}
 return list;
}
function words(k,L){let a=[[]],layer=[[]];for(let l=1;l<=L;l++){layer=layer.flatMap(w=>Array.from({length:k},(_,j)=>[j,...w]));a.push(...layer)}return a}
function evalWord(Ms,w,v){for(let i=w.length-1;i>=0;i--)v=mv(Ms[w[i]],v);return v;}
function polyWord(AB,w,v){let P=[v];for(let i=w.length-1;i>=0;i--){let [A,B]=AB[w[i]],N=Array.from({length:P.length+1},()=>zero(v.length));for(let j=0;j<P.length;j++){N[j]=add(N[j],mv(A,P[j]));N[j+1]=add(N[j+1],mv(B,P[j]))}P=N}return P;}
function polyCross(P,R,x,y){let C=zero(P.length+R.length-1);for(let i=0;i<P.length;i++)for(let j=0;j<R.length;j++)C[i+j]+=dot(x,P[i])*dot(y,R[j])-dot(y,P[i])*dot(x,R[j]);return C;}
function sample(Ms,a,b){let B=spanBasis(Ms,a,b),S=supportBasis(Ms,b);for(let s of S){ck(mask(evalWord(Ms,s.w,b))===s.m,"support word");checks.supportChecks++}return {B,S};}
const sig=(x,y,B)=>B.every(({v})=>dot(ext(x,y),v)===0n),sup=(x,y,S)=>S.every(({m})=>!!(mask(x)&m)===!!(mask(y)&m));
function run(AB,a,b,X,tag){
 let n=a.length,D=n*(n-1)/2,L=Math.max(0,D-1);
 let samples=Array.from({length:2*L+1},(_,j)=>AB.map(([A,B])=>mat(A,B,BigInt(j+1))));
 let fixedModes=[AB.map(([A])=>A),AB.map(([,B])=>B),AB.map(([A,B])=>mat(A,B,1n))],switchMatrices=fixedModes.flat();
 let sampleCert=samples.map(M=>sample(M,a,b)),modes=fixedModes.map(M=>sample(M,a,b)),sw=sample(switchMatrices,a,b);
 let W=words(AB.length,L), P=W.map(w=>[polyWord(AB,w,a),polyWord(AB,w,b)]);
 // Independent exact product oracle for switching schedules where tractable:
 let WS=n<=3?words(switchMatrices.length,L):null;
 let VP=WS?WS.map(w=>[evalWord(switchMatrices,w,a),evalWord(switchMatrices,w,b)]):null;
 let result={tag,n,D,L,samples:samples.length,constantBasisRanks:sampleCert.map(t=>t.B.length),switchRank:sw.B.length,constantEqual:0,switchEqual:0,strictGap:0};
 checks.systems++;
 for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){
  let x=X[i],y=X[j],direct=true;
  for(let [p,r] of P){let C=polyCross(p,r,x,y);checks.constantPolynomialWords++;checks.constantCoefficientChecks+=C.length;if(C.some(z=>z!==0n))direct=false;}
  let via=sampleCert.every(({B})=>sig(x,y,B));checks.constantBasisChecks+=sampleCert.reduce((s,v)=>s+v.B.length,0);
  ck(via===direct,"constant interpolation");
  let support=modes.every(({S})=>sup(x,y,S)),constant=via&&support;
  let switchCross=sig(x,y,sw.B),switchSupport=sup(x,y,sw.S),sv=switchCross&&switchSupport;
  checks.switchingBasisChecks+=sw.B.length;
  if(VP){let independent=true;for(let [a,b] of VP){if(!eq(x,y,a,b))independent=false;checks.switchingDirectWords++;}ck(independent===switchCross,"switch enumeration");}
  ck(!sv||constant,"switch subset");
  // Independently check sampled longer products for every predicted equality.
  for(let k=0;k<8;k++){
   let w=Array.from({length:L+2+rnd(4)},()=>rnd(AB.length)),t=BigInt(1+rnd(29)),Ms=AB.map(([A,B])=>mat(A,B,t));
   let av=evalWord(Ms,w,a),bv=evalWord(Ms,w,b);
   if(constant)ck(eq(x,y,av,bv)&&defined(x,bv)===defined(y,bv),"longer constant");
   let z=Array.from({length:w.length},()=>rnd(switchMatrices.length)),as=evalWord(switchMatrices,z,a),bs=evalWord(switchMatrices,z,b);
   if(sv)ck(eq(x,y,as,bs)&&defined(x,bs)===defined(y,bs),"longer switch");
   checks.longerChecks+=2;
  }
  checks.pairs++;if(constant){checks.sharedEqual++;result.constantEqual++}if(sv){checks.switchEqual++;result.switchEqual++}if(constant&&!sv){checks.strictGap++;result.strictGap++}
  if(tag==="order"){ck(constant&&!sv,"order separation");let w=[0,AB.length];let av=evalWord(switchMatrices,w,a),bv=evalWord(switchMatrices,w,b);result.separatingWord=w;result.answers=[x,y].map(z=>[String(dot(z,av)),String(dot(z,bv))]);}
  if(tag==="endpoint-support"){ck(via&&!constant&&sup(x,y,modes[2].S),"endpoint support");result.interiorCrossAndSupportEqual=true;}
  if(tag==="endpoint-only"){ck(modes.slice(0,2).every(({B,S})=>sig(x,y,B)&&sup(x,y,S))&&!constant,"endpoint ratio failure");result.bothEndpointEquivalent=true;}
  if(tag==="midpoint"){let s=sample(fixedModes[2],a,b);ck(sig(x,y,s.B)&&sup(x,y,s.S)&&!constant,"midpoint obstruction");result.midpointEquivalent=true;}
 }
 return result;
}
const vec=(n,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n), trans=next=>next.map(i=>vec(next.length,i));
let examples=[];
// States x,y,xGood,yGood,failedStage,yes,no: A then B vs B then A.
examples.push(run([[trans([2,4,6,5,6,5,6]),trans([4,3,5,6,6,5,6])]],vec(7,5),[0n,0n,0n,0n,0n,1n,1n],[vec(7,0),vec(7,1)],"order"));
// Two starts: from x reach yes under A and no under B; y has opposite rule.
examples.push(run([[trans([2,3,2,3]),trans([3,2,2,3])]],vec(4,2),[0n,0n,1n,1n],[vec(4,0),vec(4,1)],"midpoint"));
// Pure-law checks alone miss a cross-order path: y never succeeds.
examples.push(run([[trans([2,4,6,6,6,5,6]),trans([4,4,5,6,6,5,6])]],vec(7,5),[0n,0n,0n,0n,0n,1n,1n],[vec(7,0),vec(7,1)],"endpoint-only"));
// All defined answers equal 1, but pure-law support differs.
examples.push(run([[[[1n,0n],[0n,0n]],[[0n,0n],[0n,1n]]]],[1n,1n],[1n,1n],[vec(2,0),vec(2,1)],"endpoint-support"));
let aggregate={};
for(let i=0;i<240;i++){
 let n=2+i%3,k=1+(i%2),AB=Array.from({length:k},()=>Array.from({length:2},()=>Array.from({length:n},()=>Array.from({length:n},()=>BigInt(rnd(3)===0?1+rnd(3):0)))));
 let b=Array.from({length:n},()=>BigInt(rnd(3))),a=b.map(x=>BigInt(rnd(Number(x)+1)));
 let X=Array.from({length:n},(_,j)=>vec(n,j));X.push(zero(n),Array(n).fill(1n),Array(n).fill(2n));
 let res=run(AB,a,b,X,"seeded");let z=aggregate[n]??={systems:0,constantEqual:0,switchEqual:0,strictGap:0};z.systems++;z.constantEqual+=res.constantEqual;z.switchEqual+=res.switchEqual;z.strictGap+=res.strictGap;
}
console.log(JSON.stringify({checks,examples,aggregate},null,2));
