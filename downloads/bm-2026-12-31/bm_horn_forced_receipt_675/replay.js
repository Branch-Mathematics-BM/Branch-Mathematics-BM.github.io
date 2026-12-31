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

const expected669={"run":669,"source":{"checks":21053,"stats":{"fixtures":26,"states":463,"edges":2521,"pairs":5124,"relationRounds":11,"strongRounds":11,"subsetStates":561,"traceRounds":31,"tracePairNodes":835,"traceWitnesses":5105,"witnessSteps":190,"strictWidths":8,"traceCoarser":3,"nonclosedTracePairs":12}},"stats":{"assertions":10435,"fixtures":26,"states":463,"conflictPairs":[187,377,389],"emptyPairMasks":[54,56,67],"channelSubsets":1746,"pairClosureChecks":1572,"rawFibres":45468,"traceAdequateStrongInadequate":6,"strongAdequateNotClosed":3,"strongImpossible":9,"traceImpossible":7,"directImpossible":10,"strictTraceStrongCost":3,"strictStrongDirectCost":2,"nonmonotoneClosed":1,"sourceAgreement":22},"results":[{"name":"split-versus-joined","n":6,"fields":2,"widths":[{"max":1,"bits":0},{"max":3,"bits":2},{"max":3,"bits":2}],"costs":[0,2,null,null],"optima":[[0],[1],null,null],"nonmonotone":0},{"name":"five-split-joined","n":9,"fields":2,"widths":[{"max":1,"bits":0},{"max":3,"bits":2},{"max":5,"bits":3}],"costs":[0,2,null,null],"optima":[[0],[1],null,null],"nonmonotone":0},{"name":"box-0","n":10,"fields":3,"widths":[{"max":3,"bits":2},{"max":5,"bits":3},{"max":5,"bits":3}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-1","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-2","n":28,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-3","n":9,"fields":3,"widths":[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-4","n":28,"fields":7,"widths":[{"max":3,"bits":2},{"max":9,"bits":4},{"max":9,"bits":4}],"costs":[3,3,3,3],"optima":[[9],[9],[9],[9]],"nonmonotone":0},{"name":"box-5","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-6","n":10,"fields":3,"widths":[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-7","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-8","n":28,"fields":7,"widths":[{"max":2,"bits":1},{"max":7,"bits":3},{"max":7,"bits":3}],"costs":[3,3,3,3],"optima":[[9],[9],[9],[9]],"nonmonotone":0},{"name":"box-9","n":9,"fields":3,"widths":[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-10","n":28,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-11","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-12","n":10,"fields":3,"widths":[{"max":3,"bits":2},{"max":5,"bits":3},{"max":5,"bits":3}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-13","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-14","n":28,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-15","n":9,"fields":3,"widths":[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-16","n":28,"fields":7,"widths":[{"max":3,"bits":2},{"max":9,"bits":4},{"max":9,"bits":4}],"costs":[3,3,3,3],"optima":[[9],[9],[9],[9]],"nonmonotone":0},{"name":"box-17","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"box-18","n":10,"fields":3,"widths":[{"max":4,"bits":2},{"max":4,"bits":2},{"max":4,"bits":2}],"costs":[null,null,null,null],"optima":[null,null,null,null],"nonmonotone":0},{"name":"box-19","n":27,"fields":7,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":0},{"name":"expensive-direct-receipt","n":6,"fields":2,"widths":[{"max":2,"bits":1},{"max":2,"bits":1},{"max":2,"bits":1}],"costs":[1,1,1,4],"optima":[[1],[1],[1],[3]],"nonmonotone":0},{"name":"adding-channel-breaks-closure","n":6,"fields":2,"widths":[{"max":1,"bits":0},{"max":1,"bits":0},{"max":1,"bits":0}],"costs":[0,0,0,0],"optima":[[0],[0],[0],[0]],"nonmonotone":1},{"name":"strong-decode-without-any-direct-format","n":6,"fields":1,"widths":[{"max":2,"bits":1},{"max":2,"bits":1},{"max":2,"bits":1}],"costs":[1,1,1,null],"optima":[[1],[1],[1],null],"nonmonotone":0},{"name":"finite-trace-versus-strong-cost","n":6,"fields":3,"widths":[{"max":1,"bits":0},{"max":3,"bits":2},{"max":3,"bits":2}],"costs":[0,2,5,5],"optima":[[0],[1],[5],[5]],"nonmonotone":0}]};
let C={assertions:0,sourceMatches:0,fixtures:0,pairImplications:0,minimalTransversals:0,clauses:0,tautologies:0,emptyCandidateLists:0,zeroCandidateMasks:0,allFieldSelections:0,policies:0,policySelections:0,admittedSelections:0,optimizerNodes:0,prunedCost:0,prunedClause:0,closedWithoutStatic:0,strictPolicyCosts:0,policyImpossible:0,strictStrongDirect:0,violatingMandatory:0};
function ck2(t,m){C.assertions++;if(!t)throw Error(m)}
ck2(key(summary)===key(expected669),"source 669 complete compact agreement");C.sourceMatches=summary.results.length;
function minimal(ms){return uniq(ms).filter(m=>!ms.some(n=>n!==m&&(n&m)===n))}
function compile(A,B,J){C.pairImplications++;if(!B.length)C.emptyCandidateLists++;if(B.includes(0))C.zeroCandidateMasks++;
 // Distributive expansion: choose one member from every successor-difference set.
 let T=[0];for(let b of B){let next=[];for(let v of T)for(let j=0;j<J;j++)if(b>>j&1)next.push(v|1<<j);T=minimal(next)}
 let direct=minimal(range(1<<J).filter(h=>B.every(b=>h&b)));
 ck2(key(uniq(T))===key(uniq(direct)),"minimal transversal by independent exhaustive masks");
 C.minimalTransversals+=T.length;
 let rows=[];for(let t of T){if(t&A){C.tautologies++;continue}rows.push([A,t])}
 return {A,B,T,rows}
}
function clause([p,n],H){return !!(H&p)||(H&n)!==n}
function policyRows(p){return [...p.need.map(([a,b])=>[1<<b,1<<a]),...p.excl.map(([a,b])=>[0,(1<<a)|(1<<b)]),...p.bundle.flatMap(([a,b])=>[[1<<a,1<<b],[1<<b,1<<a]]),...p.must.map(a=>[1<<a,0]),...p.forbid.map(a=>[0,1<<a])]}
function nativePolicy(p,H,c){let bit=a=>!!(H>>a&1);return p.need.every(([a,b])=>!bit(a)||bit(b))&&p.excl.every(([a,b])=>!(bit(a)&&bit(b)))&&p.bundle.every(([a,b])=>bit(a)===bit(b))&&p.must.every(bit)&&p.forbid.every(a=>!bit(a))&&(p.cap===null||c<=p.cap)}
function makePolicies(r){let J=r.fields.length,max=r.costs.reduce((a,b)=>a+b,0);let p=(name,x={})=>({name,need:[],excl:[],bundle:[],must:[],forbid:[],cap:null,...x}),out=[p("free"),p("first-mandatory",{must:[0]}),p("first-forbidden",{forbid:[0]}),p("cap-half",{cap:Math.floor(max/2)})];
 if(J>1)out.push(p("prerequisite",{need:[[0,1]]}),p("exclusion",{excl:[[0,1]]}),p("bundle",{bundle:[[0,1]]}),p("mandatory-exclusion",{must:[0],excl:[[0,1]]}),p("bundle-cap",{bundle:[[0,1]],cap:r.costs[0]}));
 if(J>2)out.push(p("mixed",{need:[[0,1],[1,2]],excl:[[0,2]],bundle:J>3?[[2,3]]:[],cap:max-1}),p("alternative-prerequisite",{need:[[2,0]],forbid:[1]}));return out}
function optimize(rows,p,costs,J){let best=null,solutions=[],max=(1<<J)-1;
 function rec(i,H,c){C.optimizerNodes++;if((best!==null&&c>best)||(p.cap!==null&&c>p.cap)){C.prunedCost++;return}
 let assigned=(1<<i)-1,unassigned=max^assigned;
 // For a clause, remaining positive literal or an already false/unassigned negative literal can still satisfy.
 for(let [plus,minus] of rows)if(!(plus&(H|unassigned))&&!(minus&(~H&assigned))&&!(minus&unassigned)){C.prunedClause++;return}
 if(i===J){if(best===null||c<best){best=c;solutions=[]}solutions.push(H);return}
 rec(i+1,H,c);rec(i+1,H|1<<i,c+costs[i])}
 rec(0,0,0);return best===null?null:{cost:best,masks:uniq(solutions)}}
const out672=[];
for(let k=0;k<results.length;k++){let r=results[k],f=all[k].full,N=f.base.length,J=r.fields.length,mask=(i,j)=>{if(f.base[i]!==f.base[j])return null;return r.values.reduce((m,v,h)=>m|(v[i]!==v[j]?1<<h:0),0)},M=range(N).map(i=>range(N).map(j=>mask(i,j))),compiled=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(M[i][j]!==null)for(let a=0;a<f.edges[i].length;a++){for(let [x,y] of [[i,j],[j,i]])for(let p of f.edges[x][a]){let B=uniq(f.edges[y][a].map(q=>M[p][q]).filter(m=>m!==null));let z=compile(M[i][j],B,J);compiled.push({x,y,a,p,...z})}}
 let directRows=[...new Map(compiled.flatMap(z=>z.rows).map(r=>[key(r),r])).values()];C.clauses+=directRows.length;C.fixtures++;
 let hitRows=r.bad.map(arr=>uniq(arr.map(x=>x[2])).map(m=>[m,0])),allRows=[...hitRows,[...hitRows[0],...directRows]];
 for(let o of r.options){C.allFieldSelections++;let H=o.H;
 for(let z of compiled)ck2((!!(H&z.A)||z.B.some(b=>!(H&b)))===z.rows.every(row=>clause(row,H)),"individual compiled matching");
 ck2(o.direct===directRows.every(row=>clause(row,H)),"compiled versus source raw successor sets");
 for(let j=0;j<3;j++)ck2(o.hit[j]===hitRows[j].every(row=>clause(row,H)),"static target clause");if(o.direct&&!o.hit[0])C.closedWithoutStatic++}
 let ps=[];for(let p of makePolicies(r)){C.policies++;let pr=policyRows(p),legal=[];
 for(let o of r.options){C.policySelections++;let a=nativePolicy(p,o.H,o.cost),b=pr.every(row=>clause(row,o.H))&&(p.cap===null||o.cost<=p.cap);ck2(a===b,"policy clauses");if(a){legal.push(o);C.admittedSelections++}}
 let opts=allRows.map((rows,z)=>{let brute=legal.filter(o=>z===3?o.hit[0]&&o.direct:o.hit[z]),val=brute.length?Math.min(...brute.map(o=>o.cost)):null;
 let expected=val===null?null:{cost:val,masks:brute.filter(o=>o.cost===val).map(o=>o.H)};let got=optimize([...pr,...rows],p,r.costs,J);ck2(key(got)===key(expected),"optimizer versus native enumeration");let base=r.opt[z]?.cost??null;
 ck2(base===null?val===null:val===null||val>=base,"coupling restricts");
 if(base!==null&&(val===null||val>base))C.strictPolicyCosts++;if(val===null)C.policyImpossible++;
 return got});
 let v=opts.map(x=>x?.cost??null),le=(a,b)=>b===null||a!==null&&a<=b;ck2(le(v[0],v[1])&&le(v[1],v[2])&&le(v[2],v[3]),"coupled ladder");if(v[2]!==null&&(v[3]===null||v[2]<v[3]))C.strictStrongDirect++;
 if(p.must.length&&v[3]===null)C.violatingMandatory++;
 if(p.name==="free")ck2(key(opts)===key(r.opt),"free costs exact prior");
 if(r.name==="expensive-direct-receipt"){
 if(p.name==="prerequisite"||p.name==="bundle")ck2(key(v)==="[4,4,4,4]","coupled forced cost");
 if(p.name==="exclusion"||p.name==="mandatory-exclusion")ck2(key(v)==="[1,1,1,null]","excluded direct restore");
 if(p.name==="bundle-cap")ck2(v.every(x=>x===null),"bundle cap blocks required field")}
 if(r.name==="adding-channel-breaks-closure"&&p.name==="mandatory-exclusion")ck2(key(v)==="[1,1,1,null]","forced field destroys closure");
 ps.push({p,clauses:pr,legal:legal.map(o=>o.H),opt:opts})}
 out672.push({name:r.name,fields:r.fields,costs:r.costs,compiled,directRows,hitRows,policies:ps})
}
const result672={run:672,source:{checks,stats669,sourceMatches:C.sourceMatches},stats:C,results:out672.map(r=>({name:r.name,clauses:r.directRows.length,policies:r.policies.map(p=>({name:p.p.name,legal:p.legal.length,costs:p.opt.map(a=>a?.cost??null),optima:p.opt.map(a=>a?.masks??null)}))}))};
const sourceCompact=JSON.stringify({run:672,source:result672.source,stats:C,controls:result672.results.filter(r=>["expensive-direct-receipt","adding-channel-breaks-closure","strong-decode-without-any-direct-format","finite-trace-versus-strong-cost"].includes(r.name)),fixtureSummary:result672.results.map(r=>({name:r.name,clauses:r.clauses,policies:r.policies.length,free:r.policies[0].costs}))});
const source672=JSON.parse(sourceCompact);
let hash=2166136261;for(let i=0;i<sourceCompact.length;i++)hash=Math.imul(hash^sourceCompact.charCodeAt(i),16777619)>>>0;
let K={checks:0,fixtures:0,policies:0,contracts:0,modelTests:0,horn:0,nonhorn:0,semanticHorn:0,semanticHornNonHorn:0,leastModels:0,empty:0,incomparableMinima:0,multipleOptima:0,intersectionTests:0,nodes:0,steps:0,branched:0,prunedConflict:0,prunedCap:0,prunedCost:0,solutions:0,revisits:0};
function ck3(x,m){K.checks++;if(!x)throw Error(m)}
ck3(sourceCompact.length===5736&&hash===1417226965,"source672 compact fingerprint");
const pop=m=>range(31).reduce((a,j)=>a+(m>>j&1),0),subset=(a,b)=>(a&b)===a;
function clean(rows){let u=[...new Map(rows.filter(([p,n])=>!(p&n)).map(r=>[key(r),r])).values()];return u.filter(([p,n],i)=>!u.some(([q,m],j)=>i!==j&&subset(q,p)&&subset(m,n)))}
function solveHornBranches(rows,costs,cap){
 let HN=rows.filter(([p])=>pop(p)<=1),NN=rows.filter(([p])=>pop(p)>1),best=null,opts=[],visited=new Set(),trace=[];
 const cost=H=>costs.reduce((s,c,j)=>s+(H>>j&1?c:0),0);
 function rec(facts){K.nodes++;let H=facts,changed=true;
  while(changed){changed=false;for(let [p,n] of HN)if(p&&subset(n,H)&&!(p&H)){H|=p;K.steps++;changed=true}}
  if(visited.has(H)){K.revisits++;return}visited.add(H);
  let c=cost(H),neg=HN.find(([p,n])=>!p&&subset(n,H));
  if(neg){K.prunedConflict++;trace.push({facts,H,stop:"negative clause",neg});return}
  if(cap!==null&&c>cap){K.prunedCap++;trace.push({facts,H,stop:"cap"});return}
  if(best!==null&&c>best){K.prunedCost++;trace.push({facts,H,stop:"cost"});return}
  let fail=NN.find(r=>!clause(r,H));
  if(!fail){K.solutions++;if(best===null||c<best){best=c;opts=[]}opts.push(H);trace.push({facts,H,stop:"model",c});return}
  K.branched++;trace.push({facts,H,stop:"branch",fail});
  for(let j=0;j<costs.length;j++)if(fail[0]>>j&1)rec(H|1<<j);
 }
 rec(0);return {opt:best===null?null:{cost:best,masks:uniq(opts)},trace};
}
function audit(name,fields,costs,hitRows,directRows,options,policies,indices=[0,1,2,3]){K.fixtures++;let J=fields.length,out=[];
 let targetRows=[...hitRows,[...hitRows[0],...directRows]];
 for(let p of policies){K.policies++;let legal=options.filter(o=>nativePolicy(p,o.H,o.cost)),records=[];
 for(let z of indices){K.contracts++;let raw=[...policyRows(p),...targetRows[z]],rows=clean(raw),horn=rows.every(([p])=>pop(p)<=1),models=legal.filter(o=>z===3?o.hit[0]&&o.direct:o.hit[z]).map(o=>o.H);
 let expected=options.filter(o=>models.includes(o.H)),best=expected.length?Math.min(...expected.map(o=>o.cost)):null,exp=best===null?null:{cost:best,masks:expected.filter(o=>o.cost===best).map(o=>o.H)};
 for(let o of options){K.modelTests++;let m=rows.every(r=>clause(r,o.H))&&(p.cap===null||o.cost<=p.cap);ck3(m===models.includes(o.H),"clean model semantics")}
 let closed=true,witness=null;for(let i=0;i<models.length;i++)for(let j=i;j<models.length;j++){K.intersectionTests++;let m=models[i]&models[j];if(!models.includes(m)){closed=false;witness??=[models[i],models[j],m]}}
 let meet=models.length?models.reduce((a,b)=>a&b):null,least=meet!==null&&models.includes(meet)?meet:null;
 if(horn){K.horn++;ck3(closed,"Horn intersection closure")}else K.nonhorn++;
 if(closed){K.semanticHorn++;if(!horn){K.semanticHornNonHorn++;let rep=[];for(let S of range(1<<J)){let supers=models.filter(m=>subset(S,m));if(!supers.length)rep.push([0,S]);else{let I=supers.reduce((a,b)=>a&b);for(let j=0;j<J;j++)if((I&~S)>>j&1)rep.push([1<<j,S])}}for(let o of options){K.semanticRepresentationTests=(K.semanticRepresentationTests||0)+1;ck3(rep.every(r=>clause(r,o.H))===models.includes(o.H),"intersection closure representation")}}if(models.length)ck3(least!==null,"closed has least")}
 if(least!==null){K.leastModels++;ck3(exp.masks.length===1&&exp.masks[0]===least,"positive least cost")}
 if(!models.length)K.empty++;
 let minima=minimal(models);if(minima.length>1)K.incomparableMinima++;if(exp?.masks.length>1)K.multipleOptima++;
 let got=solveHornBranches(rows,costs,p.cap);ck3(key(got.opt)===key(exp),"least-closure branch optimizer vs native");
 if(horn){ck3(got.trace.length===1,"Horn no branching");if(models.length)ck3(got.trace[0].H===least,"Horn least model")}
 records.push({target:z,rows,horn,intersectionClosed:closed,least,minima,intersectionWitness:witness,models,opt:got.opt,trace:got.trace})}
 out.push({p,records})}return {name,fields,costs,policies:out}}
const audits=[];
for(let i=0;i<out672.length;i++){let a=out672[i],r=results[i];audits.push(audit(a.name,a.fields,a.costs,a.hitRows,a.directRows,r.options,a.policies.map(x=>x.p)))}
// New small native carriers: use direct raw successor sets and independent exhaustive mask compilation.
let ext=[
 {name:"two interchangeable decoder fields",base:["p","p"],out:[0,1],edges:[[[]],[[]]],values:[[0,1],[0,1]],costs:[1,1]},
 {name:"either source split closes",base:["P","P","M","M","F","F"],out:[0,0,0,0,0,1],edges:[[[2]],[[3]],[[]],[[]],[[]],[[]]],values:[[0,0,0,1,0,1],[0,1,0,0,0,0],[0,1,0,0,0,0]],costs:[1,3,3]},
 {name:"three-way decoder choices",base:["p","p"],out:[0,1],edges:[[[]],[[]]],values:[[0,1],[0,1],[0,1]],costs:[1,2,3]}
];
for(let j=0;j<12;j++){let N=4+j%3,J=2+j%4;ext.push({name:"seeded native "+j,base:range(N).map(()=>rnd(3)),out:range(N).map(()=>rnd(3)),edges:range(N).map(()=>range(2).map(()=>uniq(range(1+rnd(3)).map(()=>rnd(N))))),values:range(J).map(()=>range(N).map(()=>rnd(3))),costs:range(J).map(()=>1+rnd(4))})}
for(let f of ext){let N=f.base.length,J=f.values.length,fields=range(J).map(j=>"h"+(j+1)),M=(i,j)=>f.base[i]!==f.base[j]?null:f.values.reduce((a,v,k)=>a|(v[i]!==v[j]?1<<k:0),0);
 // New carriers test static and direct only; no trace or strong result is inferred.
 let hitRows=[[],[],[]],directRows=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let A=M(i,j);if(A===null)continue;if(f.out[i]!==f.out[j])for(let r of hitRows)r.push([A,0]);
 for(let e=0;e<f.edges[i].length;e++)for(let [x,y] of [[i,j],[j,i]])for(let p of f.edges[x][e]){let B=f.edges[y][e].map(q=>M(p,q)).filter(b=>b!==null);for(let t of minimal(range(1<<J).filter(H=>B.every(b=>H&b))))if(!(t&A))directRows.push([A,t])}}
 let options=range(1<<J).map(H=>{let ix=range(J).filter(j=>H>>j&1),Q=partition(f.base.map((b,i)=>[b,...ix.map(j=>f.values[j][i])])),staticOk=range(N).every(i=>range(N).every(j=>Q[i]!==Q[j]||f.out[i]===f.out[j])),sig=i=>key(f.edges[i].map(e=>uniq(e.map(p=>Q[p])))),direct=range(N).every(i=>range(N).every(j=>Q[i]!==Q[j]||sig(i)===sig(j)));
 return {H,cost:ix.reduce((s,j)=>s+f.costs[j],0),hit:[staticOk,staticOk,staticOk],direct}});
 let a=audit(f.name,fields,f.costs,hitRows,directRows,options,makePolicies({fields,costs:f.costs}),[0,3]);audits.push({...a,fixture:f,extraTargetNotes:"targets 0 and 3 only: static and direct"});
 if(f.name==="two interchangeable decoder fields"){let free=a.policies[0].records.find(r=>r.target===3);ck3(!free.horn&&!free.intersectionClosed&&key(free.opt)==='{"cost":1,"masks":[1,2]}',"nonHorn incomparable optima")}
 if(f.name==="either source split closes"){let free=a.policies[0].records.find(r=>r.target===3);ck3(!free.horn&&!free.intersectionClosed&&key(free.opt)==='{"cost":4,"masks":[3,5]}',"native closure disjunctive alternatives");let must=a.policies.find(x=>x.p.name==="prerequisite").records.find(r=>r.target===3);ck3(must.least===3,"forced prerequisite least model")}
}
let controls=audits.filter(a=>["expensive-direct-receipt","two interchangeable decoder fields","either source split closes","three-way decoder choices"].includes(a.name)).map(a=>({name:a.name,free:a.policies[0].records.find(r=>r.target===3).opt,horn:a.policies[0].records.find(r=>r.target===3).horn,closed:a.policies[0].records.find(r=>r.target===3).intersectionClosed,least:a.policies[0].records.find(r=>r.target===3).least}));
const compact675={run:675,source:{checks:source672.stats.assertions,fingerprint:hash,fixtures:out672.length,policies:source672.stats.policies},stats:K,controls,fixtureSummary:audits.map(a=>({name:a.name,policies:a.policies.length,horn:a.policies.reduce((n,p)=>n+p.records.filter(r=>r.horn).length,0),free:a.policies[0].records.map(r=>r.opt)}))};
console.log(JSON.stringify(process.argv.includes("--full")?{summary:compact675,source672:{summary:result672,source:all.map(r=>r.full),sourceSelection:results,compiled:out672},audits}:compact675));
