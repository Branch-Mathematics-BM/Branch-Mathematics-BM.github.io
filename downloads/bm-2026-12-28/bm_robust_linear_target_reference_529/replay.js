"use strict";
const full=process.argv.includes("--full");
const ck=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]}
const z=R(0),one=R(1),add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),abs=a=>a[0]<0n?neg(a):a,cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0},eq=(a,b)=>cmp(a,b)===0,min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b,txt=a=>a==null?null:a[1]===1n?String(a[0]):a.join("/"),vtxt=v=>v&&v.map(txt);
const det=(a,b)=>a[0]*b[1]-a[1]*b[0],nonzero=a=>a[0]!==0||a[1]!==0,dot=(a,x)=>add(mul(R(a[0]),x[0]),mul(R(a[1]),x[1]));
const allSub=(m,s)=>{let ar=[];for(let i=0;i<1<<m;i++){let a=[];for(let j=0;j<m;j++)if(i>>j&1)a.push(j);if(a.length===s)ar.push(a)}return ar};
function solve(a,b,u,v){let d=R(det(a,b));return [div(sub(mul(u,R(b[1])),mul(v,R(a[1]))),d),div(sub(mul(v,R(a[0])),mul(u,R(b[0]))),d)]}
function range(A,b,c,S,y){
 // independent primal shifted-strip intersect; null endpoints denote unbounded.
 let i0=S.find(i=>nonzero(A[i]));if(i0===undefined){if(S.some(i=>cmp(abs(y[i]),b[i])>0))return {ok:false};return nonzero(c)?{ok:true,lo:null,hi:null}:{ok:true,lo:z,hi:z,hiX:[z,z]}}
 let a=A[i0],rank2=S.some(i=>det(a,A[i]));
 if(!rank2){
  let j=a[0]!==0?0:1,lo=null,hi=null;
  for(let i of S){if(!nonzero(A[i])){if(cmp(abs(y[i]),b[i])>0)return {ok:false};continue}
   let lam=R(A[i][j],a[j]),l=div(sub(y[i],b[i]),lam),h=div(add(y[i],b[i]),lam);if(cmp(l,h)>0)[l,h]=[h,l];lo=lo===null?l:max(lo,l);hi=hi===null?h:min(hi,h)}
  if(cmp(lo,hi)>0)return {ok:false};if(det(a,c))return {ok:true,lo:null,hi:null};
  let fac=R(c[j],a[j]),L=mul(fac,lo),H=mul(fac,hi),t=hi;if(cmp(L,H)>0){[L,H]=[H,L];t=lo}
  let x=[z,z];x[j]=div(t,R(a[j]));return {ok:true,lo:L,hi:H,hiX:x}
 }
 let lo=null,hi=null,hiX=null,vertices=0;
 for(let a0=0;a0<S.length;a0++)for(let b0=a0+1;b0<S.length;b0++){
  let i=S[a0],j=S[b0];if(!det(A[i],A[j]))continue;
  for(let si of [-1,1])for(let sj of [-1,1]){
   let x=solve(A[i],A[j],add(y[i],mul(R(si),b[i])),add(y[j],mul(R(sj),b[j])));
   if(S.some(t=>cmp(abs(sub(dot(A[t],x),y[t])),b[t])>0))continue;
   let v=dot(c,x);vertices++;lo=lo===null?v:min(lo,v);if(hi===null||cmp(v,hi)>0){hi=v;hiX=x}
  }
 }
 return hi===null?{ok:false}:{ok:true,lo,hi,hiX,vertices}
}
function dual(A,b,c,S){
 if(!nonzero(c))return {cost:z,support:[],w:[]};
 let best=null;
 function cand(ii,w){let sum=[z,z];for(let j=0;j<2;j++)for(let n=0;n<ii.length;n++)sum[j]=add(sum[j],mul(R(A[ii[n]][j]),w[n]));ck(eq(sum[0],R(c[0]))&&eq(sum[1],R(c[1])),"dual constraint");let cost=w.reduce((s,v,j)=>add(s,mul(abs(v),b[ii[j]])),z);if(!best||cmp(cost,best.cost)<0)best={cost,support:ii,w}}
 for(let i of S)if(nonzero(A[i])&&!det(A[i],c)){let j=A[i][0]?0:1;cand([i],[R(c[j],A[i][j])])}
 for(let a=0;a<S.length;a++)for(let d=a+1;d<S.length;d++){let i=S[a],j=S[d];if(!det(A[i],A[j]))continue;let w=solve([A[i][0],A[j][0]],[A[i][1],A[j][1]],R(c[0]),R(c[1]));cand([i,j],w)}
 return best
}
function unionRange(A,b,c,k,y){
 let lo=null,hi=null,unbounded=false,admit=0;
 for(let S of allSub(A.length,A.length-k)){let r=range(A,b,c,S,y);if(!r.ok)continue;admit++;if(r.hi===null){unbounded=true;continue}lo=lo===null?r.lo:min(lo,r.lo);hi=hi===null?r.hi:max(hi,r.hi)}
 return {ok:admit>0,lo:unbounded?null:lo,hi:unbounded?null:hi,admit}
}
function nullVector(A,c,S){let a=S.map(i=>A[i]).find(nonzero);let d=a?[R(-a[1]),R(a[0])]:c.map(x=>R(x));ck(!eq(dot(c,d),z)&&S.every(i=>eq(dot(A[i],d),z)),"null witness");return d}
function witness(A,b,c,k,S,x){let plus=x,minus=x.map(neg),set=new Set(S),outside=A.map((_,i)=>i).filter(i=>!set.has(i)),p=new Set(outside.slice(0,k)),y=A.map((a,i)=>set.has(i)?z:p.has(i)?dot(a,plus):dot(a,minus));
 const bad=t=>A.filter((a,i)=>cmp(abs(sub(y[i],dot(a,t))),b[i])>0).length;ck(bad(plus)<=k&&bad(minus)<=k,"witness shared datum");return {y,bad:[bad(plus),bad(minus)]}
}
const stats={matrices:0,contracts:0,subsetPrimalDual:0,finiteSubset:0,infiniteSubset:0,exactSubset:0,feasibleVertexVisits:0,finiteContracts:0,unboundedContracts:0,exactContracts:0,targetOnlyContracts:0,midpointWitnesses:0,decoderChecks:0,decoderSubsetAdmits:0,ordinaryDataChecks:0,impossibleData:0,pairCompatibilityChecks:0,goodSetPairChecks:0,distanceChecks:0,zeroErrorSpanChecks:0,disconnectedDecoderWitnesses:0};
const raw={contracts:[],pairChecks:[],examples:[]};
const types=[[0,0],[1,0],[0,1],[1,1],[1,-1],[2,1],[2,0]],targets=[[0,0],[1,0],[0,1],[1,1]],matrices=[];
function gen(start,m,a){if(!m){matrices.push(a);return}for(let i=start;i<types.length;i++)gen(i,m-1,[...a,types[i]])}
for(let m=1;m<=4;m++)gen(0,m,[]);
const extra=[[[1,0],[1,0],[1,0],[0,0],[0,0]],[[1,0],[0,1],[1,1],[1,-1],[2,1]],[[1,0],[1,0],[0,1],[0,1],[0,0]],[[1,0],[1,0],[2,0]],[[1,0],[0,1],[1,1],[2,0],[0,2]]];matrices.push(...extra);
const grid=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)grid.push([R(x),R(y)]);
for(let A of matrices){
 let m=A.length,Z=A.map(()=>z),subsetCache=Array.from({length:m+1},(_,i)=>allSub(m,i));stats.matrices++;
 for(let mode=0;mode<3;mode++){
  let b=A.map((_,i)=>R(mode===0?0:mode===1?1:[0,1,2][i%3]));
  for(let c of targets){
   let zeroDistance=nonzero(c)?m+1:Infinity;
   if(nonzero(c))for(let s=0;s<=m;s++)for(let S of subsetCache[s])if(!dual(A,Z,c,S))zeroDistance=Math.min(zeroDistance,m-s);
   for(let k=0;k<=Math.min(2,m);k++){
    let s=Math.max(0,m-2*k),worst=null,arg=null,x=null,certificate=null,subRows=[];
    for(let S of subsetCache[s]){
     let primal=range(A,b,c,S,Z),d=dual(A,b,c,S);ck(primal.ok,"centered feasible");stats.subsetPrimalDual++;stats.feasibleVertexVisits+=primal.vertices||0;
     ck((primal.hi===null)===(d===null),"bounded iff dual feasible");
     if(!d){stats.infiniteSubset++;if(arg===null||worst!==null){worst=null;arg=S;x=null;certificate=null}}
     else {stats.finiteSubset++;ck(eq(primal.hi,d.cost)&&eq(primal.lo,neg(d.cost)),"primal/dual exact radius");if(eq(d.cost,z))stats.exactSubset++;if(arg===null||worst!==null&&cmp(d.cost,worst)>0){worst=d.cost;arg=S;x=primal.hiX;certificate=d}}
     if(full)subRows.push({S,radius:d?txt(d.cost):"inf",support:d?.support,w:d?vtxt(d.w):undefined});
    }
    ck(arg!==null,"subset");stats.contracts++;
    let fullState=subsetCache[s].every(S=>S.some(i=>S.some(j=>det(A[i],A[j]))));
    if(worst===null){stats.unboundedContracts++;let v=nullVector(A,c,arg);x=v.map(a=>mul(a,R(7)));}else {stats.finiteContracts++;if(eq(worst,z))stats.exactContracts++;if(!fullState&&nonzero(c))stats.targetOnlyContracts++}
    let zeroAble=subsetCache[s].every(S=>dual(A,Z,c,S.filter(i=>!b[i][0]))!==null);ck(zeroAble===(worst!==null&&eq(worst,z)),"zero-error span criterion");stats.zeroErrorSpanChecks++;
    if(mode===0){ck((worst!==null)===(zeroDistance>2*k||!nonzero(c)),"support distance criterion");stats.distanceChecks++}
    let w=witness(A,b,c,k,arg,x),dec=unionRange(A,b,c,k,w.y);stats.midpointWitnesses++;stats.decoderChecks++;stats.decoderSubsetAdmits+=dec.admit;ck(dec.ok,"witness admitted");let v=abs(dot(c,x));
    if(worst!==null){ck(dec.hi!==null&&eq(dec.hi,worst)&&eq(dec.lo,neg(worst))&&eq(v,worst),"attained minimax diameter")}
    else if(dec.hi!==null)ck(cmp(dec.hi,v)>=0&&cmp(dec.lo,neg(v))<=0,"unbounded global witness");
    // Independent arbitrary-data decoder check, sometimes impossible.
    if((stats.contracts-1)%11===0){
     let y=A.map((a,i)=>add(dot(a,[R(1),R(-2)]),R((i*3+mode+k)%7-3))),o=unionRange(A,b,c,k,y);stats.ordinaryDataChecks++;if(!o.ok)stats.impossibleData++;else if(worst!==null)ck(o.hi!==null&&cmp(sub(o.hi,o.lo),mul(R(2),worst))<=0,"ordinary datum width");
    }
    if(full)raw.contracts.push({A,b:vtxt(b),c,k,s,radius:worst===null?"inf":txt(worst),distance:nonzero(c)?zeroDistance:"inf",fullState,arg,certificate:certificate?{support:certificate.support,w:vtxt(certificate.w)}:null,x:vtxt(x),y:vtxt(w.y),bad:w.bad,decoder:{lo:txt(dec.lo),hi:txt(dec.hi),admit:dec.admit},subsets:subRows});
    const named=extra.findIndex(E=>JSON.stringify(E)===JSON.stringify(A));
    if(named>=0&&mode===1&&k===1&&nonzero(c))raw.examples.push({named,A,c,k,radius:worst===null?"inf":txt(worst),fullState,arg,certificate:certificate?{support:certificate.support,w:vtxt(certificate.w)}:null});
   }
  }
  // Independent literal overlap of all possible good-set pairs, on a small finite grid.
  if((stats.matrices-1)%13===0)for(let k=0;k<=Math.min(2,m);k++){
   let G=subsetCache[m-k],count=0,pass=0;
   for(let a=0;a<grid.length;a++)for(let d=a;d<grid.length;d++){
    let x=grid[a],x2=grid[d],compatible=A.map((r,i)=>cmp(abs(sub(dot(r,x),dot(r,x2))),mul(R(2),b[i]))<=0),formula=compatible.filter(Boolean).length>=Math.max(0,m-2*k),literal=false;
    for(let S of G)for(let T of G){stats.goodSetPairChecks++;if(S.every(i=>!T.includes(i)||compatible[i]))literal=true}
    ck(formula===literal,"literal shared observation");stats.pairCompatibilityChecks++;count++;if(formula)pass++;
   }
   if(full)raw.pairChecks.push({A,b:vtxt(b),k,count,pass});
  }
 }
}
// A minimax estimate may be outside the admissible target set even at finite worst-case radius.
const exA=[[1,0],[1,0],[1,0]],exB=[one,one,one],exY=[R(0),R(2),R(4)],exC=[1,0],ex=unionRange(exA,exB,exC,1,exY);
ck(ex.ok&&eq(ex.lo,R(1))&&eq(ex.hi,R(3))&&ex.admit===2,"disconnected receiver");
const mid=div(add(ex.lo,ex.hi),R(2)),midGood=exY.filter((yi,i)=>cmp(abs(sub(yi,mid)),exB[i])<=0).length;
ck(eq(mid,R(2))&&midGood===1,"midpoint not feasible");stats.disconnectedDecoderWitnesses++;
raw.examples.push({name:"disconnected feasible targets",A:exA,b:vtxt(exB),c:exC,k:1,y:vtxt(exY),targets:["1","3"],midpoint:txt(mid),midGood});
const out={run:529,scope:"Scalar target robust linear receiver; arbitrary k corrupt coordinates and nonuniform bounded remaining errors",stats,examples:raw.examples,full};if(full)delete raw.examples;
console.log(JSON.stringify(full?{...out,raw}:out));
