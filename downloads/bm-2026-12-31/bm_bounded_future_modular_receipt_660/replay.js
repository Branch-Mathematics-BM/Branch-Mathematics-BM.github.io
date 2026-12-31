"use strict";
const full=process.argv.includes("--full");
let seed=6602026,checks=0,tuples=0,differences=0,bad=0,exactKernelBad=0,subsets=0,fibreChecks=0,nativeEvals=0,impossible=0,baseSufficient=0,extraNeeded=0,strictBit=0,outputOnlySufficient=0,futureBreaks=0;
const records=[];
function ck(t,s){checks++;if(!t)throw Error(s)}
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mv=(A,a)=>A.map(r=>dot(r,a)),mod=(x,m)=>(x%m+m)%m,res=(v,m)=>v.map(x=>mod(x,m)),key=v=>v.join(","),zero=v=>v.every(x=>x===0),eq=(a,b)=>key(a)===key(b),bits=n=>Math.ceil(Math.log2(n));
function enumerate(caps,fn,a=[]){if(a.length===caps.length){fn(a);return}let M=caps[a.length];for(let i=-M;i<=M;i++)enumerate(caps,fn,[...a,i])}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function poly(B){let pairs=[],ps=[];for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++){pairs.push([i,j]);ps.push(mul(B[i],B[j]))}return {pairs,A:Array.from({length:5},(_,k)=>ps.map(p=>p[k]||0))}}
function evalP(p,x){return p.reduceRight((s,c)=>s*x+c,0)}
function directNative(B,pairs,a,x){return a.reduce((s,c,j)=>s+c*evalP(B[pairs[j][0]],x)*evalP(B[pairs[j][1]],x),0)}
function fixture(name,B,caps,F,E,cost,m){
let {A,pairs}=poly(B),n=caps.length;ck(n===pairs.length&&F.every(r=>r.length===n)&&E.every(r=>r.length===n)&&cost.length===E.length,"shape");let rows=[],baseGroups=new Map(),outputGroups=new Map(),allTargets=new Set(),targets=new Set();
enumerate(caps,a=>{tuples++;let v=mv(A,a),t=[...v,...mv(F,a)],r=res(v,m),e=res(mv(E,a),m);for(let x of [-2,-1,0,1,2]){nativeEvals++;ck(evalP(v,x)===directNative(B,pairs,a,x),"native polynomial evaluation")}
let rk=key(r);if(!baseGroups.has(rk))baseGroups.set(rk,new Set());baseGroups.get(rk).add(key(t));if(!outputGroups.has(rk))outputGroups.set(rk,new Set());outputGroups.get(rk).add(key(v));allTargets.add(key(t));targets.add(key(v));rows.push({a,v,t,r,e})});
let M=Math.max(...[...baseGroups.values()].map(s=>s.size)),width=bits(M),outputM=Math.max(...[...outputGroups.values()].map(s=>s.size));if(outputM===1)outputOnlySufficient++;if(outputM===1&&M>1)futureBreaks++;
let hits=new Map(),badCount=0,kerBad=0,outputBad=0;
enumerate(caps.map(x=>2*x),d=>{differences++;let a=d.map((x,i)=>Math.max(-caps[i],x-caps[i])),b=a.map((x,i)=>x-d[i]);ck(a.every((x,i)=>Math.abs(x)<=caps[i]&&Math.abs(b[i])<=caps[i]&&x-b[i]===d[i]),"every bounded difference realized");
let v=mv(A,d),t=[...v,...mv(F,d)];if(!zero(res(v,m))||zero(t))return;bad++;badCount++;if(!zero(v))outputBad++;else{exactKernelBad++;kerBad++}
let mask=0;for(let j=0;j<E.length;j++)if(mod(dot(E[j],d),m)!==0)mask|=1<<j;
let rec=hits.get(mask);if(rec)rec.count++;else hits.set(mask,{count:1,witness:d,a,b,deltaOutput:v,deltaTarget:t});
ck(!zero(t)&&eq(res(mv(A,a),m),res(mv(A,b),m))&&!eq(mv(A.concat(F),a),mv(A.concat(F),b)),"explicit conflict witness")});
ck((M===1)===(badCount===0),"base fibre vs difference sufficiency");ck((outputM===1)===(outputBad===0),"output-only sufficiency");
let bestCost=Infinity,opts=[],out=[],directBest=Infinity,directOpts=[];
for(let mask=0;mask<(1<<E.length);mask++){subsets++;let selected=E.map((_,j)=>j).filter(j=>mask>>j&1),c=selected.reduce((s,j)=>s+cost[j],0),cover=[...hits.keys()].every(h=>Boolean(h&mask));if(cover){if(c<bestCost){bestCost=c;opts=[]}if(c===bestCost)opts.push(mask)}
let groups=new Map();for(let r of rows){fibreChecks++;let k=key([...r.r,...selected.map(j=>r.e[j])]),t=key(r.t);if(!groups.has(k))groups.set(k,new Set());groups.get(k).add(t)}
let max=Math.max(...[...groups.values()].map(g=>g.size)),ok=max===1;ck(ok===cover,"direct receipt fibres versus difference hits");if(ok){if(c<directBest){directBest=c;directOpts=[]}if(c===directBest)directOpts.push(mask);ck(selected.length*bits(m)>=width,"supplementary binary width lower bound")}
out.push({mask,cost:c,cover,groups:groups.size,maxTargetMultiplicity:max})}
ck(bestCost===directBest&&eq(opts,directOpts),"optimal weighted masks agree");
ck((bestCost===Infinity)===hits.has(0),"candidate library infeasibility");
if(bestCost===Infinity)impossible++;else if(bestCost===0)baseSufficient++;else{extraNeeded++;let bestPacked=Math.min(...opts.map(q=>E.filter((_,i)=>q>>i&1).length*bits(m)));if(bestPacked>width)strictBit++}
let labels=[...baseGroups].map(([r,ts])=>({r,targets:[...ts]})),lookup=new Map(labels.map(f=>[f.r,f.targets]));for(let f of labels){let range=new Set(f.targets.map((_,i)=>i));ck(range.size===f.targets.length&&range.size<=2**width,"conditional code injective")}for(let row of rows){let list=lookup.get(key(row.r)),index=list.indexOf(key(row.t));ck(index>=0&&index<2**width&&list[index]===key(row.t),"conditional index encodes and recovers exact target")}if(width>0)ck(M>2**(width-1),"conditional width sharp by pigeonhole");
records.push({name,B,pairs,A,caps,F,E,cost,m,width,outputM,baseMultiplicity:M,targetCount:allTargets.size,outputCount:targets.size,badCount,kerBad,outputBad,hitMasks:[...hits].map(([mask,x])=>({mask,...x})),bestCost:Number.isFinite(bestCost)?bestCost:null,opts,subsets:out,rows,labels});return records.at(-1)}
let a=fixture("identical-branches-future-coefficient",[[0,1,1],[0,1,1]],[1,1,1],[[1,0,0]],[[1,0,0],[0,1,0],[0,0,1]],[2,1,1],11);ck(a.outputM===1&&a.baseMultiplicity===3&&a.bestCost===2&&a.kerBad>0,"future target breaks exact output receipt");
let b=fixture("modular-only-alias",[[0,0,3]],[1],[],[[1]],[1],3);ck(b.baseMultiplicity===3&&b.kerBad===0&&b.bestCost===1,"extra modular channel separates");
let c=fixture("all-linear-channels-blind",[[0,0,1]],[1],[],[[1],[3]],[1,2],2);ck(c.bestCost===null&&c.hitMasks.some(x=>x.mask===0),"difference divisible by modulus");
let d=fixture("output-sufficient",[[0,1,1],[0,0,1]],[1,1,1],[],[[1,0,0]],[1],17);ck(d.bestCost===0,"large distinct output receipt");
let e=fixture("weighted-pair-vs-direct",[[0,1,1],[0,1,1]],[1,1,1],[[1,0,0]],[[1,0,0],[0,1,0],[0,0,1]],[5,1,1],11);ck(e.bestCost===2&&e.opts.includes(6),"weighted indirect recovery");
for(let i=0;i<20;i++){let B=Array.from({length:i>=16?3:2},()=>[rnd(3)-1,rnd(3)-1,1+rnd(2)]);if(i%5===0)B[1]=B[0].slice();let n=B.length*(B.length+1)/2,caps=Array.from({length:n},()=>i>=16?rnd(2):1+rnd(2)),F=Array.from({length:rnd(3)},()=>Array.from({length:n},()=>rnd(3)-1)),E=Array.from({length:3+rnd(3)},()=>Array.from({length:n},()=>rnd(3)-1)),cost=E.map(()=>1+rnd(5)),m=[2,3,4,5,7,11][rnd(6)];fixture("generated-"+i,B,caps,F,E,cost,m)}
let summary={run:660,checks,fixtures:records.length,tuples,differences,bad,exactKernelBad,subsets,fibreChecks,nativeEvals,impossible,baseSufficient,extraNeeded,strictBit,outputOnlySufficient,futureBreaks,controls:records.slice(0,5).map(r=>({name:r.name,width:r.width,baseMultiplicity:r.baseMultiplicity,outputM:r.outputM,bestCost:r.bestCost,opts:r.opts}))};console.log(JSON.stringify(full?{summary,records}:summary));

