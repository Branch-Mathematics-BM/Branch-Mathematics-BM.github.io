# Passport receiver: minimum receipt for anonymous continuation of linked detections

Nominal run 2026-12-19 00:30 UTC. Synthetic finite model, frozen V1 unchanged.

## Why
The last run used all matched prefix counts to bound threshold detection after later anonymous visits. Determine exactly what the sender must retain if the only future task is to answer that threshold query under a fixed horizon. Sender has n linked individual counts a_i; receiver may get totals from at most r later visits and must return the full set of possible numbers of individuals with at least k detections, considering all later binary allocations with those totals. Closed cohort and unrestricted participation; k>=1, r>=0. For the minimum-alphabet result, initial counts 0 through k must all be possible; k unconstrained linked visits suffice. n,k,r are fixed known side information.

## Result
Let w=min(k,r+1). Keep the w tail counts N_j=#{i:a_i>=k-j}, for j=0,...,w-1. They determine the histogram of all relevant clipped deficits: already qualified, exactly one more needed, and so on through the reachable deficits, plus a never-reachable class (unless that class is empty under particular inputs). The other identities and counts are immaterial: a permutation of individuals with the same clipped deficits gives a bijection of all later matrices, and counts farther than r below k never qualify. Therefore the receipt preserves the entire set for every legal continuation.

Conversely, supply j all-cohort visits as later input (or pad with zero-count visits). They force every individual to gain j and hence return singleton {N_j}. Every pair of different receipts is separated by at least one of these legal probes. Thus the receipt partitions prefixes exactly by future answers and no zero-error encoding can use fewer symbols. Equivalently each receipt specifies a histogram on w+1 categories including below its lowest retained threshold. Every histogram is realizable by using prefix counts from 0 to k, so the minimum alphabet is binomial(n+w,w). A fixed-width tag can encode the rank of this histogram in ceil(log2(binomial(n+w,w))) bits. For n=20, k=5, r=2 the number is 1,771 (11 bits), compared to 100 raw bits for the 20-by-5 matched prefix. This is a task-specific information count, not a measured storage or speed advantage over a conventional histogram; it does not preserve identities, chronology, other k values, or longer horizons.

## Independent verification
Program enumerates each binary continuation up to the configured horizon by using exactly r columns (shorter queries are padded with zero-count columns) and builds complete exact answer tables indexed by observed margins. It verifies that the tail-count partition matches table equality in both directions and checks the predicted class count. 5,080 initial vectors and 4,408,722 continuation matrices across 64 parameter combinations; full replay agreed. Input alphabet 0 through k covers all clipped base states; larger initial counts are already qualified. Histogram and observational equivalence are standard comparison ideas; no novelty or empirical claim.

## Program

Standalone [program](replay.js) and [raw output](result.json).
