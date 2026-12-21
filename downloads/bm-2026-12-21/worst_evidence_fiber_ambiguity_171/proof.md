# Average versus worst evidence-class ambiguity

December 20, 2026, 23:30 UTC. Exhaustive synthetic interval-design comparison; frozen V1 unchanged.

## Why
Run 170 minimized how many equally weighted synthetic words stayed ambiguous. Test whether such a design can leave one combination of visible readings and half totals much worse off than necessary.

## Contract and exact method
Use the same 12 slots, six masked slots, trusted exact half totals, and 21 effective interval types. A base evidence class is the set of words agreeing on those initially available measurements. For a design, label a word ambiguous when a conflicting word in its class survives all extra reports. Compare two lexicographic objectives: (a) minimize total ambiguous words, breaking ties by the worst class fraction; (b) minimize the worst class fraction, breaking ties by total ambiguous words. Each class fraction weights its possible words equally. Class sizes are 1, 3, or 9, so store the fraction exactly in ninths. The max is robust to any mixture of the 1,024 classes, provided the conditional distribution within each class is uniform; it is not robust to arbitrary reweighting within a class.

Use pair separation for exhaustive search over all distinct interval sets of budget zero through four. Independently regroup evidence by actual report vectors for both optimizers at each budget. For two reports and target three, the best average design leaves 434 words ambiguous and a worst class at 7/9. The best worst-class design leaves 473 words ambiguous but lowers that fraction to 6/9. For target four the corresponding tradeoff is 192 and 6/9 versus 242 and 4/9. For the joint target at budget two both objectives share an optimum (595 words, 6/9). The results distinguish two explicit loss functions, not different notions of correctness: every ambiguity represents an actual within-evidence disagreement.

No observational or probabilistic field calibration is claimed. Standard comparators: exhaustive fixed-set optimization and direct evidence grouping. Full results enumerate each budget and provide an attaining interval list for both objectives.
