# Run 598 — Coarse-query capped history: exact last-change cap and minimum Passport receipt

Date 2026-12-29 UTC. Exact finite receiver theorem, independently replayed; staged, not yet published. No authorization, hardware, or physical claim.

## Why
Run 595 derived receipt width when the current capped opening count is returned exactly. A real reporting receiver may expose a threshold or label instead of the complete count. Does exposing only two possible outputs imply a one-bit counter? No: future permitted Open/Close actions may reveal a current distinction that the label conceals. Derive the exact quotient and width for arbitrary fixed finite count labels. Frozen BM V1 §§2–6 and 9, Runs 589,592,595 supply the typed replacement contract. This specializes deterministic finite-machine minimization, not a claim BM invented it.

## Contract
Fixed finite directed G=(V,E), installed revision r, hold bit o, integer cap M_v≥1 for each label v, counts h_v∈{0,…,M_v}. Physical valid held state requires h_r≥1. Open succeeds; if ready increases h_r to min(M_r,h_r+1), sets held; if held no change. Close succeeds and sets ready. Replace(s) succeeds iff ready and (r,s)∈E; otherwise denied, unchanged. Query Q=HOLD if held else installed revision r. Current history query now J=q_r(h_r) where q_v:{0,…,M_v}→ finite observable alphabet is fixed, arbitrary (not necessarily monotone or injective). Every command status observed. No reset, count decrement, changing graph/caps/query functions, timestamps, exact count audit, or actual authorization. Fixed-start variant encoder/decoder know same valid initial (r₀,o₀,h⁰). Unknown starting state uses all-valid domain or a separately specified domain.

## 1. Last-change cap theorem for one counter
Define effective cap
c_v=min{j∈[0,M_v]: q_v(k)=q_v(M_v) for every k≥j}.
Equivalently c_v=max({k∈{1,…,M_v}:q_v(k)≠q_v(k−1)}∪{0}). A scan from the end finds it. Put z_v=min(h_v,c_v). For any t≥0, q_v(min(M_v,h_v+t))=q_v(min(c_v,z_v+t)); hence the entire future sequence of count labels under saturating increments is determined by z.

Conversely suppose projected counts a<b, a<c. Take k=c−1−a≥0 increments. Smaller count then c−1, larger at least c; q(c−1)≠q(c) because c is the last change index, and q constant at and above c. Thus future query distinguishes. This proves equivalence of complete future label sequences iff projected counts equal. It works even if q repeats, oscillates, or has only two values. A plateau earlier than the final change cannot be collapsed: two currently equal labels can differ after more increments. If c=0, all counts equivalent. If c=M, no compression of count even if q binary.

Exact witness delay in increments for two raw counts a<b:
k*=min{j≥0:q(min(M,a+j))≠q(min(M,b+j))}, with k*=∞ if projected counts equal. For different projected counts k*≤c−1−a and this bound is sharp for threshold q(h)=1{h≥c}: for a=0,b=1,c≥1, first difference after c−1 increments. In an isolated single revision with same phase and k*≥1, minimum commands is 2k*−1 from ready or 2k* from held; each new increment needs Open from ready, between successive increments Close required, initial held requires Close first. Query may occur immediately after last Open. For k*=0, distinguish with current query, zero commands; if equal, no finite distinguishing sequence. Q and command status do not depend on hidden count in this contract. More general graph may allow other count differences or shorter distinctions, so only a bound to a chosen differing label is implied.

## 2. Directed graph quotient
Let R(r) be all labels reachable from r including r. Full exact future equivalence is equality of
(r,o,z|R(r)), z_v=min(h_v,c_v).
Sufficiency: effective counter update z_r′=min(c_r,z_r+1) on ready Open, idempotent while held; Close updates phase; replacement keeps only R(s)⊆R(r); J=q_r(z_r), Q and command statuses determined. Necessity: differing phase distinguished by Q; differing installed revision by Q now or after Close. For equal r,o and different projected count at s∈R(r), Close if needed and follow directed path to s without Open, so its projected counts unchanged. Then use the explicit Open/Close witness from §1. At most d replacement commands (shortest path length), one initial Close if path requires it, then 2k−1 commands for k>0 from ready, with an initial Close instead if s=r and initially held. Adaptive queries cannot reduce the equivalence requirement.

Important cap-zero boundary: if c_r=0, abstract ready and abstract held both have local projected count zero, even though physical held h_r≥1. They remain distinguished by Q. The abstract hold bit is not invalid merely because all query values collapse; projection is not recovery of concrete h. Every abstract valid tuple is representable physically: at a held revision with c_r=0 choose raw h_r=1 (M_r≥1), at nonzero c choose a raw count equal to the projected positive count, others equal to projected values.

## 3. All-valid receipt count
For each installed r, ready local count has c_r+1 choices. Held local count has c_r choices if c_r≥1, one if c_r=0. Other visible projected counters are independently free. Thus
N_all=Σ_{r∈V} [c_r+1+max(1,c_r)] Π_{s∈R(r)\{r}} (c_s+1).
Minimum fixed binary width b_all=ceil(log₂ N_all): distinguishability is pairwise by §2 and indexing of all projected tuples attains. This is independent of number of query labels alone. For all c_v=M_v it reduces to Run 595. If every q_v constant, N_all=2|V|, no count history remains, hold and revision still distinguish.

## 4. Fixed known start
Let z⁰_v=min(h⁰_v,c_v); L_v=c_v−z⁰_v+1. For current reachable SCC C, D_C=Π_{v∈C}L_v. Only labels inside C may have changed projected counts that are still visible: any past increment label s visible now satisfies s→r and r→s, so s∈C. Downstream outside C remains initial. Every ready vector z_v∈[z⁰_v,c_v] on C attainable by actual Open/Close cycles, since any required number of projected increments up to effective cap is achievable by raising raw counts from below cap to that cap or already staying projected-capped. Travel between vertices inside C uses only ready replacement, touching no counts unless desired. Close at start if needed. For regular held at r, final Open from ready gives z_r≥min(c_r,z⁰_r+1), all such vectors attainable by constructing predecessor. If c_r=0, final Open still enters physical hold but effective count unchanged. Thus H_r=(D_C/L_r) max(1,L_r−1) regular held classes.

Initial persistent hold exception E=1 iff o₀=1 and z⁰_r₀<c_r₀; then initial projected tuple held cannot be generated by a new ready Open with same uncapped count, but is present at initial state. It is the only extra class because while initial hold persists all commands either idempotent or denied until Close. If already effectively capped, initial tuple is regular (including c=0). If physically uncapped but effectively capped, no exception. Consequently
N_fixed=Σ_{reachable C} [|C|D_C+Σ_{r∈C} H_r]+E,
b_fixed=ceil(log₂ N_fixed).
The quotient and count do not require raw history, but require pinned known start. In singleton threshold M=15,c=3, raw start held at h=4 gives projected3 so no exception, even though raw cap not reached. Same graph and query, start held at h=1 gives effective L=3, regular5 + exception1=6. Width follows effective future behavior, not physical count labels. When all effective caps zero and known start, N_fixed=2|R(r₀)|, regardless of original counts.

## 5. Direct indexing and system use
Order reachable revisions and each SCC canonically. Reserve for revision r a block D_C+H_r. Ready digit intervals [z⁰_v,c_v] within C. Regular held lower bound for r becomes min(c_r,z⁰_r+1), other coordinates unchanged. For interval lower bound l_v, radix a_v=c_v−l_v+1, digit d_v=z_v−l_v. Mixed radix P=Σ_i d_iΠ_{j<i}a_j. Code offset+P in ready, offset+D_C+P in held; exception code N_fixed−1. Decode by block lookup, phase by offset within block, repeated remainder and quotient; restore known downstream. This is the Run 595 direct codec with effective caps including zero. On projected state update Open/Close/Replace then re-encode. Decoder reconstructs only projected count, not physical h; fill irrelevant positions solely as mathematical representatives, never an audit claim. All invalid codes ≥N_fixed rejected. If query functions/caps/graph change, previous discarded history may become relevant and this code need not suffice.

## 6. Worked cases and limits
Single label M=15:
- Threshold q=1{h≥3}: effective c=3, 4 ready +3 held=7 classes, needs 3 bits; exact-count Run 595 needed31 classes/5 bits. Raw h=0 and1 initially same label0; after two increments the latter reaches3 and first reaches2. From ready three commands Open, Close, Open suffice and are necessary. It is not one bit despite binary output.
- Parity q=h mod2: c=M=15, all31 valid classes, 5 bits; h=0 and2 currently equal parity but future saturation exposes difference. Count cannot be compressed under this contract.
- Constant q=0: c=0, two classes hold/ready, 1 bit; no count retained.
Changing q from threshold to parity or exact counts invalidates the threshold receipt; even though raw cap same, ambiguity may be created by a new receiver. This is a reporting/math contract, not an operational authorization or proof of security/hardware behavior.

External comparator: ordinary deterministic automaton minimization and graph SCC/reachability, prior pinned Hopcroft 1971 https://www.cs.cmu.edu/~cdm/resources/Hopcroft1971.pdf . A closed form avoids enumerating all machine states for this exact contract; no benchmark or universal novelty claim. A query table of length M+1 can be scanned to find final change; symbolic q might require other analysis.

## 7. Exact reproducible replay
Standalone JS default compact, --full every graph/query fixture and initial counts, effective caps, all-valid counts vs exact count comparator, direct mixed-radix blocks and independent concrete machine class IDs. Enumerate actual raw count machine, independent Moore refinement from raw q labels and command statuses, compare two directions of exact projected equivalence, validate projected transitions on every concrete state, independent BFS for fixed starts and exact codec. Compare local pair suffix outputs and explicit command witness; for singletons independently BFS paired concrete machines to verify minimum command delay. Exhaust all binary patterns caps1–6 singleton (all starts), all loopless 2-label graphs and binary patterns caps1–3 (selected valid starts); all 64 loopless 3-label graphs with seeded ternary tables, 12 each 4/5-label seeded, plus cap15 examples. 9,280,067 exact assertions, 3479 graph/query groups, 51606 starts, 635275 concrete visits, 366852 receipt instances, 8452 exceptional starts, 33172 local pairs, 7975 collapsed pairs, 36082 explicit word witness checks, 6360 independent minimum command delay checks, 2546 groups with proper all-valid count reduction. Full 3479 groups / 12356073 ASCII bytes incl newline. Counts describe finite replay only; proof general.

```js
"use strict";
const full=process.argv.includes("--full"),raw=[],hist={};let checks=0,groups=0,starts=0,concrete=0,receipts=0,allClasses=0,rounds=0,exceptionStarts=0,collapsed=0,pairChecks=0,wordChecks=0,properSavings=0,delayChecks=0;
const A=(v,m)=>{checks++;if(!v)throw Error(m);},prod=a=>a.reduce((x,y)=>x*y,1),bits=n=>Math.ceil(Math.log2(n));
function graph(n,b){let g=Array.from({length:n},()=>[]),k=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){if(b&(1<<k))g[i].push(j);k++;}return g;}
function vectors(M){let a=[[]];for(let v of M)a=a.flatMap(h=>Array.from({length:v+1},(_,i)=>[...h,i]));return a;}
function eff(q){let c=q.length-1;while(c&&q[c-1]===q[c])c--;return c;}
function horizon(q,c,a,b){
 let M=q.length-1,k=null;for(let i=0;i<=M;i++)if(q[Math.min(M,a+i)]!==q[Math.min(M,b+i)]){k=i;break;}
 A((k===null)===(Math.min(a,c)===Math.min(b,c)),"local quotient");pairChecks++;
 if(k!==null){let l=c-1-Math.min(a,b);A(k<=l,"last-change bound");A(q[Math.min(M,a+l)]!==q[Math.min(M,b+l)],"explicit witness");}
 return k;
}
function run(g,Q,label,allStarts){
 const n=Q.length,M=Q.map(q=>q.length-1),C=Q.map(eff),vs=vectors(M),S=[],idx=new Map(),key=(r,o,h)=>[r,o,...h].join(",");
 const proj=h=>h.map((v,i)=>Math.min(v,C[i]));
 for(const h of vs)for(let r=0;r<n;r++)for(let o=0;o<2;o++)if(!o||h[r]){idx.set(key(r,o,h),S.length);S.push({r,o,h});}
 let R=g.map((_,r)=>{let seen=new Set([r]),q=[r];for(let v of q)for(let w of g[v])if(!seen.has(w)){seen.add(w);q.push(w);}return [...seen].sort((a,b)=>a-b);});
 let SCC=R.map((a,r)=>a.filter(s=>R[s].includes(r))),T=[],O=[];
 for(let {r,o,h} of S){let k=h.slice();if(!o)k[r]=Math.min(M[r],k[r]+1);let t=[idx.get(key(r,1,k)),idx.get(key(r,0,h))],status=[1,1];for(let s=0;s<n;s++){let ok=!o&&g[r].includes(s);t.push(idx.get(key(ok?s:r,o,h)));status.push(+ok);}T.push(t);O.push([o?"H":r,Q[r][h[r]],...status].join(","));}
 let p=O.map(()=>0),size=0;while(true){let d=new Map(),q=O.map((o,i)=>{let k=o+"|"+T[i].map(j=>p[j]).join(",");if(!d.has(k))d.set(k,d.size);return d.get(k);});rounds++;p=q;if(d.size===size)break;size=d.size;}
 const qi=S.map(({r,o,h})=>[r,o,...R[r].map(i=>Math.min(C[i],h[i]))].join(","));let a=new Map(),b=new Map();
 for(let i=0;i<S.length;i++){let x=qi[i],y=p[i];A(!a.has(x)||a.get(x)===y,"quotient -> machine");A(!b.has(y)||b.get(y)===x,"machine -> quotient");a.set(x,y);b.set(y,x);}
 let Nall=R.reduce((z,v,r)=>z+(C[r]+1+Math.max(1,C[r]))*prod(v.filter(s=>s!==r).map(s=>C[s]+1)),0),Nexact=R.reduce((z,v,r)=>z+(2*M[r]+1)*prod(v.filter(s=>s!==r).map(s=>M[s]+1)),0);A(a.size===Nall&&size===Nall,"all count");A(Nall<=Nexact,"all savings");if(Nall<Nexact)properSavings++;allClasses+=Nall;
 // Verify projected command law on every concrete state, and explicit witness for all local count pairs.
 for(let i=0;i<S.length;i++){let {r,o,h}=S[i],z=proj(h),z2=z.slice();if(!o)z2[r]=Math.min(C[r],z2[r]+1);let t=T[i];A(qi[t[0]]===[r,1,...R[r].map(s=>z2[s])].join(","),"open quotient");A(Q[r][z[r]]===Q[r][h[r]],"query quotient");A(qi[t[1]]===[r,0,...R[r].map(s=>z[s])].join(","),"close quotient");for(let s=0;s<n;s++){let rr=!o&&g[r].includes(s)?s:r;A(qi[t[s+2]]===[rr,o,...R[rr].map(j=>z[j])].join(","),"replace quotient");}}
 for(let r=0;r<n;r++)for(let a=0;a<=M[r];a++)for(let b=a+1;b<=M[r];b++){
   let k=horizon(Q[r],C[r],a,b);if(k===null){collapsed++;continue;}
   for(let o=0;o<2;o++)if(!o||a>0){let ha=M.map(()=>0),hb=M.map(()=>0);ha[r]=a;hb[r]=b;let i=idx.get(key(r,o,ha)),j=idx.get(key(r,o,hb));if(k>0){if(o){i=T[i][1];j=T[j][1];}for(let t=0;t<k;t++){i=T[i][0];j=T[j][0];if(t+1<k){i=T[i][1];j=T[j][1];}}}A(Q[r][S[i].h[r]]!==Q[r][S[j].h[r]],"witness commands");wordChecks++; if(n===1){let aa=idx.get(key(r,o,ha)),bb=idx.get(key(r,o,hb)),seen=new Set([aa+","+bb]),BFS=[[aa,bb,0]],found=null;for(let [u,v,d] of BFS){if(O[u]!==O[v]){found=d;break;}for(let act=0;act<T[u].length;act++){let x=T[u][act],y=T[v][act],k=x+","+y;if(!seen.has(k)){seen.add(k);BFS.push([x,y,d+1]);}}}A(found===(k?2*k-1+o:0),"minimum singleton command delay");delayChecks++;}}
 }
 let fixtures=new Set();
 if(allStarts)S.forEach((_,i)=>fixtures.add(i));else for(let r=0;r<n;r++)for(let h of [M.map(()=>0),M.slice(),M.map(m=>Math.min(1,m)),M.map((m,j)=>(r+j)%(m+1)),M.map((m,j)=>Math.max(0,C[j]-1))])for(let o=0;o<2;o++)if(!o||h[r])fixtures.add(idx.get(key(r,o,h)));
 let group={label,g,Q,M,C,Nall,Nexact,states:S.length,fixtures:[]};
 for(let start of fixtures){starts++;let {r:r0,o:o0,h:original}=S[start],h0=proj(original),L=C.map((c,i)=>c-h0[i]+1),blocks=[],N=0;
   for(let r of R[r0]){let c=SCC[r],D=prod(c.map(i=>L[i])),H=D/L[r]*Math.max(1,L[r]-1);blocks.push({r,c,D,H,off:N});N+=D+H;}
   let regular=N,exc=!!o0&&h0[r0]<C[r0];if(exc){N++;exceptionStarts++;}
   function encode({r,o,h}){
     let z=blocks.find(z=>z.r===r);A(!!z,"revision");let {c,D,off}=z;
     for(let s of R[r])if(!c.includes(s))A(h[s]===h0[s],"fixed downstream");
     if(o&&h[r]<Math.min(C[r],h0[r]+1)){A(exc&&r===r0&&R[r].every(s=>h[s]===h0[s]),"exception");return regular;}
     let j=0,k=1;for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=C[s]-lo+1;A(h[s]>=lo&&h[s]<=C[s],"range");j+=(h[s]-lo)*k;k*=l;}return off+(o?D:0)+j;
   }
   function decode(i){
     A(i>=0&&i<N,"code bound");if(exc&&i===regular)return {r:r0,o:o0,h:h0.slice()};
     let z=blocks.find(z=>i>=z.off&&i<z.off+z.D+z.H),{r,c,D,off}=z,j=i-off,o=+(j>=D),h=h0.slice();if(o)j-=D;
     for(let s of c){let lo=h0[s]+(o&&s===r&&L[s]>1?1:0),l=C[s]-lo+1;h[s]=lo+j%l;j=Math.floor(j/l);}A(j===0,"digits");return {r,o,h};
   }
   let seen=new Set([start]),queue=[start],classes=new Map(),codes=new Map();
   for(let i of queue){for(let j of T[i])if(!seen.has(j)){seen.add(j);queue.push(j);}let state=S[i],c=p[i],k=encode({r:state.r,o:state.o,h:proj(state.h)});A(!classes.has(c)||classes.get(c)===k,"class code");A(!codes.has(k)||codes.get(k)===c,"code class");classes.set(c,k);codes.set(k,c);let d=decode(k);A([d.r,d.o,...R[d.r].map(s=>d.h[s])].join(",")===qi[i],"decode");}
   A(classes.size===N&&codes.size===N,"fixed count");for(let k=0;k<N;k++){A(codes.has(k),"contiguous");A(encode(decode(k))===k,"inverse");}A(N<=Nall,"subset");
   concrete+=seen.size;receipts+=N;let w=bits(N),w0=bits(Nall);hist[w+"/"+w0]=(hist[w+"/"+w0]||0)+1;
   if(full)group.fixtures.push({r0,o0,original,h0,N,regular,exc,concrete:seen.size,bits:w,blocks,codeClasses:[...codes].sort((a,b)=>a[0]-b[0])});
 }
 groups++;if(full)raw.push(group);return {C,Nall,Nexact};
}
function patterns(max){let p=[];for(let M=1;M<=max;M++)for(let i=0;i<2**(M+1);i++)p.push(Array.from({length:M+1},(_,j)=>(i>>j)&1));return p;}
for(let Q of patterns(6))run([[]],[Q],"singleton:"+Q.join(""),true);
let P=patterns(3);for(let b=0;b<4;b++)for(let a of P)for(let c of P)run(graph(2,b),[a,c],"pair:"+b+":"+a.join("")+":"+c.join(""),false);
let seed=598;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}
for(let n of [3,4,5])for(let i=0;i<(n===3?64:12);i++){let b=n===3?i:rand()%(2**(n*(n-1))),Q=Array.from({length:n},()=>Array.from({length:2+rand()%3},()=>rand()%3));run(graph(n,b),Q,"seed:"+n+":"+i,false);}
let ex={};for(let [name,Q] of [["threshold",Array.from({length:16},(_,i)=>+(i>=3))],["parity",Array.from({length:16},(_,i)=>i%2)],["constant",Array(16).fill(0)]])ex[name]=run([[]],[Q],name,true);
A(ex.threshold.Nall===7&&ex.parity.Nall===31&&ex.constant.Nall===2,"examples");
const summary={run:598,checks,groups,starts,concrete,receipts,allClasses,rounds,exceptionStarts,collapsed,pairChecks,wordChecks,delayChecks,properSavings,examples:ex,hist};
console.log(JSON.stringify(full?{summary,groups:raw}:summary));
```

## Compact exact replay result
```json
{"run":598,"checks":9280067,"groups":3479,"starts":51606,"concrete":635275,"receipts":366852,"allClasses":64540,"rounds":17049,"exceptionStarts":8452,"collapsed":7975,"pairChecks":33172,"wordChecks":36082,"delayChecks":6360,"properSavings":2546,"examples":{"threshold":{"C":[3],"Nall":7,"Nexact":31},"parity":{"C":[15],"Nall":31,"Nexact":31},"constant":{"C":[0],"Nall":2,"Nexact":31}},"hist":{"1/1":127,"2/2":876,"1/2":948,"3/3":1319,"2/3":3046,"1/3":4386,"4/4":1870,"3/4":6942,"2/4":6518,"1/4":5579,"4/5":2504,"2/5":3975,"3/5":4300,"1/5":1745,"4/6":1516,"2/6":1461,"3/6":897,"1/6":284,"5/5":700,"6/6":483,"5/6":1046,"5/7":99,"3/7":133,"4/7":106,"1/7":30,"2/7":50,"6/7":49,"8/8":13,"3/8":55,"6/8":81,"5/8":44,"7/7":28,"7/8":18,"4/8":31,"2/8":20,"1/8":17,"9/9":19,"3/9":8,"7/9":61,"6/9":21,"11/11":5,"4/11":12,"8/11":24,"9/11":3,"5/11":2,"4/9":32,"8/9":5,"5/9":1,"10/10":10,"4/10":20,"7/10":33,"5/10":4,"8/10":7,"9/10":3,"6/10":3,"10/11":5,"7/11":21,"6/11":3,"3/11":8}}
```
