# Run 587 — Finite rational receiver closure versus unbounded delayed undefinedness
Date: 2026-12-29. Status: mathematical derivations and exact replay. Scope: total rational laws on a declared common invariant domain, and counterexample for observable partiality. No new physical law, claim of general completion or novelty.

## Why
Runs 585–586 established finite future-observation closure for total polynomial Branches. Real implementations divide. Cancelling denominators or compiling a finite past without tracking validity can incorrectly grant a Root. We must derive where the finite stop survives rational laws and provide a fixed-law counterexample where observable failure can occur arbitrarily late. Frozen BM V1 vocabulary and receiver commitments remain unchanged: https://branch-mathematics-bm.github.io/branch-mathematics.html.

## 1. Declare a safe domain, not merely a formula
Let X⊂R^n be a nonempty set S, A a finite permitted action alphabet. For each a let f_a have rational components with specified polynomial numerator and denominator; H has finitely many rational components. Assume (i) all original denominators of all f_a and H are nonzero on S; (ii) f_a(S)⊂S for every permitted a. Thus every action is total on S, and every finite word is defined there. No claim about points outside S. S need not be algebraic or open for the existence argument. If the original expressions include additional domain restrictions, S must satisfy those too. These are obligations to verify for a concrete contract, not conclusions from symbolic fraction cancellation.
For H_i=P_i/Q_i, current equality on S² is exactly
d_i(x,y)=P_i(x)Q_i(y)−P_i(y)Q_i(x)=0.
This holds because Q_i(x)Q_i(y) is nonzero on S². It does not assert anything about pairs where a denominator vanishes.

## 2. Ascending cleared-numerator closure
Let R=R[x_1,…,x_n,y_1,…,y_n], pair map D_a=(f_a(x),f_a(y)), I_0=<d_i>. Choose any finite generating list G_k of I_k. For each a and g∈G_k, write g∘D_a=N_{a,g}/Q_{a,g} with polynomial numerator and polynomial denominator nonzero on S². Such a representation exists by direct substitution using products of powers of the specified denominators; one may use a common denominator without cancellation. Define
I_{k+1}=I_k+<N_{a,g}: a∈A, g∈G_k>.
For E_k={(x,y)∈S²:g(x,y)=0 for all g∈I_k}, the generators give
E_{k+1}=E_k∩⋂_{a∈A} D_a^{-1}(E_k).
Indeed, all Q_{a,g} are nonzero on S², so N_{a,g}=0 iff g(D_a(x,y))=0. Every pair successor remains in S². Thus by induction E_k is exactly equality of all received values for all words of length≤k, including the empty word. This semantic statement holds independently of the choice of valid denominator-clearing representation and generating list.

I_k is ascending in a polynomial ring with finitely many variables. Hilbert's basis theorem ensures some finite K with I_K=I_{K+1}. Then E_K=E_{K+1}, hence invariant under every D_a; all later E remain E_K. Even with arbitrary generator choices, the ascending chain must eventually stabilize; a single ideal plateau already certifies semantic closure, even if a different numerator choice later enlarges the ideal without changing its safe zero set.
Important distinction from polynomial Run 585: do not assert ordinary numerator ideals are canonical or equal to the word numerator ideal regardless of denominator choice. Different allowed denominators may multiply a pull numerator by a polynomial nonzero on S, changing the ordinary ideal but not its zeros on S. Ordinary ideal equality is a sufficient stopping certificate, not a necessary or generally minimal one. Likewise E_{k+1}=E_k is sufficient for exact closure whether or not ideals agree.

## 3. Finite implementation and optional localization
For rational-coefficient specifications, compute a Gröbner basis of I_k over Q; clear denominators from every rational pull using known safe factors, and reduce its numerator against the basis. If every remainder is zero, the ideal equality certificate follows. Otherwise append the new numerators and repeat. Existence of a finite algebraic stop is independent of S's computability; using the result for a plant requires a separate proof of S and all forward-invariant domain obligations. When S is semialgebraic with an exact rational presentation, earlier semantic closure can be checked by real quantifier elimination of the implication; for arbitrary S no general effective domain oracle claimed.

There is also a canonical ring interpretation if desired. Let T be the multiplicative set of all polynomials nonzero at every point of S². Localization T^{-1}R represents rational functions with denominators in T and remains Noetherian. Each rational D_a maps S² into S² and its coordinate rational functions have denominators nonzero there. Substituting into a member of T gives rational function with nonzero numerator on S² and denominator in T, hence a unit in T^{-1}R. Therefore pullback acts as a ring homomorphism on the localized ring. The ordinary ideal closure proof of 585 works there as well. No need to enumerate T for the cleared-numerator certificate. The localized ideal notion ignores nonzero factors on S², exactly the distinction between denominator-cleared forms and their valid domain semantics.

## 4. Examples: globally safe, sign ambiguity and algebraic vs semantic stop
(a) f(x)=1/x, H=x², S=R\{0}. Both actions and outputs are defined forever. On current receiver H, f induces H→1/H on positive receiver values. Pull numerator y²−x² is simply the negative current generator. x and −x remain receiver-equivalent. No later readout forces sign.
(b) f(x)=(x+1)/(1+x²), H=x², S=R. The denominator is positive and action total on R. Current equality permits y=x or y=−x; if y=−x then
H(f(x))−H(f(−x))=4x/(1+x²)².
It vanishes only at x=0, so exact semantic horizon one: two readings distinguish every real source. In the ideal I_1=<d,n> with d=x²−y² and
n=(x+1)²(1+y²)²−(y+1)²(1+x²)²,
the reduction of n modulo d is 2(x−y)(1+x²)². Modulo relation y²=x² this follows by directly replacing y² with x². Over the real safe domain this forces x=y. However I_1 does not contain x−y: evaluating all generators at the complex pair (i,−i) gives zero, while x−y=2i. Thus real semantic closure can precede a diagonal ideal certificate. This comparison does NOT claim when this particular numerator tower will stabilize. The same semantic separation works with rational receiver H_r=1/(1+x²), since H_r values agree exactly when H values agree; a rational output is not itself a source of undefinedness here.
(c) Cancelling x/x to 1 preserves values only on the original domain x≠0. It cannot declare the expression defined at 0. This simple distinction matters if a denied action or undefined evaluation is part of what the receiver promises to distinguish.

## 5. A single fixed rational law whose failure can distinguish arbitrarily late
Now deliberately drop the safe-domain hypothesis. Consider X=R², live state (x,z), permitted action
f(x,z)=(x−1,1/x) defined only at x≠0; otherwise action fails observably and enters an absorbing failure state ⊥. Let H=0 for every live state and H(⊥)=a distinct failure marker. There is only one fixed action, no changes of law, no statistical noise, no input alphabet complexity. The polynomial update x−1 with an explicit nonzero guard gives the same phenomenon; it is not a high-degree pathology.
For integer N≥0, compare (N,0) and (N+1,0). Their first-coordinate trajectories before failure are N−j and N+1−j after j successful steps. Both remain live through N executed steps; the first is then at x=0 and the second at x=1. At step N+1 the first fails, second succeeds. Both fail by step N+2. Thus every finite proposed horizon K misses some pair, taking N=K. This is a fixed model with no finite all-source observational horizon when success/denial is visible. The chain of semantic pair sets is strictly decreasing forever; the algebraic Noetherian conclusion for safe rational maps cannot be extended to such guarded definedness observations.

For this model the maximal domain of initial states with all future actions defined is S=(R\{0,1,2,…})×R. If x<0 or x is not an integer, x−j cannot be zero for any nonnegative integer j. Conversely nonnegative integer x will reach zero. S is forward invariant because subtracting one cannot create a nonnegative integer unless x was already a positive integer. On S all H=0 forever, so horizon zero. The guarantee on S coexists with the unbounded horizon on X; they are different receiver contracts. S is not assumed semialgebraic (indeed the deleted nonnegative integers form an infinite discrete subset of the line), so a semialgebraic domain solver cannot simply be presumed.

## 6. Exact information cost of the guard
Define first failure step τ(x)=x+1 if x is a nonnegative integer, otherwise ∞. A live input's entire received sequence is 0 for k<τ and ⊥ for k≥τ. Thus exact future equivalence is precisely equality of τ. At horizon K (current plus K actions), all failure times 1..K are individually distinguished, while τ>K is one class including ∞. There are exactly K+1 live-source classes. A deterministic fixed-length receipt with b bits must satisfy 2^b≥K+1, and class labeling achieves b=ceil(log₂(K+1)) for that finite task. Such a truncated tail class is not a sufficient indefinitely updateable Seed: it merges τ=K+1 with ∞, which must differ one step later. Even K=0 is current-only.
For a source class restricted to x∈{0,…,M} plus at least one safe state, full future classification needs M+2 live-source classes including ∞, exactly b=ceil(log₂(M+2)) bits. If the receipt must also represent an already-failed state, add a distinct class and use M+3. Restricting the source class this way gives a forward-closed set if all safe states are included and failure handled separately; the induced update decrements finite τ after successful actions, keeps ∞ stable, and sends τ=1 to ⊥. In the unrestricted source domain τ ranges over all positive integers and ∞; no finite fixed bit width suffices, even though H itself has just one live value. A tagged nonnegative-integer countdown plus ∞ is a sufficient exact symbolic Seed (not finite fixed-bit). Storing the full x or unused z is not necessary for this specific contract.
These are sharp for observable failure-only semantics, not a statement about all rational partial systems, physical predictions, or general security guards.

## 7. Established comparison and verification
The safe-domain proof is the application of the polynomial ascending-chain method to numerator constraints, in the tradition of Sontag, On discrete-time polynomial systems (https://sontaglab.org/FTPDIR/polynomialsystems76.pdf) and Kawano/Ohtsuka finite algebraic observability (https://doi.org/10.3182/20100901-3-IT-2016.00096). Classical rational function localization is standard algebra; contemporary rational observability work also distinguishes domain difficulties (Algebraic Observability of Rational Systems, https://doi.org/10.1002/pamm.70146; not used here as a theorem for discrete time). No novelty claim. The BM construction contribution is a safe-domain certificate and an explicit guard boundary with exact receipt counts. The results follow from algebraic identities and exact failure trajectories, not induction from finite data. Replays use exact reduced BigInt fractions, independent symbolic polynomial reduction, finite rational state pairs, guard execution with explicit denominator check and independent closed form. The raw output records each bounded example, not a full infinite universe. No physical holdout data, hidden law, or performance benchmark.

## Original exact program
```js
// Run 587. Rational safe-domain receiver and undefinedness boundary.
// node run587.js [--full], no dependencies.
let assertions=0;const groups=[];function check(b){assertions++;if(!b)throw Error('assertion '+assertions)}
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('undefined');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],square=a=>mul(a,a),one=q(1),zero=q(0),str=a=>a.map(String);
const F=a=>div(add(a,one),add(one,square(a))),R=a=>div(one,a),H=a=>square(a),Hr=a=>div(one,add(one,square(a)));
const states=[];for(let d=1;d<=5;d++)for(let n=-12;n<=12;n++){let x=q(n,d);if(!states.some(y=>eq(x,y)))states.push(x)}
let safePairs=0,signPairs=0;
for(const [label,f,h,rule,omit0] of [['global-square',F,H,(x,y)=>eq(x,y),false],['global-rational-output',F,Hr,(x,y)=>eq(x,y),false],['reciprocal-square',R,H,(x,y)=>eq(square(x),square(y)),true]]){
let fixtures=[];const xs=states.filter(x=>!omit0||x[0]);for(const x of xs)for(const y of xs){let h0=eq(h(x),h(y)),h1=eq(h(f(x)),h(f(y)));check((h0&&h1)===rule(x,y));let a=x,b=y,hs=[];for(let k=0;k<=3;k++){hs.push([str(h(a)),str(h(b))]);a=f(a);b=f(b)}check(hs.every(([r,s])=>r.join('/')===s.join('/'))===rule(x,y));fixtures.push({x:str(x),y:str(y),h0,h1,through3:hs,rule:rule(x,y)});safePairs++}
groups.push({type:'safe-pairs',label,fixtures})}
let signs=[];for(const x of states){let y=[-x[0],x[1]],L=sub(H(F(x)),H(F(y))),rhs=div(mul(q(4),x),square(add(one,H(x))));check(eq(L,rhs));check((L[0]===0n)===(x[0]===0n));signs.push([str(x),str(L),str(rhs)]);signPairs++}groups.push({type:'sign-identity',signs});
// Exact symbolic bivariate integer polynomial operations (sparse exponents).
const P=(terms)=>{let m=new Map();for(const [i,j,c] of terms){let k=i+','+j,v=(m.get(k)||0n)+c;if(v)m.set(k,v);else m.delete(k)}return m};
const entries=m=>[...m].map(([k,c])=>[...k.split(',').map(Number),c]);
const pa=(a,b)=>P([...entries(a),...entries(b)]),pn=a=>P(entries(a).map(([i,j,c])=>[i,j,-c])),pm=(a,b)=>P(entries(a).flatMap(([i,j,c])=>entries(b).map(([k,l,d])=>[i+k,j+l,c*d]))),ps=a=>pm(a,a),pe=(a,b)=>pa(a,pn(b)).size===0,rem=a=>P(entries(a).map(([i,j,c])=>[i+2*Math.floor(j/2),j%2,c]));
const X=P([[1,0,1n]]),Y=P([[0,1,1n]]),I=P([[0,0,1n]]),D=pa(ps(X),pn(ps(Y))),Ax=pa(I,ps(X)),Ay=pa(I,ps(Y)),Bx=pa(X,I),By=pa(Y,I);
const next=pa(pm(ps(Bx),ps(Ay)),pn(pm(ps(By),ps(Ax))));const expected=pm(P([[1,0,2n],[0,1,-2n]]),ps(Ax));
check(pe(rem(next),expected));check(pe(rem(D),P([])));
function complexAtIminusI(A){let r=0n,i=0n;for(const [k,l,c] of entries(A)){let t=((k-l)%4+4)%4;if(t===0)r+=c;if(t===1)i+=c;if(t===2)r-=c;if(t===3)i-=c;}return [r,i]}
check(complexAtIminusI(D).every(v=>v===0n));check(complexAtIminusI(next).every(v=>v===0n));check(!complexAtIminusI(pa(X,pn(Y))).every(v=>v===0n));
groups.push({type:'polynomial-certificate',current:entries(D).map(a=>a.map(String)),next:entries(next).map(a=>a.map(String)),remainder:entries(rem(next)).map(a=>a.map(String)),complexWitness:[complexAtIminusI(D).map(String),complexAtIminusI(next).map(String),complexAtIminusI(pa(X,pn(Y))).map(String)]});
// Partial action f(x,z)=(x-1,1/x) with observable failure, H=0 for all live states.
function step(s){return s===null||s[0][0]===0n?null:[sub(s[0],one),div(one,s[0])]}
function failAt(x,limit){let s=[x,zero];for(let k=1;k<=limit;k++){s=step(s);if(s===null)return k}return null}
function tau(x){return x[1]===1n&&x[0]>=0n?Number(x[0])+1:null}
let guardCases=0,guardSteps=0;
let delays=[];for(let n=0;n<=500;n++){let x=[q(n),zero],y=[q(n+1),zero];let first=null;for(let k=1;k<=n+2;k++){x=step(x);y=step(y);guardSteps+=2;if((x===null)!==(y===null)){if(first===null)first=k}if(k<=n)check(x!==null&&y!==null);if(k===n+1)check(x===null&&y!==null);if(k===n+2)check(x===null&&y===null)}check(first===n+1);delays.push({n,first,priorEqual:n});guardCases++}groups.push({type:'arbitrary-delay',delays});
let other=[];for(const x of states){let got=failAt(x,80),want=tau(x);check(got===want);other.push({x:str(x),got,want});guardCases++}groups.push({type:'safe-domain',other});
let receipts=[];for(let k=0;k<=36;k++){let records=[];let labels=new Set();for(let n=0;n<=40;n++){let t=failAt(q(n),k),lab=t===null?'tail':String(t);labels.add(lab);records.push([n,t,lab])}labels.add('tail');check(labels.size===k+1);let left=q(k),right=q(-1);check(failAt(left,k)===failAt(right,k));check(failAt(left,k+1)!==failAt(right,k+1));receipts.push({k,classes:labels.size,bits:Math.ceil(Math.log2(labels.size)),records})}groups.push({type:'bounded-horizon-class-count',receipts});
let caps=[];for(let M=0;M<=40;M++){let labels=new Set(['infinite']);for(let n=0;n<=M;n++)labels.add(String(tau(q(n))));check(labels.size===M+2);let b=Math.ceil(Math.log2(M+2));check(2**b>=M+2&&(b===0||2**(b-1)<M+2));caps.push({M,classes:labels.size,bits:b})}groups.push({type:'bounded-full-class-count',caps});
// Cancellation is an operation on functions on a declared domain, not domain extension.
let cancel=[];for(let n=-10;n<=10;n++){let x=q(n);let original=x[0]===0n?null:div(x,x);check(original===null?n===0:eq(original,one));cancel.push({x:n,original:original===null?'undefined':str(original),canceled:str(one)})}groups.push({type:'cancellation',cancel});
const compact={run:587,assertions,groups:groups.length,states:states.length,safePairs,signPairs,guardCases,guardSteps,scope:'exact rational total laws on a common invariant safe domain; arbitrary delayed observable undefinedness outside it; no finite-bit claim on continuum'};
console.log(JSON.stringify(process.argv.includes('--full')?{...compact,raw:groups}:compact));
```

## Original compact result
```json
{"run":587,"assertions":170239,"groups":10,"states":85,"safePairs":21506,"signPairs":85,"guardCases":586,"guardSteps":252504,"scope":"exact rational total laws on a common invariant safe domain; arbitrary delayed observable undefinedness outside it; no finite-bit claim on continuum"}
```
Full mode emits 10 groups / 4868653 ASCII bytes including terminal newline. 170239 assertions; 21506 safe pairs, 85 sign-identity checks, 586 guard fixtures and 252504 guarded action calls for delay examples. Exact saved-source compact/full replay required.