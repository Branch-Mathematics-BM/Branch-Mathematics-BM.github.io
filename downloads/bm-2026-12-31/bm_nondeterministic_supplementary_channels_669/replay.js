const assert=(x,m)=>{checks++;if(!x)throw Error(m)};
let checks=0, seed=666, stats={fixtures:0,states:0,edges:0,pairs:0,relationRounds:0,strongRounds:0,subsetStates:0,traceRounds:0,tracePairNodes:0,traceWitnesses:0,witnessSteps:0,strictWidths:0,traceCoarser:0,nonclosedTracePairs:0};
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}, key=x=>JSON.stringify(x), uniq=x=>[...new Set(x)].sort((a,b)=>a-b), range=n=>Array.from({length:n},(_,i)=>i);
function partition(keys){let m=new Map();return keys.map(k=>{k=key(k);if(!m.has(k))m.set(k,m.size);return m.get(k)})}
function groups(P){return Math.max(...P)+1}
function sameEq(P,Q){return P.every((p,i)=>P.every((q,j)=>(p===q)===(Q[i]===Q[j])))}
function refine(P,fn){let rounds=0;for(;;){let Q=partition(P.map((p,i)=>[p,fn(i,P)]));if(sameEq(P,Q))return [Q,rounds];assert(groups(Q)>groups(P),"strict refinement");P=Q;rounds++}}
function polyMul(a,b){let c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c}
function box(n){let a=[[]];for(let j=0;j<n;j++)a=a.flatMap(x=>[-1,0,1].map(v=>[...x,v]));return a}
function fixture(k,n,mod,identical,explicit,fullTarget){
 const coeff=box(n), ids=new Map(coeff.map((x,i)=>[key(x),i])), B1=[0,1,1], B2=identical?B1:[k%3-1,(k%2)*2,1], products=[polyMul(B1,B1),polyMul(B1,B2),polyMul(B2,B2)].slice(0,n);
 const rows=coeff.map(x=>range(5).map(j=>x.reduce((s,v,i)=>s+v*products[i][j],0)));
 const base=rows.map(r=>r.map(v=>(v%mod+mod)%mod).join(","));
 const out=rows.map(r=>fullTarget?r.join(","):String(r[3]));
 const edges=coeff.map((x,i)=>range(4).map(a=>{let moves=[];const add=y=>{let j=ids.get(key(y));if(j!==undefined)moves.push(j);else if(explicit)moves.push(coeff.length)};
 if(a===0){for(let s of [-1,1]){let y=x.slice();y[k%n]+=s;add(y)}}
 if(a===1){let y=x.slice();y.reverse();add(y);if(k%2===0)add(x)}
 if(a===2){for(let s of [-1,1]){let y=x.slice();y[(k+1)%n]+=s;add(y)}}
 if(a===3&&k%3!==0){let y=x.map(v=>-v);add(y);if(k%2)add(x)}
 return uniq(moves)}));
 if(explicit){base.push("reject");out.push("reject");edges.push(range(4).map(()=>[coeff.length]))}
 return {name:"box-"+k,coeff,products,mod,base,out,edges,explicit};
}
function control(){return {name:"split-versus-joined",base:["p","p","m","m","m","end"],out:["p","p","m","m","m","end"],edges:[[[2,3],[],[]],[[4],[],[]],[[],[5],[]],[[],[],[5]],[[],[5],[5]],[[],[],[]]]}}
function control2(){return {name:"five-split-joined",base:["p","p","p","p","p","m","m","m","end"],out:["p","p","p","p","p","m","m","m","end"],edges:[[[5,6],[],[]],[[7],[],[]],[[5,7],[],[]],[[6,7],[],[]],[[5,6,7],[],[]],[[],[8],[]],[[],[],[8]],[[],[8],[8]],[[],[],[]]]}}
function solve(f){
 let {base,out,edges}=f,N=base.length,A=edges[0].length,L=partition(base.map((r,i)=>[r,out[i]])), M=groups(L);
 stats.fixtures++;stats.states+=N;stats.edges+=edges.flat(2).length;
 let signature=(i,P)=>edges[i].map(s=>uniq(s.map(j=>P[j])));
 let [strong,sround]=refine(L,signature);stats.strongRounds+=sround;
 // Independent greatest relation elimination, not partition signatures.
 let rel=range(N).map(i=>range(N).map(j=>L[i]===L[j]));
 let rounds=0;
 for(;;){let next=rel.map((r,i)=>r.map((v,j)=>v&&range(A).every(a=>edges[i][a].every(p=>edges[j][a].some(q=>rel[p][q]))&&edges[j][a].every(q=>edges[i][a].some(p=>rel[p][q])))));if(key(next)===key(rel))break;rel=next;rounds++}
 stats.relationRounds+=rounds;assert(rounds===sround,"refinement round");
 // Trace alphabet is (action/outcome token, next reading). Determinize every reachable subset.
 let nodes=[],index=new Map(),trans=[];
 function intern(S){S=uniq(S);let k=key(S);if(!index.has(k)){index.set(k,nodes.length);nodes.push(S)}return index.get(k)}
 let roots=range(N).map(i=>intern([i]));intern([]);
 for(let i=0;i<nodes.length;i++){let S=nodes[i];trans[i]=range(A*M).map(t=>intern(S.flatMap(j=>edges[j][Math.floor(t/M)]).filter(j=>L[j]===t%M)))}
 let [traceD,tround]=refine(partition(nodes.map(S=>S.length>0)),(i,P)=>trans[i].map(j=>P[j]));stats.subsetStates+=nodes.length;stats.traceRounds+=tround;
 let trace=partition(roots.map((r,i)=>[L[i],traceD[r]])), witnesses=[],nonclosed=[];
 function pairBFS(i,j){if(L[i]!==L[j])return [];let queue=[[roots[i],roots[j],[]]],seen=new Set([key(queue[0].slice(0,2))]);for(let k=0;k<queue.length;k++){let [p,q,w]=queue[k];stats.tracePairNodes++;if(Boolean(nodes[p].length)!==Boolean(nodes[q].length))return w;for(let a=0;a<A*M;a++){let u=trans[p][a],v=trans[q][a],k=key([u,v]);if(!seen.has(k)){seen.add(k);queue.push([u,v,[...w,a]])}}}return null}
 function native(i,w){let S=[i];for(let t of w){S=uniq(S.flatMap(j=>edges[j][Math.floor(t/M)]).filter(j=>L[j]===t%M))}return S}
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
 stats.pairs++;assert(rel[i][j]===(strong[i]===strong[j]),"bisimulation");assert(strong[i]!==strong[j]||trace[i]===trace[j],"strong implies trace");let w=pairBFS(i,j);assert((w===null)===(trace[i]===trace[j]),"trace BFS");
 if(w!==null){stats.traceWitnesses++;stats.witnessSteps+=w.length;assert(L[i]!==L[j]||Boolean(native(i,w).length)!==Boolean(native(j,w).length),"native witness");witnesses.push([i,j,w])}
 else if(key(signature(i,trace))!==key(signature(j,trace))){nonclosed.push([i,j]);stats.nonclosedTracePairs++}
 }
 let widths=[L,trace,strong].map(P=>{let m=new Map();base.forEach((r,i)=>{if(!m.has(r))m.set(r,new Set());m.get(r).add(P[i])});let max=Math.max(...[...m.values()].map(s=>s.size));return {max,bits:Math.ceil(Math.log2(max))}});
 assert(widths[0].max<=widths[1].max&&widths[1].max<=widths[2].max,"width monotonic");
 if(widths[0].bits<widths[2].bits)stats.strictWidths++;
 if(groups(trace)<groups(strong))stats.traceCoarser++;
 // Direct class relation closure on strong quotient.
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(strong[i]===strong[j])assert(key(signature(i,strong))===key(signature(j,strong)),"quotient closure");
 if(f.name==="split-versus-joined"){assert(trace[0]===trace[1]&&strong[0]!==strong[1],"control");assert(nonclosed.some(x=>x[0]===0&&x[1]===1),"nonclosed trace control");assert(widths[1].bits===2&&widths[2].bits===2,"control widths")}
 if(f.name==="five-split-joined"){assert(widths[1].bits===2&&widths[2].bits===3,"strict trace to strong width");assert(trace.slice(0,5).every(x=>x===trace[0])&&new Set(strong.slice(0,5)).size===5,"five trace same strong distinct")}
 return {name:f.name,N,A,labels:M,strongClasses:groups(strong),traceClasses:groups(trace),staticClasses:groups(L),sround,tround,subsetStates:nodes.length,widths,nonclosedCount:nonclosed.length,full:{...f,L,strong,trace,nodes,trans,witnesses,nonclosed}}
}

const stats669={assertions:0,fixtures:0,states:0,conflictPairs:[0,0,0],emptyPairMasks:[0,0,0],channelSubsets:0,pairClosureChecks:0,rawFibres:0,traceAdequateStrongInadequate:0,strongAdequateNotClosed:0,strongImpossible:0,traceImpossible:0,directImpossible:0,strictTraceStrongCost:0,strictStrongDirectCost:0,nonmonotoneClosed:0,sourceAgreement:0};
function ck(x,m){stats669.assertions++;if(!x)throw Error(m)}
let original=[control(),control2(),...range(20).map(k=>fixture(k,k%3===0?2:3,2+k%3,k%4===0,k%2===0,k%5===0))],prior=original.map(solve);
const priorCheck={"checks":20769,"stats":{"fixtures":22,"states":439,"edges":2508,"pairs":5064,"relationRounds":9,"strongRounds":9,"subsetStates":532,"traceRounds":27,"tracePairNodes":804,"traceWitnesses":5053,"witnessSteps":187,"strictWidths":7,"traceCoarser":2,"nonclosedTracePairs":11},"results":[["split-versus-joined",6,3,3,6,5,3,2,1,8,[{"max":1,"bits":0},{"max":3,"bits":2},{"max":3,"bits":2}],1],["five-split-joined",9,3,3,9,5,3,2,1,14,[{"max":1,"bits":0},{"max":3,"bits":2},{"max":5,"bits":3}],10],["box-0",10,4,6,10,10,6,1,2,17,[{"max":3,"bits":2},{"max":5,"bits":3},{"max":5,"bits":3}],0],["box-1",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-2",28,4,28,28,28,28,0,1,29,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-3",9,4,9,9,9,9,0,1,10,[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],0],["box-4",28,4,8,28,28,8,1,2,47,[{"max":3,"bits":2},{"max":9,"bits":4},{"max":9,"bits":4}],0],["box-5",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-6",10,4,10,10,10,10,0,1,11,[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],0],["box-7",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-8",28,4,8,28,28,8,1,2,47,[{"max":2,"bits":1},{"max":7,"bits":3},{"max":7,"bits":3}],0],["box-9",9,4,9,9,9,9,0,1,10,[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],0],["box-10",28,4,28,28,28,28,0,1,29,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-11",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-12",10,4,6,10,10,6,1,2,17,[{"max":3,"bits":2},{"max":5,"bits":3},{"max":5,"bits":3}],0],["box-13",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-14",28,4,28,28,28,28,0,1,29,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-15",9,4,9,9,9,9,0,1,10,[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],0],["box-16",28,4,8,28,28,8,1,2,47,[{"max":3,"bits":2},{"max":9,"bits":4},{"max":9,"bits":4}],0],["box-17",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0],["box-18",10,4,10,10,10,10,0,1,11,[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],0],["box-19",27,4,27,27,27,27,0,1,28,[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],0]]};
ck(checks===priorCheck.checks&&key(stats)===key(priorCheck.stats),"Run666 aggregate source replay");
const sourceKeys=["name","N","A","labels","strongClasses","traceClasses","staticClasses","sround","tround","subsetStates","widths","nonclosedCount"];
for(let i=0;i<prior.length;i++){ck(key(sourceKeys.map(k=>prior[i][k]))===key(priorCheck.results[i]),"Run666 fixture source replay");stats669.sourceAgreement++}
function rawControl(required){return {name:required?"expensive-direct-receipt":"adding-channel-breaks-closure",base:["P","P","M","M","F","F"],out:["P","P","M","M","F",required?"G":"F"],edges:[[[2],[]],[[3],[]],[[],[]],[[],[]],[[],[]],[[],[]]],fields:[[0,0,0,1,0,1],[0,1,0,0,0,0]],costs:[1,3]}}
let only=rawControl(true);only.name="strong-decode-without-any-direct-format";only.fields=only.fields.slice(0,1);only.costs=only.costs.slice(0,1);
let split=control();split.name="finite-trace-versus-strong-cost";split.fields=[[0,0,2,3,4,0],[0,0,0,1,0,0],[0,1,0,0,0,0]];split.costs=[2,1,3];
let additional=[rawControl(true),rawControl(false),only,split].map(solve),all=[...prior,...additional];
function channels(f,k){
 if(f.fields)return {names:f.fields.map((_,i)=>"h"+(i+1)),values:f.fields,costs:f.costs};
 if(!f.coeff){let h=f.base.map((r,i)=>r==="p"?0:r==="m"?i:0);let g=f.base.map((r,i)=>r==="m"?i%2:0);return {names:["middle-id","middle-parity"],values:[h,g],costs:[2,1]}}
 let n=f.coeff[0].length,mod=f.mod,coeff=f.coeff,values=[],names=[],costs=[];
 const push=(name,c,vector,m)=>{names.push(name);costs.push(c);values.push(f.base.map((r,i)=>{if(i>=coeff.length)return "reject";let y=coeff[i].reduce((s,x,j)=>s+x*vector[j],0);return m===0?y:(y%m+m)%m}))};
 for(let j=0;j<n;j++)push("coord"+j+" mod "+mod,2+j,range(n).map(i=>i===j?1:0),mod);
 push("weighted-sum mod "+mod,1,range(n).map(i=>i+1),mod);
 if(k%3!==2)for(let j=0;j<n;j++)push("exact-coordinate"+j,4+j,range(n).map(i=>i===j?1:0),0);
 return {names,values,costs};
}
function supplement(r,k){let f=r.full,{base,out,edges,L,strong,trace}=f,N=base.length,A=edges[0].length,{names,values,costs}=channels(f,k),J=names.length;
 stats669.fixtures++;stats669.states+=N;
 let masks=range(N).map(i=>range(N).map(j=>{if(base[i]!==base[j])return null;let m=0;for(let h=0;h<J;h++)if(values[h][i]!==values[h][j])m|=1<<h;return m}));
 let targets=[L,trace,strong],bad=targets.map((P,z)=>{let list=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(masks[i][j]!==null&&P[i]!==P[j]){list.push([i,j,masks[i][j]]);stats669.conflictPairs[z]++;if(masks[i][j]===0)stats669.emptyPairMasks[z]++}return list});
 let options=[],opt=[null,null,null,null],update=(z,m,c)=>{if(opt[z]===null||c<opt[z].cost)opt[z]={cost:c,masks:[m]};else if(c===opt[z].cost)opt[z].masks.push(m)};
 for(let H=0;H<1<<J;H++){stats669.channelSubsets++;
 let ix=range(J).filter(j=>H>>j&1),cost=ix.reduce((s,j)=>s+costs[j],0),Q=partition(base.map((b,i)=>[b,...ix.map(j=>values[j][i])])),fibres=range(groups(Q)).map(g=>range(N).filter(i=>Q[i]===g));
 stats669.rawFibres+=fibres.length;
 let hit=bad.map(arr=>arr.every(([i,j,m])=>!!(m&H))),decode=targets.map(P=>fibres.every(F=>F.every(i=>P[i]===P[F[0]])));
 ck(key(hit)===key(decode),"field hitting versus direct fibres");ck(!hit[2]||hit[1],"strong sufficiency implies trace");ck(!hit[1]||hit[0],"trace sufficiency implies static");
 let sig=i=>edges[i].map(S=>uniq(S.map(j=>Q[j]))),sigkeys=range(N).map(i=>key(sig(i))),direct=fibres.every(F=>F.every(i=>sigkeys[i]===sigkeys[F[0]])),viol=[];
 const E=(i,j)=>masks[i][j]!==null&&!(masks[i][j]&H);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(E(i,j)){
 stats669.pairClosureChecks++;ck(Q[i]===Q[j],"raw equality");
 for(let a=0;a<A;a++){let left=edges[i][a],right=edges[j][a];let failLeft=left.filter(p=>!right.some(q=>E(p,q))),failRight=right.filter(q=>!left.some(p=>E(p,q)));if(failLeft.length||failRight.length)viol.push({i,j,a,failLeft,failRight})}}
 ck(direct===(viol.length===0),"Boolean implication matches fibre closure");
 ck(!(hit[0]&&direct)||hit[2],"static decoder + direct closure implies strong");
 if(hit[1]&&!hit[2])stats669.traceAdequateStrongInadequate++;
 if(hit[2]&&!direct)stats669.strongAdequateNotClosed++;
 for(let z=0;z<3;z++)if(hit[z])update(z,H,cost);if(hit[0]&&direct)update(3,H,cost);
 options.push({H,cost,hit,direct,groups:groups(Q),violation:viol[0]||null,violationCount:viol.length})
 }
 let V=opt.map(a=>a?.cost??null),le=(a,b)=>b===null||a!==null&&a<=b;ck(le(V[0],V[1])&&le(V[1],V[2])&&le(V[2],V[3]),"cost chain");
 for(let z=0;z<3;z++)ck((opt[z]===null)===bad[z].some(x=>x[2]===0),"empty mask iff impossible decoding");
 if(V[1]===null)stats669.traceImpossible++;if(V[2]===null)stats669.strongImpossible++;if(V[3]===null)stats669.directImpossible++;
 if(V[1]!==null&&(V[2]===null||V[1]<V[2]))stats669.strictTraceStrongCost++;if(V[2]!==null&&(V[3]===null||V[2]<V[3]))stats669.strictStrongDirectCost++;
 let nonmono=[];for(let o of options)if(o.direct&&o.hit[0])for(let j=0;j<J;j++)if(!(o.H>>j&1)){let v=options[o.H|1<<j];if(!v.direct){stats669.nonmonotoneClosed++;nonmono.push([o.H,v.H])}}
 if(f.name==="split-versus-joined"||f.name==="five-split-joined")ck(V[1]===2&&V[2]===null&&V[3]===null,"trace only library");
 if(f.name==="expensive-direct-receipt")ck(key(V)==="[1,1,1,4]"&&options[1].hit[2]&&!options[1].direct&&options[3].direct,"direct cost control");
 if(f.name==="strong-decode-without-any-direct-format")ck(key(V)==="[1,1,1,null]","strong decoder not directly executable");
 if(f.name==="finite-trace-versus-strong-cost")ck(key(V)==="[0,2,5,5]","finite trace vs strong cost");
 if(f.name==="adding-channel-breaks-closure")ck(key(V)==="[0,0,0,0]"&&options[0].direct&&!options[1].direct&&options[3].direct,"nonmonotonic control");
 return {name:f.name,n:N,fields:names,values,costs,targets,widths:r.widths,bad,opt,options,nonmono};
}
let results=all.map(supplement);
let summary={run:669,source:{checks,stats},stats:stats669,results:results.map(r=>({name:r.name,n:r.n,fields:r.fields.length,widths:r.widths,costs:r.opt.map(x=>x?.cost??null),optima:r.opt.map(x=>x?.masks??null),nonmonotone:r.nonmono.length}))};
console.log(JSON.stringify(process.argv.includes("--full")?{summary,source:all.map(r=>r.full),results}:summary));

