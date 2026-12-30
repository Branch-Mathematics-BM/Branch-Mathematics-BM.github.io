# Run 625 — Noisy capacity discrimination with informative nonconsuming Probe
December 30, 2026, 09:00 UTC scheduled research. Staged, unpublished. Extends Run 622 by changing the permitted experiment set; no measured priors, channel estimates, real security enforcement or physics. Ordinary Bayes filtering, finite-horizon stochastic control and total variation are comparators.

## Why this boundary
Run 622 proved that if only native Attempt and an uninformative noop are offered, always Attempt maximizes finite-horizon trace discrimination. This was an exact consequence of the available commands, not a universal optimum. What changes if a Passport receiver can carry out an informative Probe that leaves native capacity unchanged? Can adaptive actions genuinely outperform every fixed schedule? We derive the law and search for strict counterexamples without prescribing a positive outcome. Both positive and tied fixtures are kept.

## 1. Contract and exact receipt update
Single fixed hidden native world, remaining eligible capacity L∈{0,1,2,...,∞}; no change except native successful consumption. Attempt executes the eligible native command internally. It changes L to L−1 if 0<L<∞, leaves ∞, leaves zero on denial. The actual native phase/status/charge is hidden; otherwise inference can differ. Probe emits an informative symbol but does not consume capacity or change phase. Both commands have known memoryless observation channels, with output distribution depending only on native positivity before the command. Write Attempt rows c_S,c_D and Probe rows c_P+,c_P0. Each actual command counts one toward T; optional noop has common noise and no change, so it cannot increase the optimum above using the available informative commands and ignoring unnecessary data. No recharge, hidden-law reselection or other informative actions. All commands offered, regardless of hidden capacity, with denial law pinned.

For nonnegative unnormalized masses p on capacity, the action-observation operator M_{a,y} produces the unnormalized next-capacity mass. For Attempt,
    (M_A,y p)_0 = c_D(y)p₀+c_S(y)p₁,
    (M_A,y p)_k = c_S(y)p_{k+1}, k≥1,
    (M_A,y p)_∞ = c_S(y)p∞.
For Probe,
    (M_P,y p)_l = c_P0(y)p_l if l=0, and c_P+(y)p_l otherwise.
It leaves native capacity unchanged while reweighting the law. Evidence is Z=sum M p; conditional law is M p/Z only for Z>0. Noop leaves the law unchanged conditioned on possible output. The probability law is a sufficient predictive receipt because both native update and conditional emission are functions of capacity and declared action. If actual phase/status is requested or probe measures a different hidden parameter, capacity alone may not suffice. Exact predictive receipt does not imply that the belief can be represented by finitely many bits.

## 2. Optimal hypothesis discrimination
We compare two candidate initial laws p,q under equal prior probabilities, or general nonnegative weighted masses α,β whose total sum is one when they include actual prior weights. At any experiment history the current pair of unnormalized hypothesis-capacity vectors is obtained by applying the same history's action-observation maps to each hypothesis mass. Their sums are the unnormalized hypothesis evidence; posterior odds equal their ratio when denominator positive. Do not normalize both independently and then discard evidence weights: that loses the relative hypothesis probability.

Define overlap risk J_t(α,β) for t remaining actual commands, where terminal decision guesses the hypothesis. At zero remaining,
    J_0(α,β)=min(||α||₁,||β||₁).
Choosing the more probable hypothesis incurs the smaller mass as error. With t≥1,
    J_t(α,β)=min_{a∈{A,P}} Σ_y J_{t−1}(M_{a,y}α,M_{a,y}β).
Proof: conditioning on a deterministic first action and observed symbol decomposes unnormalized error into branch masses. Every continuation has error at least its subproblem optimum; conversely choose a minimizing first action and minimizing continuations for each observation. A randomized first action is a common mixture of branch values, cannot improve the minimum; applying this inductively gives a deterministic optimal policy. Zero-mass histories can be assigned arbitrary actions. This recursion already permits ignoring observations. Extending a shorter strategy to T commands and ignoring the extra observations cannot worsen its optimal terminal error, so at most T and exactly T have the same optimum when additional commands are offered. Noop cannot improve a finite horizon: replace the no-information step by an available informative action only if state unchanged or, more generally, skip the noop and perform its subsequent actions earlier, sampling its independent symbols as policy randomness without consuming native capacity, then pad terminally. Independent noop noise cannot outperform a deterministic optimal plan.

For separately normalized p,q and equal priors, actual error is J_T(p,q)/2, since p,q are twice the prior-weighted masses. For any fixed policy π, its terminal transcript distributions P_π,Q_π include the chosen actions and observed symbols; common deterministic decisions make actions known from past. The minimal error for that policy equals half the overlap Σ_h min(P_π(h),Q_π(h)). For normalized laws TV(P,Q)=1−Σ min(P,Q), so
    Δ_T = max_π TV(P_π,Q_π)=1−J_T(p,q).
The same maximal TV also determines optimal equal-prior test error (1−Δ_T)/2. If randomized policies expose random seed, their TV is the average conditional TV; if they hide it, data processing can only reduce it. Thus randomness brings no extra advantage. General asymmetric prior uses actual α,β and J directly; its risk is not simply 1−TV between separately normalized hypotheses.

For finite support, action and symbol alphabets, and finite T, every deterministic full experiment tree with a terminal decision at each leaf has an error linear in the pair (α,β). There are finitely many such policies, so J_t is their pointwise minimum, positively homogeneous jointly for c≥0, concave and piecewise linear. In particular J(v+w)≥J(v)+J(w). This is the ordinary finite-horizon Bayes decision geometry expressed on the declared Passport receipt; no claim of new dynamic programming or computational speed.

## 3. Clean-stream upper bound, fixed-schedule lower bound
Let S_T=P(L≥T) and v_T(p)=(p₀,...,p_{T−1},S_T). The clean status sequence of T genuine Attempts is deterministic given L: l initial S then D, or all S if L≥T. A Probe at current attempt count j observes the status of the hypothetical next Attempt, which is the (j+1)-st symbol of this pre-sampled clean stream; it does not advance j. An actual Attempt observes the same symbol through its channel and advances the attempt count. Before any of T actual commands j≤T−1. Generate all noisy symbols using independent channel randomness, and choose actions by the same policy rule. The full adaptive transcript is therefore a common stochastic kernel of the T clean status categories.

By data processing,
    max_{fixed schedules} TV ≤ Δ_T ≤ TV(v_T(p),v_T(q)).
The left inequality is immediate because fixed schedules are included in adaptive policies. The upper is exact if Attempt reports the genuine status (even with a relabeling), since always Attempt then exposes the clean category. In general neither inequality must be equality. Δ_T is nondecreasing in T (ignore appended results). For distinct known channels, exact distinguishability and estimation precision are separate matters.

If p≠q let l be the first finite index with p_l≠q_l; such an l exists because remaining infinity mass is fixed by finite total. For T≤l, clean categories agree, so no policy distinguishes. At T=l+1, if c_S≠c_D, always Attempt's final symbol has mixture weights S_{l+1} and 1−S_{l+1}. These survival weights differ by the first distinct mass p_l−q_l. The law of that symbol differs. If instead the Probe rows differ, use l Attempts (ignore outputs) and then Probe; its final symbol has precisely the same positivity mixture, now through c_P. Thus if either channel has distinct positivity rows, first distinguishing horizon is l+1. If both row pairs are identical, every conditional output law depends only on the chosen command and not on L. The transcript laws then coincide under all common policies, no capacity distinction at any horizon. This improves the initial planned identifiability condition: the informative Probe suffices even if Attempt symbols themselves contain no capacity information. No claim of finite-sample reliable estimation.

## 4. Probe can beat always Attempt even with identical noisy channels
A trivial one-step example: p=δ₀, q=δ∞, Attempt quarter-flip (symbol1 probabilities 3/4 on success,1/4 on denial), Probe noiseless. TV is 1/2 for Attempt, 1 for Probe.

A stronger example shows that Probe need not have a superior sensor. Set p=δ₀ and q=δ₁, with identical channel rows for Attempt and Probe: c_D and c_S. Before the first Attempt, both Probe and Attempt give the initial status through the same channel; after that first Attempt, both hypotheses have capacity zero. Hence any policy transcript is a common kernel of T independent samples of the unconsumed positivity signal, using fresh independent common denial noise after first Attempt. Under both hypotheses these samples are exactly what repeated Probe supplies. Repeated Probe attains the upper bound
    Δ_T=TV(c_D^{⊗T},c_S^{⊗T}).
Always Attempt has only its first output dependent on hypothesis; later D outputs have a common law, so TV=TV(c_D,c_S). For quarter-flip, at T=3 the binomial counts of symbol1 have probabilities proportional to (27,27,9,1) vs (1,9,27,27) over 64. The overlap is (1+9+9+1)/64=5/16, TV=11/16, versus always Attempt 1/2. A policy that probes twice then attempts also attains the three independent informative samples. This is an exact native-information-preservation effect, not an observed sensor performance. General identical channels do not guarantee Probe dominance for arbitrary capacity laws: for example if both capacities are strictly positive yet different, Probe alone cannot distinguish prior to consumption.

## 5. Strict adaptive advantage: exact witnesses
Use binary observations; channel rows below give symbol1 probability conditional on positive and zero capacity. Let support be (0,1,2,3,∞); priors are row weights divided by 8. All comparisons use exactly T commands, fixed policy schedules are represented by A=0, P=1 and adaptive trees choose using observed symbols. Terminal decisions are Bayes optimal. For T=3, choose
    p=(2,1,1,3,1)/8, q=(3,2,0,3,0)/8,
    Attempt rows (3,1)/4, Probe rows (1,0)/4.
The eight fixed schedules AAA,PAA,APA,PPA,AAP,PAP,APP,PPP have overlap numerators 448,448,440,473,444,470,456,475 over 512. The optimal adaptive policy uses Attempt, Probe, then Probe if and only if the first two observed bits are 00; otherwise Attempt. Exact final leaf overlaps over 512 are min of (157,203), (15,9), (5,3), (15,9), (105,135), (155,117), (15,9), (45,27) respectively in lexical word order. Sum 436. Exhaustive enumeration of all 128 deterministic action trees agrees with the Bellman value 436. Thus TV adaptive 76/512=19/128, best fixed 72/512=9/64, always Attempt 64/512=1/8. Strict advantage 1/128. The analytical proof of strictness is the finite exact enumeration of all fixed schedules and the explicitly feasible decision tree; global optimality also follows from Bellman and tree enumeration.

Importantly, strict gain is not just a zero-probability channel artifact. A second fixture has strictly positive, distinct rows for both commands:
    p=(1,3,1,1,2)/8, q=(3,0,1,2,2)/8,
    Attempt symbol1 rows (3,2)/4, Probe rows (3,1)/4, T=4.
Exact optimal adaptive overlap is 1664/2048, best fixed 1696/2048, always Attempt 1892/2048. TV adaptive 3/16, best fixed 11/64, difference 1/64. All sixteen fixed schedules and all 2^(2^4−1)=32768 deterministic action-decision structures for actions (with optimal terminal hypothesis decision) are evaluated. The optimal tree from Bellman is stored verbatim in the compact output and every leaf's exact pair likelihood is included; direct native likelihood evaluation independently agrees with 1664. A valid policy is: Probe first. If first symbol is 0, Probe again; if second is 0 use Attempt twice, otherwise Probe then Attempt. If first symbol is 1, Attempt then Probe, then choose Attempt for third symbol 0 or Probe for third symbol 1. This equals the stored tree and reaches the overlap stated. Fixed-schedule and adaptive comparisons are valid under the same declared channels and priors. A strict gain is not universal: 74 of 1448 tested horizon fixtures had strict adaptive advantage, while the remaining tested horizons tied with the best fixed schedule. These are designed exact synthetic fixtures, not empirical probabilities of gain.

## 6. Replay methodology and limitations
Channels have denominator 4, priors denominator 8; all lengths 1–4. Integer likelihood numerators are bounded by 8·4^4 in normalized fixture branches, and the additional unnormalized scaling tests stay small and exact within the JS safe integer range. The Bellman program propagates unnormalized capacity masses. Independent native evaluator starts from each initial capacity world, retains its actual remaining capacity along each policy path, multiplies its channel likelihoods, then sums final word probabilities; it does not call the posterior update. All fixed sequences given the horizon are enumerated and compared. For all fixtures at horizon ≤2, first 32 fixtures at T=3, and the strictly positive witness T=4, enumerate every deterministic full action tree and evaluate directly with the terminal Bayes decision. Exact path likelihoods, optimal tree, fixed overlaps, initial laws, channels, clean bound and brute optimum where available are all in --full output. Explicit controls include clean or flipped-clean Attempt, identical channel rows, noiseless Probe against noisy Attempt, and the same channel repeated Probe example. Joint concavity/superadditivity and scaling are checked in unnormalized weights; proof does not rely on the sample. For informative row comparisons verify shortest horizon, including informative Probe with uninformative Attempt.

Results: 10343 assertions, 362 synthetic law/channel fixtures, 1448 finite horizons, 175432 Bellman node calls including property tests, 1448 direct optimal-policy replays, 10860 fixed-schedule evaluations, 40484 complete deterministic-tree evaluations, 74 strict adaptive gains, 97 one-step Probe-over-Attempt gains, 308 clean-Attempt dominance checks, 333 aggregate shortest-horizon checks, 72 superadditivity and 72 homogeneity checks. Full 1123224 ASCII bytes including LF. No empirical prior, observed channel, native resource model beyond capacity reduction, deployed Passport or physical claim. The derivation is entirely conditional on its declared observation/action law.

## Runnable verification
```js
// Run 625 — exact integer replay. All probabilities have denominators 4 (channels) and 8 (priors).
const full=process.argv.includes("--full"),records=[],counts={assertions:0,fixtures:0,horizons:0,bellmanNodes:0,policyChecks:0,fixedSequences:0,allTrees:0,strictAdaptive:0,probeBeatsAttempt:0,cleanDominance:0,shortestHorizon:0,concavity:0,homogeneity:0};
const D=4,B=8,K=5,inf=K-1;
function ok(v,msg){counts.assertions++;if(!v)throw Error(msg)}
const sum=x=>x.reduce((a,b)=>a+b,0),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,c)=>a.map(x=>x*c);
function step(v,a,y,ch){let w=Array(K).fill(0);for(let l=0;l<K;l++){let k=ch[a][l>0?0:1],f=y?k:D-k,next=a===0&&l>0&&l!==inf?l-1:l;w[next]+=v[l]*f}return w}
function solve(p,q,t,ch){counts.bellmanNodes++;if(t===0)return {v:Math.min(sum(p),sum(q)),tree:null};let opts=[];
 for(let a=0;a<2;a++){let u=solve(step(p,a,0,ch),step(q,a,0,ch),t-1,ch),v=solve(step(p,a,1,ch),step(q,a,1,ch),t-1,ch);opts.push({v:u.v+v.v,tree:[a,u.tree,v.tree]})}
 let best=opts[0].v<=opts[1].v?opts[0]:opts[1];return {...best,choices:opts.map(x=>x.v)}
}
// Direct native path likelihood: no filtering or capacity-law update.
function nativeTree(p,q,tree,ch){let out=[];function walk(tr,weightsP,weightsQ,states,word,acts){if(tr===null){out.push({word,acts,p:sum(weightsP),q:sum(weightsQ)});return}
 let a=tr[0];for(let y=0;y<2;y++){let f=states.map(l=>{let k=ch[a][l>0?0:1];return y?k:D-k});let next=states.map(l=>a===0&&l>0&&l!==inf?l-1:l);walk(tr[1+y],weightsP.map((v,i)=>v*f[i]),weightsQ.map((v,i)=>v*f[i]),next,word+y,acts+a)}}walk(tree,p,q,Array.from({length:K},(_,i)=>i),"","");return {v:sum(out.map(x=>Math.min(x.p,x.q))),out}}
function seqTree(s){if(!s.length)return null;let t=seqTree(s.slice(1));return [s[0],t,t]}
function seqs(t){if(!t)return [[]];return seqs(t-1).flatMap(s=>[[0,...s],[1,...s]])}
let cache={0:[null]};function allTrees(t){if(cache[t])return cache[t];let v=allTrees(t-1),out=[];for(let a=0;a<2;a++)for(let l of v)for(let r of v)out.push([a,l,r]);return cache[t]=out}
function clean(p,q,t){let v=0;for(let l=0;l<t&&l<inf;l++)v+=Math.min(p[l],q[l]);return v+Math.min(sum(p.slice(Math.min(t,inf))),sum(q.slice(Math.min(t,inf))))}
function pri(){let p=Array(K).fill(0);for(let j=0;j<B;j++)p[rnd(K)]++;return p}
let seed=625;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let fixtures=[];
for(let i=0;i<360;i++){let ch=[[rnd(D+1),rnd(D+1)],[rnd(D+1),rnd(D+1)]],p=pri(),q=pri();if(i%12===0)ch[0]=[4,0];if(i%12===1)ch[0]=[0,4];if(i%12===2)ch[0]=[3,1];if(i%12===3)ch[0]=[2,2];fixtures.push({p,q,ch})}
fixtures.unshift({p:[8,0,0,0,0],q:[0,0,0,0,8],ch:[[3,1],[4,0]]});
fixtures.push({p:[8,0,0,0,0],q:[0,8,0,0,0],ch:[[3,1],[3,1]]});
let witness=null,positiveWitness=null;
for(let i=0;i<fixtures.length;i++){
 let {p,q,ch}=fixtures[i];counts.fixtures++;let prev=B,first=p.findIndex((v,j)=>j<inf&&v!==q[j]),obsFirst=0;
 for(let t=1;t<=4;t++){
 let d=D**t,sol=solve(p,q,t,ch),direct=nativeTree(p,q,sol.tree,ch);ok(direct.v===sol.v,"policy replay");ok(sum(direct.out.map(x=>x.p))===B*d&&sum(direct.out.map(x=>x.q))===B*d,"trace normalization");counts.policyChecks++;
 let all=seqs(t).map(s=>({s,v:nativeTree(p,q,seqTree(s),ch).v}));counts.fixedSequences+=all.length;let best=Math.min(...all.map(v=>v.v)),always=all[0].v;
 ok(sol.v<=best&&best<=always,"adaptive fixed and Attempt");ok(sol.v>=clean(p,q,t)*d,"clean upper TV");ok(sol.v<=prev*D,"horizon monotonic");prev=sol.v;
 if(sol.v<B*d&&obsFirst===0)obsFirst=t;
 if(ch.some(r=>r[0]!==r[1])&&first>=0)ok((sol.v<B*d)===(t>=first+1),"shortest horizon");else ok(sol.v===B*d,"identical priors or channels");
 if(first>=0&&t<first+1)ok(sol.v===B*d,"no earlier capacity category");
 if((ch[0][0]===4&&ch[0][1]===0)||(ch[0][0]===0&&ch[0][1]===4)){ok(sol.v===always&&sol.v===clean(p,q,t)*d,"clean Attempt dominance");counts.cleanDominance++}
 let brute=null;if(t<=2||(t===3&&i<32)||(i===236&&t===4)){let vals=allTrees(t).map(s=>nativeTree(p,q,s,ch).v);brute=Math.min(...vals);counts.allTrees+=vals.length;ok(brute===sol.v,"complete deterministic policy enumeration")}
 if(sol.v<best){counts.strictAdaptive++;if(!witness)witness={i,t,p,q,ch,sol,best,always,all,brute,leaves:direct.out};if(!positiveWitness&&ch.flat().every(v=>v>0&&v<D)&&ch.every(r=>r[0]!==r[1]))positiveWitness={i,t,p,q,ch,sol,best,always,all,brute,leaves:direct.out}}
 if(t===1&&all[1].v<all[0].v)counts.probeBeatsAttempt++;
 if(i===fixtures.length-1&&t===3){ok(always===256&&all.find(x=>x.s.every(a=>a===1)).v===160,"equal-channel repeated Probe beats Attempt")}
 counts.horizons++;if(full)records.push({kind:"discrimination",i,t,p,q,ch,scale:B*d,clean:clean(p,q,t)*d,always,best,sol,all,brute,leaves:direct.out});
 }
 if(first>=0&&ch.some(r=>r[0]!==r[1])){ok(obsFirst===first+1,"aggregate shortest");counts.shortestHorizon++}
}
for(let i=0;i<72;i++){let a=fixtures[i],b=fixtures[i+1],t=1+rnd(3),c=a.ch,ja=solve(a.p,a.q,t,c).v,jb=solve(b.p,b.q,t,c).v,jc=solve(add(a.p,b.p),add(a.q,b.q),t,c).v,js=solve(scale(a.p,3),scale(a.q,3),t,c).v;
ok(jc>=ja+jb,"superadditivity from concavity and homogeneity");counts.concavity++;ok(js===3*ja,"homogeneity");counts.homogeneity++;if(full)records.push({kind:"concavity",i,t,ch:c,a:[a.p,a.q],b:[b.p,b.q],ja,jb,jc,js})}
ok(witness!==null&&positiveWitness!==null,"searched fixtures contain strict adaptive witnesses");
console.log(JSON.stringify(full?{run:625,counts,witness,positiveWitness,records}:{run:625,counts,witness,positiveWitness}));
```

## Original compact output
```json
{"run":625,"counts":{"assertions":10343,"fixtures":362,"horizons":1448,"bellmanNodes":175432,"policyChecks":1448,"fixedSequences":10860,"allTrees":40484,"strictAdaptive":74,"probeBeatsAttempt":97,"cleanDominance":308,"shortestHorizon":333,"concavity":72,"homogeneity":72},"witness":{"i":3,"t":3,"p":[2,1,1,3,1],"q":[3,2,0,3,0],"ch":[[3,1],[1,0]],"sol":{"v":436,"tree":[0,[1,[1,null,null],[0,null,null]],[1,[0,null,null],[0,null,null]]],"choices":[436,445]},"best":440,"always":448,"all":[{"s":[0,0,0],"v":448},{"s":[1,0,0],"v":448},{"s":[0,1,0],"v":440},{"s":[1,1,0],"v":473},{"s":[0,0,1],"v":444},{"s":[1,0,1],"v":470},{"s":[0,1,1],"v":456},{"s":[1,1,1],"v":475}],"brute":436,"leaves":[{"word":"000","acts":"011","p":157,"q":203},{"word":"001","acts":"011","p":15,"q":9},{"word":"010","acts":"010","p":5,"q":3},{"word":"011","acts":"010","p":15,"q":9},{"word":"100","acts":"010","p":105,"q":135},{"word":"101","acts":"010","p":155,"q":117},{"word":"110","acts":"010","p":15,"q":9},{"word":"111","acts":"010","p":45,"q":27}]},"positiveWitness":{"i":236,"t":4,"p":[1,3,1,1,2],"q":[3,0,1,2,2],"ch":[[3,2],[3,1]],"sol":{"v":1664,"tree":[1,[1,[0,[0,null,null],[0,null,null]],[1,[0,null,null],[0,null,null]]],[0,[1,[0,null,null],[1,null,null]],[1,[0,null,null],[1,null,null]]]],"choices":[1808,1664]},"best":1696,"always":1892,"all":[{"s":[0,0,0,0],"v":1892},{"s":[1,0,0,0],"v":1785},{"s":[0,1,0,0],"v":1845},{"s":[1,1,0,0],"v":1744},{"s":[0,0,1,0],"v":1845},{"s":[1,0,1,0],"v":1740},{"s":[0,1,1,0],"v":1832},{"s":[1,1,1,0],"v":1696},{"s":[0,0,0,1],"v":1892},{"s":[1,0,0,1],"v":1740},{"s":[0,1,0,1],"v":1832},{"s":[1,1,0,1],"v":1712},{"s":[0,0,1,1],"v":1832},{"s":[1,0,1,1],"v":1712},{"s":[0,1,1,1],"v":1808},{"s":[1,1,1,1],"v":1696}],"brute":1664,"leaves":[{"word":"0000","acts":"1100","p":46,"q":113},{"word":"0001","acts":"1100","p":54,"q":123},{"word":"0010","acts":"1100","p":66,"q":123},{"word":"0011","acts":"1100","p":90,"q":153},{"word":"0100","acts":"1110","p":39,"q":69},{"word":"0101","acts":"1110","p":81,"q":99},{"word":"0110","acts":"1110","p":69,"q":63},{"word":"0111","acts":"1110","p":195,"q":153},{"word":"1000","acts":"1010","p":78,"q":51},{"word":"1001","acts":"1010","p":102,"q":81},{"word":"1010","acts":"1011","p":69,"q":63},{"word":"1011","acts":"1011","p":119,"q":141},{"word":"1100","acts":"1010","p":210,"q":81},{"word":"1101","acts":"1010","p":282,"q":171},{"word":"1110","acts":"1011","p":195,"q":153},{"word":"1111","acts":"1011","p":353,"q":411}]}}
```

## Handbook linkage
Edition 11.8 adds seven equations (six structural, one standard probability), 1,157 cumulative (765 structural, 392 standard), keeping all 1,150 earlier cards and registry prefix. Markers @@R625_PROOF@@, @@R625_PROGRAM@@, @@R625_RESULT@@, @@R625_FULL@@, @@EDITION117@@. Public cutoff 602 until next daily read-first additive release.
