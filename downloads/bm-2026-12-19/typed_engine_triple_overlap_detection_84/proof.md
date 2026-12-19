# Typed engine: higher-order overlap in pooled singleton-detection summaries

Nominal run: 2026-12-19 03:30 UTC. Synthetic cohort; frozen V1 unchanged.

## Why
After an actual intersection receipt repaired the merge of two overlapping groups, test whether all pairwise intersections suffice for a system of three. Each later visit has at most one detection; the shared budget is at most r. Each individual has one consistent deficit to the common threshold. No identification, permissions, or field assumptions.

## Counterexample
Three groups each have two people; each pair shares one person, and everyone has deficit one. Model A has three distinct pair-only people. Model B has one person shared by all three, plus one private person per group. All three individual group receipts and all three pair receipts agree. With four detections, the maximum newly qualifying tally is three versus four. Thus even exact pairwise receipts cannot reconstruct the pooled answer.

## Exact repair with all intersection receipts
For each nonempty index subset J, receive the usual summary of its actual intersection: nonempty flag, q already qualified, sorted longest affordable prefix of positive deficits, and C clipped at r when q=0. Take union nonemptiness as OR of singleton flags and q by ordinary inclusion–exclusion. If q=0 and a singleton has saturated C, the union also does. Otherwise all capacities are exact (each intersection is a subset of a singleton), so apply inclusion–exclusion and clip afterward. If q>0 omit C.

For the upper prefix, scan positive cost d in ascending order. Let m be the floor of the global remaining budget divided by d. Stop at m=0. If a singleton has m or more listed copies at d, take m, exhausting the ability to afford further items. Otherwise all counts at cost d are exact for this step: each intersection spent no more than the global union on smaller costs, so a truncated bucket with at least m true copies would still list at least m, and then a containing singleton would also list at least m. Inclusion–exclusion of the exact multiplicities gives how many copies the union has; append at most m. This constructs the exact one-pass union summary. The argument works for any finite number of groups when all nonempty-subset receipts are known; exponential enumeration is an access/cost limitation, not an efficiency claim.

## Checks and baseline
Direct one-pass summaries of explicit membership cells used as independent comparison. For three sets, each of seven distinct membership patterns had no occupant or a single occupant with deficit 0 through 3. Compared 468,750 combinations across six horizons and 78,125 populations. Exact agreement in every case. Standard inclusion–exclusion is the ordinary baseline. No empirical, novelty, or runtime advantage claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
