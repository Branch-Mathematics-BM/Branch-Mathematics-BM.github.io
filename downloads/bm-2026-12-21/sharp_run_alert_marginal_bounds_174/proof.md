# Sharp sustained-alert probability bounds from marginals alone

December 21, 2026, 01:00 UTC. Finite sensor-law contract; frozen V1 unchanged.

## Why
The preceding runs used exact counts. If a stochastic engine supplies only a low-reading probability for each slot, determine what can be inferred about an alert without incorrectly assuming independence.

## Exact bounds
Let p_i be the marginal low probability, allow any coupling of the binary readings, and alert on k consecutive lows. The exact minimum is max(0, max over length-k windows of Σ p_i−(k−1)). The exact maximum is min(1, minimum over sets hitting every length-k window of Σ p_i on those positions). For k larger than the buffer, both are zero (no windows, empty hitting set). Any intermediate value is attainable by mixing couplings with the same marginals.

For the lower bound, each all-low window has at least its Fréchet intersection bound. Let a be the resulting maximum with zero. Set aside nominal mass 1−a for no-alert words. Needed low mass in each coordinate can be chosen as z_i=max(0,p_i−a), which lies in [0,1−a]. In a length-k window with all p_i>a, Σ z_i=Σ p_i−ka≤(k−1)(1−a); with at least one p_i≤a, at most k−1 terms are positive and each is at most 1−a. For 1−a>0, divide z by 1−a. This vector is the mean of legal no-alert words: take prefix sums, add one common uniform offset in [0,1), floor each prefix, and take consecutive differences. Every consecutive interval sum rounds to its floor or ceiling, so bits are binary and every window has at most k−1 lows. The residual mass a can be filled with any coupling with individual residual marginals (each residual lies in [0,a]); the lower bound ensures equality. The case a=1 is immediate.

For the upper bound, choose one successful window per alert outcome, for example the first. Its assigned mass at each window yields a fractional packing with constraints Σ masses through position i≤p_i and total≤1. Conversely pack any such masses into disjoint regions of a unit probability space and force that window low on its region. Each position's remaining low probability can be filled anywhere not already forced there; doing so cannot destroy an assigned alert. The packing optimum without the total cap is the fractional hitting optimum by linear-programming duality. A fractional hitting vector can be clipped to [0,1], then rounded using the same common prefix-floor construction: every length-k window still has at least one chosen bit, and expected hitting cost is unchanged. The optimum is therefore achieved by an ordinary hitting set. Adding the total cap gives the min with one by scaling a packing if needed.

The replay computes the hitting optimum as the path from a sentinel before the buffer to one after it, visiting selected positions weighted by p_i with every gap at most k. This is standard interval packing/hitting and probability coupling, not a new field detector.

## Verification
Enumerate equally weighted triples of binary words through six slots and compare exact extrema for every marginal grid point in thirds and every target through n+1. All 36,408 comparisons agreed. Six positions each with probability 1/3 of being low can have sustained-three alarm probability anywhere from zero to 2/3. Those are sharp under unrestricted dependence, not bounds under a specified richer joint law, and not a measured hazard.
