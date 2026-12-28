"use strict";
const full=process.argv.includes("--full"), rows=[], c={contracts:0,subfamilies:0,coverDP:0,pairs:0,finite:0,infinite:0,witnesses:0,budgetPairs:0,budgetClasses:0,transitionChecks:0,joinChecks:0,closureChecks:0,singletonChecks:0,fullFinite:0,zeroBudgetNontrivial:0,triangleChecks:0};
const INF=1e9, check=(x,m)=>{if(!x)throw Error(m)}, bits=x=>Math.ceil(Math.log2(x)), enc=x=>x===INF?null:x;
let hist={}, examples={};
function run(n,A,tag){
 const N=1<<n, F=N-1, L=A.length;let union=Array(N).fill(INF), choice=Array(N).fill(-1);
 // Independent loop over every action subfamily, no repeated actions.
 for(let w=0;w<2**L;w++){let u=0,k=0;for(let j=0;j<L;j++)if(w>>j&1){u|=A[j][0];k+=A[j][1]}if(k<union[u]){union[u]=k;choice[u]=w}c.subfamilies++}
 // Cost to cover each target while retaining named witness i, using 0/1 mask DP, then minimum among covering supersets.
 let covers=[];for(let i=0;i<n;i++){let d=Array(N).fill(INF);d[0]=0;for(const [m,k] of A)if(!(m>>i&1)){let q=d.slice();for(let u=0;u<N;u++)if(d[u]<INF)q[u|m]=Math.min(q[u|m],d[u]+k);d=q}let a=d.map((_,T)=>{let z=INF;for(let U=0;U<N;U++)if((U&T)===T)z=Math.min(z,d[U]);c.coverDP++;return z});covers.push(a)}
 // Pair-state shortest path oracle: strict progress down subset order, self edges never useful (costs >=0).
 let D=Array.from({length:N},()=>Array(N).fill(INF)), W=D.map(row=>row.map(()=>-1));
 for(let s=0;s<N;s++)for(let t=0;t<N;t++){if(!s!==!t){D[s][t]=0;continue}for(let j=0;j<L;j++){const [m,k]=A[j], u=s&~m,v=t&~m;if(u===s&&v===t)continue;let q=D[u][v];if(q<INF&&q+k<D[s][t]){D[s][t]=q+k;W[s][t]=j}}}
 let comp=[];
 for(let s=0;s<N;s++)for(let t=0;t<N;t++){let best=INF;for(let i=0;i<n;i++){if((s&~t)>>i&1)best=Math.min(best,covers[i][t]);if((t&~s)>>i&1)best=Math.min(best,covers[i][s])}
 let brute=INF,bu=-1;for(let u=0;u<N;u++)if((!(s&~u)!==!(t&~u))&&union[u]<brute){brute=union[u];bu=u}
 check(best===D[s][t]&&brute===best,"three cost solvers");c.pairs++;if(best<INF){c.finite++;let a=s,b=t,k=0,used=0;while(!a===!b){let j=W[a][b];check(j>=0,"witness exists");let [m,cost]=A[j];a&=~m;b&=~m;k+=cost;used++;check(used<=2*n,"strict path")}check(k===best&&choice[bu]>=0,"cost witness");c.witnesses++}else c.infinite++;
 comp.push(enc(best))}
 let bmax=A.reduce((s,x)=>s+x[1],0);let B=[...new Set([0,bmax,...union.filter(x=>x<INF)])].sort((a,b)=>a-b), bud=[];
 // Full separation threshold by singleton survivor costs and direct maximum pair cost.
 let threshold=Math.max(...Array.from({length:n},(_,i)=>union[F^(1<<i)]));
 let direct=0;for(let s=0;s<N;s++)for(let t=0;t<N;t++)if(s!==t)direct=Math.max(direct,D[s][t]);
 check(threshold===direct,"all-state threshold");if(threshold<INF)c.fullFinite++;
 // Prove only pair full vs missing one detects singleton, check literal.
 for(let i=0;i<n;i++){check(D[F][F^(1<<i)]===union[F^(1<<i)],"singleton");c.singletonChecks++}
 // Exhaustive strong reverse triangle: D(s,t)>=min(D(s,u),D(u,t)). Allows zero and infinity.
 for(let s=0;s<N;s++)for(let t=0;t<N;t++)for(let u=0;u<N;u++){check(D[s][t]>=Math.min(D[s][u],D[u][t]),"reverse triangle");c.triangleChecks++}
 const sig=(s,b)=>union.map((q,u)=>q<=b?+(!!(s&~u)):"-").join("");
 let prev=0;
 for(let b of B){let labels=Array.from({length:N},(_,s)=>sig(s,b)), classes=new Set(labels).size, maxRep=labels.map((v,s)=>{let closed=F;for(let u=0;u<N;u++)if(union[u]<=b&&!(s&~u))closed&=u;return closed}), ids=new Map();let numeric=labels.map(v=>{if(!ids.has(v))ids.set(v,ids.size);return ids.get(v)});
 check(classes>=prev&&(classes===N)===(b>=threshold),"refinement/saturation");prev=classes;c.budgetClasses++;if(b===0&&classes>2)c.zeroBudgetNontrivial++;
 for(let s=0;s<N;s++){check((s&maxRep[s])===s&&maxRep[maxRep[s]]===maxRep[s]&&labels[maxRep[s]]===labels[s],"closure");c.closureChecks++;
 for(let t=0;t<N;t++){let equal=labels[s]===labels[t];check(equal===(D[s][t]>b),"budget equivalence");check(equal===(maxRep[s]===maxRep[t]),"canonical root");c.budgetPairs++;
 let r=s|t;check(maxRep[r]===maxRep[maxRep[s]|maxRep[t]],"join");c.joinChecks++;
 if(equal){for(let [m,k] of A)if(k<=b){check(D[s&~m][t&~m]>b-k,"continuation");c.transitionChecks++}}
 }}
 bud.push([b,classes,bits(classes),numeric,maxRep])}
 c.contracts++;hist[tag]=(hist[tag]||0)+1;let record={tag,n,A,union:union.map(enc),cover: covers.map(a=>a.map(enc)),D:comp,threshold:enc(threshold),bud};if(full)rows.push(record);return record;
}
for(const [tag,choices] of [["allAbsent_0_2",[-1,0,2]],["allAbsent_1_3",[-1,1,3]]]){for(let base=0;base<3**7;base++){let w=base,A=[];for(let m=1;m<=7;m++){let cost=choices[w%3];w=Math.floor(w/3);if(cost>=0)A.push([m,cost])}run(3,A,tag)}}
for(let f=0;f<4**4;f++){let w=f,A=[];for(let m of [3,5,10,12]){let v=w%4;w=Math.floor(w/4);if(v)A.push([m,v-1])}run(4,A,"fourNamedMasks")}
let seed=170122;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let k=0;k<256;k++){let A=[],pool=Array.from({length:15},(_,i)=>i+1);for(let j=0;j<6;j++){let m=pool.splice(rand(pool.length),1)[0];A.push([m,rand(5)])}run(4,A,"seededSixMasks")}
examples.four=run(4,[[3,1],[5,1],[10,1],[12,1]],"example");
examples.three=run(4,[[5,1],[10,1],[12,1]],"example");
examples.allClose=run(4,[[15,1]],"example");
examples.zeroCost=run(3,[[1,0],[2,0],[4,1]],"example");
examples.expensive=run(4,[[3,1],[5,1],[10,1],[12,4]],"example");
console.log(JSON.stringify({run:517,counts:c,groups:hist,examples:Object.fromEntries(Object.entries(examples).map(([k,v])=>[k,{A:v.A,threshold:v.threshold,budgetWidths:v.bud.map(r=>r.slice(0,3))}])),...(full?{rows}:{})}));
