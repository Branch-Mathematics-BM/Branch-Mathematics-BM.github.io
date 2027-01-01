"use strict";
const sourcePins=[{"id":"BM-REF-085","name":"Outcome-labelled order gate","formula":"D_xy=M_(b,y)M_(a,x)−M_(a,x)M_(b,y); V D_xy U=0 for every x,y","domain":"finite stochastic instruments; same event identities; all declared labelled prefix/suffix contexts","meaning":"joint outcome and future receiver law invariant exactly when all contractions vanish","example":"stochastic totals may commute while individual outcome matrices do not","failure":"adaptive policy, state-dependent authorization and chronological transcript need separate contracts","source":"Run 521; Run 520 extended to native substochastic maps"},{"id":"BM-REF-093","name":"Minimal exact polynomial linear executor","formula":"V₀=span{T_j}; V_(k+1)=V_k+Σ_a P_a V_k; V*=span{T_j∘f_w}; r_linear=dim V*","domain":"whole real affine state space; total labelled polynomial actions, all finite words, fixed homogeneous linear updates and readout","meaning":"finite linear executor iff future polynomial degrees are uniformly bounded; a basis of V* supplies every update matrix","example":"x→x², T=x: independent powers x^(2^k) make r infinite, but one nonlinear coordinate works","failure":"restricted domains can identify polynomials; arbitrary nonlinear execution and approximate features are different contracts","source":"Run 523; classical Koopman invariant-space method, arXiv:1510.03007"},{"id":"BM-REF-098","name":"Prime-field monomial continuation graph","formula":"S=Reach(e_n); A₀:a₀→a₀−l; A_j:a_j→a_j−l,a_(j−1)→ρ_p(a_(j−1)+d_j l); r=|S|","domain":"F_p, p prime; total triangular unit shears; 0≤l≤a_j≤p−1; output x_n; all other exponents unchanged","meaning":"reduced monomial reachability is exactly the minimum homogeneous linear feature span; highest changed exponent decreases","example":"x_n gives x_(n−1)^ρ_p(d_n) by one transfer; all reachable monomials are independent","failure":"not arbitrary extension fields, partial actions, or unrelated polynomial networks","source":"Run 524; reduced polynomial basis and Vandermonde"},{"id":"BM-REF-836","name":"Status-conditioned hidden-mode instrument","formula":"K_{a,h,y}(z′,z)≥0; Σ_{y,z′}K_{a,h,y}(z′,z)=1; h=1[L≥k_a]","domain":"Finite latent mode set, actual Attempt k=1 consumes positive L; probes do not; joint report/transition kernel known for each action and truth.","meaning":"The mode may change even on a silent report; preserve joint mode and capacity law.","example":"A silent Attempt writes true/false pre-consumption status into the mode; a later probe reads it.","failure":"Persistent independent-emission formulas do not cover arbitrary state transitions.","source":"Run 637 §1; extension of Runs 628, 634 and 636."},{"id":"BM-REF-839","name":"Joint binned mode posterior","formula":"q_y(b′,z′)=Σ_{b,z:F_{a,T}(b)=b′} K_{a,h_a(b),y}(z′,z)p(b,z); p′=q_y/Σq_y","domain":"Remaining horizon T≥1, joint bin/mode prior, exact successor map, observed symbol y. Evidence positive for normalized update.","meaning":"Push forward capacity bins and hidden mode jointly, then normalize; preserves every future trace probability.","example":"Silent Attempt from L=1 sets z′=1 while remaining capacity is zero.","failure":"Zero evidence has no normalized posterior; separate marginal updates lose possible correlations.","source":"Run 637 §3; native joint stochastic pushforward."},{"id":"BM-REF-847","name":"Persistent binary count receipt","formula":"P(w)=N_ab/(W D^(a+b)); N_ab=Σ_i w_i r_i^a(D−r_i)^b","domain":"Fixed latent rate r_i/D, independent emissions conditional on that rate, nonconsuming single probe; a positives,b negatives.","meaning":"Every ordered transcript with the same counts has the same likelihood; a count receipt suffices for the declared trace likelihood.","example":"D=4, r=1,3 with equal weights: N_11=6, P(10)=P(01)=3/16.","failure":"Changing modes or consuming attempts need different state; one-step marginal equality does not imply persistent trace equality.","source":"Run 639 §1; Run 631 persistent rate contract, ordinary Bernoulli mixture."},{"id":"BM-REF-849","name":"Persistent-probe conditional continuation","formula":"P(+|a,b)=N_(a+1,b)/(D N_ab); P(−|a,b)=N_(a,b+1)/(D N_ab)","domain":"N_ab>0; one further probe is inside the declared horizon.","meaning":"Update by counts without reconstructing the original probability product.","example":"Equal prior rates 1/4,3/4: after a positive the next positive probability is 5/8.","failure":"N_ab=0 has undefined posterior; no numerical fallback. Different cost/authority rules need independent checks.","source":"Run 639 §2; exact likelihood ratios and native posterior sum."},{"id":"BM-REF-1199","name":"Late-bound composable Root","formula":"w≡root z ⇔ F_w=F_z on Q=R/~;  x~y ⇔ O(f_v(x))=O(f_v(y)) for every suffix v;  b_root=⌈log₂|{F_w}|⌉","domain":"Finite deterministic Branch menu with absorbing tagged rejection; reachable inputs R from a fixed initial state; arbitrary admitted prefix and suffix; self-contained fixed-width exact export with no source-word access or word-dependent side information.","meaning":"The running Seed preserves a continuation class. The independently reusable Root must preserve the transformation on all reachable continuation classes. Every exact composable code must distinguish the induced maps; their composition suffices.","example":"Identity [0,1,2] and delete-on-1 [0,⊥,2] both leave input 0 unchanged. After a cycle sends 0 to 1, the first accepts and the second rejects. One fixed-input Seed cannot encode both as interchangeable reusable blocks.","failure":"Known incoming state, narrower contexts, external history, error tolerance and variable-length codes change the lower bound. Classical minimal transition monoid attains the identical optimum; no exclusive BM expressivity or runtime claim.","source":"Frozen V1 §§2–6,8–9; Run 739 derivation and independent two-sided refinement; classical transition/syntactic monoid (Adámek et al., arXiv:1504.02694)."},{"id":"BM-REF-1203","name":"Sharp unknown-law scalar minimax radius","formula":"R_E=(1/2) max_{j≤l,S:P≠∅} sup_{z∈P}|fᵀz+q|; estimate(y)=(L_y+H_y)/2","domain":"Same affine calibration contract, scalar target in common units, unconstrained real-valued estimate; P is the admitted pair polyhedron.","meaning":"Take the extreme target difference among all compatible law pairs, including equal labels. For actual data, project all feasible law-and-corruption alternatives and use the midpoint of the enclosing target interval.","example":"y=x vs y=x+3, target x: known-law radius zero, unknown-law radius 3/2; y=x vs y=2x gives infinite uniform radius.","failure":"Empty observation set rejects. A gap may contain the midpoint, so constrained actions need another contract. Finite local error does not imply finite uniform error.","source":"Run 741 §§1–3; exact shared reading and attaining pair."},{"id":"BM-REF-1204","name":"Calibration identity information requirement","formula":"R_known=(1/2) max_{j,S} h_{jjS} ≤ R_unknown; R_unknown<∞ ⇔ ∀ feasible (j,l,S), f∈row M","domain":"Known identity versus hidden finite law; same loss, reading vector and corruption budget.","meaning":"A regime label is not required if joint data separate every unbounded cross-law ambiguity. Within-regime exactness alone is insufficient.","example":"Exact tag (x,0) vs (u+3,1) forces zero radius. Erasing the tag leaves radius 3/2. Erasing the state channel makes it infinite.","failure":"Only feasible pairs constrain the guarantee; a missing tag may be redundant. No assertion about which physical calibration actually holds.","source":"Run 741 §§2–4; 305 synthetic contracts understate the hidden-law radius if diagonal pairs alone are used."}];

// BM finite typed execution engine v0.1. All arrays are row-oriented.
const VERSION="bm-kernel-0.1", R="!reject", REJ="@reject";
function req(x,m){if(!x)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);req(d!==0n,"zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function q(s){req(typeof s==="string"&&/^-?\d+(\/[1-9]\d*)?$/.test(s),"rational text required");return Q(...s.split("/"))}
const q0=Q(0),q1=Q(1),qa=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qn=a=>Q(-a[0],a[1]),qs=(a,b)=>qa(a,qn(b)),qm=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qd=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),qe=(a,b)=>a[0]===b[0]&&a[1]===b[1],qt=a=>a[1]===1n?String(a[0]):a.join("/");
const P0=[q0],P1=[q1],PP=[q0,q1],PC=[q1,Q(-1)],rng=n=>Array.from({length:n},(_,i)=>i);
function trim(a){while(a.length>1&&a.at(-1)[0]===0n)a.pop();return a}
const pz=a=>a.length===1&&a[0][0]===0n,pa=(a,b)=>trim(rng(Math.max(a.length,b.length)).map(i=>qa(a[i]??q0,b[i]??q0))),pn=a=>a.map(qn),ps=(a,b)=>pa(a,pn(b)),pe=(a,b)=>a.length===b.length&&a.every((x,i)=>qe(x,b[i]));
function pm(a,b){if(pz(a)||pz(b))return P0;let c=rng(a.length+b.length-1).map(()=>q0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=qa(c[i+j],qm(x,y))));return trim(c)}
function evalP(a,p){let x=q0;for(let i=a.length-1;i>=0;i--)x=qa(qm(x,p),a[i]);return x}
const pt=a=>a.map(qt),sumP=a=>a.reduce(pa,P0);
function freeze(o){if(o&&typeof o==="object"&&!Object.isFrozen(o)){for(let v of Object.values(o))freeze(v);Object.freeze(o)}return o}
const carriers=new WeakSet(),receipts=new WeakSet();
function carrier(o){req(o&&o.schema===VERSION,"carrier schema");for(let k of ["id","policy","version","parameter"])req(typeof o[k]==="string"&&o[k].length>0,"carrier "+k);req(Array.isArray(o.states)&&o.states.length>0&&o.states.every(s=>typeof s==="string"&&s.length&&s!==R)&&new Set(o.states).size===o.states.length,"carrier states");
 let t=freeze({schema:VERSION,id:o.id,policy:o.policy,version:o.version,parameter:o.parameter,states:[...o.states,R]});carriers.add(t);return t}
function canonical(x){return Array.isArray(x)?x.map(canonical):x&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x}
const definition=s=>JSON.stringify(canonical(s));
const key=t=>JSON.stringify(t),same=(a,b)=>key(a)===key(b);
function validRoute(a,b){req(carriers.has(a)&&carriers.has(b),"unvalidated carrier");req(a.policy===b.policy&&a.version===b.version&&a.parameter===b.parameter,"law/parameter/policy mismatch")}
function weight(e){req(e&&["const","p","notp"].includes(e.mode),"weight mode");let v=q(e.q);req(v[0]>=0n,"negative primitive weight");return pm([v],e.mode==="const"?P1:e.mode==="p"?PP:PC)}
function weightNumeric(e,p){let v=q(e.q);return qm(v,e.mode==="const"?q1:e.mode==="p"?p:qs(q1,p))}
function specRows(spec,types){
 req(spec&&spec.schema===VERSION&&typeof spec.id==="string"&&spec.id.length>0,"branch schema");
 let a=types[spec.input],b=types[spec.output];req(a&&b,"unknown carrier");validRoute(a,b);
 let n=a.states.length-1,m=b.states.length-1,rows;
 if(spec.kind==="deterministic"){
  req(Array.isArray(spec.map)&&spec.map.length===n,"map length");
  rows=spec.map.map(j=>{req(j===null||(Number.isInteger(j)&&j>=0&&j<m),"map target");return [{to:j===null?m:j,label:j===null?REJ:"ok",mode:"const",q:"1"}]})
 }else{req(spec.kind==="instrument"&&Array.isArray(spec.rows)&&spec.rows.length===n,"instrument rows");rows=spec.rows}
 rows.forEach(row=>{req(Array.isArray(row)&&row.length>0,"empty row");let total=P0;for(let e of row){req(Number.isInteger(e.to)&&e.to>=0&&e.to<=m,"transition target");req(typeof e.label==="string"&&e.label.length>0&&(e.to===m)===(e.label===REJ),"reject label");total=pa(total,weight(e))}req(pe(total,P1),"row must sum to one symbolically")});
 return {a,b,rows:[...rows,[{to:m,label:REJ,mode:"const",q:"1"}]]}
}
const roots=new WeakSet(),seeds=new WeakSet(),branches=new WeakSet();
function makeRoot(a,b,rows,trace){let o=freeze({schema:VERSION,input:a,output:b,rows,trace});roots.add(o);return o}
function makeSeed(t,mass,trace){let o=freeze({schema:VERSION,carrier:t,mass,trace});seeds.add(o);return o}
function rowAdd(map,j,p){let x=pa(map.get(j)??P0,p);if(pz(x))map.delete(j);else map.set(j,x)}
const ord=m=>[...m].sort((a,b)=>a[0]-b[0]);
function compile(spec,types){let o=specRows(spec,types),rows=o.rows.map(row=>row.map(e=>({to:e.to,label:e.label,p:weight(e)})));let b=freeze({schema:VERSION,id:spec.id,definition:definition(spec),input:o.a,output:o.b,rows});branches.add(b);return b}
function select(b,label=null){req(branches.has(b),"unvalidated Branch");req(label===null||typeof label==="string","label");return makeRoot(b.input,b.output,b.rows.map(row=>{let out=new Map();for(let e of row)if(label===null||label===e.label)rowAdd(out,e.to,e.p);return ord(out)}),[{branch:b.id,definition:b.definition,label}])}
function identity(t){req(carriers.has(t),"unvalidated carrier");return makeRoot(t,t,t.states.map((_,i)=>[[i,P1]]),[])}
function compose(a,b,counter={products:0}){req(roots.has(a)&&roots.has(b),"unvalidated Root");req(same(a.output,b.input),"graft type mismatch");return makeRoot(a.input,b.output,a.rows.map(row=>{let out=new Map();for(let [j,p] of row)for(let [k,q] of b.rows[j]){counter.products++;counter.coeffProducts=(counter.coeffProducts??0)+p.length*q.length;rowAdd(out,k,pm(p,q))}return ord(out)}),[...a.trace,...b.trace])}
function seed(t,weights){req(carriers.has(t),"unvalidated carrier");req(Array.isArray(weights)&&weights.length===t.states.length,"Seed dimension");let a=weights.map(q);req(a.every(v=>v[0]>=0n)&&qe(a.reduce(qa,q0),q1),"Seed probability");return makeSeed(t,a.map(v=>[v]),[])}
function empiricalSeed(t,counts){req(carriers.has(t),"unvalidated carrier");req(Array.isArray(counts)&&counts.length===t.states.length&&counts.every(s=>typeof s==="string"&&/^\d+$/.test(s)),"empirical counts");let a=counts.map(BigInt),n=a.reduce((x,y)=>x+y,0n);req(n>0n,"empty empirical sample");return makeSeed(t,a.map(x=>[Q(x,n)]),[{empiricalCounts:[...counts],total:String(n)}])}
function graft(s,r,counter={products:0}){req(seeds.has(s)&&roots.has(r),"unvalidated graft");req(same(s.carrier,r.input),"Seed graft type mismatch");let out=r.output.states.map(()=>P0);s.mass.forEach((p,i)=>{if(!pz(p))for(let [j,q] of r.rows[i]){counter.products++;counter.coeffProducts=(counter.coeffProducts??0)+p.length*q.length;out[j]=pa(out[j],pm(p,q))}});return makeSeed(r.output,out,[...s.trace,...r.trace])}
function readout(s,values,acceptOnly=false){
 req(seeds.has(s),"unvalidated Seed");req(Array.isArray(values)&&values.length===s.mass.length&&values.every(v=>Array.isArray(v)&&v.length>0),"receiver shape");req(typeof acceptOnly==="boolean","receiver filter");
 let v=values.map(a=>trim(a.map(q))),p=s.mass.map((a,i)=>acceptOnly&&i===s.mass.length-1?P0:a),Z=sumP(p),M1=sumP(p.map((a,i)=>pm(a,v[i]))),M2=sumP(p.map((a,i)=>pm(a,pm(v[i],v[i]))));
 let out=freeze({parameter:s.carrier.parameter,acceptOnly,Z,M1,M2,varianceNumerator:ps(pm(Z,M2),pm(M1,M1)),varianceDenominator:pm(Z,Z)});receipts.add(out);return out;
}
function binding(s,p){let x=q(p);req(x[0]>=0n&&x[0]<=x[1],"parameter outside [0,1]");req(typeof s==="string"&&s.length>0,"parameter identity");return x}
function statistics(r,parameter,value){req(receipts.has(r),"unvalidated receiver");req(r.parameter===parameter,"wrong parameter");let p=binding(parameter,value),Z=evalP(r.Z,p);req(Z[0]>=0n,"invalid mass");if(Z[0]===0n)return {status:"zero-evidence",evidence:"0"};let M1=evalP(r.M1,p),M2=evalP(r.M2,p),mu=qd(M1,Z),variance=qs(qd(M2,Z),qm(mu,mu));return {status:"ok",evidence:qt(Z),mean:qt(mu),variance:qt(variance)}}
function evaluate(s,parameter,value){req(seeds.has(s)&&s.carrier.parameter===parameter,"wrong Seed binding");let p=binding(parameter,value);return s.mass.map(a=>qt(evalP(a,p)))}
function uniformIntegral(a){return a.reduce((v,c,i)=>qa(v,qd(c,Q(i+1))),q0)}
function buildTypes(specs){let o=Object.create(null);for(let s of specs){req(!Object.hasOwn(o,s.id),"duplicate carrier");o[s.id]=carrier(s)}return o}
function compileWord(specs,types,labels,counter={products:0}){req(specs.length>0&&labels.length===specs.length,"word length");let seen=new Map();for(let s of specs){let d=definition(s);req(!seen.has(s.id)||seen.get(s.id)===d,"conflicting Branch declaration");seen.set(s.id,d)}let B=specs.map(s=>compile(s,types)),r=identity(B[0].input);for(let i=0;i<B.length;i++)r=compose(r,select(B[i],labels[i]),counter);return r}
const Engine=freeze({VERSION,carrier,buildTypes,compile,select,identity,compose,seed,empiricalSeed,graft,readout,statistics,evaluate,compileWord,uniformIntegral});
if(typeof module!=="undefined")module.exports=Engine;

// Test harness: native evaluated dense calculation and independent path enumeration.
function replay(full=false){
let checks=0,pathVisits=0,denseProducts=0,pathLeaves=0,compileProducts=0,graftProducts=0,streamProducts=0,nonzeroEntries=0,denseEntries=0,coefficientSlots=0,denseCoefficientSlots=0;
function ck(x,m="assert"){checks++;req(x,m)}
function eq(a,b){ck(JSON.stringify(a)===JSON.stringify(b),"mismatch "+JSON.stringify(a)+" != "+JSON.stringify(b))}
function rejects(f,needle){let ok=false;try{f()}catch(e){ok=String(e).includes(needle)}ck(ok,"expected rejection "+needle)}
function nativeRows(s,types){let a=types[s.input],b=types[s.output],m=b.states.length-1;
 // Deliberately not invoking compiler/specRows or symbolic weights.
 let r=s.kind==="deterministic"?s.map.map(j=>[{to:j===null?m:j,label:j===null?REJ:"ok",mode:"const",q:"1"}]):s.rows;
 return [...r,[{to:m,label:REJ,mode:"const",q:"1"}]]
}
function denseOracle(specs,types,labels,prior,p){let x=prior.map(q);
 for(let i=0;i<specs.length;i++){let s=specs[i],n=types[s.output].states.length,A=x.map(()=>rng(n).map(()=>q0));
  nativeRows(s,types).forEach((row,k)=>row.forEach(e=>{if(labels[i]===null||labels[i]===e.label)A[k][e.to]=qa(A[k][e.to],weightNumeric(e,p))}));
  let y=rng(n).map(()=>q0);for(let j=0;j<x.length;j++)for(let k=0;k<n;k++){denseProducts++;y[k]=qa(y[k],qm(x[j],A[j][k]))}x=y
 }return x}
function enumerate(specs,types,labels,prior,p,read,accept){let x=types[specs.at(-1).output].states.map(()=>q0),m0=q0,m1=q0,m2=q0;
 function path(i,j,mass){pathVisits++;if(mass[0]===0n)return;
  if(i===specs.length){pathLeaves++;x[j]=qa(x[j],mass);if(accept&&j===x.length-1)return;
   // Pearson moment by enumerating path weights directly.
   let val=read[j].map(q).reduce((s,c,k)=>{let pow=q1;for(let h=0;h<k;h++)pow=qm(pow,p);return qa(s,qm(c,pow))},q0);
   m0=qa(m0,mass);m1=qa(m1,qm(mass,val));m2=qa(m2,qm(mass,qm(val,val)));return
  }
  for(let e of nativeRows(specs[i],types)[j])if(labels[i]===null||e.label===labels[i])path(i+1,e.to,qm(mass,weightNumeric(e,p)))
 }
 prior.forEach((v,i)=>path(0,i,q(v)));
 let out=m0[0]===0n?{status:"zero-evidence",evidence:"0"}:{status:"ok",evidence:qt(m0),mean:qt(qd(m1,m0)),variance:qt(qs(qd(m2,m0),qm(qd(m1,m0),qd(m1,m0))))};
 return {mass:x.map(qt),stats:out}
}
const type=(id,n)=>({schema:VERSION,id,policy:"research-v0",version:"1",parameter:"shared-p",states:rng(n).map(i=>"s"+i)});
const det=(id,a,b,map)=>({schema:VERSION,id,input:a,output:b,kind:"deterministic",map});
const ins=(id,a,b,rows)=>({schema:VERSION,id,input:a,output:b,kind:"instrument",rows});
const ent=(to,label,mode="const",q="1")=>({to,label,mode,q});
let fixtures=[];
const one=[type("A",1)],tw=[type("A",2)],E1=[["1"],["0"]],E2=[["1"],["0"],["0"]];
fixtures.push({name:"persistent parameter",types:one,branches:[ins("a","A","A",[[ent(0,"yes","p"),ent(0,"no","notp")]]),ins("b","A","A",[[ent(0,"yes","p"),ent(0,"no","notp")]])],labels:["yes","yes"],prior:["1","0"],read:E1});
fixtures.push({name:"conditioning versus averaging",types:tw,branches:[ins("a","A","A",[[ent(0,"yes","p"),ent(0,"no","notp")],[ent(1,"yes")]])],labels:["yes"],prior:["1/2","1/2","0"],read:E2});
let swap=det("swap","A","A",[1,0]),gate=ins("gate","A","A",[[ent(0,"yes")],[ent(1,"no")]]);
fixtures.push({name:"order swap then gate",types:tw,branches:[swap,gate],labels:[null,"yes"],prior:["1","0","0"],read:E2});
fixtures.push({name:"order gate then swap",types:tw,branches:[gate,swap],labels:["yes",null],prior:["1","0","0"],read:E2});
fixtures.push({name:"typed partial map",types:[type("A",2),type("B",3),type("C",1)],branches:[det("a","A","B",[2,null]),det("b","B","C",[0,0,0])],labels:[null,null],prior:["1/2","1/2","0"],read:E1});
fixtures.push({name:"rational mixture",types:tw,branches:[ins("a","A","A",[[ent(0,"yes","p","1/2"),ent(1,"no","notp","1/2"),ent(0,"yes","const","1/2")],[ent(0,"yes","const","1/3"),ent(1,"yes","const","2/3")]])],labels:["yes"],prior:["1/2","1/2","0"],read:[["-1","2"],["3","-1"],["0"]]});
let rs=7422027;function rand(n){rs^=rs<<13;rs^=rs>>>17;rs^=rs<<5;return (rs>>>0)%n}
for(let t=0;t<60;t++){
 let len=2+rand(3),types=rng(len+1).map(i=>type("T"+i,1+rand(4))),branches=[],labels=[];
 for(let i=0;i<len;i++){let a=types[i],b=types[i+1],m=b.states.length;
  if(rand(3)===0)branches.push(det("B"+i,a.id,b.id,a.states.map(()=>rand(m+1)===m?null:rand(m))));
  else branches.push(ins("B"+i,a.id,b.id,a.states.map(()=>{let u=rand(m+1),v=rand(m+1),l=u===m?REJ:rand(2)?"yes":"no",r=v===m?REJ:rand(2)?"yes":"no";return [ent(u,l,"p"),ent(v,r,"notp")]})));
  labels.push([null,null,"ok","yes","no",REJ][rand(6)])
 }
 let n=types[0].states.length,prior=rng(n+1).map(i=>i===n?"0":"1/"+n),read=rng(types.at(-1).states.length+1).map(()=>[String(rand(7)-3),String(rand(5)-2)]);
 fixtures.push({name:"typed chain "+t,types,branches,labels,prior,read})
}
for(let F of fixtures.slice(6)){fixtures.push({...F,name:F.name+" all outcomes",labels:F.labels.map(()=>null)})}
for(let F of fixtures.slice(6,26)){let T=buildTypes(F.types),j=0,labels=[];for(let s of F.branches){let row=nativeRows(s,T)[j],e=row[rand(row.length)];labels.push(e.label);j=e.to}fixtures.push({...F,name:F.name+" guided word",labels})}
let records=[],zeroEvidence=0,validStats=0,rootStorageSavings=0,rootStorageTies=0,reuseProductsWins=0,reuseProductsLosses=0,reuseProductsTies=0,compileCoeff=0,graftCoeff=0,streamCoeff=0,reuseCoeffWins=0,reuseCoeffLosses=0,reuseCoeffTies=0,sparseBytes=0,denseBytes=0,byteWins=0,byteLosses=0,byteTies=0;
function plainRoot(r){return {input:r.input.id,output:r.output.id,trace:r.trace,rows:r.rows.map(row=>row.map(([j,p])=>[j,pt(p)]))}}
for(let F of fixtures){
 let T=buildTypes(F.types),B=F.branches.map(b=>compile(b,T)),S=B.map((b,i)=>select(b,F.labels[i])),cc={products:0},r=compileWord(F.branches,T,F.labels,cc);compileProducts+=cc.products;compileCoeff+=cc.coeffProducts??0;
 let reverse=S.reduceRight((b,a)=>compose(a,b));eq(plainRoot(r),plainRoot(reverse));eq(r.trace,F.branches.map((b,i)=>({branch:b.id,definition:definition(b),label:F.labels[i]})));
 let n=r.input.states.length,m=r.output.states.length,entries=r.rows.reduce((a,b)=>a+b.length,0),coeff=r.rows.reduce((a,row)=>a+row.reduce((b,e)=>b+e[1].length,0),0),dense=n*m,dCoeff=coeff+(dense-entries);
 let sparseText=JSON.stringify(r.rows.map(row=>row.map(([j,p])=>[j,pt(p)]))),denseText=JSON.stringify(r.rows.map(row=>rng(m).map(j=>pt(row.find(e=>e[0]===j)?.[1]??P0))));sparseBytes+=sparseText.length;denseBytes+=denseText.length;if(sparseText.length<denseText.length)byteWins++;else if(sparseText.length>denseText.length)byteLosses++;else byteTies++;
 nonzeroEntries+=entries;denseEntries+=dense;coefficientSlots+=coeff;denseCoefficientSlots+=dCoeff;if(entries<dense)rootStorageSavings++;else rootStorageTies++;
 let priors=[F.prior,...rng(n).map(j=>rng(n).map(i=>i===j?"1":"0"))],outputs=[],gc={products:0},sc={products:0};
 for(let prior of priors){let s=seed(r.input,prior),y=graft(s,r,gc),stream=S.reduce((a,b)=>graft(a,b,sc),s);eq(y.mass.map(pt),stream.mass.map(pt));eq(y.trace,r.trace);
  // Degree bound len for event mass; len+2 for second moments of affine readouts.
  ck(y.mass.every(p=>p.length<=F.branches.length+1));
  let projections=[];
  for(let accept of [false,true]){let rr=readout(y,F.read,accept),vals=[];
   // L+3 distinct exact rational points, enough to identify mass and first/second-moment polynomials.
   let points=rng(F.branches.length+3).map(i=>qt(Q(i,F.branches.length+2)));
   ck(rr.M2.length<=F.branches.length+3);
   for(let t of points){let p=q(t),num=evaluate(y,r.input.parameter,t),D=denseOracle(F.branches,T,F.labels,prior,p),O=enumerate(F.branches,T,F.labels,prior,p,F.read,accept),stats=statistics(rr,r.input.parameter,t);eq(num,D.map(qt));eq(num,O.mass);eq(stats,O.stats);
    if(stats.status==="zero-evidence")zeroEvidence++;else {validStats++;ck(q(stats.variance)[0]>=0n,"variance");eq(qt(evalP(rr.varianceNumerator,p)),qt(qm(q(stats.variance),evalP(rr.varianceDenominator,p))))}
    vals.push({p:t,mass:num,stats})
   }projections.push({accept,Z:pt(rr.Z),M1:pt(rr.M1),M2:pt(rr.M2),values:vals});
  }outputs.push({prior,mass:y.mass.map(pt),projections});
 }
 graftProducts+=gc.products;streamProducts+=sc.products;graftCoeff+=gc.coeffProducts??0;streamCoeff+=sc.coeffProducts??0;let co=(cc.coeffProducts??0)+(gc.coeffProducts??0),st=sc.coeffProducts??0;if(co<st)reuseCoeffWins++;else if(co>st)reuseCoeffLosses++;else reuseCoeffTies++;let total=cc.products+gc.products;if(total<sc.products)reuseProductsWins++;else if(total>sc.products)reuseProductsLosses++;else reuseProductsTies++;
 records.push({...F,compiled:plainRoot(r),cost:{compile:cc.products,graft:gc.products,stream:sc.products,compileCoeff:cc.coeffProducts??0,graftCoeff:gc.coeffProducts??0,streamCoeff:sc.coeffProducts??0,sparseBytes:sparseText.length,denseBytes:denseText.length,entries,dense,coeff,dCoeff},outputs});
}
function runF(F){let t=buildTypes(F.types),r=compileWord(F.branches,t,F.labels),s=graft(seed(r.input,F.prior),r);return {t,r,s,read:readout(s,F.read)}}
let persistent=runF(fixtures[0]),conditional=runF(fixtures[1]),order1=runF(fixtures[2]),order2=runF(fixtures[3]),partial=runF(fixtures[4]);
eq(pt(persistent.read.Z),["0","0","1"]);eq(qt(uniformIntegral(persistent.read.Z)),"1/3");eq(qt(qm(uniformIntegral(PP),uniformIntegral(PP))),"1/4");
let at0=statistics(conditional.read,"shared-p","0"),at1=statistics(conditional.read,"shared-p","1");
eq([at0.mean,at1.mean],["0","1/2"]);let avg=qd(qa(q(at0.mean),q(at1.mean)),Q(2)),joint=qd(qa(qm(q(at0.evidence),q(at0.mean)),qm(q(at1.evidence),q(at1.mean))),qa(q(at0.evidence),q(at1.evidence)));eq([qt(avg),qt(joint)],["1/4","1/3"]);
eq(statistics(order1.read,"shared-p","1/2").status,"zero-evidence");eq(statistics(order2.read,"shared-p","1/2").evidence,"1");
eq(evaluate(partial.s,"shared-p","1/3"),["1/2","1/2"]);eq(statistics(readout(partial.s,E1,true),"shared-p","1/3").evidence,"1/2");
let T=buildTypes(tw),good=compile(swap,T),badType=type("B",2),BT=buildTypes([badType]);let bads=[
 ()=>buildTypes([tw[0],tw[0]]),()=>carrier({...tw[0],states:["s","s"]}),()=>compile(det("x","A","A",[2,0]),T),
 ()=>compile(ins("x","A","A",[[ent(0,"yes","const","-1")],[ent(1,"yes")]]),T),
 ()=>compile(ins("x","A","A",[[ent(0,"yes","p")],[ent(1,"yes")]]),T),
 ()=>compile(ins("x","A","A",[[ent(2,"yes")],[ent(1,"yes")]]),T),
 ()=>compose(select(good),identity(BT.B)),()=>graft(seed(BT.B,["1","0","0"]),select(good)),
 ()=>seed(T.A,["1","1","0"]),()=>statistics(conditional.read,"other","1/2"),()=>statistics(conditional.read,"shared-p","3/2"),
 ()=>compile(det("x","A","B",[0,1]),buildTypes([tw[0],{...badType,policy:"other"}])),
 ()=>compile(det("x","A","B",[0,1]),buildTypes([tw[0],{...badType,version:"2"}])),
 ()=>compile(det("x","A","B",[0,1]),buildTypes([tw[0],{...badType,parameter:"different"}])),
 ()=>graft(seed(carrier({...tw[0],states:["s1","s0"]}),["1","0","0"]),select(good)),
 ()=>compose({...select(good)},select(good)),
 ()=>readout(conditional.s,[["1"]]),()=>identity({...T.A}),()=>statistics({...conditional.read},"shared-p","1/2"),()=>compileWord([swap,{...swap,map:[0,1]}],T,[null,null]),()=>Engine.empiricalSeed(T.A,["0","0","0"]),()=>Engine.empiricalSeed(T.A,["1","-1","0"])
];
let needles=["duplicate carrier","carrier states","map target","negative primitive","row must sum","reject label","graft type mismatch","Seed graft type mismatch","Seed probability","wrong parameter","outside","law/parameter/policy","law/parameter/policy","law/parameter/policy","Seed graft type mismatch","unvalidated Root","receiver shape","unvalidated carrier","unvalidated receiver","conflicting Branch declaration","empty empirical sample","empirical counts"];bads.forEach((f,i)=>rejects(f,needles[i]));
let repeated=compileWord([swap,swap],T,[null,null]);eq(evaluate(graft(seed(T.A,["1","0","0"]),repeated),"shared-p","1/2"),["1","0","0"]);eq(repeated.trace.length,2);
let empirical=Engine.empiricalSeed(T.A,["1","3","0"]),empiricalRead=Engine.readout(empirical,[["0"],["2"],["0"]]);eq(Engine.statistics(empiricalRead,"shared-p","0"),{status:"ok",evidence:"1",mean:"3/2",variance:"3/4"});let empiricalGraft=Engine.graft(empirical,Engine.select(good));eq(Engine.evaluate(empiricalGraft,"shared-p","1"),["3/4","1/4","0"]);ck(empiricalGraft.trace[0].total==="4");
let summary={run:742,engine:VERSION,sourcePins:sourcePins.map(x=>x.id),fixtures:fixtures.length,checks,zeroEvidence,validStats,pathVisits,pathLeaves,denseProducts,compileProducts,graftProducts,streamProducts,nonzeroEntries,denseEntries,coefficientSlots,denseCoefficientSlots,rootStorageSavings,rootStorageTies,reuseProductsWins,reuseProductsLosses,reuseProductsTies,compileCoeff,graftCoeff,streamCoeff,reuseCoeffWins,reuseCoeffLosses,reuseCoeffTies,sparseBytes,denseBytes,byteWins,byteLosses,byteTies,invalidInputs:bads.length,controls:{persistentEvidence:pt(persistent.read.Z),sharedUniform:"1/3",redrawnUniform:"1/4",averagePosterior:"1/4",posteriorOfMixture:"1/3",orderFirst:"zero-evidence",orderSecond:"1",partialMass:["1/2","1/2"],empiricalMean:"3/2",empiricalVariance:"3/4"}};
return full?{...summary,sourcePins,records}:summary;
}
if(typeof module==="undefined"||typeof require==="undefined"||require.main===module)console.log(JSON.stringify(replay(process.argv.includes("--full"))));
