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
let fixtures=[control(),control2(),...range(20).map(k=>fixture(k,k%3===0?2:3,2+k%3,k%4===0,k%2===0,k%5===0))], results=fixtures.map(solve);
let summary={run:666,checks,stats,results:results.map(({full,...r})=>r)};
if(process.argv.includes("--full"))console.log(JSON.stringify({...summary,full:results.map(r=>r.full)}));else console.log(JSON.stringify(summary));

