# When two exact one-bit Seeds need an arbitrarily large joint Seed

Branch Mathematics, additive result · 10 December 2026. This is a constructed family of finite Markov systems, not a new general lumpability theorem.

## Two native Trees and a lawful interface

Choose a cyclic binary word h of length p, and a hidden phase i modulo p. Let d be its least cyclic period. Tree A has native states (i,a), Tree B native states (j,b). In either native Tree one step advances its phase and refreshes its output bit to an independent fair bit over time. Each local receiver observes its own bit. Its exact autonomous Seed takes two values: both values are required for the present task, and every current bit transitions to a fair next bit, regardless of phase.

The lawful interface permits native pairs only if j=i and b=a XOR h(i). For a transition, advance the shared phase and draw one fresh fair bit u; output a'=u, b'=u XOR h(i+1). This maintains the interface and each coordinate projection is exactly its native transition law, including the fair marginal. Pairing local Seed laws independently instead would use the wrong coupling; it would allow both parities at phases that allow only one.

## Sharp joint counts

For the joint receiver, the minimum exact autonomous Seed has 2d values. Its state can be (i modulo d, a), which determines the current pair and recursively generates its law. For the lower bound, if two states have different current a values, the current pair distinguishes them. If their phases differ modulo d, their cyclic h tails differ at some t between 0 and d−1; the joint output parity at that time is deterministic and different. Thus no two of the 2d classes can be merged in a Seed whose initialization and update depend only on its state and whose current and future output laws must agree from every allowed start. The phase repeats after d and the 2d states suffice. This is a deterministic representation of native states with a stochastic update, not a bound on arbitrary randomized initialization encoders.

If the joint representation must be the visible pair plus a separate finite tag, then the minimum tag alphabet size is max(n0,n1), where n0 and n1 are the counts of each bit in a least-period word. For a fixed visible pair of parity v, all n_v phase classes are possible and pairwise distinguishable, forcing that many tag values. Conversely label the phases of each parity separately with indices reusing the same alphabet; the pair and index then recover the phase class and first bit. Use ceil(log2(max(n0,n1))) bits if the tag is fixed-width.

Take h with a single 1 and p−1 zeros, p>=2. Two exact two-state local Seeds coexist with an exact joint state cost of 2p and p−1 additional tag labels beyond an already-shared visible pair. There is no finite bound on that cost depending only on the sizes of the two local Seeds, even for exactly fair local transitions and an explicit lawful interface.

The fact that separately valid partitions can fail a joint transition test is part of standard Markov lumpability; see [Kemeny and Snell, Finite Markov Chains, section 6.3](https://math.pku.edu.cn/teachers/yaoy/Fall2011/Kemeny-Snell_Chapter6.3-4.pdf). The result here is the exact size and tag formula for this interface family. It extends the BM observation that two valid local Seeds need not preserve joint successor correlation.
