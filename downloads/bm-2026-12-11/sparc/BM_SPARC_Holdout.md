# Can BM predict galaxy gravity better?

**Not on this test.** The tested Branch Mathematics (BM) residual rule slightly helped a train-refitted empirical radial acceleration relation (RAR), but not reliably. It did not beat the published RAR formula on point estimate or ordinary ridge regression with comparable inputs. A conventional lookup with identical gates reproduced the BM predictions bit for bit. That rules out a distinct numerical gain from this BM representation in this experiment, not every future BM formulation.

## What was tested

The [SPARC authors' release](https://astroweb.case.edu/SPARC/) contains 175 nearby disk-galaxy rotation curves; see [Lelli et al., SPARC I](https://arxiv.org/abs/1606.09251). We parsed 3,391 published radius rows. The stated quality, inclination, relative velocity-error and minimum-count cuts retained 141 galaxies and 2,688 rows. The fixed name-hash split used 84 galaxies to train, 28 to validate, and 29 other galaxies (630 measured radii) for final scoring. Galaxies were kept intact. No observed rotation or fitted halo parameter from a test galaxy entered its predicted acceleration; published baryonic mass models did.

We tested the [published RAR](https://doi.org/10.1103/PhysRevLett.117.201101), which relates acceleration predicted from stars and gas to that inferred from rotation. We used its published a₀ and independently refitted a₀ on training data. The BM candidate adds a signed residual prediction to the train-refitted RAR only if the correction's route clears predeclared validation requirements. The route uses baryonic acceleration, radius relative to the galaxy's disk scale length, and gas contribution; it falls back to RAR when evidence is weak. Three of 18 routes passed; they changed 195 test predictions across 22 galaxies. Ordinary ridge regressed on the same underlying inputs with continuous terms. The exact-equivalent flat table used the same accepted corrections as BM.

**Scoring:** mean of the per-galaxy mean absolute log₁₀ acceleration errors, in dex. Lower is better. This weights a galaxy with few measurements the same as one with many.

| Predictor | Held-out error (dex) |
|---|---:|
| Published RAR | 0.10230 |
| Ordinary ridge residual model | 0.10488 |
| BM residual rules | 0.10560 |
| RAR refitted on training split | 0.10655 |
| Same residual table without the validation gate | 0.10658 |

The BM route improved on the train-refitted RAR by 0.00095 dex, about 0.9% of its mean log error. The 95% paired galaxy-bootstrap interval for BM minus refitted RAR was −0.00310 to +0.00131 dex, spanning no improvement. Compared with the published formula, BM was worse on 18 of 29 galaxies, and the interval for the mean difference (−0.00483 to +0.01090 dex) also spans zero. Intervals resample whole galaxies with fixed fitted models and do not account for refitting variance or survey-level systematics.

## What did not follow

This is a true within-experiment holdout for the challenger and the train-refitted baseline, not an independent challenge to the published RAR, which was originally developed using SPARC. SPARC mass-model and distance/inclination assumptions were taken as supplied. The rotation-derived target does not identify the source of the acceleration. Nothing tested here decides between dark matter and modified gravity or falsifies any of them. It shows that this particular residual recipe is not worth treating as a new law. A stronger test freezes an improved candidate before applying it to a second survey with independent rotation measurements and compatible mass models. Do not retune to this test set and present it as unseen.

## Reproduce

Download the two original files from the [SPARC data release](https://astroweb.case.edu/SPARC/): `Rotmod_LTG.zip` and `SPARC_Lelli2016c.mrt`. Place them next to `run_sparc.py` and `TEST_CONTRACT.md`. Run `OPENBLAS_NUM_THREADS=1 python run_sparc.py > rerun.json` with NumPy and SciPy installed. Compare the resulting JSON with `results.json`. The results contain the original input hashes, the split, gate decisions and paired contrasts. The run writes `test_predictions.csv` with every prediction.
