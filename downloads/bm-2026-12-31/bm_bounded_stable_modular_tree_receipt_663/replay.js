"use strict";
const full=process.argv.includes("--full");
let seed=6632026,checks=0,states=0,pairsTest=0,reverseEdges=0,distinguished=0,wordSteps=0,refinements=0,transitionChecks=0,subsets=0,fibreChecks=0,strictWidth=0,impossible=0,extraNeeded=0,rawNonclosed=0,baseSufficient=0,nativeEvals=0,conflictPairs=0,staticPairConflicts=0;
const records=[];
function ck(t,s){checks++;if(!t)throw Error(s)}
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mv=(A,a)=>A.map(r=>dot(r,a)),mod=(x,m)=>(x%m+m)%m,res=(v,m)=>v.map(x=>mod(x,m)),key=v=>v.join(","),bits=n=>Math.ceil(Math.log2(n));
function enumBox(caps,fn,a=[]){if(a.length===caps.length){fn(a);return}let M=caps[a.length];for(let i=-M;i<=M;i++)enumBox(caps,fn,[...a,i])}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function poly(B){let pairs=[],ps=[];for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++){pairs.push([i,j]);ps.push(mul(B[i],B[j]))}return {pairs,A:Array.from({length:5},(_,k)=>ps.map(p=>p[k]||0))}}
const evalP=(p,x)=>p.reduceRight((s,c)=>s*x+c,0);
function classes(labels){let map=new Map();return labels.map(k=>{if(!map.has(k))map.set(k,map.size);return map.get(k)})}
function count(p){return Math.max(...p)+1}
function conditional(base,labels){let map=new Map();base.forEach((b,i)=>{if(!map.has(b))map.set(b,new Set());map.get(b).add(labels[i])});return Math.max(...[...map.values()].map(x=>x.size))}
const identity=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j)));
function shift(n,i,k){let b=Array(n).fill(0);b[i]=k;return {M:identity(n),b}}
function swap(n,i,j){let M=identity(n);[M[i],M[j]]=[M[j],M[i]];return {M,b:Array(n).fill(0)}}
function negate(n,i){let M=identity(n);M[i][i]=-1;return {M,b:Array(n).fill(0)}}
function fixture(name,B,caps,F,E,cost,m,actions){
 let {A,pairs}=poly(B),n=caps.length,rows=[];ck(n===pairs.length,"shape");enumBox(caps,a=>{let v=mv(A,a),t=[...v,...mv(F,a)],r=res(v,m);for(let x of [-1,0,1]){nativeEvals++;ck(evalP(v,x)===a.reduce((s,k,i)=>s+k*evalP(B[pairs[i][0]],x)*evalP(B[pairs[i][1]],x),0),"native polynomial evaluation")}rows.push({a,v,t,r,e:res(mv(E,a),m)})});
 let N=rows.length+1,dead=N-1;states+=N;let index=new Map(rows.map((r,i)=>[key(r.a),i])),base=rows.map(r=>"r:"+key(r.r)).concat("REJECT"),labels=rows.map(r=>"t:"+key(r.t)+";"+key(r.r)).concat("REJECT"),next=rows.map(r=>actions.map(({M,b})=>{let x=mv(M,r.a).map((v,i)=>v+b[i]);return index.get(key(x))??dead})).concat([actions.map(()=>dead)]);
 let P=classes(labels),history=[P],staticWidth=bits(conditional(base,P)),round=0;
 while(true){let Q=classes(P.map((v,i)=>[v,...next[i].map(j=>P[j])].join(",")));ck(count(Q)>=count(P),"nondecreasing refinement");if(count(Q)===count(P)){ck(Q.every((v,i)=>P[i]===v),"canonical stable partition");break}ck(count(Q)>count(P),"strict refinement");history.push(Q);P=Q;round++;refinements++}
 ck(round<=N-count(history[0]),"refinement bound");let stableWidth=bits(conditional(base,P));ck(stableWidth>=staticWidth,"future width at least static");if(stableWidth>staticWidth)strictWidth++;
 let reps=Array.from({length:count(P)},(_,i)=>P.indexOf(i)),executor=reps.map(i=>({base:base[i],label:labels[i],next:next[i].map(j=>P[j])}));
 for(let i=0;i<N;i++){ck(executor[P[i]].base===base[i]&&executor[P[i]].label===labels[i],"decoder");for(let j=0;j<actions.length;j++){transitionChecks++;ck(executor[P[i]].next[j]===P[next[i][j]],"descended transition")}}
 // Independent reverse BFS on unordered pair graph. Seed all unequal immediate labels.
 let pairList=[],id=new Map();const pk=(a,b)=>a<b?a*N+b:b*N+a;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){id.set(pk(i,j),pairList.length);pairList.push([i,j])}
 let rev=Array.from({length:pairList.length},()=>[]),dist=Array(pairList.length).fill(-1),step=Array(pairList.length).fill(null),queue=[];
 for(let u=0;u<pairList.length;u++){let [a,b]=pairList[u];if(labels[a]!==labels[b]){dist[u]=0;queue.push(u)}for(let j=0;j<actions.length;j++){let x=next[a][j],y=next[b][j];if(x===y)continue;let v=id.get(pk(x,y));rev[v].push([u,j]);reverseEdges++}}
 for(let k=0;k<queue.length;k++){let v=queue[k];for(let [u,j] of rev[v])if(dist[u]<0){dist[u]=dist[v]+1;step[u]=[j,v];queue.push(u)}}
 let pairWitness=[],maxDepth=0,hit=new Map(),staticHit=new Map();
 function addHit(map,mask,a,b,w){let v=map.get(mask);if(v)v.count++;else map.set(mask,{mask,count:1,a,b,word:w})}
 for(let u=0;u<pairList.length;u++){pairsTest++;let [a,b]=pairList[u],d=dist[u];ck((d<0)===(P[a]===P[b]),"BFS equivalence");let first=history.findIndex(p=>p[a]!==p[b]);ck(first===d,"minimal distinguishing depth equals refinement");
 let word=[];if(d>=0){distinguished++;maxDepth=Math.max(maxDepth,d);let s=u;while(dist[s]>0){let [j,v]=step[s];word.push(j);s=v}let x=a,y=b;for(let j of word){ck(labels[x]===labels[y],"shortest prefix still agrees");x=next[x][j];y=next[y][j];wordSteps++}ck(labels[x]!==labels[y]&&word.length===d,"distinguishing word witness")}
 if(base[a]===base[b]&&d>=0){conflictPairs++;let mask=0;for(let j=0;j<E.length;j++)if(rows[a].e[j]!==rows[b].e[j])mask|=1<<j;addHit(hit,mask,a,b,word);if(d===0){staticPairConflicts++;addHit(staticHit,mask,a,b,word)}pairWitness.push({a,b,depth:d,word,mask})}}
 let out=[],best=Infinity,opts=[],staticBest=Infinity,staticOpts=[],directBest=Infinity,directOpts=[];
 for(let mask=0;mask<1<<E.length;mask++){subsets++;let selected=E.map((_,j)=>j).filter(j=>mask>>j&1),c=selected.reduce((s,j)=>s+cost[j],0),adequate=[...hit.keys()].every(h=>Boolean(h&mask)),staticAdequate=[...staticHit.keys()].every(h=>Boolean(h&mask));
 if(adequate){if(c<best){best=c;opts=[]}if(c===best)opts.push(mask)}
 if(staticAdequate){if(c<staticBest){staticBest=c;staticOpts=[]}if(c===staticBest)staticOpts.push(mask)}
 let raw=base.map((b,i)=>i===dead?b:b+";"+key(selected.map(j=>rows[i].e[j]))),rawP=classes(raw),map=new Map(),staticMap=new Map(),closedMap=new Map(),ok=true,okStatic=true,rawClosed=true;
 for(let i=0;i<N;i++){fibreChecks++;let r=rawP[i];if(map.has(r)&&map.get(r)!==P[i])ok=false;map.set(r,P[i]);if(staticMap.has(r)&&staticMap.get(r)!==history[0][i])okStatic=false;staticMap.set(r,history[0][i]);let v=next[i].map(j=>rawP[j]).join(",");if(closedMap.has(r)&&closedMap.get(r)!==v)rawClosed=false;closedMap.set(r,v)}
 ck(ok===adequate&&okStatic===staticAdequate,"actual receipt fibres versus pair conflict hitting");if(ok){if(c<directBest){directBest=c;directOpts=[]}if(c===directBest)directOpts.push(mask);ck(selected.length*bits(m)>=stableWidth,"packed width lower bound");if(!rawClosed)rawNonclosed++}
 out.push({mask,c,adequate,staticAdequate,rawClosed,classes:count(rawP)})}
 ck(best===directBest&&key(opts)===key(directOpts),"weighted optimum agrees");ck((best===Infinity)===hit.has(0),"library impossibility");ck(best>=staticBest,"stable cost no less static");
 if(best===Infinity)impossible++;else if(best===0)baseSufficient++;else extraNeeded++;
 let codebooks=new Map();for(let i=0;i<N;i++){if(!codebooks.has(base[i]))codebooks.set(base[i],[]);let a=codebooks.get(base[i]);if(!a.includes(P[i]))a.push(P[i])}
 for(let i=0;i<N;i++){let a=codebooks.get(base[i]),k=a.indexOf(P[i]);ck(k>=0&&k<2**stableWidth&&a[k]===P[i],"conditional stable code decode")}
 records.push({name,B,caps,F,E,cost,m,actions,A,pairs,rows,base,labels,next,history,executor,staticWidth,stableWidth,round,maxDepth,pairWitness,dist,hit:[...hit.values()],staticHit:[...staticHit.values()],best:Number.isFinite(best)?best:null,opts,staticBest:Number.isFinite(staticBest)?staticBest:null,staticOpts,subsets:out,codebooks:[...codebooks]});return records.at(-1)}
let n=3,I=identity(n);
let a=fixture("equal-output-future-legality",[[0,1,1],[0,1,1]],[1,1,1],[],I,[1,1,1],11,[shift(n,0,1),shift(n,0,-1)]);ck(a.staticWidth===0&&a.stableWidth>0&&a.round>0&&a.best===1,"bounded legality forces extra bits");
let b=fixture("all-coordinates-future-legality",[[0,1,1],[0,1,1]],[1,1,1],[],I,[1,1,1],11,[shift(n,0,1),shift(n,1,1),shift(n,2,1)]);ck(b.stableWidth===bits(7)&&b.best===2,"joint future distinctions");
let c=fixture("modular-fields-blind",[[0,0,1]],[1],[],[[1]],[1],2,[shift(1,0,1)]);ck(c.best===null,"modular alias remains");
let d=fixture("closed-base",[[0,1,1],[0,0,1]],[1,1,1],[],I,[1,1,1],17,[shift(n,0,1),swap(n,1,2)]);ck(d.best===0&&d.stableWidth===0,"exact current output retains native state");
let e=fixture("multi-step-distinguishing-word",[[0,1,1],[0,1,1]],[2,2,2],[],I,[1,1,1],17,[shift(n,0,1)]);ck(e.maxDepth>=3,"longer future word");
let f=fixture("sufficient-but-raw-fields-not-closed",[[0,1,1],[0,1,1]],[1,1,1],[],I,[1,1,1],11,[swap(n,0,1)]);ck(f.stableWidth===0&&f.subsets.some(r=>r.mask===1&&r.adequate&&!r.rawClosed),"class decoder sufficient but extra raw field does not descend");
for(let i=0;i<16;i++){let B=Array.from({length:2},()=>[rnd(3)-1,rnd(3)-1,1+rnd(2)]);if(i%3===0)B[1]=B[0].slice();let caps=Array.from({length:n},()=>1+rnd(2)),F=Array.from({length:rnd(2)},()=>Array.from({length:n},()=>rnd(3)-1)),E=[...I,...Array.from({length:1+rnd(2)},()=>Array.from({length:n},()=>rnd(3)-1))],cost=E.map(()=>1+rnd(5)),m=[2,3,4,5,7,11][rnd(6)],acts=[shift(n,rnd(n),rnd(2)?1:-1),swap(n,0,1),...(i%2?[negate(n,rnd(n))]:[])];fixture("generated-"+i,B,caps,F,E,cost,m,acts)}
let summary={run:663,checks,fixtures:records.length,states,pairsTest,reverseEdges,distinguished,wordSteps,refinements,transitionChecks,subsets,fibreChecks,strictWidth,impossible,extraNeeded,rawNonclosed,baseSufficient,nativeEvals,conflictPairs,staticPairConflicts,maxDepth:Math.max(...records.map(r=>r.maxDepth)),controls:records.slice(0,6).map(r=>({name:r.name,staticWidth:r.staticWidth,stableWidth:r.stableWidth,round:r.round,maxDepth:r.maxDepth,best:r.best,staticBest:r.staticBest,opts:r.opts}))};console.log(JSON.stringify(full?{summary,records}:summary));

