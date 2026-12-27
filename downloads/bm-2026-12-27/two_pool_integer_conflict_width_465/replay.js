// Run 465: node replay.js [--full]
"use strict";
const full=process.argv.includes("--full");
let seed=465202612;
const r=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n)};
const range=n=>Array.from({length:n},(_,i)=>i);
const sum=x=>x.reduce((a,b)=>a+b,0);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1}return n};
const assert=(x,m)=>{if(!x)throw Error(m)};
function normalize(ws){let a=Math.min(...ws),g=ws.reduce((v,w)=>gcd(v,w-a),0)||1;return ws.map(w=>(w-a)/g)}
function worlds(f){
 let {w,l,u,S,T}=f,n=w.length,x=[],out=[],ls=range(n+1).map(i=>sum(l.slice(i))),us=range(n+1).map(i=>sum(u.slice(i))),lt=range(n+1).map(i=>sum(l.slice(i).map((v,j)=>v*w[i+j]))),ut=range(n+1).map(i=>sum(u.slice(i).map((v,j)=>v*w[i+j])));
 function go(i,s,t){if(s<ls[i]||s>us[i]||t<lt[i]||t>ut[i])return;if(i===n){out.push(x.slice());return}
  for(let z=l[i];z<=u[i];z++){x[i]=z;go(i+1,s-z,t-w[i]*z)}}
 go(0,S,T);return out
}
function mask(d){return d.reduce((a,b,i)=>a|(b?1<<i:0),0)}
function minEdges(es){return [...new Set(es)].sort((a,b)=>pop(a)-pop(b)||a-b).filter((x,i,e)=>!e.slice(0,i).some(y=>y!==x&&(x&y)===y))}
function primitive(d,w){
 let p=[],q=[];d.forEach((v,i)=>{for(let k=0;k<Math.abs(v);k++)(v>0?p:q).push(w[i])});
 if(p.length!==q.length||sum(p)!==sum(q))throw Error("kernel");
 if(p.length===1)return true;
 // independent multiset subset sum by cardinality. A proper common
 // positive cardinality/weight gives a conformal submove.
 function subset(a){
  let D=range(a.length+1).map(()=>new Set());D[0].add(0);
  for(let v of a)for(let k=a.length;k>=1;k--)for(let s of D[k-1])D[k].add(s+v);return D
 }
 const A=subset(p),B=subset(q);
 for(let k=1;k<p.length;k++)for(let s of A[k])if(B[k].has(s))return false;
 return true
}
function step(d,w){
 // Construct a conformal primitive move: sorted token pairing, then find a
 // contiguous zero partial sum after ordering differences with alternating sign.
 // Repeatedly shrink via any zero-sum subsequence of the currently paired tokens.
 let p=[],q=[];
 d.forEach((v,i)=>{for(let k=0;k<Math.abs(v);k++)(v>0?p:q).push(i)});
 p.sort((a,b)=>w[a]-w[b]||a-b);q.sort((a,b)=>w[a]-w[b]||a-b);
 let pairs=p.map((i,k)=>[i,q[k],w[i]-w[q[k]]]);
 while(pairs.length>1){
  let zero=pairs.find(z=>z[2]===0);if(zero){pairs=[zero];break}
  let pos=pairs.filter(z=>z[2]>0),neg=pairs.filter(z=>z[2]<0),order=[],s=0;
  while(pos.length||neg.length){let z=(s<=0?pos:neg).pop();assert(z,"sign");order.push(z);s+=z[2]}
  assert(s===0,"sum");
  let seen=new Map([[0,0]]),tot=0,short=null;
  for(let j=0;j<order.length;j++){tot+=order[j][2];if(seen.has(tot)&&j+1-seen.get(tot)<order.length){short=order.slice(seen.get(tot),j+1);break}seen.set(tot,j+1)}
  if(short){pairs=short;continue}pairs=order;break;
 }
 let v=d.map(()=>0);for(let [a,b] of pairs){v[a]++;v[b]--}return v;
}
function fixture(id,w,l,u,L,U,x,law,cost){
 w=normalize(w);return {id,w,l,u,L,U,S:sum(x),T:sum(x.map((v,i)=>v*w[i])),law,cost}
}
function solve(f,doPanels=true){
 let {w,l,u,L,U,S,T,law,cost}=f,n=w.length,B=Math.max(1,Math.max(...w)-Math.min(...w)),N=(1<<n)-1;
 let X=worlds(f),labels=X.map(x=>+x.some((v,i)=>v<L[i]||v>U[i]));
 assert(X.length>0,"empty");let all=[],bounded=[],prim=[],pair=[],mixed=0,pairChecks=0,primitiveChecks=0,decompSteps=0,firstCrossings=0,maxPrim=0,maxSupport=0,dpChecks=0;
 let moves=[];
 // Compare all null/alt differences with their small-step and primitive subsets.
 for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){
   let d=X[j].map((v,k)=>v-X[i][k]),deg=sum(d.filter(v=>v>0)),m=mask(d);
   let p=primitive(d,w);primitiveChecks++;if(p){assert(deg<=B,"primitive bound");maxPrim=Math.max(maxPrim,deg);maxSupport=Math.max(maxSupport,pop(m))}
   if(labels[i]===labels[j])continue;
   mixed++;all.push(m);if(deg<=B)bounded.push(m);if(p)prim.push(m);if(pop(m)<=2)pair.push(m);
   // Starting at the null endpoint, construct conformal bounded step path.
   let x=(labels[i]===0?X[i]:X[j]).slice(),y=labels[i]===0?X[j]:X[i],path=[x.slice()],first=null;
   while(x.some((v,k)=>v!==y[k])){
    let z=y.map((v,k)=>v-x[k]),v=step(z,w);
    let k=sum(v.filter(t=>t>0));
    assert(k>=1&&k<=B&&sum(v)===0&&sum(v.map((a,i)=>a*w[i]))===0,"small move");
    assert(v.every((a,i)=>a===0||Math.sign(a)===Math.sign(z[i])&&Math.abs(a)<=Math.abs(z[i])),"conformal");
    x=x.map((a,i)=>a+v[i]);assert(x.every((a,i)=>a>=l[i]&&a<=u[i]),"box");
    let alt=x.some((a,i)=>a<L[i]||a>U[i]);
    if(first===null&&alt){first=mask(v);firstCrossings++}
    path.push(x.slice());decompSteps++;
   }
   assert(first!==null&&(first&m)===first,"crossing");
   if(full)moves.push({i,j,m,degree:deg,primitive:p,path,first});
 }
 let E=minEdges(all),F=minEdges(bounded),G=minEdges(prim),H=minEdges(pair);
 assert(E.join(",")===F.join(",")&&E.join(",")===G.join(","),"antichain equality");
 let best=null,bestCost=Infinity,unrestricted=Infinity,falsePair=0,receiptChecks=0,panelChecks=0,panels=[];
 // Independent exact policy: all candidate partitions, not only pair comparison.
 if(doPanels)for(let m=0;m<=N;m++){
   let groups=new Map();
   X.forEach((x,k)=>{let key=x.filter((_,i)=>m>>i&1).join(",");groups.set(key,(groups.get(key)||0)|(labels[k]?2:1))});
   let valid=[...groups.values()].every(z=>z!==3), cover=E.every(e=>!!(e&m)),bcover=F.every(e=>!!(e&m)),pcover=H.every(e=>!!(e&m));
   assert(valid===cover&&valid===bcover,"cover");
   if(pcover&&!valid)falsePair++;
   let c=sum(cost.filter((_,i)=>m>>i&1));if(valid)unrestricted=Math.min(unrestricted,c);
   if(valid&&!(m&~law)&&c<bestCost){bestCost=c;best=m}
   // two pooled sums and OR. Each fibre receipt fixes its probed values.
   for(let [key,support] of groups){
     let v=key===""?[]:key.split(",").map(Number),j=0,resS=S,resT=T,seen=false,D=new Map([["0,0",1]]);
     for(let i=0;i<n;i++)if(m>>i&1){let a=v[j++];resS-=a;resT-=a*w[i];seen ||= a<L[i]||a>U[i]}
     for(let i=0;i<n;i++)if(!(m>>i&1)){
       let next=new Map();
       for(let [k,z] of D){let [a,b]=k.split(",").map(Number);
        for(let x=l[i];x<=u[i];x++){let A=a+x,B=b+x*w[i];if(A>resS||B>resT)continue;let y=A+","+B;next.set(y,(next.get(y)||0)|((x<L[i]||x>U[i])?2:z))}
       }D=next;
     }
     let z=seen?2:D.get(resS+","+resT);assert(z===support,"two-pool fold");dpChecks++;
   }
   panelChecks++;receiptChecks+=groups.size;
   if(full)panels.push([m,valid,pcover,c,[...groups.entries()]]);
 }
 if(doPanels)assert(Number.isFinite(bestCost)===E.every(e=>!!(e&law)),"lawful cover");
 return {id:f.id,B,n,worlds:X.length,nulls:labels.filter(z=>!z).length,mixed,edges:E,smallPairEdges:H,maxPrim,maxSupport,primitiveChecks,decompSteps,firstCrossings,panelChecks,receiptChecks,dpChecks,falsePair:doPanels?falsePair:null,best,bestCost:Number.isFinite(bestCost)?bestCost:null,unrestricted:Number.isFinite(unrestricted)?unrestricted:null,law,...(full?{fixture:f,X,labels,moves,panels,boundedEdges:F,primitiveEdges:G}:{})}
}
let fixtures=[];
for(let id=0;id<430;id++){
 let n=3+r(5),w=range(n).map(()=>r(1+r(7))),l=range(n).map(()=>r(2)),u=l.map(v=>v+1+r(2)),x=l.map((v,i)=>v+r(u[i]-v+1)),L=l.slice(),U=u.slice();
 // Ensure some null witness, with random restricted interval constraints.
 for(let i=0;i<n;i++)if(r(3)===0){L[i]=l[i]+r(x[i]-l[i]+1);U[i]=x[i]+r(u[i]-x[i]+1)}
 let law=id%3===0?(1<<n)-1:r(1<<n),cost=range(n).map(()=>1+r(5));
 fixtures.push(fixture(id,w,l,u,L,U,x,law,cost));
}
let cases=fixtures.map(f=>solve(f));
// Sharp family: D units of weight 1 opposite D-1 weights 0 and one weight D.
// Binary bounds, total count D and weight D, exactly two completions.
let sharp=[];for(let D=2;D<=9;D++){
 let n=2*D,w=[...Array(D).fill(1),...Array(D-1).fill(0),D],l=Array(n).fill(0),u=Array(n).fill(1),x=range(n).map(i=>+(i<D)),L=l.slice(),U=u.slice();L[0]=1;
 let f=fixture("sharp"+D,w,l,u,L,U,x,(1<<n)-1,Array(n).fill(1)),z=solve(f,D<=4);
 assert(z.worlds===2&&z.nulls===1&&z.edges.length===1&&z.edges[0]===(1<<n)-1&&z.maxPrim===D&&z.maxSupport===2*D&&z.smallPairEdges.length===0,"sharp");
 sharp.push(z)
}
// Exact independent exhaustive equal-weight multiset test over weights 0..D,
// sorted token pairs. Enumerate multisets, not coordinate worlds; check all
// equal-cardinality/equal-weight pairs and classify primitive through proper subsums.
let hist=[],primitiveTotal=0,multisetPairs=0;
for(let D=1;D<=6;D++){
 let max=0,cnt=0,pairs=0;
 function parts(k,low=0){if(!k)return [[]];let A=[];for(let v=low;v<=D;v++)for(let a of parts(k-1,v))A.push([v,...a]);return A}
 for(let d=1;d<=D+1;d++){
  const groups=new Map();for(let x of parts(d)){let s=sum(x);if(!groups.has(s))groups.set(s,[]);groups.get(s).push(x)}
  for(let g of groups.values())for(let i=0;i<g.length;i++)for(let j=i;j<g.length;j++){
   let p=g[i],q=g[j],w=p.concat(q),z=Array(d).fill(1).concat(Array(d).fill(-1));
   pairs++;if(primitive(z,w)){cnt++;max=Math.max(max,d);assert(d<=D,"multiset bound")}
  }
 }
 hist.push({D,max,cnt,pairs});primitiveTotal+=cnt;multisetPairs+=pairs;
}
let M={fixtures:cases.length,worlds:sum(cases.map(x=>x.worlds)),mixedSystems:cases.filter(x=>x.mixed>0).length,mixedPairs:sum(cases.map(x=>x.mixed)),primitiveChecks:sum(cases.map(x=>x.primitiveChecks)),decompSteps:sum(cases.map(x=>x.decompSteps)),firstCrossings:sum(cases.map(x=>x.firstCrossings)),panelChecks:sum(cases.map(x=>x.panelChecks)),receiptChecks:sum(cases.map(x=>x.receiptChecks)),dpChecks:sum(cases.map(x=>x.dpChecks)),pairFailures:sum(cases.map(x=>x.falsePair)),systemsPairFailure:cases.filter(x=>x.falsePair).length,lawfulImpossible:cases.filter(x=>x.bestCost===null).length,multisetPairs,primitiveTotal};
console.log(JSON.stringify({M,hist,sharp:sharp.map(x=>full?x:({id:x.id,B:x.B,worlds:x.worlds,edges:x.edges,maxPrim:x.maxPrim,maxSupport:x.maxSupport,pairFailures:x.falsePair})),...(full?{cases}:{})}));
