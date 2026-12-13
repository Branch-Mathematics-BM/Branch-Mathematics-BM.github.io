# The smallest experiment that settles the receiving decision

Additive research. Frozen BM V1 is unchanged. The experiment below
assumes a finite, explicitly declared candidate menu and a fixed list of
permitted, repeatable noiseless probes. Each candidate predicts an
outcome for each probe. The target can be a yes/no representation
decision, a minimum continuing state count, or full law identification.
The model's candidate set is a premise, never a conclusion of the test.

## Exact worst-case cost

Let S be the candidates still consistent with previous answers. If all
of S agree on the requested verdict, stop. Otherwise a permitted probe
q of positive cost c(q) partitions S into nonempty outcome sets S(q,o).
The minimum worst-case remaining cost satisfies

    V(S) = min over splitting q [c(q) + max over feasible o V(S(q,o))].

The value is zero for a common verdict and infinite if every first
probe fails to lead to successful subproblems. A nonsplitting probe
cannot help: it costs something and does not change candidates or
future permissions. Necessity follows by fixing the first probe of any
strategy and considering its most expensive feasible branch.
Sufficiency follows by choosing an optimal probe and solving each
strictly smaller subset. This defines an exact decision tree; it may
have exponential cost to construct. The replay tests positive integer
costs, and the proof also applies to exact positive rational costs.

An infinite cost is equivalent to two candidates giving different
required verdicts but the same complete permitted-probe signature.
Such a pair defeats any strategy. Conversely, if no such pair exists,
asking all permitted probes identifies a signature with a common
verdict. This certificate separates genuine experimental impossibility
within the contract from a search or computation timeout. If a real
outcome is absent on a chosen branch, the menu or observation premise
failed; it is not a reason to guess a verdict.

This is a worst-case application of standard decision-tree class
identification. Compare [Golovin, Krause and Ray](https://arxiv.org/abs/1010.3091)
for cost-sensitive equivalence-class determination with a Bayesian
objective, and [Hyafil and Rivest](https://doi.org/10.1016/0020-0190(76)90095-8)
for classical optimal identification trees. Their objectives are not
the same as this worst-case receiver test.

## Worked example: success inside the menu can hide a wrong answer

Index inputs (00,01,10,11) as bit positions 0,1,2,3. A Boolean truth
table is encoded by its four-bit mask. Affine functions have even parity.
On the declared menu [0,2,3,5,8]:

- Probe input 01 first.
- If it returns 0, probe 11. Outcome 0 leaves masks 0 and 5 (both
  affine), while outcome 1 leaves mask 8 (nonaffine).
- If it returns 1, probe 00. Outcome 0 leaves mask 2 (nonaffine), while
  outcome 1 leaves mask 3 (affine).

Two probes is optimal adaptively; every fixed selection needs at least
three, and identifying the entire law needs three adaptive probes.
All four inputs are necessary to decide affinity over all 16 Boolean
functions because an untested output can flip parity. If only query
01 is permitted even the five-law menu is unsolvable; masks 0 and 8
agree at 01 but require opposite verdicts.

The adaptive five-law policy mislabeled **eight of the eleven omitted
functions** when tested unchanged on all of them. For example, mask 1
is nonaffine, but it gives 0 at 01 and 11 and is reported as affine.
This is a designed adversarial replay, not third-party blind evidence.
It demonstrates why agreement with a candidate's predictions cannot
prove the menu was complete. A surprising response exposes some
misses; a familiar response can hide others.

The receiver question can also be stricter than the algebra question.
For updates (x,y) -> (f(x,y),y) and observation x, masks 0,2,3,5,8
have exact continuing widths 2,4,2,4,3 respectively. Two laws classified
as affine can still require different widths; the receiver verdict
must be calculated, not assumed from the architecture label. If the
physical law is experimentally unknown, this test does not by itself
certify a native model, an encoder, or a real-world deployment.

## Replay and limits

Run python3 verify_active_law.py using the standard library. It
compares all 65,535 nonempty menus over two-input Boolean laws against
independent exhaustive budget feasibility and fixed probe subsets.
Another 500 seeded tests exercise unequal costs, missing probes, and
three possible outcomes. A separate explicit partition calculation
checks the continuing width. Test cases are not statements about
frequencies in real-world laws. No noisy observations, candidate
discovery, outcome-dependent permission changes, empirical performance,
or claim of a novel decision-tree algorithm is included.
