# Run 343: NOAA replay of future slope-restricted calibration receipts

Nominal time: 2026-12-24 13:30 UTC (8:30 a.m. ET). Lane: applied execution and external comparison.

## Why
Run 342 establishes a fixed-collection receipt that preserves feasibility and a linear maximum even after arbitrary future restrictions along a declared coordinate. This run tests whether the distinction between a fixed-direction receipt and a future-strip receiver appears in pinned observed records instead of just synthetic geometry. This is a retrospective mathematical replay, not a validation of the observed system's law.

## Frozen protocol and input
Before fetching source bytes for this run, the contract fixed the same previously studied NOAA USCRN hourly02 2024 panel (field 30, 10 cm soil moisture): [NOAA data directory](https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/). The program independently checks all three source SHA256 hashes. Complete UTC days require unique observed valid readings at all 24 hours. Only eight readings at hours 0,3,6,9,12,15,18,21 enter the hypothetical receiver. Convert fractional VWC to exact integer thousandths. Excluded 47 station-days; 1,051 complete days (327 FL, 364 GA, 360 SC), 25,224 eligible hourly values, 8,408 selected readings. Same archival panel as earlier runs, not an independent holdout.

Hypothetical affine constraints: |v_t-(a+t b)|<=epsilon, with a in [0,1000], b in [-4,4], epsilon in {1,3,10}. Withdrawal budget d in {0,1}; remove no original reading or any one selected reading for d=1, not actual outages. Future slope restrictions [-4,4], [-4,-1], [-1,1], [1,4], [0,0]. Return infeasible or exact largest a. The grid, ranges and tolerances are declared mathematical instruments, not estimated field calibration uncertainty, actual trends, or forecasts.

## Exact algorithm
Each reading gives lower and upper intercept lines v-epsilon-t b and v+epsilon-t b. The permanent intercept bounds supply two more constant lines. Feasible b must satisfy every lower line <= every upper line. For pair (l_i,t_i),(u_j,t_j), this is (t_j-t_i)b<=u_j-l_i. Zero coefficient can give an immediate conflict, otherwise obtain exact rational lower or upper slope bounds, intersected with the permanent slope interval. A pair carries the union of its original reading IDs. A surviving extremal pair for each endpoint (or zero-coefficient conflict) suffices for exact projection after a particular deletion. Enumerate the small set of allowed masks and retain the union of these projection witnesses. This is an ordinary exhaustive small-budget construction, not a claim of minimum retention.

The upper profile is the pointwise minimum of upper lines. Use the upper-line arrangement endpoints/interior midpoints, retaining the d+1 smallest distinct reading IDs at every probe, stopping earlier if the permanent upper line occurs. This is sufficient by the Run 342 rank-survival argument, including arbitrary future slope strips. All sampled hours are nonnegative, so the upper profile is nonincreasing in b. On the intersection of the projected slope interval with the future restriction, the maximum intercept is the upper profile at that intersection's smallest slope. No numerical optimizer is needed for this declared contract.

Compare full pair scan versus the union of retained original IDs, and versus a smaller baseline preserving projection witnesses plus one intercept-maximizing line for each allowed mask before any new slope restriction. The baseline is exact for the old fixed query, not generally for new strips. Run 342 explains why. The direct independent vertex calculation for first three complete days at each station does not use either line-profile receipt or projection elimination. It tests all tolerances, masks and future strips for those days.

## Results
31,530 day-tolerance-budget-withdrawal cases, 157,650 future-strip queries. Full and profile-receipt answers agreed exactly throughout; 68,919 feasible and 88,731 infeasible. All 1,350 independent direct LP-vertex checks agreed. The fixed-direction baseline had no false feasibility flags (projection is shared) but overestimated 509 feasible maxima, by up to 4 integer VWC thousandths. At epsilon=1 no baseline misses were observed; epsilon=3 gave 18/62 and epsilon=10 gave 68/361 (budgets 0/1 respectively). The baseline may retain fewer reading IDs, but it implements a weaker contract.

Across each epsilon, 8,408 original-reading instances were considered, retained profile counts at d=0/1: epsilon 1: 4,303/6,852; epsilon 3: 3,808/6,217; epsilon 10: 3,055/5,183. These are synthetic withdrawal and deduplicated receiver counts, not measured end-to-end memory or acquisition savings. The program's field named profile_receipt includes both the projection and profile witnesses.

Concrete observed input: FL Everglades City, 2024-02-06, selected values [164,159,156,153,151,148,145,143]. With hypothetical epsilon 10 and no withdrawal, compatible slope interval [-41/21,-1/21]. Future slope restriction [-1,1] changes the sharp largest a to 172, but the fixed-direction baseline gives 174. It retained indices 0 and 7 (mask 129) versus the profile receiver's mask 203. No model fit or observed physical discrepancy is claimed.

## Reproducibility and scope
Exact rational arithmetic in Python. Source fixture names and hashes are in the program and output. Run compact with python3 replay.py SOURCE_DIRECTORY, and full per-day/day-contract/mask ledger with python3 replay.py SOURCE_DIRECTORY --full. Full ledger is 4,704,558 bytes, SHA256 89ee77a7a0fb792e171f1a909890b44214b817a3fd1ca293faef985e1c9e3b1e. Compact result is 9,835 bytes including terminal newline, SHA256 1bec98b926e4e67e210d4f1fd75cc0a09ef7605ae146a9d1d73f8619827adda9. Full ledger rebuilt in a separate command; its hash matched the independently generated compact summary's full hash and the embedded summary matched exactly. Full raw archives are pinned public NOAA data. Ordinary baseline: elimination of linear inequalities, exact vertex enumeration, and Run 342 lower envelope construction. No speed benchmark or claim of a new mathematical method. No physical-law validation, real outage recovery or forecast. Frozen V1 unchanged.

## Replay program


## Result
