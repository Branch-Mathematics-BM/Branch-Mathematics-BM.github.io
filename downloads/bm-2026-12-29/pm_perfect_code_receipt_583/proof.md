# Run 583 — Perfect-code Passport receipt: exact taskwise threshold

Date: 2026-12-29 UTC. Status: proved for a fixed deterministic decoder with private random sender, worst-source and deferred-coordinate error, prime-power alphabet at perfect Hamming parameters. Exact finite-field replay; no observational data or physical inference.

## Why
Run 582 derived the q-ary private randomized receipt rate and exact zero/one-error boundaries. A natural attempt is to use a classical covering code as a receipt dictionary. The covering property bounds the number of mistakes in a whole decoded word, but does not itself ensure a bound for each requested coordinate. This run derives when the smallest radius-one covering dictionary actually satisfies the taskwise contract. It answers when the BM fixed Seed width is forced and when a Passport receiver must reject an otherwise valid covering receipt.

## Contract
Let x be any word in F_q^d. Before the later receiver chooses a coordinate j, the sender privately samples a word w in a fixed dictionary D (k distinct words); the receipt identifies w and the receiver deterministically returns w_j. No shared randomness, source side channel, or random decoder. Require P(w_j != x_j | x) <= epsilon for all x,j. No joint exact reconstruction promise. Fixed binary receipt width is ceil(log2 k). An ordinary Hamming code is used as the dictionary, not as a noisy-channel transport protocol.

## Derivation 1: counting floor
For fixed x the expected Hamming distance to the selected dictionary word is sum_j P(w_j != x_j) <= d epsilon. If epsilon < 2/d then some dictionary word must be within distance at most one. Every radius-one ball has V=1+d(q-1) words. Thus k V >= q^d, i.e. k >= ceil(q^d/V). This is only a necessary condition in general; overlap or nonuniform error may prevent equality.

For prime power q and integer r>=2, choose d=(q^r-1)/(q-1). V=q^r and k0=q^(d-r). At k=k0, coverage and equality in counting force the balls to partition F_q^d. In particular, distinct dictionary words have distance >=3: distance 1 or 2 would cause intersecting balls. No linearity is needed in this lower bound.

## Derivation 2: sharp taskwise obstruction at the counting floor
Take x outside a perfect dictionary. There is exactly one codeword c0 at distance one from x; let j be the differing coordinate. If a dictionary word c agrees with x at j, then c differs from c0 at j and at least two other coordinates. At each other coordinate c0 agrees with x, so c has at least two errors outside j. Let u=P(w_j != x_j | x). The sum of error probabilities outside j is therefore at least 2(1-u). Consequently (d-1)epsilon >= 2(1-u) >= 2(1-epsilon), or epsilon >= 2/(d+1). More generally, error limits epsilon_i for this x must satisfy sum_{i != j} epsilon_i >= 2(1-epsilon_j). This is a necessary asymmetric condition, not an asserted sufficient condition. Nearest-only encoding has taskwise error 1 on j despite distance 1, so the usual covering-code guarantee is inadequate for this contract.

## Derivation 3: constructive sharpness
Choose H in F_q^{r x d} with one nonzero representative h_i for every one-dimensional subspace. H has rank r because its columns include directions of all coordinate axes. The kernel D={w:Hw=0} has q^(d-r) words. Two different nonzero columns are not proportional; no kernel word has weight one or two. Every nonzero syndrome sigma=Hx can uniquely be represented alpha h_j, with alpha !=0. Nearest correction subtracts alpha at coordinate j, giving c0 in D. If sigma=0 send x exactly.

For each i != j, the span of h_i,h_j is a projective line with q+1 directions. Excluding i and j leaves q-1 partner directions k. Each partner is distinct and h_i,h_k are independent; sigma is a unique linear combination of h_i,h_k with both coefficients nonzero (otherwise sigma would lie in i or k direction). The undirected partner graph on d-1 non-j coordinates has degree q-1, and E=(d-1)(q-1)/2 unordered edges. Subtract the pair's two nonzero coefficients at i,k to produce another dictionary word; this word is correct at j and has exactly two errors elsewhere. Distinct pairs give distinct correction supports.

Sample nearest correction with probability a=2/(d+1), otherwise uniformly sample one of E pair corrections. The error at j is a; at every i != j it is (1-a)(q-1)/E=2/(d+1). This exact distribution gives total probability one; implementation can use integer weights: total (d+1)(q-1), nearest 2(q-1), each alternate edge 2. All corrections are exact kernel words. This proves sharpness.

## Theorem and implementation
For prime-power q, r>=2, d=(q^r-1)/(q-1):
- epsilon in [2/(d+1), 2/d): k_min^det=q^(d-r), fixed bits ceil(log2 q^(d-r)).
- epsilon < 2/(d+1): k_min^det>q^(d-r). For q a power of two, even the fixed bit width must increase by at least one.
- At or beyond the upper endpoint, the radius-one argument does not apply; no optimality claim there.
- No theorem here for a stochastic decoder, free common random selector, expected variable length, or a guarantee on simultaneous decoding of many coordinates.
- For a finite exact implementation, store H, syndrome, projective direction lookup, and selected dictionary label. To enumerate the graph, normalize h_i+t h_j for all nonzero t; if h_i+t h_j=b h_k, then h_j=-(1/t)h_i+(b/t)h_k. Keep pairs i<k, multiply coefficients by alpha. The code below checks all direction edges, plus representative scaled witnesses for every nonzero syndrome. It directly checks every source word for the small families; no exhaustive claim for large q^d.

Worked examples: q=2,r=3,d=7: k0=16, four bits, throughout [1/4,2/7); below 1/4 at least five bits. q=3,r=2,d=4: k0=9, four bits, throughout [2/5,1/2); below 2/5 strictly more labels (not necessarily more bits). q=4,r=2,d=5: k0=64, six bits, throughout [1/3,2/5); below 1/3 at least seven bits. q=2,r=2,d=3: code {000,111}; for x=001 choose 000 and 111 equally, so all three task errors are 1/2. A perfect covering code does not mean a perfect receipt.

## External comparison and scope
Classical Hamming code construction and single-error channel correction are established, starting with R. W. Hamming, “Error Detecting and Error Correcting Codes” (1950), DOI https://doi.org/10.1002/j.1538-7305.1950.tb00463.x and original paper https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf. The q-ary projective construction and specialized deferred-task threshold above are derived here; no novelty or superiority claim about coding theory. The counting lower bound alone differs from the sharp receiver threshold. The dictionary is an ordinary algebraic object; BM contributes the declared deferred interaction and width contract, Passport the receipt semantics. No forced SHGD/GURF physical result. Numerical replay verifies constructions and finite examples, whereas the proof covers all stated prime powers and dimensions.

## Exact replay
Independent checks: 15 field/dimension cases q=2,3,4,5,7, r=2..4 (GF(4) polynomial z²+z+1); all projective graph edge identities, degrees, and mass; all nonzero syndromes normalized with one scaled pair witness each; complete enumeration of source words, dictionary coverage, all correction outcomes and lower-bound certificate for binary d3,d7, ternary d4 and GF(4) d5. Exact integers and finite-field operations; label counts BigInt, bit width exact BigInt bit length. Raw output retains columns, all graph degree/edge-count checks with first/last pair, and complete small-source outcomes. Large graphs are regenerated by code, not every edge serialized. 3,001,916 assertions. Full output 19 groups, 340842 ASCII bytes incl newline. Run with Node, add --full for raw results.

```js
'use strict';
// Run 583: exact finite-field, deterministic deferred receiver.
const full=process.argv.includes('--full'), rows=[];let assertions=0;
const ck=(x,m)=>{assertions++;if(!x)throw Error(m)};
function field(q){const add=(a,b)=>q===4?a^b:(a+b)%q;
 const neg=a=>q===4?a:(q-a)%q;
 const mul=(a,b)=>{if(q!==4)return a*b%q;let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c};
 const inv=a=>{for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw Error('zero inverse')};
 return {add,neg,mul,inv};}
function digits(n,q,r){return Array.from({length:r},()=>{const a=n%q;n=Math.floor(n/q);return a})}
function index(v,q){return v.reduceRight((a,b)=>a*q+b,0)}
function run(q,r){const {add,neg,mul,inv}=field(q);
 const plus=(u,v)=>u.map((a,i)=>add(a,v[i])), scale=(a,u)=>u.map(x=>mul(a,x));
 const norm=v=>{const a=v.find(x=>x!==0);if(a===undefined)throw Error('zero');return [a,scale(inv(a),v)]};
 const H=[],map=new Map(),Q=q**r;
 for(let n=1;n<Q;n++){const v=digits(n,q,r);if(v.find(x=>x!==0)===1){map.set(index(v,q),H.length);H.push(v)}}
 const d=H.length,den=(d+1)*(q-1),near=2*(q-1),E=(d-1)*(q-1)/2;
 ck(d===(Q-1)/(q-1),'projective count');ck(1+d*(q-1)===Q,'sphere count');
 for(let i=0;i<r;i++)ck(map.has(q**i),'rank axes');
 let totalEdges=0,syndromes=0,sourceRows=0;const graphs=[];
 for(let j=0;j<d;j++){const deg=Array(d).fill(0),pairs=[],seen=new Set();
 for(let i=0;i<d;i++)if(i!==j)for(let t=1;t<q;t++){
  const [b,w]=norm(plus(H[i],scale(t,H[j]))),k=map.get(index(w,q));
  ck(k!==undefined&&k!==i&&k!==j,'line partner');if(i>k)continue;
  const a=neg(inv(t)),c=mul(b,inv(t));
  ck(a!==0&&c!==0,'two nonzero');ck(index(plus(scale(a,H[i]),scale(c,H[k])),q)===index(H[j],q),'pair correction');
  const key=i*d+k;ck(!seen.has(key),'unique pair');seen.add(key);deg[i]++;deg[k]++;
  pairs.push([i,k,a,c]);
 }
 ck(pairs.length===E,'edge count');ck(near+2*E===den,'normalization');ck(deg[j]===0,'j excluded');
 for(let i=0;i<d;i++)if(i!==j)ck(deg[i]===q-1&&2*deg[i]===near,'taskwise exact loss');
 // Every nonzero scalar of every projective representative occurs once.
 for(let alpha=1;alpha<q;alpha++){
  const sig=scale(alpha,H[j]),[a,v]=norm(sig);ck(a===alpha&&index(v,q)===index(H[j],q),'syndrome normalization');
  // Scale correction coefficients by alpha; linearity ensures all remaining edges.
  const p=pairs[(alpha+j)%pairs.length],[i,k,b,c]=p;
  ck(index(plus(scale(mul(alpha,b),H[i]),scale(mul(alpha,c),H[k])),q)===index(sig,q),'scaled pair witness');syndromes++;
 }
 totalEdges+=pairs.length;
 graphs.push({j,edgeCount:pairs.length,degreeMin:Math.min(...deg.filter((_,i)=>i!==j)),degreeMax:Math.max(...deg),weightDenominator:den,nearestWeight:near,alternateWeight:2,firstPair:pairs[0],lastPair:pairs[pairs.length-1]});
 if(q**d<=5000)graphs[j].pairs=pairs;
 }
 ck(syndromes===Q-1,'all syndromes');ck(totalEdges===d*E,'all edges');
 const small=q**d<=5000,smallRows=[];
 if(small){const N=q**d;
 const syn=x=>x.reduce((s,a,i)=>plus(s,scale(a,H[i])),Array(r).fill(0));
 const all=Array.from({length:N},(_,i)=>digits(i,q,d)),code=all.filter(x=>index(syn(x),q)===0);
 ck(code.length===q**(d-r),'kernel cardinality');
 const cover=Array(N).fill(0);for(const c of code){cover[index(c,q)]++;for(let i=0;i<d;i++)for(let a=0;a<q;a++)if(a!==c[i]){const w=c.slice();w[i]=a;cover[index(w,q)]++}}
 for(const count of cover)ck(count===1,'partition by direct enumeration');
 for(const x of all){const sig=syn(x),sx=index(sig,q);
 if(!sx){smallRows.push({x:index(x,q),present:true});continue}
 const [alpha,v]=norm(sig),j=map.get(index(v,q)),weights=Array(d).fill(0),outcomes=[];
 const send=(mods,weight)=>{const c=x.slice();for(const [i,a] of mods)c[i]=add(c[i],neg(mul(alpha,a)));
 ck(index(syn(c),q)===0,'output is dictionary entry');for(let i=0;i<d;i++)if(c[i]!==x[i])weights[i]+=weight;
 outcomes.push([index(c,q),weight])};
 send([[j,1]],near);for(const [i,k,a,c] of graphs[j].pairs)send([[i,a],[k,c]],2);
 ck(outcomes.reduce((s,w)=>s+w[1],0)===den,'exact mass');for(const w of weights)ck(w===near,'sourcewise taskwise errors');
 // Independent lower-bound certificate for every possible dictionary output.
 let nearest=0,matchJ=0,minOther=d;
 for(const c of code){let D=0;for(let i=0;i<d;i++)D+=c[i]!==x[i]?1:0;if(D===1)nearest++;
  if(c[j]===x[j]){matchJ++;minOther=Math.min(minOther,D);ck(D>=2,'lower certificate');}}
 ck(nearest===1&&matchJ>0&&minOther===2,'nearest and alternate exact');
 smallRows.push({x:index(x,q),syndrome:sx,j,weights,outcomes,nearestCount:nearest,minOtherWhenJCorrect:minOther});
 sourceRows++;
 }
 rows.push({kind:'small-exhaustive',q,r,d,N,code:code.map(x=>index(x,q)),cover,rows:smallRows});
 }
 rows.push({kind:'projective',q,r,d,columns:H,k:(BigInt(q)**BigInt(d-r)).toString(),bits:(BigInt(q)**BigInt(d-r)-1n).toString(2).length,den,nearestWeight:near,E,syndromes,totalEdges,sourceRows,graphs,nearestOnlyMaxError:1});
 return {q,r,d,syndromes,totalEdges,sourceRows,epsNumerator:2,epsDenominator:d+1,intervalUpperDenominator:d,k:(BigInt(q)**BigInt(d-r)).toString(),bits:(BigInt(q)**BigInt(d-r)-1n).toString(2).length};
}
const cases=[];for(const q of [2,3,4,5,7])for(let r=2;r<=4;r++)cases.push(run(q,r));
const compact={run:583,contract:'fixed deterministic dictionary; private randomized sender; worst source and deferred coordinate',assertions,cases,fullGroups:rows.length};
console.log(JSON.stringify(full?{...compact,raw:rows}:compact));
```

## Original compact result
```json
{"run":583,"contract":"fixed deterministic dictionary; private randomized sender; worst source and deferred coordinate","assertions":3001916,"cases":[{"q":2,"r":2,"d":3,"syndromes":3,"totalEdges":3,"sourceRows":6,"epsNumerator":2,"epsDenominator":4,"intervalUpperDenominator":3,"k":"2","bits":1},{"q":2,"r":3,"d":7,"syndromes":7,"totalEdges":21,"sourceRows":112,"epsNumerator":2,"epsDenominator":8,"intervalUpperDenominator":7,"k":"16","bits":4},{"q":2,"r":4,"d":15,"syndromes":15,"totalEdges":105,"sourceRows":0,"epsNumerator":2,"epsDenominator":16,"intervalUpperDenominator":15,"k":"2048","bits":11},{"q":3,"r":2,"d":4,"syndromes":8,"totalEdges":12,"sourceRows":72,"epsNumerator":2,"epsDenominator":5,"intervalUpperDenominator":4,"k":"9","bits":4},{"q":3,"r":3,"d":13,"syndromes":26,"totalEdges":156,"sourceRows":0,"epsNumerator":2,"epsDenominator":14,"intervalUpperDenominator":13,"k":"59049","bits":16},{"q":3,"r":4,"d":40,"syndromes":80,"totalEdges":1560,"sourceRows":0,"epsNumerator":2,"epsDenominator":41,"intervalUpperDenominator":40,"k":"150094635296999121","bits":58},{"q":4,"r":2,"d":5,"syndromes":15,"totalEdges":30,"sourceRows":960,"epsNumerator":2,"epsDenominator":6,"intervalUpperDenominator":5,"k":"64","bits":6},{"q":4,"r":3,"d":21,"syndromes":63,"totalEdges":630,"sourceRows":0,"epsNumerator":2,"epsDenominator":22,"intervalUpperDenominator":21,"k":"68719476736","bits":36},{"q":4,"r":4,"d":85,"syndromes":255,"totalEdges":10710,"sourceRows":0,"epsNumerator":2,"epsDenominator":86,"intervalUpperDenominator":85,"k":"5846006549323611672814739330865132078623730171904","bits":162},{"q":5,"r":2,"d":6,"syndromes":24,"totalEdges":60,"sourceRows":0,"epsNumerator":2,"epsDenominator":7,"intervalUpperDenominator":6,"k":"625","bits":10},{"q":5,"r":3,"d":31,"syndromes":124,"totalEdges":1860,"sourceRows":0,"epsNumerator":2,"epsDenominator":32,"intervalUpperDenominator":31,"k":"37252902984619140625","bits":66},{"q":5,"r":4,"d":156,"syndromes":624,"totalEdges":48360,"sourceRows":0,"epsNumerator":2,"epsDenominator":157,"intervalUpperDenominator":156,"k":"17516230804060213386546619791123951641003274273456447146963353548622388533573257518582977354526519775390625","bits":353},{"q":7,"r":2,"d":8,"syndromes":48,"totalEdges":168,"sourceRows":0,"epsNumerator":2,"epsDenominator":9,"intervalUpperDenominator":8,"k":"117649","bits":17},{"q":7,"r":3,"d":57,"syndromes":342,"totalEdges":9576,"sourceRows":0,"epsNumerator":2,"epsDenominator":58,"intervalUpperDenominator":57,"k":"4318114567396436564035293097707728087552248849","bits":152},{"q":7,"r":4,"d":400,"syndromes":2400,"totalEdges":478800,"sourceRows":0,"epsNumerator":2,"epsDenominator":401,"intervalUpperDenominator":400,"k":"45585198014831865282143042752464063944179711510191844495436043628298170060953439817637591356505087580483130101427844173907744985493837000303578392691740268517467749580996610895947505482540224611019941246600697574218316545179961775675301235133526412525421404596890725839116780495497971896425286593805782255651744691167016284046117997601","bits":1112}],"fullGroups":19}
```
