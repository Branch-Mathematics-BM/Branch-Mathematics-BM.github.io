# Exact limiting rates can require an unbounded Seed

**Scope.** A finite directed graph describes legal scheduler steps, with a designated initial vertex. Edges have rational vector-valued slot rewards. A schedule is one infinite walk; a rate is the limit of its prefix-average rewards. For the finite-Seed claim the controller is deterministic and autonomous: no external clock, randomness, or input supplies a schedule phase. If the native state is supplied externally, the period bound applies to the product of native and controller state, not to controller memory alone. This result adds to BM research without changing V1.

Hard service deadlines can be included in the graph by recording time since each service and refusing steps that miss a deadline. The initial vertex then records a legal initial history.

## Two different receiver contracts

**Any exact infinite schedule.** A rate vector is achievable exactly if some reachable strongly connected component admits a nonnegative normalized circulation with the prescribed average reward. A circulation assigns each edge a frequency, conserves frequency at each vertex, and sums to one.
- Necessity: an infinite walk eventually stays in one strongly connected component. Take a convergent subsequence of empirical edge frequencies. The endpoint discrepancy divided by the prefix length vanishes, so the limiting frequencies form a circulation. Their reward is the requested rate.
- Sufficiency: decompose the circulation into directed cycle distributions, with time weights lambda_i summing to one and cycle lengths ell_i. In round k, travel within the component between the cycles and repeat cycle i floor(k*lambda_i/ell_i) times. Each round has bounded travel and rounding costs. Through round K the elapsed length is K(K+1)/2 + O(K), and the reward differs from the prescribed rate times elapsed length by O(K). Each partial round contributes O(K), so the full sequence of prefix averages converges, not just the round endpoints. Cycle weights need not be rational.

**Exact finite autonomous Seed.** A rate is achievable by an eventually periodic legal schedule if and only if it has a rational normalized circulation with weakly connected positive support reachable from the initial vertex. An eventual period supplies such a circulation. Conversely, scale the circulation to balanced nonnegative integer edge counts and traverse the resulting directed Euler tour after reaching its support. Reachable support is enough; the path to it can be an initial transient. The minimum recurrent period is the minimum sum of integer counts among those connected-support witnesses with the prescribed average reward. This is a recurrent phase count; entering from a designated starting state may require additional transient phases. A rational circulation without connected support is not enough for this Passport.

## Two jobs with deadlines: a rational rate that cannot repeat

Mode A serves X,Y,X over three slots, mode B serves Y,X,Y. Switching is allowed only between complete mode rounds and costs one idle slot. There is a portal for each mode, with the two length-three loops and one idle transition in either direction. Start at portal A. We only use schedules that perform at least one complete round between switches.

Goal: both X and Y have limiting rate 1/2 and each must be served at least once in every three consecutive slots. This is possible: for k=1,2,3,... run k copies of A, switch, run k copies of B, and switch. The gap between services of each job is at most three, including across switches. Each completed paired block serves each job 3k times in 6k+2 slots. The two transitions per block have zero limiting density, and the full prefix averages converge to 1/2.

No eventually periodic walk can meet both exact rates. The two jobs already sum to one, so any idle transition in the tail period fails that total. A period without switches stays in one mode, with rates 2/3 and 1/3. This rules out even periodic walks that switch twice consecutively.

## Exact number of phases at positive tolerance

Allow absolute error at most epsilon in each job's limiting rate, retaining the three-slot deadline, for 0<epsilon<1/6. The minimum deterministic autonomous state count from portal A is

    6 * ceil((1/epsilon - 2)/6) + 2.

For a period with a A-rounds, b B-rounds and s idle switches (even, at least two), length P=3(a+b)+s. Its worst rate error is (s+|a-b|)/(2P). A period meeting this tolerance must visit both modes with positive round counts; if one job mostly loses in a single mode, adding idle cannot raise that job above 1/3. For fixed a,b the expression increases with s, so only s=2 can improve a length minimum. It is realized by one block in each mode and legal across the period boundary. For N=a+b, the least imbalance is 0 when N is even and 1 when odd. Every odd N>=3 is dominated by the preceding even N-1: the preceding length is shorter and 1/(3N-1)<=3/[2(3N+2)]. Thus the shortest admissible period is 6k+2, with k rounds in each mode and error exactly 1/(6k+2). It starts and ends at portal A, so the period uses exactly the required number of autonomous phase states and no transient.

At tolerance 0.01, for example, the minimum is 104 states. At zero tolerance no finite count works. The deadline itself does not force unbounded state; it is compatible with the finite approximations and with each single-mode schedule.

## Place in BM and antecedents

The Branch rules specify which mode steps and switches are lawful. The Tree records which next actions can be continued without missing deadlines. A Passport that only requires limiting rates can accept the growing schedule; a Passport that additionally requires a finite autonomous Seed needs a repeatable cycle. Circulation is a rate certificate, not automatically a finite Seed.

The cycle and occupation-measure methods and the finite-versus-infinite-memory distinction have established antecedents in [Chatterjee et al., Generalized Mean-Payoff and Energy Games (2010)](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.FSTTCS.2010.505). The explicit deadline-preserving witness and phase formula are for this receiver contract; no literature priority is claimed.
