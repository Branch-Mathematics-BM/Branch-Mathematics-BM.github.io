# The smallest exact block report for an uninterrupted-run alert
Run 2026-12-18 09:30 UTC. Replay revision run-alert-monoid-1.0. Synthetic binary input words; seed 0xde65c582.

Why: scanning a sensor feed and merging reports from independently processed blocks are different contracts. Establish exactly how much additional state arbitrary concatenation requires, for the single yes/no task of whether k consecutive ones ever occurred.

Contract: binary readings, k>=1 fixed, no missing readings or timestamps and no count of how many alerts occurred. Standalone streaming starts from an empty prefix. An exact composable block tag must work for an arbitrary surrounding prefix and suffix and have a lawful, associative concatenation operation.

Proof: any block already containing k consecutive ones is an absorbing hit. An unhit block containing a zero can be summarized by its leading run length p and trailing run length q (both <k). A block consisting of fewer than k ones with length d has no internal separator. Joining block tags triggers a hit iff either side is already hit or its joining suffix+prefix reaches k; otherwise preserve outer runs, extending the prefix across an all-one first block or the suffix across an all-one second block. All-one length k-1 is equivalent in every context to a zero-containing block with p=q=k-1: adding any touching one on either side hits, and without such a one neither hits. This includes k=1 and the empty block. All-one length d<=k-2 is genuinely distinct from any zero-containing block with p=q=d: use left run k-d-1 and right run one. The all-one block bridges to k; the zero-containing block cannot hit across both sides. Different leading or trailing lengths are separated by a one-sided context choosing just enough ones to make only the larger run hit. Every (p,q) is realized by 1^p 0 1^q. Hence 1 hit + k² pairs + k-1 truly distinct short solid tags = k²+k. Associativity follows because equivalence is in all two-sided contexts, and the join implements concatenation on those equivalence classes. This is the classical syntactic-monoid comparator (Adámek, Milius and Urbat, https://www8.cs.fau.de/ext/milius/publications/files/amu_syntactic_2018.pdf ).

From an empty start, an online scan only needs k possible trailing run lengths plus absorbing hit: future inputs can distinguish each run length with an appropriate right continuation. Hence a stand-alone stream has k+1 optimal states, versus k²+k for arbitrary block merging. At k=8, nine versus 72 states (four versus seven fixed-width binary bits). This is an exact finite worst-case report bound, not a latency, storage-overhead, or real sensor claim. It concerns existence of an alert, not counts or missing-data bounds from earlier runs.

Verification: all canonical representatives for k=1 through 12 compared via independent raw two-sided run tests; 73,528 canonical products matched concatenation. Also checked 60,000 seeded raw joins and 60,000 associativity comparisons. Standard automata comparator, no novelty or speed claim.

Executable JavaScript, no dependencies:

[Replay program](replay.js) · [Recorded output](result.json)
