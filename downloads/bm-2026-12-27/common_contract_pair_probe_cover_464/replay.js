// Run 464. node replay.js [--full]
"use strict";
const full=process.argv.includes("--full");
let seed=464202612; const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const sum=a=>a.reduce((x,y)=>x+y,0), range=n=>Array.from({length:n},(_,i)=>i);
const assert=(p,m)=>{if(!p)throw Error(m)};
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1}return n};
function enumerate(lo,hi,S){const v=[],w=[];function go(i,s){if(i===lo.length){if(!s)w.push(v.slice());return}for(let x=lo[i];x<=hi[i];x++){v[i]=x;go(i+1,s-x)}}go(0,S);return w}
function fixture(id,n,rows,eps,S,law,cost){
 const lo=rows.map(([N,a,b])=>Math.max(0,a+b-N)),hi=rows.map(([N,a,b])=>Math.min(a,b));
 // epsilon is numerator/denominator; gap = (N*x-a*b)/(a*(N-a))
 const good=(i,x)=>{let [N,a,b]=rows[i];return Math.abs(N*x-a*b)*eps[1]<=eps[0]*a*(N-a)};
 const L=lo.map((x,i)=>{while(x<=hi[i]&&!good(i,x))x++;return x});
 const U=hi.map((x,i)=>{while(x>=lo[i]&&!good(i,x))x--;return x});
 return {id,n,rows,eps,S,law,cost,lo,hi,L,U};
}
function box(lo,hi,S){return lo.every((v,i)=>v<=hi[i])&&sum(lo)<=S&&S<=sum(hi)}
function edge(f,i,j){ // either endpoint exits the tolerance interval by one unit
 const {lo,hi,L,U,S}=f;
 if(!box(L,U,S))return false;
 for(let [p,q] of [[i,j],[j,i]])for(let d of [-1,1]){
   let a=L.slice(),b=U.slice(),x=d===1?U[p]:L[p];
   if(x+d<lo[p]||x+d>hi[p])continue;
   a[p]=b[p]=x;
   if(d===1)a[q]=Math.max(a[q],lo[q]+1);
   else b[q]=Math.min(b[q],hi[q]-1);
   if(box(a,b,S))return true;
 }return false;
}
function calc(f){
 const {n,rows,eps,lo,hi,L,U,S,law,cost}=f,bit=(1<<n)-1;
 const w=enumerate(lo,hi,S);assert(w.length>0,"empty base");
 const labels=w.map(x=>+x.some((z,i)=>z<L[i]||z>U[i]));
 // independent classification through pair-table cross product, not L,U.
 for(let k=0;k<w.length;k++){
  let v=w[k],q=+v.some((x,i)=>{let [N,a,b]=rows[i];return Math.abs(x*(N-a)-(b-x)*a)*eps[1]>eps[0]*a*(N-a)});
  assert(q===labels[k],"cross product");
 }
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(edge(f,i,j))E.push((1<<i)|(1<<j));
 const edgesBrute=new Set();
 let mixedPairs=0;
 for(let a=0;a<w.length;a++) for(let b=a+1;b<w.length;b++)if(labels[a]!==labels[b]){
   mixedPairs++;let d=0;for(let i=0;i<n;i++)if(w[a][i]!==w[b][i])d|=1<<i;
   if(pop(d)===2)edgesBrute.add(d);
 }
 assert(E.join(",")===[...edgesBrute].sort((a,b)=>a-b).sort((a,b)=>(a&-a)-(b&-b)||a-b).join(","),"pair edge");
 const hist=[],mask=(m,x)=>range(n).filter(i=>m>>i&1).map(i=>x[i]).join(",");
 let best=null,bestCost=Infinity,bestUnrestricted=Infinity,bestUnrestrictedMask=null, comparisons=0,projections=0,strictHoles=0,allCellComparisons=0,roleComparisons=0;
 const cells=range(16).slice(1).map(m=>({mask:m,physical:m&2?"candidate_only":"not_invoked",representation:m&4?"branch_receipt":"shared_table",evidence:m&8?"authorized_gate":"no_native_gate",response:m&1?"completion_fibre":"shared_table",decisions:0,blocked:0}));
 for(let m=0;m<=bit;m++){
   const groups=new Map();
   w.forEach((x,k)=>{const key=mask(m,x);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(k)});
   let valid=true;const receipt=[];
   for(let [key,ids] of groups){
     let ls=new Set(ids.map(k=>labels[k]));if(ls.size===2)valid=false;
     const v=w[ids[0]], a=lo.slice(),b=hi.slice(),c=L.slice(),d=U.slice();
     for(let i=0;i<n;i++)if(m>>i&1){a[i]=b[i]=v[i];c[i]=Math.max(c[i],v[i]);d[i]=Math.min(d[i],v[i])}
     const nullOK=box(c,d,S);let altOK=false;const bounds=[];
     for(let i=0;i<n;i++){
       let li=Math.max(a[i],S-(sum(b)-b[i])),ui=Math.min(b[i],S-(sum(a)-a[i]));
       bounds.push([li,ui]);if(li<L[i]||ui>U[i])altOK=true;
       const exact=ids.map(k=>w[k][i]);
       assert(li===Math.min(...exact)&&ui===Math.max(...exact),"projection");projections++;
     }
     let support=(nullOK?1:0)|(altOK?2:0),brute=(ls.has(0)?1:0)|(ls.has(1)?2:0);
     assert(support===brute,"support");
     // BM independent execution: carry residual pool and unqueried coordinates, convolve
     // joint (sum, OR of out-of-tolerance); observed result becomes the initial OR.
     let residual=S,seen=0,D=new Map([[0,1]]);
     for(let i=0;i<n;i++)if(m>>i&1){residual-=v[i];seen|=+(v[i]<L[i]||v[i]>U[i])}
     for(let i=0;i<n;i++)if(!(m>>i&1)){
       let next=new Map();
       for(let [s,p] of D)for(let x=lo[i];x<=hi[i];x++){
        let z=(x<L[i]||x>U[i])?2:p;
        next.set(s+x,(next.get(s+x)||0)|z)
       }D=next;
     }
     let bm=seen?2:D.get(residual);assert(bm===support,"BM");
     // Common comparator is deliberately available in every cell: adding a name
     // cannot change the same mathematical target under identical premises.
     // PM gate is evaluated separately, with no new observations introduced.
     const legal=(m&~law)===0;
     const outputs=[];
     for(let cell of cells){
       const z=cell.mask&4?bm:cell.mask&1?support:brute;
       const gate=(cell.mask&8)&&!legal?"rejected":z===1?"null":z===2?"alternative":"unresolved";
       if(gate==="rejected")cell.blocked++;else if(z!==3)cell.decisions++;
       outputs.push([z,gate]);allCellComparisons++;
     }
     for(let m1=1;m1<16;m1++)for(let j=0;j<4;j++)if(!(m1>>j&1)){
       let m2=m1|1<<j;
       assert(outputs[m1-1][0]===outputs[m2-1][0],"edge support");
       if(outputs[m1-1][1]!==outputs[m2-1][1]){
        assert(j===3&&!legal&&outputs[m2-1][1]==="rejected","gate mismatch");strictHoles++;
       }roleComparisons++;
     }
     comparisons++;
     if(full)receipt.push([key,ids,support,bounds,bm,outputs.map(([z,g])=>g==='rejected'?0:z)]);
   }
   let cover=E.every(e=>!!(e&m));
   assert(valid===cover,"cover");
   let cst=sum(cost.filter((_,i)=>m>>i&1));
   if(valid&&cst<bestUnrestricted){bestUnrestricted=cst;bestUnrestrictedMask=m}
   if(valid&&!(m&~law)&&cst<bestCost){bestCost=cst;best=m}
   hist.push(full?{m,valid,cover,cst,receipt}:{m,valid,cover,cst});
 }
 // independent adaptive minimax policy on enumerated worlds. All actual
 // query responses considered, one query per coordinate, no skipping costs.
 const memo=new Map();
 function opt(ids,remaining){
   if(ids.every(k=>labels[k]===labels[ids[0]]))return 0;
   let key=remaining+"|"+ids.join(",");if(memo.has(key))return memo.get(key);
   let best=Infinity;
   for(let i=0;i<n;i++)if(remaining>>i&1){
     let gg=new Map();for(let k of ids){let z=w[k][i];if(!gg.has(z))gg.set(z,[]);gg.get(z).push(k)}
     if(gg.size===1)continue;
     let worst=0;for(let g of gg.values())worst=Math.max(worst,opt(g,remaining^(1<<i)));
     best=Math.min(best,cost[i]+worst);
   }memo.set(key,best);return best;
 }
 let adaptive=opt(range(w.length),law);
 assert(adaptive<=bestCost,"adaptive exceeds fixed");
 assert(Number.isFinite(adaptive)===Number.isFinite(bestCost),"lawfulness");
 // Exact cover optimizer independently search complement independent sets.
 let allCost=sum(cost),maxCost=-Infinity;
 for(let omitted=0;omitted<=bit;omitted++)if((omitted|(bit^law))===omitted&&E.every(e=>(e&omitted)!==e))
   maxCost=Math.max(maxCost,sum(cost.filter((_,i)=>omitted>>i&1)));
 assert(allCost-maxCost===bestCost,"independent set");
 return {id:f.id,worlds:w.length,zeros:labels.filter(x=>!x).length,E,law,cost,best,bestCost:Number.isFinite(bestCost)?bestCost:null,bestUnrestricted,bestUnrestrictedMask,adaptive:Number.isFinite(adaptive)?adaptive:null,mixedPairs,comparisons,projections,allCellComparisons,roleComparisons,gateChanges:strictHoles,adaptiveStates:memo.size,...(full?{fixture:f,w,labels,hist,cells}:{})}
}
let fixtures=[];
// deterministic PRNG using high bits avoids low-bit correlations.
const r=n=>Math.floor(rnd(2**32)/2**32*n);
for(let id=0;id<640;id++){
 let n=3+r(4),rows=range(n).map(()=>{let N=3+r(6);return [N,1+r(N-1),r(N+1)]});
 let eps=[[0,1],[1,5],[1,3],[1,2],[2,3]][r(5)];
 let lo=rows.map(([N,a,b])=>Math.max(0,a+b-N)),hi=rows.map(([N,a,b])=>Math.min(a,b)),S=sum(lo)+r(sum(hi)-sum(lo)+1);
 if(id>=340){ // deliberately retain a feasible null without preselecting the alternative
  const f=fixture(id,n,rows,eps,S,0,range(n).map(()=>1));
  if(!f.L.every((x,i)=>x<=f.U[i])){id--;continue}
  S=sum(f.L)+r(sum(f.U)-sum(f.L)+1);
 }
 let law=id%3===0?(1<<n)-1:r(1<<n),cost=range(n).map(()=>1+r(5));
 fixtures.push(fixture(id,n,rows,eps,S,law,cost))
}
let out=fixtures.map(calc);
const metrics={fixtures:out.length,worlds:sum(out.map(x=>x.worlds)),mixedFixtures:out.filter(x=>x.zeros&&x.zeros<x.worlds).length,pairEdges:sum(out.map(x=>x.E.length)),mixedPairs:sum(out.map(x=>x.mixedPairs)),receipts:sum(out.map(x=>x.comparisons)),projections:sum(out.map(x=>x.projections)),allCellComparisons:sum(out.map(x=>x.allCellComparisons)),roleComparisons:sum(out.map(x=>x.roleComparisons)),gateChanges:sum(out.map(x=>x.gateChanges)),lawfulImpossible:out.filter(x=>x.bestCost===null).length,adaptiveStrict:out.filter(x=>x.bestCost!==null&&x.adaptive<x.bestCost).length,adaptiveStates:sum(out.map(x=>x.adaptiveStates))};
const pick=p=>{let z=out.find(p);return z?{...z,fixture:fixtures[z.id]}:null};
console.log(JSON.stringify({metrics,adaptiveWitness:pick(x=>x.bestCost!==null&&x.adaptive<x.bestCost),lawfulWitness:pick(x=>x.bestCost===null),...(full?{out}:{})}));
