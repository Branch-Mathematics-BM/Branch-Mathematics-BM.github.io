# Run 419: Sharp block Passport for common subspace erasures and unknown cutover

## Why

A Passport receiver may know precisely which subspace of a block was erased without knowing the erased values; separate scalar receipts can retain much more than necessary. The next boundary is a changing receiver law: if the erased subspace can change during a block, a single fixed-subspace receipt may no longer suffice. Determine the minimum alphabet for all common subspace erasures, for a known partition into law intervals, and for some unknown partition contracts. Use established rank-metric codes as the general baseline, not a claim of a newly invented coding family.

## Fixed common erased subspace

Let p be prime, X∈F_p^(r×m), with columns denoting ordered interactions. A receiver declares U<=F_p^r of dimension at most t and knows the quotient of each column modulo U, equivalently the coset X+H_U where H_U consists of matrices with all columns in U. It must recover the entire X (or the missing coordinates relative to a known representative). One shared deterministic receipt encoder is independent of U, but the decoder knows U and its quotient observation. Assume 1<=t<=min(r,m); larger t can be truncated at min(r,m).

Two distinct states X,Y must get distinct symbols iff there exists U for which their observations match, i.e. iff rank(X-Y)<=t. This is the rank-distance confusability graph. Set M=max(r,m), N=min(r,m). If r>=m, all matrices supported on the first t columns form a clique of size p^(rt), since every difference has rank at most t and fits some U (not necessarily the same U for all pairs). If r<m, use matrices supported on the first t rows, clique size p^(tm). Therefore any receipt, including nonlinear, needs at least p^(M t) symbols. This is the ordinary rank-metric Singleton argument in receiver form.

For attainment, transpose if needed so the matrix is M×N. Identify each column with F_(p^M) using a fixed base-field basis. Choose N base-field-linearly independent evaluation points g_i in that extension. Let k=N-t. For every polynomial L(z)=sum_{j=0}^{k-1} a_j z^(p^j), take its evaluations at the g_i as a matrix. These form a base-field-linear code C. A nonzero linearized polynomial is base-field linear, and its ordinary degree <=p^(k-1) implies its kernel has at most p^(k-1) roots. Thus its restriction to the N-dimensional evaluation span has rank at least N-k+1=t+1. No nonzero such polynomial can vanish at all evaluation points, so C has base-field dimension M k. If k=0 use the zero code. The coset label of X modulo C takes precisely p^(MN-Mk)=p^(Mt) values and separates every rank<=t nonzero difference. This proves the minimum arbitrary deterministic alphabet exactly, not just a linear upper bound.

The encoder can store the nonpivot coordinates of the remainder modulo a base-field echelon generator of C. Given U and a representative X0, write X=X0+D with D=U_basis Z, subtract receipt(X0), and solve the linear receipt equations for the t-by-m unknown coordinates Z (or fewer if U is smaller). The map is injective on H_U because C has no nonzero rank<=t matrix; ordinary elimination recovers Z. No need to retain all raw values or enumerate possible U. Receipt length is Mt field symbols (ceil(log2(p^(Mt))) bits if bit-packed), with no authentication or noisy-side-information guarantee. If the receiver law isn't all common subspaces, the graph may have lower chromatic number; this proof is for the stated universal family.

For example, p=2,r=4,m=3,t=1 needs 4 bits versus 12 bits for independent universal scalar receipts. For r=2,m=2,t=1, two columns together need 2 bits versus 4 independently, even though every one-dimensional direction is allowed. For p=2,r=3,m=4,t=2, minimum 8 versus 12 bits. This explains why a restricted single-symbol impossibility need not persist under block processing.

## Known partition of changing subspaces

Suppose q positive-length blocks have fixed lengths m_i summing to m. The erased subspace U_i can be independently chosen for each block, dimension <=t. The encoder and receiver both know the partition, while only the receiver knows the subspaces. Let t_i=min(t,r,m_i). Two differences are confusable iff each block rank <=t_i. The product of the respective rank-metric cliques is a clique for this joint graph, giving the lower bound p^(sum_i t_i max(r,m_i)). Independent optimal coset receipts attain exactly the same product. Thus this formula is exact even if the encoder is nonlinear. At one column per block and t>=1 all differences are confusable; raw X is necessary. This is a precise failure of a receipt justified under a constant subspace when the receiver law changes arbitrarily across time.

## Partition hidden from the encoder, r>=m

Allow the receiver to choose any partition into at most s consecutive nonempty blocks (1<=s<=m), with subspaces chosen independently. Encoder is not told the cut locations, but the decoder is. For r>=m, every confusable difference has rank <=T=min(st,m) because the rank of concatenation is at most the sum of block ranks. One rank-metric code for t replaced by T therefore suffices, alphabet p^(rT). Lower bound: choose a partition into s blocks such that sum_i min(t,m_i)=min(st,m), possible by distributing length so blocks have at least t when m>=st and at most t otherwise. For this one partition the known-partition clique has size p^(rT), so every valid hidden-cut encoder needs at least that many symbols. This is exact despite the encoder not knowing when the law switches. For r=m=4,p=2,t=1 the exact length for s=1,2,3,4 is 4,8,12,16 bits respectively.

When r<m, a global rank bound can be wasteful because it discards the consecutive-cut structure. For example, binary r=2,m=4,t=1,s=2: a rank distance of three would force receipt of all 8 bits, while the maximum known-partition clique only requires 5. Investigate whether this gap is fundamental.

## Exact hidden two-cut binary two-row construction, all m>=3

For p=2,r=2,t=1 and at most two blocks, represent each column by its value in F_2², with symbols 0,1,2,3 (addition XOR). In a binary two-dimensional space each nonzero line has exactly one nonzero vector, so any contiguous interval has rank <=1 iff its nonzero columns are all the same symbol. Ignore zero columns and count runs of equal nonzero symbols. A difference is confusable for some hidden cut iff that run count is <=2: if two runs, cut between them (ignoring any intervening zero columns); if one, take the unsplit contract. The case of the zero difference is excluded from graph edges. Allowed kernel differences therefore must have at least three nonzero direction runs.

Lower bound from the fixed cut into lengths 1,m-1 is 2^(2+(m-1))=2^(m+1) for m>=3. Attain it by a binary linear subspace of dimension m-1 with at least three nonzero direction runs in every nonzero codeword. Give an explicit construction, with one shared first column (head) followed by disjoint groups of suffix columns.

For odd m=2k+1, take independent a_1,...,a_k∈F_4 identified with F_2². Pick ω∈F_4 not in F_2 (e.g. ω²=ω+1), so for every nonzero a, ωa differs from a and is nonzero. Each pair group contributes a to the shared head and (ωa,a) to its two suffix columns; contributions add linearly, hence head=sum a_i. The independent suffix groups encode all inputs and give dimension 2k=m-1. If exactly one group is nonzero, the nonzero direction sequence is (a,ωa,a), three runs. If two or more groups are nonzero, each of their suffixes has two runs; concatenation of two can merge at most one run, so the suffix alone has at least three. A preceding head cannot decrease its run count.

For even m=2k+4, use k such pair groups plus one last group of three suffix columns and three independent binary coefficients. The last group has head+triple generators (1,2,1,0), (1,0,2,1), (2,3,0,2), with symbol-wise XOR. Its seven nonzero combinations have respective head+suffix words (1,2,1,0), (1,0,2,1), (2,3,0,2), (0,2,3,1), (3,1,1,2), (3,3,2,3), (2,1,3,3). Each triple alone has at least two nonzero runs, and each head+triple word has at least three. The triple generator suffixes are independent (none of the seven is all zero). The common head sums this contribution with the pair heads. As before a single nonzero group is safe by its local construction; two or more have at least three suffix direction runs. Disjoint suffix supports ensure dimension 2k+3=m-1. This proves the minimum p^(m+1) (binary p=2) for all m>=3, including arbitrary hidden location of the one cut. Use ordinary coset labels and linear recovery on the known receiver's product of erased subspaces, just as above. No general claim for r<m,p>2 or more cuts; for m=2 with two allowed blocks all 4 raw bits are necessary. Within this special case the fixed-partition clique lower bound remains sharp despite unknown cut. The explicit construction is not claimed novel; it is a finite-alphabet receiver result independently derived from small examples.

## Exploratory search record

Before finding the uniform pair/triple construction, a direct binary subspace search on m=3..6 looked for m-1 dimensional kernels avoiding all differences with <=2 nonzero direction runs. It found bases [25,46], [25,97,142], [25,46,385,706], [25,46,385,1537,2242] in packed little-endian two-bit columns, visiting 3,5,5,10 search nodes and testing 44,161,277,3140 span extensions, respectively. All nonzero vectors have at least three runs. This suggested the shared-head pair and triple groups, then the analytic proof above explains and extends the pattern. Exploratory program:

```javascript
"use strict";
function runs(v,m){let last=0,n=0;for(let j=0;j<m;j++){let c=(v>>(2*j))&3;if(c&&c!==last){n++;last=c}}return n;}
const rows=[];
for(let m=3;m<=6;m++){
 const s=2,n=2*m,S=1<<n,allowed=Array.from({length:S},(_,i)=>runs(i,m)>s),target=m-1;
 // Enumerate subspaces with increasing highest-bit pivot. Each new generator's
 // highest bit exceeds all previous ones. The span-invariance test is exact.
 let nodes=0,checks=0,found=null;
 function search(span,pivs,last){
  nodes++;if(pivs.length===target){found=pivs.slice();return true;}
  for(let j=last+1;j<n-(target-pivs.length-1);j++){
   for(let v=1<<j;v<1<<(j+1);v++){
    // Canonical representative of the coset modulo earlier pivots.
    if(pivs.some(w=>v&(1<<(31-Math.clz32(w)))))continue;
    let ok=true;for(const x of span){checks++;if(!allowed[x^v]){ok=false;break;}}
    if(ok&&search(span.concat(span.map(x=>x^v)),pivs.concat(v),j))return true;
   }
  }return false;
 }
 let yes=search([0],[],-1),minRuns=null;
 if(yes){let span=[0];for(const v of found)span=span.concat(span.map(x=>x^v));minRuns=Math.min(...span.slice(1).map(v=>runs(v,m)));}
 rows.push({m,vertices:S,targetKernelDimension:target,found:yes,basis:found,nodes,checks,minRuns});
}
console.log(JSON.stringify(rows,null,2));```

## Verification and classical comparison

Classical sources: P. Delsarte, "Bilinear forms over a finite field, with applications to coding theory," JCTA 25 (1978), https://doi.org/10.1016/0097-3165(78)90015-8; E. M. Gabidulin, "Theory of Codes with Maximum Rank Distance," Problems of Information Transmission 21 (1985), https://www.mathnet.ru/php/archive.phtml?jrnid=ppi&option_lang=eng&paperid=967&wshow=paper. Their rank metric and MRD construction are the explicit fixed-subspace baseline. No priority claim for the partition variants, and no runtime or field deployment claim.

The exact deterministic standalone replay constructs extension fields by irreducible-monic-polynomial search over F_p; checks 90 nonzero inverse identities in nine fields. For 49 contracts (p=2, r,m<=4; p=3, <=3; p=5, <=2; all allowable t) it enumerates 353,133 matrices by independent base-field row rank, tests 163,142 nonzero confusable differences, 5,909 kernel matrices, 102,811 coset classes and 102,811 clique matrices; all hold. It independently solves 1,470 randomized receiver erasure decodes (6,270 coordinates). For 116 fixed partitions it checks 2,256,704 partition/matrix combinations and 834,426 nonzero confusable hidden-partition tests in r>=m. The binary two-row special construction checks 65,518 nonzero codewords across m=3..16 and all 917,385 possible cut placements on them, all exact. All examples preserve the full target, with side information precisely declared. The replay does not benchmark against optimized Gabidulin decoders. No physical data, unrelated unknown receiver law, stochastic or error-correction guarantee asserted.
