"use strict";
const full=process.argv.includes("--full"), raw={fixtures:[],queries:[],boxes:[],chains:[],curve:[]};
const C={fixtures:0,targets:0,attained:0,closureOnly:0,outside:0,undefinedTargets:0,guardBlocked:0,boxes:0,boxAttained:0,boxClosureOnly:0,strictBoxRejected:0,greedyStages:0,oracleTransitions:0,oracleVertexTrials:0,oracleVertices:0,clipCandidates:0,coneComparisons:0,tailGuardCases:0,scaleWitnessChecks:0,marginalFalse:0,chainChecks:0,curveChecks:0};
function ck(x,m){if(!x)throw Error(m)}
const sum=x=>{let y=x.reduce((a,b)=>a+b,0);ck(Number.isSafeInteger(y),"integer sum");return y},dot=(a,b)=>sum(a.map((x,i)=>{let y=x*b[i];ck(Number.isSafeInteger(y),"integer product");return y})),gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const canon=x=>{ck(x.every(Number.isSafeInteger),"integer ray");let g=x.reduce(gcd,0);return g?x.map(v=>v/g):null};
const bits=(n)=>Array.from({length:n},(_,i)=>1<<i);
const combCache=new Map();
function comb(n,k){let key=n+":"+k;if(combCache.has(key))return combCache.get(key);let ans=[];function go(a,j){if(a.length===k){ans.push(a);return}for(let i=j;i<=n-(k-a.length);i++)go([...a,i],i+1)}go([],0);combCache.set(key,ans);return ans}
function det(A){if(!A.length)return 1;if(A.length===1)return A[0][0];if(A.length===2)return A[0][0]*A[1][1]-A[0][1]*A[1][0];return sum(A[0].map((x,j)=>(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)))))}
function keys(v){return [...new Set(v.map(x=>x.join(",")))].sort()}
function normalize(v){let m=new Map();for(let x of v){let r=canon(x);if(r)m.set(r.join(","),r)}return [...m.values()]}
const rowMask=(x,rows)=>{let m=0;x.forEach((v,i)=>{if(v===0)m|=1<<i});rows.forEach((r,i)=>{if(dot(r,x)===0)m|=1<<(x.length+i)});return m};
// Double description: retain balanced pairs, then discard any direction
// whose active face strictly contains another generated ray's active face.
function clip(n,E,I){
 let rays=Array.from({length:n},(_,j)=>Array.from({length:n},(_,i)=>+(i===j))),used=[];
 for(let [r,isEq] of [...E.map(r=>[r,true]),...I.map(r=>[r,false])]){
  let p=[],m=[],next=[];for(let x of rays){let d=dot(r,x);if(!d)next.push(x);else if(d>0){p.push([x,d]);if(!isEq)next.push(x)}else m.push([x,-d])}
  for(let [a,u] of p)for(let [b,v] of m)next.push(a.map((x,i)=>v*x+u*b[i]));
  C.clipCandidates+=next.length;used.push(r);rays=normalize(next);let masks=rays.map(x=>rowMask(x,used));
  rays=rays.filter((x,i)=>!masks.some((z,j)=>i!==j&&z!==masks[i]&&(z&masks[i])===masks[i]));
 }
 return rays;
}
// Independent normalized vertex oracle: enumerate possible positive supports
// and active rows, solve sum(lambda)=1 using integer cofactors, then validate
// every equality and inequality in the original coordinate space.
function oracle(n,E,I){
 let rows=[...E,...I],out=[];
 for(let s=1;s<=Math.min(n,rows.length+1);s++)for(let J of comb(n,s))for(let ids of comb(rows.length,s-1)){
  C.oracleVertexTrials++;
  let A=ids.map(i=>J.map(j=>rows[i][j]));
  let co=J.map((_,j)=>(j%2?-1:1)*det(A.map(r=>r.filter((_,k)=>k!==j))));
  let z=sum(co);if(!z||co.some(x=>x*z<=0))continue;
  let v=Array(n).fill(0);J.forEach((j,k)=>v[j]=co[k]*Math.sign(z));v=canon(v);
  if(E.some(r=>dot(r,v)!==0)||I.some(r=>dot(r,v)<0))continue;
  out.push(v);
 }
 let o=normalize(out);C.oracleVertices+=o.length;return o
}
const maskOf=(v,rows)=>rows.reduce((m,r,i)=>m|(dot(r,v)>0?1<<i:0),0);
const unionMask=(rays,rows)=>rays.reduce((m,v)=>m|maskOf(v,rows),0);
function supportSum(rays,n){return Array.from({length:n},(_,i)=>sum(rays.map(r=>r[i])))}
function prepare(F,G,H,undef){
 const m=F.length,n=F[0].length,J=Array.from({length:n},(_,j)=>j).filter(j=>G.every((r,i)=>!(undef>>i&1)||r[j]===0));
 let restrict=A=>A.map(r=>J.map(j=>r[j])),f=restrict(F),g=restrict(G),h=restrict(H);
 return {m,n:J.length,f,g,h,J,defined:((1<<m)-1)^undef,undef}
}
function solve(P,target,box=false,strict=0){
 const {m,n,f,g,h,defined}=P,req=bits(m).filter(b=>b&defined).map(b=>Math.log2(b)),gr=[...req.map(i=>g[i]),...h];
 let feasible=n>0&&gr.every(r=>r.some(x=>x>0)),base=n?Array(n).fill(1):[];
 const getRows=R=>{let E=[],I=[],strictRows=[];for(let i of req)if(R>>i&1){
   if(!box){const [a,b]=target[i];E.push(f[i].map((x,j)=>b*x-a*g[i][j]));}
   else {const [a,b,c,d]=target[i],low=f[i].map((x,j)=>b*x-a*g[i][j]),hi=f[i].map((x,j)=>c*g[i][j]-d*x);I.push(low,hi);if(strict>>(2*i)&1)strictRows.push(low);if(strict>>(2*i+1)&1)strictRows.push(hi)}
  }return {E,I,strictRows}};
 let memo=new Map(),eligible=feasible;
 function state(R){
  if(memo.has(R))return memo.get(R);
  const {E,I,strictRows}=getRows(R);
  const rays=clip(n,E,I),ind=oracle(n,E,I);C.coneComparisons++;
  ck(JSON.stringify(keys(rays))===JSON.stringify(keys(ind)),"independent cone rays");
  const got=unionMask(rays,g)&R,guard=unionMask(rays,h)===(1<<h.length)-1,strictOK=unionMask(rays,strictRows)===(1<<strictRows.length)-1;
  let masks=[...new Set(ind.map(v=>maskOf(v,g)&R))],all=new Set([0]);for(let q of masks)for(let a of [...all])all.add(a|q);
  const z={R,rays,got,guard,strictOK,all:[...all].filter(Boolean),w:supportSum(rays,n)};memo.set(R,z);return z;
 }
 if(!eligible)return {feasible:false,attained:false,closed:false,depth:null,stages:[],marginal:false};
 if(!defined)return {feasible:true,attained:true,closed:true,depth:0,stages:[],marginal:true};
 const root=state(defined),attained=root.got===defined&&root.guard&&root.strictOK;
 // Strict endpoints are for actual box only; our closure box is its closed
 // hull, not necessarily intersection with the original open box.
 let R=defined,stages=[],witness=[];
 while(R){let s=state(R);if(!s.got)break;stages.push(s.got);witness.push(s.w);R^=s.got}
 const closed=R===0;
 // Exhaustive alternative search over every realizable positive-hit mask;
 // coefficients may use more than one oracle vertex at each stage.
 let bm=new Map([[0,0]]);
 function depth(R){if(bm.has(R))return bm.get(R);let best=Infinity;for(let a of state(R).all){C.oracleTransitions++;best=Math.min(best,1+depth(R^a))}bm.set(R,best);return best}
 const d=depth(defined);ck(closed===Number.isFinite(d)&&(!closed||stages.length===d),"greedy minimum depth");
 ck(!attained||closed,"attainment implies closure");
 let marginal=req.every(i=>state(1<<i).got!==0);
 if(closed){
  C.greedyStages+=stages.length;
  // Verify witnessed first tier for every query. Exact scaled epsilon
  // convergence: leading dot products differ only by tail powers.
  for(let i of req){
   let first=witness.findIndex(v=>dot(g[i],v)>0);ck(first>=0,"positive first tier");
   let lead=witness[first];for(let j=0;j<first;j++){ck(dot(g[i],witness[j])===0&&dot(f[i],witness[j])===0,"earlier tier zero")}
   let gv=dot(g[i],lead),fv=dot(f[i],lead);
   if(!box){let [a,b]=target[i];ck(b*fv===a*gv,"leading ratio");}
   else {let [a,b,c,d]=target[i];ck(b*fv>=a*gv&&d*fv<=c*gv,"leading closed interval")}
   // All guard tags and originally defined denominators positive in trailing base.
   for(let e of [2,8,32]){
    let A=0n,B=0n;for(let j=0;j<witness.length;j++){let weight=BigInt(e)**BigInt(witness.length-j);A+=BigInt(dot(f[i],witness[j]))*weight;B+=BigInt(dot(g[i],witness[j]))*weight;}A+=BigInt(dot(f[i],base));B+=BigInt(dot(g[i],base));
    ck(B>0n,"actual denominator");let N=BigInt(fv)*B-BigInt(gv)*A;N=N<0n?-N:N;
    // tail bound: |ratio-leading| <= sum lower-scale g/(leading-g*leading weight)
    let tail=BigInt(dot(g[i],base));for(let j=first+1;j<witness.length;j++)tail+=BigInt(dot(g[i],witness[j]))*BigInt(e)**BigInt(witness.length-j);
    let scale=BigInt(e)**BigInt(witness.length-first);ck(N*scale<=tail*B,"strict scale error bound");C.scaleWitnessChecks++;
   }
  }
  if(!root.guard)C.tailGuardCases++;
 }
 return {feasible:true,attained,closed,depth:closed?d:null,stages,witness,guardAtRoot:root.guard,marginal,strictOK:root.strictOK,rootHit:root.got,allDepth:[...bm].map(([k,v])=>[k,Number.isFinite(v)?v:null])}
}
let seed=504;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const targets=[[0,1],[1,4],[1,3],[1,2],[2,3],[3,4],[1,1]];
function countTarget(id,P,y){
 let z=solve(P,y);C.targets++;if(P.undef)C.undefinedTargets++;if(!z.feasible)C.guardBlocked++;if(z.attained)C.attained++;else if(z.closed)C.closureOnly++;else C.outside++;if(z.marginal&&!z.closed)C.marginalFalse++;if(full)raw.queries.push({id,undef:P.undef,y,...z});return z
}
for(let id=0;id<126;id++){
 let m=2+rnd(3),n=3+rnd(4),G=Array.from({length:m},()=>Array.from({length:n},()=>rnd(4))),F=G.map(r=>r.map(x=>rnd(x+1))),H=Array.from({length:1+rnd(3)},()=>Array.from({length:n},()=>rnd(3)===0?1:0));
 // Require a nonzero source (including all undefined), plus random strict guards.
 H.push(Array(n).fill(1));C.fixtures++;if(full)raw.fixtures.push({id,F,G,H});
 for(let k=0;k<24;k++){
  let undef=k%5===0?rnd(1<<m):0,P=prepare(F,G,H,undef),y=Array.from({length:m},()=>targets[rnd(targets.length)]);
  // Include attainable seed targets from exact generated source combinations, plus
  // targets at a single dominant ray (may leave coordinates undefined).
  if(k%4===0){let w=Array.from({length:P.n},()=>1+rnd(4));for(let i=0;i<m;i++){let a=dot(P.f[i],w),b=dot(P.g[i],w);if(b)y[i]=[a,b]}}
  if(k%4===1&&P.n){let j=rnd(P.n);for(let i=0;i<m;i++)if(P.g[i][j])y[i]=[P.f[i][j],P.g[i][j]]}
  countTarget(id,P,y);
 }
 for(let k=0;k<5;k++){
  let undef=k===0?rnd(1<<m):0,P=prepare(F,G,H,undef),b=Array.from({length:m},()=>{let x=rnd(7),y=rnd(7);return [...targets[Math.min(x,y)],...targets[Math.max(x,y)]]}),strict=rnd(1<<(2*m));
  let z=solve(P,b,true,strict),w=solve(P,b,true,0);ck(z.closed===w.closed&&(!z.attained||w.attained),"strict box boundary");C.boxes++;if(w.attained)C.boxAttained++;else if(w.closed)C.boxClosureOnly++;if(w.attained&&!z.attained)C.strictBoxRejected++;
  // If all active intervals open at both ends and closed box witness lies
  // strictly inside, ordinary feasibility is exact (the explicit result).
  if(full)raw.boxes.push({id,undef,b,strict,closedBox:w,strictBox:z});
 }
}
// Sharp hierarchy depth: query i sees rays i,i+1, wants zero, final sees
// only last ray and wants one. All strict guards require a positive last ray.
for(let m=1;m<=8;m++){
 let F=Array.from({length:m},()=>Array(m).fill(0)),G=F.map(r=>r.slice());
 for(let i=0;i<m-1;i++){G[i][i]=G[i][i+1]=1;F[i][i+1]=1}G[m-1][m-1]=F[m-1][m-1]=1;
 // Guard and all-defined force trailing ray. For larger m use equality
 // oracle with rows upper up to m-1, exact cofactor sizes still small.
 let H=[Array.from({length:m},(_,i)=>+(i===m-1))],P=prepare(F,G,H,0),y=Array.from({length:m},(_,i)=>[+(i===m-1),1]),z=solve(P,y);
 ck(z.closed&&z.depth===m&&z.attained===(m===1),"sharp depth m");C.chainChecks++;
 if(full)raw.chains.push({m,F,G,H,y,...z});
}
// Curved image: two rays, y1=b/(a+b), y2=b/(2a+b)=y1/(2-y1).
const FG={F:[[0,1],[0,1]],G:[[1,1],[2,1]],H:[[1,1]]},P=prepare(FG.F,FG.G,FG.H,0);
for(let j=0;j<=20;j++){let y=[[j,20],[j,40-j]],z=solve(P,y);ck(z.attained,"curve point");C.curveChecks++;if(full)raw.curve.push({y,z})}
const mid=solve(P,[[1,2],[1,2]]);ck(!mid.closed,"midpoint of endpoints off curve");C.curveChecks++;if(full)raw.curve.push({y:[[1,2],[1,2]],z:mid});
// Closed box singleton at a two-stage unattained limit.
const QP=prepare([[0,1],[0,1]],[[1,1],[0,1]],[[1,1]],0),qbox=[[0,1,0,1],[1,1,1,1]],qz=solve(QP,qbox,true,0);ck(qz.closed&&!qz.attained&&qz.depth===2,"closed box only in closure");C.boxes++;C.boxClosureOnly++;if(full)raw.boxes.push({id:"explicit",F:QP.f,G:QP.g,H:QP.h,b:qbox,strict:0,closedBox:qz});
console.log(JSON.stringify(C));if(full)console.log(JSON.stringify(raw));

