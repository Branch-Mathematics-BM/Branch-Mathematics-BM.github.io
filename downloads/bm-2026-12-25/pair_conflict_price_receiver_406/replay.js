"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full"), ledger=[];
let seed=406;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
const assert=(x,m)=>{if(!x)throw Error(m)};
const C={pairSystems:0,unitQueries:0,weightedQueries:0,subsetFeasibilityChecks:0,negativeCycleRelaxations:0,scoreUpdates:0,splitChecks:0,witnessChecks:0,regularFamilies:0,regularSubsetRankChecks:0,exactCoverFamilies:0,fullSixFamilies:0,commonDeletionFits:0,toleranceOneFits:0};
// Rows are [u,v,b,d,positive integer price], already scaled to sums.
function infeasible(n,rows){
 let z=Array(2*n).fill(0), arcs=[];
 for(let [u,v,b,d] of rows){
  arcs.push([2*v+1,2*u,b+d],[2*u+1,2*v,b+d],[2*v,2*u+1,-b+d],[2*u,2*v+1,-b+d]);
 }
 for(let k=0;k<2*n;k++){
  let change=false;
  for(let [a,b,w] of arcs){C.negativeCycleRelaxations++;if(z[b]>z[a]+w){z[b]=z[a]+w;change=true}}
  if(!change)return false;
 }return true;
}
function oracle(n,rows){
 let unit=Infinity,weighted=Infinity;
 for(let mask=1;mask<(1<<rows.length);mask++){
  let r=rows.filter((_,i)=>(mask>>i)&1), price=r.reduce((s,e)=>s+e[4],0);
  if(r.length>=unit&&price>=weighted)continue;
  C.subsetFeasibilityChecks++;
  if(infeasible(n,r)){unit=Math.min(unit,r.length);weighted=Math.min(weighted,price)}
 }return [unit,weighted];
}
function receiver(n,rows,weighted){
 let costs=rows.map(r=>weighted?r[4]:1), H=costs.slice().sort((a,b)=>b-a).slice(0,n+1).reduce((a,b)=>a+b,0);
 // table indexed by cost, step parity, initial sign, initial vertex, final vertex.
 const W=4*n*n,idx=(p,s,u,v)=>((p*2+s)*n+u)*n+v, D=Array.from({length:H+1},()=>Array(W).fill(null));
 for(let s=0;s<2;s++)for(let u=0;u<n;u++)D[0][idx(0,s,u,u)]={score:0,path:[]};
 for(let h=0;h<=H;h++)for(let p=0;p<2;p++)for(let s=0;s<2;s++)for(let u=0;u<n;u++){
  let sign=(s===0?1:-1)*(p===0?1:-1);
  for(let i=0;i<rows.length;i++){
   let [a,b,y,d]=rows[i],j=h+costs[i];if(j>H)continue;
   for(let [w,v] of (a===b?[[a,b]]:[[a,b],[b,a]])){
    let old=D[h][idx(p,s,u,w)];if(!old)continue;
    let k=idx(1-p,s,u,v),score=old.score+sign*y-d;C.scoreUpdates++;
    if(!D[j][k]||score>D[j][k].score)D[j][k]={score,path:old.path.concat([[i,sign]])};
   }
  }
 }
 function certify(h,path){
  let lam=Array(rows.length).fill(0),used=new Set(), walkScore=0;
  for(let [i,s] of path){lam[i]+=s;used.add(i);walkScore+=s*rows[i][2]-rows[i][3]}
  let sum=Array(n).fill(0),score=0,cost=0;
  for(let i=0;i<rows.length;i++){let [u,v,b,d]=rows[i];sum[u]+=lam[i];sum[v]+=lam[i];score+=lam[i]*b-Math.abs(lam[i])*d}
  for(const i of used)cost+=costs[i];
  assert(sum.every(x=>x===0)&&score>=walkScore&&walkScore>0&&cost<=h,"invalid walk certificate");
  assert(infeasible(n,[...used].map(i=>rows[i])),"oracle rejects certificate");
  assert(cost===h,"first successful budget should use exact cost");
  C.witnessChecks++;return {cost:h,walk:path,ids:[...used].sort((a,b)=>a-b),score};
 }
 for(let h=1;h<=H;h++){
  for(let u=0;u<n;u++)for(let s=0;s<2;s++){
   let X=D[h][idx(0,s,u,u)];if(X&&X.score>0)return certify(h,X.path);
  }
  for(let a=1;a<h;a++)for(let b=1;b<=h-a;b++){
   let p=h-a-b;
   for(let u=0;u<n;u++)for(let v=0;v<n;v++)for(let s=0;s<2;s++)for(let parity=0;parity<2;parity++){
    C.splitChecks++;
    let A=D[a][idx(1,s,u,u)],P=D[p][idx(parity,1-s,u,v)],B=D[b][idx(1,parity===0?1-s:s,v,v)];
    if(A&&P&&B&&A.score+2*P.score+B.score>0)return certify(h,A.path.concat(P.path,B.path,P.path.slice().reverse()));
   }
  }
 }return {cost:Infinity};
}
function test(n,rows,doWeighted,label){
 C.pairSystems++;let [u,w]=oracle(n,rows),A=receiver(n,rows,false);
 assert(A.cost===u,"unit oracle mismatch");C.unitQueries++;
 let B=doWeighted?receiver(n,rows,true):null;
 if(B){assert(B.cost===w,"weighted oracle mismatch");C.weightedQueries++}
 if(full)ledger.push({label,n,rows,unit:A,weighted:B});
 return {unit:Number.isFinite(A.cost)?A:null,weighted:B&&Number.isFinite(B.cost)?B:null};
}
const types=[[0,0],[1,1],[2,2],[0,1],[0,2],[1,2]];
for(let code=0;code<4096;code++){
 let a=code,base=[];for(const [u,v] of types){let d=a%4;a=Math.floor(a/4);if(d)base.push([u,v,d-2])}
 for(let tol=0;tol<3;tol++)test(3,base.map(([u,v,b])=>[u,v,b,tol,1]),false,"exhaustive");
}
for(let t=0;t<1200;t++){
 let n=1+rand(5),m=1+rand(9),rows=[];
 for(let i=0;i<m;i++)rows.push([rand(n),rand(n),rand(13)-6,rand(5),1+rand(5)]);
 test(n,rows,true,"random");
}
const bridge=test(2,[[0,0,0,0,1],[1,1,0,0,1],[0,1,1,0,1]],true,"bridge"),tradeoff=test(3,[[0,0,0,0,10],[0,0,2,0,10],[1,1,0,0,1],[2,2,0,0,1],[1,2,1,0,1]],true,"weightedTradeoff");
assert(bridge.unit.cost===3&&bridge.unit.walk.length===4&&tradeoff.unit.cost===2&&tradeoff.weighted.cost===3,"examples");
// Exact rational span oracle by integer row operations.
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n};
function rank(A){A=A.map(row=>row.map(BigInt));let r=0;for(let c=0;c<6&&r<A.length;c++){
 let k=r;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];
 for(let i=r+1;i<A.length;i++)if(A[i][c]){let a=A[r][c],b=A[i][c];for(let j=c;j<6;j++)A[i][j]=a*A[i][j]-b*A[r][j];let g=A[i].reduce((g,v)=>gcd(g,v),0n);if(g>1n)A[i]=A[i].map(x=>x/g)}r++;
 }return r}
let triples=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)triples.push(Array.from({length:6},(_,x)=>+(x===i||x===j||x===k)));
const ones=Array(6).fill(1),pop=x=>{let s=0;while(x){s+=x&1;x>>>=1}return s};
let hist={};
function checkFamily(F){
 if(ones.some((_,i)=>F.reduce((s,r)=>s+r[i],0)!==3))return;
 C.regularFamilies++;let min=7;for(let mask=1;mask<64;mask++){let rows=F.filter((_,i)=>(mask>>i)&1),r=rank(rows);C.regularSubsetRankChecks++;if(rank([...rows,ones])===r)min=Math.min(min,pop(mask))}
 let cover=F.some(a=>F.some(b=>a.every((x,i)=>x+b[i]===1)));
 assert((cover&&min===2)||(!cover&&min===6),"regular family classification");
 if(cover)C.exactCoverFamilies++;else C.fullSixFamilies++;
 hist[10+min]=(hist[10+min]||0)+1;
 if(full)ledger.push({label:"regularTriples",F,minConflict:10+min,cover});
}
function choose(start,F){if(F.length===6){checkFamily(F);return}for(let i=start;i<=triples.length-(6-F.length);i++)choose(i+1,F.concat([triples[i]]))}
choose(0,[]);
assert(C.regularFamilies===330&&C.exactCoverFamilies===300&&C.fullSixFamilies===30,"family counts");
// Connected K4 subdivision, incidence equations for private end variables.
// Solve arbitrary compatible demand or any one missing equation via a tree rooted at missing row.
const E=[];for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)E.push([u,v]);
let ends=[];E.forEach(([u,v],i)=>{ends.push([i,6+u],[i,6+v])});
function flow(demand,root){
 let rem=demand.slice(),tree=[],seen=new Set([root]),stack=[root],h=Array(12).fill(0);
 for(let i=0;i<stack.length;i++){let u=stack[i];ends.forEach(([a,b],j)=>{let v=a===u?b:b===u?a:-1;if(v>=0&&!seen.has(v)){seen.add(v);stack.push(v);tree.push([u,v,j])}})}
 assert(seen.size===10,"connected");
 for(let [parent,child,j] of tree.reverse()){let sign=ends[j][0]===child?1:-1;h[j]=rem[child]*sign;rem[parent]+=rem[child]}
 let actual=Array(10).fill(0);ends.forEach(([a,b],j)=>{actual[a]+=h[j];actual[b]-=h[j]});
 assert(actual.every((v,i)=>i===root||v===demand[i]),"incidence fit");return {h,actual};
}
for(let missing=0;missing<10;missing++){let d=[36,0,0,0,0,0,0,0,0,0];flow(d,missing);C.commonDeletionFits++}
let d=[32,-4,-4,-4,-4,-4,-3,-3,-3,-3]; // means target-1 on edges, item=1; vertex mean=1, signed.
let tol=flow(d,0);assert(tol.actual.every((x,i)=>x===d[i]),"full fit");C.toleranceOneFits++;
const out={run:406,seed:406,counts:C,regularSixItemMinimumHistogram:hist,examples:{bridge,tradeoff,toleranceOnePrivateValues:tol.h},scope:"Unrestricted real unknowns, equal-weight pairs or singles, rational targets/tolerances; positive integral certificate prices. General triples hardness by regular exact cover; no P vs NP resolution."};
if(full)out.ledger=ledger;console.log(JSON.stringify(out,null,2));
