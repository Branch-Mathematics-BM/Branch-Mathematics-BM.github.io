# Run 589 — Directed replacement-history Passport receiver

Date: 2026-12-29 UTC. Status: exact theorem for finite typed reporting transitions; independently replayed. No physical claims, security approval or actual replacement qualification.

## Why
A current READY/HOLD indicator may be enough for a dashboard but not enough for a later replacement query. Even the current revision and hold status may lose the history of another revision that will become relevant after a legal replacement. The required receipt depends on the permitted future graph, not the number of displayed values. This extends the continuation congruence in Run 517 and the finite future-receiver method in Run 585. It is a Passport reporting contract under BM's structural receiver rules, not a claim that every system requires this state model.

## Contract
Let G=(V,E) be a finite directed graph, m=|V|>=1. State x=(r,o,H), installed revision r∈V, hold o∈{0,1}, ever-opened labels H⊆V, with invariant o=1 implies r∈H. The allowed source domain contains ALL logically valid states; initial conditions may be restricted separately. No timestamps, counts, details, signing, changes to G, or hidden source information. Open sets (r,1,H∪{r}); Close sets (r,0,H); both always succeed, including repeated use. Replace(s) returns success and sets (s,0,H) precisely when o=0 and (r,s)∈E, otherwise returns denied and leaves state unchanged. Read-only queries report Q(x)=HOLD if o=1 else r, and J(x)=1_{r∈H}. Both queries and the success/denial status are observable; arbitrary finite action words and queries are allowed. Define R(r) as all reachable labels including r by zero-length path; q_r=|R(r)|.

## Theorem: exact quotient 
States x and y are future-equivalent iff r_x=r_y, o_x=o_y, H_x∩R(r_x)=H_y∩R(r_y).

Sufficiency. Store (r,o,K), K=H∩R(r). The current output pair is determined because r∈R(r). Open updates K to K∪{r}; Close changes only o; denied replacement leaves the tuple unchanged. A successful replacement to s has R(s)⊆R(r) by path concatenation, hence new K=K∩R(s); the new hold is zero. The guard and status use r,o only. Equal projected tuples therefore produce equal status and successor tuples for every action. By induction on word length all subsequent outputs agree, no matter how the receiver chooses the next action.

Necessity. If o differs, Q distinguishes immediately. If r differs and both ready, Q distinguishes immediately; if both held, Close then Q distinguishes. For equal r,o but different projected history, choose any s in the symmetric difference of their projected histories. If s=r, J distinguishes now. Otherwise Close if needed then take a shortest directed path to s, performing only legal replacements (no Open). H is unchanged. J distinguishes there. Thus unequal tuples cannot share a deterministic receipt.

## Count and width
For any r, ready permits every subset of R(r): 2^{q_r} classes. Held requires current r in K: 2^{q_r−1} classes. Every choice has a valid preimage in the source domain by choosing H=K. Distinct revisions are distinguished. Therefore N(G)=Σ_r 3·2^{q_r−1}, b(G)=ceil(log2 N(G)). A fixed binary receipt with fewer than b bits cannot encode distinct future classes; index each tuple canonically to attain b. This is a counting theorem, not a requirement to use ordinary binary fields internally.

An explicit code: fix order of revisions and reachable-label order at each revision; allocate contiguous blocks of N_r=3·2^{q_r−1} codes with offset O_r=Σ_{u<r}N_u. For ready use the integer value of all q_r history bits; for held use 2^{q_r} plus integer value of q_r−1 bits excluding r, whose membership is known. The inverse determines r from offsets, then the status and subset. Codes beyond N are invalid. Future outputs recover from the tuple, and a legal replacement truncates the mask to the new reachable set before re-encoding. This gives both decoder and updater, not only a lower bound.

For a known revision r supplied reliably at decode time and known to the encoder, conditional width is ceil(log2(3·2^{q_r−1}))=q_r+1. A single fixed format over all such public revisions uses max_r(q_r+1); revision transport not included. For edgeless G, N=3m. For a strongly connected G, N=3m·2^{m−1} (not merely complete G), so nothing in H may be forgotten. For chain A→B→C, q=(3,2,1), N=12+6+3=21, b=5 versus 36 classes/6 bits for strongly connected 3 labels. Edgeless 3 labels has 9 classes/4 bits. In the chain, while at B, A's prior record is no longer reportable; dropping A is safe ONLY while the graph remains fixed.

Without the history query, the same transitions have exactly 2m classes: (r,o) suffices, and differing pairs distinguished by Q after at most Close. No general claim that an edge-observable dashboard-only contract has just two states: replacement status can reveal hidden revision information. Restricting the initial domain to fixed start r0, ready, H=∅ reduces or equals the all-valid class count. One may compute reachable tuples by graph search in the exact quotient. For the chain above starting A, 9 quotient classes/4 bits (21 full states reachable); starting B 6/3 bits; starting C 3/2 bits. Do not apply the all-valid lower bound to a known restricted source. This compression is for future behavior only; it loses legally inaccessible history and cannot replace a permanent archive.

## Distinguishing delay
For equal r,o and unequal K, let d=min_{s∈K△K'} dist(r,s), where the shortest path uses only graph edges. If d=0 the current history query distinguishes with zero action steps. If d>0 and o=0, exactly d action steps are necessary and sufficient: before that no differing label is reachable, while Open can only remove differences, never create them. If d>0 and o=1, exactly d+1 steps suffice and are necessary because no legal replacement can occur before Close. Distinguishing counts exclude the final read-only query. An additional Close may distinguish different held revisions. For m>=2, all distinct classes can be separated within m action steps; a chain of m labels, both held at the first, with history disagreement only at the last, attains m. A single label has three states already distinguished by current outputs. The code computes partition-refinement depths and verifies explicit witnesses; proof establishes sharp delay for the stated contract.

## Worked system: replacement and history (separate restricted toy)
Fictional two revisions A,B; each service record is none, open or closed. Only Close is a state-changing action, idempotent; no Replace or Open action in this small illustration. The outputs below show precisely why the number of required bits depends on the promised receiver:
| Revision | Discrepancy | Dashboard now / after Close | Replacement now / after Close | Record ever existed |
|---|---|---|---|---|
| A | none | READY / READY | A / A | 0 |
| A | open | HOLD / READY | HOLD / A | 1 |
| A | closed | READY / READY | A / A | 1 |
| B | none | READY / READY | B / B | 0 |
| B | open | HOLD / READY | HOLD / B | 1 |
| B | closed | READY / READY | B / B | 1 |


Dashboard plus Close has 2 classes/1 bit; replacement query plus Close has 4 classes/2 bits; adding ever-existed has 6 classes/3 bits. Each query can read only the original or closed successor, proving the displayed signatures are complete. A real system separately maintains verified compatibility, authority and full service/audit records. These six states do not qualify any hardware or establish authorization.

## External comparison, evidence and limitations
Classical deterministic finite-state minimization is the baseline, e.g. J. Hopcroft, 1971, [An n log n algorithm for minimizing states in a finite automaton](https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf). The program uses simple whole-partition refinement of output and action-status signatures, not Hopcroft's optimized implementation. The graph projection yields a closed-form count and update without enumerating the full history-state machine, a derived specialization of ordinary reachability and finite-state congruence, not a claim of novelty or general algorithm superiority. Complexity comparison: computing reachable sets by graph traversals is O(m(m+|E|)) plus representing masks; enumerating the all-valid unreduced source requires 3m·2^{m−1} states even on an edgeless graph. No benchmark of implementation time. The reduction depends on graph stability and declared tasks; a new edge into a formerly unreachable region invalidates the projection unless the omitted records are separately recoverable.

Verification: all loopless directed graphs for m=1..4 (4165 graphs), 42 fixtures each for m=5 and m=6, including empty and complete (4249 total fixtures; pseudorandom masks may repeat). Exact contiguous codec round trips and sharp delay checks, forward/back map comparison with independently refined partition, history-free comparison, reachability from each fixed empty source, and 39,423 explicit pair witnesses through m=3. Additional 115 assertions on the fictional six-state sidecar. Total 817,586 assertions. Full raw output contains one row per graph fixture with masks, reachable sets, both partition trajectories, initial-state restrictions and witness summaries. Finite tests are not the universal proof. No hardware, access control, physics, or new observational inference.
Run with node run589.js or node run589.js --full.

## Original program
```js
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
```

## Original compact result
```json
{"run":589,"contract":"finite directed reporting model; all valid initial states","assertions":817586,"graphAssertions":817471,"sidecar":{"rows":[{"state":{"r":"A","n":"none"},"dashboard":["READY","READY"],"replacement":["A","A"],"history":["A","A",0,0]},{"state":{"r":"A","n":"open"},"dashboard":["HOLD","READY"],"replacement":["HOLD","A"],"history":["HOLD","A",1,1]},{"state":{"r":"A","n":"closed"},"dashboard":["READY","READY"],"replacement":["A","A"],"history":["A","A",1,1]},{"state":{"r":"B","n":"none"},"dashboard":["READY","READY"],"replacement":["B","B"],"history":["B","B",0,0]},{"state":{"r":"B","n":"open"},"dashboard":["HOLD","READY"],"replacement":["HOLD","B"],"history":["HOLD","B",1,1]},{"state":{"r":"B","n":"closed"},"dashboard":["READY","READY"],"replacement":["B","B"],"history":["B","B",1,1]}],"counts":[2,4,6],"bits":[1,2,3],"assertions":115},"groups":[{"m":1,"graphs":1,"minClasses":3,"maxClasses":3,"minBits":2,"maxBits":2,"maxRefinementDepth":0,"witnesses":3,"strictFixedStartCases":0},{"m":2,"graphs":4,"minClasses":6,"maxClasses":12,"minBits":3,"maxBits":4,"maxRefinementDepth":2,"witnesses":252,"strictFixedStartCases":6},{"m":3,"graphs":64,"minClasses":9,"maxClasses":36,"minBits":4,"maxBits":6,"maxRefinementDepth":3,"witnesses":39168,"strictFixedStartCases":138},{"m":4,"graphs":4096,"minClasses":12,"maxClasses":96,"minBits":4,"maxBits":7,"maxRefinementDepth":4,"witnesses":0,"strictFixedStartCases":9960},{"m":5,"graphs":42,"minClasses":15,"maxClasses":240,"minBits":4,"maxBits":8,"maxRefinementDepth":5,"witnesses":0,"strictFixedStartCases":85},{"m":6,"graphs":42,"minClasses":18,"maxClasses":576,"minBits":5,"maxBits":10,"maxRefinementDepth":6,"witnesses":0,"strictFixedStartCases":90}],"graphs":4249,"fullGroups":4249,"examples":[{"m":3,"mask":0,"edges":[[0,0,0],[0,0,0],[0,0,0]],"reachable":[1,2,4],"reachableSizes":[1,1,1],"states":36,"classes":9,"bits":4,"noHistoryClasses":6,"noHistoryBits":3,"knownRevisionBits":[2,2,2],"partitionCounts":[7,9],"noHistoryPartitionCounts":[4,6],"witnesses":576,"maxWitness":1,"starts":[{"r":0,"states":3,"classes":3,"bits":2},{"r":1,"states":3,"classes":3,"bits":2},{"r":2,"states":3,"classes":3,"bits":2}]},{"m":3,"mask":1,"edges":[[0,1,0],[0,0,0],[0,0,0]],"reachable":[3,2,4],"reachableSizes":[2,1,1],"states":36,"classes":12,"bits":4,"noHistoryClasses":6,"noHistoryBits":3,"knownRevisionBits":[3,2,2],"partitionCounts":[7,11,12],"noHistoryPartitionCounts":[4,6],"witnesses":588,"maxWitness":2,"starts":[{"r":0,"states":9,"classes":6,"bits":3},{"r":1,"states":3,"classes":3,"bits":2},{"r":2,"states":3,"classes":3,"bits":2}]},{"m":3,"mask":9,"edges":[[0,1,0],[0,0,1],[0,0,0]],"reachable":[7,6,4],"reachableSizes":[3,2,1],"states":36,"classes":21,"bits":5,"noHistoryClasses":6,"noHistoryBits":3,"knownRevisionBits":[4,3,2],"partitionCounts":[7,13,19,21],"noHistoryPartitionCounts":[4,6],"witnesses":606,"maxWitness":3,"starts":[{"r":0,"states":21,"classes":9,"bits":4},{"r":1,"states":9,"classes":6,"bits":3},{"r":2,"states":3,"classes":3,"bits":2}]},{"m":3,"mask":63,"edges":[[0,1,1],[1,0,1],[1,1,0]],"reachable":[7,7,7],"reachableSizes":[3,3,3],"states":36,"classes":36,"bits":6,"noHistoryClasses":6,"noHistoryBits":3,"knownRevisionBits":[4,4,4],"partitionCounts":[7,27,36],"noHistoryPartitionCounts":[4,6],"witnesses":630,"maxWitness":2,"starts":[{"r":0,"states":36,"classes":36,"bits":6},{"r":1,"states":36,"classes":36,"bits":6},{"r":2,"states":36,"classes":36,"bits":6}]}]}
```
