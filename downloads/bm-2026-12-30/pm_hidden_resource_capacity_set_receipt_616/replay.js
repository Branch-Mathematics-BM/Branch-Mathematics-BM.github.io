// Run 616, exact integer replay. Node.js; --full emits all records.
let counts={assertions:0,worlds:0,beliefs:0,rawStates:0,transitions:0,partitions:0,phaseCounts:0,pairs:0,successWitness:0,denialWitness:0,indistinguishable:0,holes:0},worldRecords=[],beliefRecords=[],pairRecords=[];
const I="inf",acts=["Open","Close","Noop"],arr=(n)=>Array.from({length:n},(_,i)=>i),prod=(a,b)=>a.flatMap(x=>b.map(y=>[x,y])),le=(a,b)=>a.every((v,j)=>v<=b[j]),sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),sort=a=>[...new Set(a)].sort((a,b)=>a===I?1:b===I?-1:a-b),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),width=n=>Math.ceil(Math.log2(n));
function ck(ok,msg){counts.assertions++;if(!ok)throw Error(msg)}
// Raw machine never computes capacities.
function step(w,a){let valid=a===(w.o?"Close":"Open");if(!valid)return ["noop",w];let c=w.o?w.q:w.p;if(!le(c,w.B))return ["denied",w];return ["success",{...w,B:sub(w.B,c),o:1-w.o}]}
function rawL(w){if(add(w.p,w.q).every(v=>v===0))return I;let l=0;while(true){let [r,z]=step(w,w.o?"Close":"Open");if(r==="denied")return l;w=z;l++;if(l>10000)throw Error("test bound")}}
function cap(w){let c=add(w.p,w.q);if(c.every(v=>!v))return I;let k=Math.min(...c.map((v,i)=>v?Math.floor(w.B[i]/v):Infinity));return 2*k+Number(le(w.o?w.q:w.p,sub(w.B,c.map(v=>k*v))))}
const keyW=w=>JSON.stringify(w),keyS=ws=>ws.map(keyW).sort().join("|"),sig=ws=>[ws[0].o,sort(ws.map(cap))],key=s=>JSON.stringify(s);
function branch(ws,a){let m={};for(let w of ws){let [u,z]=step(w,a);(m[u]??=new Map()).set(keyW(z),z)}return Object.fromEntries(Object.entries(m).map(([u,z])=>[u,[...z.values()]]))}
function predicted(s,a){let [o,C]=s;if(a!==(o?"Close":"Open"))return {noop:s};let next={};if(C.includes(0))next.denied=[o,[0]];let shifted=C.filter(l=>l===I||l>0).map(l=>l===I?I:l-1);if(shifted.length)next.success=[1-o,shifted];return next}
function calcCount(o,C){let f=C.filter(v=>v!==I),M=f.length?f[f.length-1]:-1,inf=C.includes(I),by=[0,0],par=[false,false];for(let v of f)par[(o+v)%2]=true;for(let j=0;j<=M;j++)by[(o+j)%2]++;if(inf){by[0]++;by[1]++;for(let i=0;i<2;i++)if(par[i])by[i]++}else{let last=(o+M)%2;if(par[1-last])by[1-last]++}return by}
function rawGraph(init){let states=[init],ids=new Map([[keyS(init),0]]),edges=[];for(let i=0;i<states.length;i++){let ws=states[i],s=sig(ws),line={};ck(ws.every(w=>w.o===s[0]),"public phase");
 for(let a of acts){let b=branch(ws,a),p=predicted(s,a);ck(eq(Object.keys(b).sort(),Object.keys(p).sort()),"possible statuses");line[a]={};
 for(let [status,ns] of Object.entries(b)){ck(eq(sig(ns),p[status]),"receipt update");counts.transitions++;let k=keyS(ns);if(!ids.has(k)){ids.set(k,states.length);states.push(ns)}line[a][status]=ids.get(k)}}edges.push(line)}
 // Independent labelled bisimulation refinement, initial partition is observable phase.
 let cls=states.map(ws=>ws[0].o);while(true){let seen=new Map(),n=states.map((ws,i)=>{let f=JSON.stringify([ws[0].o,...acts.map(a=>Object.entries(edges[i][a]).sort().map(([u,j])=>[u,cls[j]]))]);if(!seen.has(f))seen.set(f,seen.size);return seen.get(f)});if(eq(n,cls))break;cls=n}
 let a=new Map(),b=new Map();for(let i=0;i<states.length;i++){let k=key(sig(states[i]));ck(!a.has(k)||a.get(k)===cls[i],"same capacity set bisimilar");ck(!b.has(cls[i])||b.get(cls[i])===k,"partition exact");a.set(k,cls[i]);b.set(cls[i],k);counts.partitions++}
 let observed=[0,0];for(let k of a.keys())observed[JSON.parse(k)[0]]++;let expected=calcCount(init[0].o,sig(init)[1]);ck(eq(observed,expected),"reachable count");counts.phaseCounts++;counts.rawStates+=states.length;return {initial:sig(init),initialWorlds:init,rawStates:states.length,classes:[...a.keys()].map(JSON.parse),byPhase:observed,allWidth:width(observed[0]+observed[1]),sideWidth:width(Math.max(...observed)),edges,partition:cls}}
const vecs=prod(arr(4),arr(4)),budgets=prod(arr(6),arr(6)),pools=[[],[]];for(let o of [0,1])for(let B of budgets)for(let p of vecs)for(let q of vecs){let w={B,p,q,o},l=rawL(w),c=cap(w);ck(l===c,"native alternating capacity");counts.worlds++;worldRecords.push({w,L:l});pools[o].push(w)}
const values=[0,1,2,3,4,5,6,7,I],sets=[];for(let m=1;m<1<<values.length;m++)sets.push(values.filter((_,j)=>m&(1<<j)));
const synthetic=(C,o)=>C.map(l=>({B:[l===I?0:l],p:[l===I?0:1],q:[l===I?0:1],o}));
for(let o of [0,1])for(let C of sets){let g=rawGraph(synthetic(C,o));counts.beliefs++;beliefRecords.push(g)}
let seed=616;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let o of [0,1])for(let t=0;t<180;t++){let ws=arr(2+rand(11)).map(()=>pools[o][rand(pools[o].length)]),g=rawGraph(ws);counts.beliefs++;beliefRecords.push(g)}
function formula(A,B){let da=A.filter(v=>v!==I&&!B.includes(v)).concat(B.filter(v=>v!==I&&!A.includes(v))),d=da.length?Math.min(...da)+1:Infinity,ma=A.includes(I)?Infinity:Math.max(...A),mb=B.includes(I)?Infinity:Math.max(...B),s=ma===mb?Infinity:Math.min(ma,mb)+1;return {d:Math.min(d,s),denial:d,success:s}}
// Direct native trace observations by repeatedly applying the valid command until first denial.
// No formula or capacity quotient used to obtain these possible observations.
function trace(C){let live=synthetic(C,0),out=[];for(let j=1;j<=10;j++){let b=branch(live,j%2?"Open":"Close");out.push([!!b.success,!!b.denied]);live=b.success??[]}return out}
let traces=sets.map(trace);for(let i=0;i<sets.length;i++)for(let j=i;j<sets.length;j++){let A=sets[i],B=sets[j],f=formula(A,B),a=traces[i],b=traces[j],ds=a.findIndex((v,k)=>v[1]!==b[k][1]),ss=a.findIndex((v,k)=>v[0]!==b[k][0]),d=ds<0?Infinity:ds+1,s=ss<0?Infinity:ss+1;
 ck(f.d===Math.min(d,s)&&f.denial===d&&f.success===s,"minimum native witness");ck((i===j)===(f.d===Infinity),"class identity");counts.pairs++;if(f.d===Infinity)counts.indistinguishable++;else{if(s===f.d)counts.successWitness++;if(d===f.d)counts.denialWitness++;if(A[0]===B[0]&&A[A.length-1]===B[B.length-1])counts.holes++}pairRecords.push([i,j,Number.isFinite(f.d)?f.d:I,Number.isFinite(d)?d:I,Number.isFinite(s)?s:I])}
let corr=[{B:[1],p:[1],q:[1],o:0},{B:[2],p:[2],q:[2],o:0}],anti=[{B:[1],p:[2],q:[2],o:0},{B:[2],p:[1],q:[1],o:0}],switching=[{B:[1],p:[0],q:[2],o:0},{B:[1],p:[2],q:[0],o:0}];
ck(eq(sig(corr),[0,[1]])&&eq(sig(anti),[0,[0,2]]),"same marginals distinct correlations");ck(eq(sig(switching),[0,[0,1]]),"fixed scenarios max one success");let [r1,w1]=step(switching[0],"Open"),[r2,w2]=step({...w1,p:[2],q:[0]},"Close");ck(r1==="success"&&r2==="success","law reselection fabricates two successes");
let example={correlated:sig(corr),anticorrelated:sig(anti),fixed:sig(switching),reselected:[r1,r2],intervalHole:{A:[0,2],B:[0,1,2],witness:{minimum:2,type:"one success then denial",successOnly:I}},forcedCount:rawGraph(synthetic([0,2,I],0))};
let full=process.argv.includes("--full");console.log(JSON.stringify({run:616,counts,worldRecords:full?worldRecords:worldRecords.slice(0,4),beliefRecords:full?beliefRecords:beliefRecords.slice(0,2),sets,pairRecords:full?pairRecords:pairRecords.slice(0,8),example}));

