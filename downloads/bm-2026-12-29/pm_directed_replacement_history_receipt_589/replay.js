// Run 589: directed replacement-history receiver. Node.js; --full gives all graph records.
"use strict";
let checks=0;const check=(v,msg)=>{checks++;if(!v)throw Error(msg||"assertion "+checks)};
function worked(){let output;const console={log:s=>output=JSON.parse(s)};
// Fictional modular replacement and history receiver.
// node replacement_receipt_example.js
const states=['A','B'].flatMap(r=>['none','open','closed'].map(n=>({r,n})));
const close=s=>({r:s.r,n:s.n==='open'?'closed':s.n});
const dash=s=>s.n==='open'?'HOLD':'READY';
const replacement=s=>s.n==='open'?'HOLD':s.r;
const history=s=>s.n==='none'?0:1;
const signatures=[s=>[dash(s),dash(close(s))],s=>[replacement(s),replacement(close(s))],s=>[replacement(s),replacement(close(s)),history(s),history(close(s))]];
let assertions=0;const check=v=>{assertions++;if(!v)throw Error('assertion '+assertions)};
const rows=states.map(s=>({state:s,dashboard:signatures[0](s),replacement:signatures[1](s),history:signatures[2](s)}));
const opts=[['D','C'],['R','C'],['R','H','C']];
function obs(s,w){const out=[];for(const a of w){if(a==='C')s=close(s);else out.push(a==='D'?dash(s):a==='R'?replacement(s):history(s))}return out}
function words(a,n){if(n===0)return [[]];return [[],...a.flatMap(s=>words(a,n-1).map(w=>[s,...w]))]}
for(const s of states)check(JSON.stringify(close(close(s)))===JSON.stringify(close(s)));
const counts=opts.map((a,i)=>{const ws=words(a,5);for(const x of states)for(const y of states){let sig=JSON.stringify(signatures[i](x))===JSON.stringify(signatures[i](y));let exact=ws.every(w=>JSON.stringify(obs(x,w))===JSON.stringify(obs(y,w)));check(sig===exact)}return new Set(states.map(s=>JSON.stringify(signatures[i](s)))).size});
check(counts.join(',')==='2,4,6');console.log(JSON.stringify({rows,counts,bits:counts.map(n=>Math.ceil(Math.log2(n))),assertions}));
return output}
const sidecar=worked();check(sidecar.counts.join()==="2,4,6");
const bits=x=>Math.ceil(Math.log2(x));
function classify(keys){const m=new Map();return keys.map(k=>{if(!m.has(k))m.set(k,m.size);return m.get(k)})}
function graph(m,mask){
 let E=Array.from({length:m},()=>Array(m).fill(false)),bit=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(i!==j)E[i][j]=!!(mask&(1<<bit++));
 let dist=E.map((row,i)=>row.map((v,j)=>i===j?0:v?1:Infinity));
 for(let k=0;k<m;k++)for(let i=0;i<m;i++)for(let j=0;j<m;j++)dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
 const R=dist.map(row=>row.reduce((a,v,j)=>a|(Number.isFinite(v)?1<<j:0),0));
 const q=R.map(x=>x.toString(2).replace(/0/g,"").length);
 const states=[],lookup=new Map(),key=(r,o,h)=>[r,o,h].join(",");
 for(let r=0;r<m;r++)for(let h=0;h<1<<m;h++)for(let o=0;o<=1;o++)if(!o||(h&(1<<r))){lookup.set(key(r,o,h),states.length);states.push({r,o,h})}
 const observations=states.map(({r,o,h})=>[o?"HOLD":r,+(!!(h&(1<<r)))]);
 const future=states.map(({r,o,h})=>{
  const to=(r,o,h,status)=>[lookup.get(key(r,o,h)),status];
  return [to(r,1,h|(1<<r),1),to(r,0,h,1),...E[r].map((v,s)=>!o&&v?to(s,0,h,1):to(r,o,h,0))];
 });
 function refine(withHistory){
  let cls=classify(observations.map(([v,h])=>JSON.stringify(withHistory?[v,h]:[v]))),n=new Set(cls).size,counts=[n],levels=[cls];
  for(let k=0;k<=states.length;k++){
   let next=classify(future.map((a,i)=>JSON.stringify([cls[i],a.map(([j,status])=>[status,cls[j]])]))),nn=new Set(next).size;
   if(nn===n){check(next.every((v,i)=>v===cls[i]),"plateau");return {cls,counts,levels}}
   check(nn>n,"strict refinement");cls=next;n=nn;counts.push(n);levels.push(cls);
  }throw Error("no plateau")
 }
 const {cls,counts,levels}=refine(true),nh=refine(false);
 const sig=states.map(({r,o,h})=>key(r,o,h&R[r]));
 const fwd=new Map(),back=new Map(),expected=q.reduce((a,x)=>a+3*2**(x-1),0);
 const offsets=q.map((_,r)=>q.slice(0,r).reduce((a,x)=>a+3*2**(x-1),0));
 function pack(h,r,omit){let z=0,k=0;for(let j=0;j<m;j++)if((R[r]&(1<<j))&&(!omit||j!==r)){if(h&(1<<j))z|=1<<k;k++}return z}
 function unpack(z,r,omit){let h=omit?1<<r:0,k=0;for(let j=0;j<m;j++)if((R[r]&(1<<j))&&(!omit||j!==r)){if(z&(1<<k))h|=1<<j;k++}return h}
 const codes=new Set();
 for(const {r,o,h} of states){const c=offsets[r]+(o?2**q[r]+pack(h,r,true):pack(h,r,false));codes.add(c);
  const rr=offsets.findLastIndex(z=>z<=c),local=c-offsets[rr],oo=+(local>=2**q[rr]),hh=unpack(local-oo*2**q[rr],rr,oo);
  check(rr===r&&oo===o&&hh===(h&R[r]));}
 check(codes.size===expected&&Math.min(...codes)===0&&Math.max(...codes)===expected-1);
 for(let i=0;i<states.length;i++){if(fwd.has(sig[i]))check(fwd.get(sig[i])===cls[i]);else fwd.set(sig[i],cls[i]);if(back.has(cls[i]))check(back.get(cls[i])===sig[i]);else back.set(cls[i],sig[i]);}
 check(fwd.size===expected);check(back.size===expected);check(new Set(nh.cls).size===2*m);
 // Construct explicit separating word for each distinct projected signature in small graphs.
 let witnesses=0,maxWitness=0;
 function outcome(i,w){let status=[];for(let a of w){let [j,s]=future[i][a];status.push(s);i=j}return JSON.stringify([status,observations[i]])}
 if(m<=3){
  for(let i=0;i<states.length;i++)for(let j=i+1;j<states.length;j++){
   const x=states[i],y=states[j];if(sig[i]===sig[j]){check(cls[i]===cls[j]);continue}
   let w=[];
   if(x.o!==y.o){}else if(x.r!==y.r){w=[1]}else{
    let s=dist[x.r].findIndex((d,k)=>Number.isFinite(d)&&((x.h^y.h)&(1<<k)));
    check(s>=0);if(x.o)w.push(1);let r=x.r;
    while(r!==s){const t=E[r].findIndex((v,t)=>v&&dist[t][s]===dist[r][s]-1);check(t>=0);w.push(t+2);r=t}
   }
   check(outcome(i,w)!==outcome(j,w));let earliest=levels.findIndex(c=>c[i]!==c[j]);check(earliest>=0&&earliest<=w.length); if(x.r===y.r&&x.o===y.o){const d=Math.min(...dist[x.r].filter((v,k)=>((x.h^y.h)&(1<<k))));check(earliest===d+(d>0?x.o:0),"sharp delay");}
   witnesses++;maxWitness=Math.max(maxWitness,w.length)
  }
 }
 let starts=[];
 for(let r=0;r<m;r++){
  let init=lookup.get(key(r,0,0)),seen=new Set([init]),queue=[init];
  for(let i=0;i<queue.length;i++)for(const [j] of future[queue[i]])if(!seen.has(j)){seen.add(j);queue.push(j)}
  const classes=new Set(queue.map(i=>cls[i])).size;check(classes<=expected);
  starts.push({r,states:seen.size,classes,bits:bits(classes)})
 }
 check(expected>=3*m&&expected<=3*m*2**(m-1));
 if(mask===0)check(expected===3*m);
 if(mask===2**(m*(m-1))-1)check(expected===3*m*2**(m-1));
 return {m,mask,edges:E.map(row=>row.map(Number)),reachable:R,reachableSizes:q,states:states.length,classes:expected,bits:bits(expected),noHistoryClasses:2*m,noHistoryBits:bits(2*m),knownRevisionBits:q.map(n=>bits(3*2**(n-1))),partitionCounts:counts,noHistoryPartitionCounts:nh.counts,witnesses,maxWitness,starts}
}
let records=[];for(let m=1;m<=4;m++)for(let mask=0;mask<2**(m*(m-1));mask++)records.push(graph(m,mask));
let seed=589;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed};
for(let m=5;m<=6;m++){records.push(graph(m,0),graph(m,2**(m*(m-1))-1));for(let k=0;k<40;k++)records.push(graph(m,rand()&(2**(m*(m-1))-1)))}
const groups=[1,2,3,4,5,6].map(m=>{const a=records.filter(r=>r.m===m);return {m,graphs:a.length,minClasses:Math.min(...a.map(r=>r.classes)),maxClasses:Math.max(...a.map(r=>r.classes)),minBits:Math.min(...a.map(r=>r.bits)),maxBits:Math.max(...a.map(r=>r.bits)),maxRefinementDepth:Math.max(...a.map(r=>r.partitionCounts.length-1)),witnesses:a.reduce((s,r)=>s+r.witnesses,0),strictFixedStartCases:a.reduce((s,r)=>s+r.starts.filter(t=>t.classes<r.classes).length,0)}});
const result={run:589,contract:"finite directed reporting model; all valid initial states",assertions:checks+sidecar.assertions,graphAssertions:checks,sidecar,groups,graphs:records.length,fullGroups:records.length,examples:records.filter(r=>r.m===3&&[0,1,9,63].includes(r.mask))};
console.log(JSON.stringify(process.argv.includes("--full")?{...result,raw:records}:result));
