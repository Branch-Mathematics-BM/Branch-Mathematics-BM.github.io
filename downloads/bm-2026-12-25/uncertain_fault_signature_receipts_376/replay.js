// Run 376: uncertain independent fault signatures, weighted universal receipts.
function check(x,msg){if(!x)throw Error(msg)}
const sub=(a,b)=>(a&b)===a;
function add(B,v,d){if((B>>>v)&1)return B;let R=B;for(let i=0;i<(1<<d);i++)if((B>>>i)&1)R|=1<<(i^v);return R}
function span(rows,d){return rows.reduce((B,r)=>add(B,r.v,d),1)}
const has=(B,v)=>!!((B>>>v)&1),cost=R=>R.reduce((s,r)=>s+r.c,0);
function setup(rows){return rows.map(r=>({...r,U:r.A.reduce((a,b)=>a|b,0)}))}
let counts={systems:0,literalAssignments:0,literalAssignmentContexts:0,subsets:0,directCleanChecks:0,reachableMasks:0,forcedFormulaChecks:0,guaranteedChecks:0,greedyPriceChecks:0,mergeChecks:0,appendChecks:0,forcedReleased:0,unionOnlyFailures:0,intersectionOnlyFailures:0,retainAllUncertainOverprice:0,originalRows:0,retainedRows:0,originalPrice:0,retainedPrice:0};
function forced(rows,d){return rows.filter(r=>r.A.some(T=>T!==r.U&&!has(span(rows.filter(s=>sub(s.U,T)),d),r.v)))}
function greedy(rows,d,Q=forced(rows,d)){
let q=new Set(Q.map(r=>r.id)),out=[...Q],classes=[...new Set(rows.map(r=>r.U))];
for(let U of classes){let B=span(rows.filter(r=>(r.U!==U&&sub(r.U,U))||(r.U===U&&q.has(r.id))),d);
for(let r of rows.filter(r=>r.U===U&&!q.has(r.id)).sort((a,b)=>a.c-b.c||a.id-b.id)){if(!has(B,r.v)){B=add(B,r.v,d);out.push(r)}}}
return out.sort((a,b)=>a.id-b.id)}
function universalFixtures(rows,d,g){let n=rows.length,states=[],masks=new Set();for(let C=0;C<1<<g;C++){let G=0,P=0;for(let i=0;i<n;i++){let r=rows[i];if(r.A.every(T=>sub(T,C)))G|=1<<i;if(r.A.some(T=>sub(T,C)))P|=1<<i}let O=P^G;for(let s=O;;s=(s-1)&O){masks.add(G|s);if(!s)break}states.push([G,P])}return{states,masks:[...masks]}}
function caches(rows,d){let N=1<<rows.length,B=Array(N).fill(1),C=Array(N).fill(0);for(let i=1;i<N;i++){let b=i&-i,k=31-Math.clz32(b);B[i]=add(B[i^b],rows[k].v,d);C[i]=C[i^b]+rows[k].c}return{B,C}}
function mask(rows,R){let set=new Set(R.map(r=>r.id));return rows.reduce((m,r,i)=>m|(set.has(r.id)?1<<i:0),0)}
function safe(m,clean,B){for(let s of clean){counts.directCleanChecks++;if(B[m&s]!==B[s])return false}return true}
function test(rows,d,g,idx){
rows=setup(rows);let n=rows.length,{states,masks:clean}=universalFixtures(rows,d,g),{B,C}=caches(rows,d),Q=forced(rows,d),qm=mask(rows,Q),R=greedy(rows,d,Q),rm=mask(rows,R);counts.systems++;counts.reachableMasks+=clean.length;
// Independent literal assignment enumeration; does not use guaranteed/possible masks.
let directMasks=new Set(),chosen=[];function rec(j){if(j===n){counts.literalAssignments++;for(let C=0;C<(1<<g);C++){let m=0;for(let i=0;i<n;i++)if(sub(chosen[i],C))m|=1<<i;directMasks.add(m);counts.literalAssignmentContexts++}return}for(let T of rows[j].A){chosen[j]=T;rec(j+1)}}rec(0);check(directMasks.size===clean.length&&clean.every(m=>directMasks.has(m)),"literal assignments");
let Qdirect=0;for(let [G,P]of states){for(let j=0;j<n;j++)if(((P^G)>>j)&1){counts.forcedFormulaChecks++;if(!has(B[G],rows[j].v))Qdirect|=1<<j}}
check(qm===Qdirect,"forced formula");
let best=Infinity;for(let m=0;m<(1<<n);m++){
let direct=safe(m,clean,B),criterion=(m&qm)===qm;
if(criterion)for(let[G]of states){counts.guaranteedChecks++;if(B[G&m]!==B[G]){criterion=false;break}}
check(direct===criterion,"universal criterion");if(direct)best=Math.min(best,C[m]);counts.subsets++}
check(safe(rm,clean,B)&&C[rm]===best,"minimum cost");counts.greedyPriceChecks++;
counts.originalRows+=n;counts.retainedRows+=R.length;counts.originalPrice+=cost(rows);counts.retainedPrice+=best;
let union=greedy(rows,d,[]),inter=greedy(rows.map(r=>({...r,U:r.A.reduce((a,b)=>a&b),A:[r.A.reduce((a,b)=>a&b)]})),d,[]);
if(!safe(mask(rows,union),clean,B))counts.unionOnlyFailures++;
if(!safe(mask(rows,inter),clean,B))counts.intersectionOnlyFailures++;
let allUncertain=greedy(rows,d,rows.filter(r=>r.A.length>1));if(cost(allUncertain)>best)counts.retainAllUncertainOverprice++;
let merges=[],appends=[];for(let k=0;k<3;k++){
let A=[],D=[];for(let i=0;i<n;i++)((i+k)%(k+2)===0?A:D).push(rows[i]);
let qa=forced(A,d),qd=forced(D,d),RA=greedy(A,d,qa),RD=greedy(D,d,qd);
counts.forcedReleased+=[...qa,...qd].filter(r=>!Q.some(q=>q.id===r.id)).length;
let M=greedy([...RA,...RD],d),mm=mask(rows,M);check(safe(mm,clean,B)&&cost(M)===best,"optimal merge");counts.mergeChecks++;merges.push({left:A.map(r=>r.id),leftReceipt:RA.map(r=>r.id),rightReceipt:RD.map(r=>r.id),merged:M.map(r=>r.id)});
let start=rows.slice(0,1+k%(n-1)),X=greedy(start,d);for(let r of rows.slice(start.length))X=greedy([...X,r],d);check(safe(mask(rows,X),clean,B)&&cost(X)===best,"optimal append");counts.appendChecks++;appends.push(X.map(r=>r.id))}
return{idx,d,g,rows,forced:Q.map(r=>r.id),retained:R.map(r=>r.id),best,unionSafe:safe(mask(rows,union),clean,B),intersectionSafe:safe(mask(rows,inter),clean,B),allUncertainCost:cost(allUncertain),merges,appends}
}
let seed=376;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
const ledger=[],examples={};
for(let i=0;i<720;i++){let d=1+rand(4),g=1+rand(4),n=2+rand(7),rows=Array.from({length:n},(_,id)=>({id,v:1+rand((1<<d)-1),c:1+rand(17),A:[...new Set(Array.from({length:1+rand(4)},()=>rand(1<<g)))].sort((a,b)=>a-b)}));let row=test(rows,d,g,i);ledger.push(row);if(!row.unionSafe)examples.union??=row;if(!row.intersectionSafe)examples.intersection??=row;if(row.allUncertainCost>row.best)examples.allUncertain??=row}
// Two identical optional rows: either can be the only surviving row under independent assignments.
let opt=[{id:0,v:1,c:1,A:[1,2]},{id:1,v:1,c:2,A:[1,2]}],o=test(opt,1,2,720);check(o.best===3,"independent optional example");
// Under a correlated law forcing both signatures equal, every clean mask is either 0 or 3.
let bc=caches(setup(opt),1);check(safe(1,[0,3],bc.B),"correlation example");
// Add independently guaranteed-clean copies for the two possible signatures; old optional rows are no longer forced.
let ext=[...opt,{id:2,v:1,c:4,A:[1]},{id:3,v:1,c:5,A:[2]}],e=test(ext,1,2,721);check(e.forced.length===0&&e.best===9,"release forced rows");
let fixed={independent:o,correlatedSameSignatureMinimum:1,afterAppend:e};
let out={counts,fixed,exampleSummary:Object.fromEntries(Object.entries(examples).map(([k,v])=>[k,{idx:v.idx,d:v.d,g:v.g,rows:v.rows,forced:v.forced,retained:v.retained,best:v.best,unionSafe:v.unionSafe,intersectionSafe:v.intersectionSafe,allUncertainCost:v.allUncertainCost}]))};
if(typeof process!=="undefined"&&process.argv.includes("--full"))out.ledger=[...ledger,o,e];console.log(JSON.stringify(out,null,2));
