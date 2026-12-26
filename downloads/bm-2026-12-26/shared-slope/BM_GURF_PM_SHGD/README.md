# GURF, BM, Passport Mathematics and SHGD

This archive accompanies the 26 December 2026 research note for Michael Steadman. It contains the numerical examples and verification for the six pairs, four triples and one four-way derivation. The mathematical proofs are in the note. The interactive explorer runs offline and has the central table embedded. The study makes no claim of priority.

## Reproduce

Run the following commands in this extracted directory. Python 3.12 was used. The first three programs use only its standard library. The final cross-check uses NumPy 2.3.5 and SciPy 1.17.0. All input tables are included. There are no network calls in these programs.

```sh
python3 model.py
python3 applications.py
python3 precision.py
python3 verify.py
```

For an environment without the two scientific packages, the first three commands reproduce the analytic fits. To install the optional verification dependencies in a Python environment, use `python3 -m pip install -r requirements.txt`. Each script locates its data relative to its own file. Reruns replace the derived CSVs. The archived checksums describe the shipped versions. CSV line endings and last-place floating-point values may vary by platform.

## Interpreting the rows

- One row means one input band with a group label and a pair of coordinates. It can summarize many telescope measurements. Pair comparisons count each source row once. The free intercept belongs to a group. The slope belongs to every group.
- A prediction is one specific latent model response. No extra noise term is added to a future instrument reading. Changing the target, source law, error policy or measurement basis can change the supporting rows. Finite width is required for a finite precision certificate.
- In the scalar implementation, abscissa uncertainty requires a nonnegative slope. The theory for arbitrary shared vectors in the report uses fixed coordinates. The power laws are possible test models. They do not follow as physical laws from the names of the four frameworks.
- For four observations, C and D are two distinct groups. For six observations, A and B constrain slopes and T identifies the target level. On the six-row example the unrestricted slope can be negative. Adding a sign restriction changes the deletion test.
- In the mass example, a common slope across all four halo estimation methods is an assumption. There is one additive log offset per method. The quoted errors are converted into independent rectangular sets by multiplying both halfwidths by k. The scale is a model choice. The widths are not simultaneous confidence regions. A row can take any point in its rectangle. These are conditional feasibility calculations without a stochastic noise model.
- Log mass is base ten in solar units. Log radius and excess squared speed are base two with units of kpc and square km per square second before taking logs. They are separate experiments. In the source model the exponent measures mass scaling. In the radial test it measures variation with radius.
- Fitting independent amplitudes to rotation curves cannot test a causal transfer between a central source and its surroundings. The halo estimates in the mass study depend on the original authors' models. No statement about the material origin of the extra acceleration follows from either table.

## Inputs

1. `data/central.csv` contains all 55 numerical rows from A. Marasco and colleagues, 2021, [Table 1, p. 3](https://arxiv.org/pdf/2105.10508#page=3), columns 1, 3, 4 and 7. The fields x and dx are log black hole mass and quoted error, y and dy are log halo mass and quoted error. The code names the response z. Methods are RC for all rotation curves regardless of tracer, GCs for globular-cluster dynamics, Schw for Schwarzschild fits and X-ray for hot gas. The column heading and definition in the paper give the halo mass. The short note below the table mislabels column 4. Galaxy designations follow the table. In particular, NGC 307 and NGC 3079 are different rows. The new numerical tests in this archive were not performed by the paper's authors.
2. `data/sparc.csv` contains the first four fields of the earlier project's BM_SPARC_Holdout_Replay/test_predictions.csv. It supplies the 630 previously evaluated radii in 29 galaxies. The original SPARC archive and [Lelli et al. (2016)](https://arxiv.org/abs/1606.09251) supply the rotation curves and mass models. See also [McGaugh et al. (2016)](https://arxiv.org/abs/1609.05917). The project required quality 1 or 2, inclination at least 30 degrees, positive disk scale length, positive speed, radius and modeled squared baryonic speed, relative speed error between zero and ten percent, and at least three valid rows. Disk and bulge mass-to-light multipliers were 0.5 and 0.7 with signed squared component speeds. This is the existing final partition of the earlier study. It has already been seen. The radius choices and fits here are exploratory.
3. Accelerations in the second table are base-ten logs in SI units. Multiply their antilog difference by radius in kpc and 3.085677581491367 × 10^13 to obtain Y in (km/s)². For each galaxy the first radius is nearest to the specified fraction of the linear span from the smallest to largest retained radius. Ties after rounding absolute distance to seven decimals favor the smaller radius. The second is the largest retained radius. All three choices keep 29 distinct pairs with positive endpoints. This analysis uses two rows per galaxy at a time. It does not fit the other radii.
4. `data/paths.csv` contains the 4-cycle and 100-cycle modeled endpoint rows from the 23 December project growth-history study. The histories have the same intended final central mass and spin, to numerical tolerance. Only the ratio of modeled accumulated intake is used. The proportional response assumption is illustrative and the histories are not observations.

## Verification and files

- `model.py` eliminates group baselines analytically. The least extra vertical allowance comes from the largest obstruction among ordered pairs of bounds. Candidate comparisons are searched numerically and then the chosen critical constraint and full feasibility are checked with rational arithmetic for rational inputs. The radial study uses floating point logs.
- `applications.py` generates the central fits, minimum added vertical error, changes in the sampled radius, per-galaxy results and a leave-one-galaxy-out sensitivity test. The two “support” tables concern the stated subset alone. The original extreme constraints can have a smaller conflicting subset. The minimum repair has a separate four-row witness.
- `precision.py` checks the threshold root with a rational bracket, the 55 one-at-a-time removals, the equality of the six-row and full-table intervals, and two complete joint solutions. `precision_completions.csv` gives an allowed choice of both coordinates for each galaxy at each prediction endpoint. The factor 1.40 is illustrative and was chosen after seeing the calculations. Necessity for the exact interval is independent of that choice.
- `verify.py` independently solves the original linear constraints retaining each group intercept with SciPy HiGHS. It enumerates all 80 subsets of the two synthetic examples. It checks full systems and every single deletion for the sharp vector examples from d = 1 to 10, 400 seeded additional systems, six central fits, 56 mass prediction sets and three SPARC fits. All synthetic inputs are generated in the scripts.
- In `results/central_summary.csv`, reversed slope endpoints signify infeasibility. An infinite positive lower bound with a negative infinite upper bound marks a conflicting comparison with zero coordinate difference. In `results/all_subsets.csv`, missing target measurements may yield infinite prediction bounds. The four-reading subsets do not have a forecast task.
- `results/box_sensitivity.csv` contains both endpoints of the narrow numerical bracket. Use the rational fraction column to distinguish them. `results/precision_deletions.csv` lists all 55 deletions and the full fit. The catalog check depends on the printed precision of the estimates.

## Project sources

The September 10 mathematical edition defines representation, response, receiver and passport. The October 18 GURF proof continuation, December 12 Passport Discovery, December 17 adversarial and continuous passport notes, December 23 SHGD growth study and earlier shared-slope argument inform this extension. Standard mathematical and physical background includes [Amenta on Helly's theorem](https://www.cs.ucdavis.edu/~amenta/pubs/helly.pdf) and [Bovy on spherical mass and circular speed](https://galaxiesbook.org/chapters/I-01.-Gravitation_3-Circular-velocity-and-dynamical-time.html).

