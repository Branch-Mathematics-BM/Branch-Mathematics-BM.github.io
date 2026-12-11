# Joint BM black-hole run: observations plus physics

This is one executable evidence graph, not an update to V1. A single run reads the pinned observational inputs, applies their measurement branches, joins compatible outputs with explicit physics assumptions and returns one response with provenance. It is not a combined fit across different objects, a test of all GR, or a new astrophysical discovery. A new theory can enter as a model function with a declared domain and outputs. Text about a theory is not yet an executable likelihood.

## What was joined

| Input | Physics or measurement rule | Joint response |
|---|---|---|
| GW150914 and GW170814 H1/L1 strain | For a common far-field plane wave propagating at (c), the absolute detector arrival difference cannot exceed their straight-line separation divided by (c). The geometry gives 10.01285 ms. Scan admissible and inadmissible lags to about ±20 ms so the bound is not a prefilter. | All 9 on-event window/band maxima are inside. GW150914: 7.385 ms. GW170814: 7.813–8.057 ms. Of 132 nearby control selections on GW170814, 63 also meet the timing bound. This rejects some candidates but does not identify an event. |
| M87* calibrated visibilities, 8 files | Compare fitted emission-ring sizes with the stellar- and gas-dynamics angular gravitational radii in EHT Paper VI Table 7 using EHT's GRMHD-calibrated emission-size factor. EHT's calibration belongs to its estimators, so applying it to our thin ring is a scale check only. | All 16 fits (42.25–45.75 µas) fall inside the quoted stellar-dynamics size envelope (35.10–48.53 µas), and none inside the quoted gas-dynamics envelope (20.22–29.10 µas). The result stays the same after widening the scaling-factor endpoints by 10%. Not a probabilistic exclusion of gas models. |
| M87* measured visibilities at the AA–AZ–LM triangle | Compute an oriented closure phase at the stated timestamp rather than asking the amplitude fit to supply phase. | +49.5355°, or −49.5355° after a labeled synthetic conjugation with identical amplitudes. Removing phase leaves the orientation question unanswered. |

The GR calibration is optional by design: remove it, and the ring fit remains but the dynamics comparison becomes insufficient. Injecting a 4.5 ms offset into the largest observed GW170814 lag at the handoff makes that synthetic candidate fail the timing gate. This perturbation changes the handoff input, not the LIGO data. The program preserves these distinctions rather than reporting a single "GR passes" Boolean.

Primary references: [LAL detector-coordinate tables](https://lscsoft.docs.ligo.org/lalsuite/7.26/lal/group___detector_constants.html), [GW150914 Figure 1 release](https://dcc.ligo.org/LIGO-G1600204-v6/public), [GW170814 CLN release](https://dcc.ligo.org/LIGO-P1700341/public), [M87* data release 2019-D01-01](https://github.com/eventhorizontelescope/2019-D01-01), [EHT Paper I calibration](https://doi.org/10.3847/2041-8213/ab0ec7) and [EHT Paper VI Table 7](https://doi.org/10.3847/2041-8213/ab1141).

## Reproduce

Put public inputs next to the corresponding scripts under bm_gw150914, bm_gw170814 and bm_eht_m87. File names and hashes are pinned by those scripts. For GW150914 use the official Figure 1 ZIP's two unshifted observed files. For GW170814 use the 4 kHz 32 second CLN gzip text files. For M87* use EHTC_FirstM87Results_Apr2019_csv.tgz. Read BM_Black_Hole_Comparison.md for the input list and individual processing. From the unpacked package root run:

    OPENBLAS_NUM_THREADS=1 python3 bm_black_hole_joint/run_black_hole_joint.py .

Python with NumPy and SciPy is required. The case ships its computed JSON, not the instrument data. No pooling of a merger's mass with M87*, no independent evidence for GR from a GR-based calibration, and no guarantee that all possible inputs or theories are represented.
