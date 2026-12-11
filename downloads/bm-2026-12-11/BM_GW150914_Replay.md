# GW150914: a Branch Mathematics handoff test

**Status:** Applied experiment, not a V1 result or a new black-hole finding. The control is ordinary Pearson correlation. The six-number summary is established algebra, not a performance advantage over a conventional block reduction.

## Data

Use only the original Hanford and Livingston observed strain files from the [LIGO Figure 1 release](https://dcc.ligo.org/LIGO-G1600204-v6/public), specifically the two unaligned files in the official [Fig1_Data.zip](https://dcc.ligo.org/public/0123/G1600204/006/Fig1_Data.zip). These are published filtered traces, not unfiltered strain or the separately released shifted/inverted Hanford trace. They contain 3,441 pairs at 16,384 Hz. LIGO's published arrival delay is 6.9 ms (plus 0.5, minus 0.4 ms), with Livingston first; see [GWOSC event](https://gwosc.org/events/GW150914/). This replay uses the already known event time and detector polarity, not a blind search, calibrated delay estimator, or significance calculation.

## Test

Use fixed Livingston windows and scan sample offsets ±163 for Hanford. The Response is the full Pearson correlation curve for each nominated window, plus the lag with minimum correlation. A Root for each block of already aligned inputs carries six integer sums: n, sum(H), sum(L), sum(H²), sum(L²), sum(HL). Add coordinatewise. Decode by (n sum(HL) – sum(H) sum(L)) / sqrt((n sum(H²) – sum(H)^2)(n sum(L²) – sum(L)^2)). For exact checks on finite inputs, round the released strain values (expressed in units of 10^-21) to increments of 10^-9 in those units. Compare against direct unchunked integer sums and separately against ordinary Pearson correlation on the released floating-point values.

For all 327 lags in all four windows, block lengths 127, 251, and 512 matched direct integer sums exactly, including reversing block order (3,924 block-layout checks). The maximum correlation discrepancy versus unrounded input was 1.37e-10. Ordinary floating-point Pearson gave identical best lag indices. Three windows covering the event gave 121 samples = 7.38525390625 ms (Hanford later), correlations −0.8554, −0.9136, −0.9103. The earlier comparison window gave 8.606 ms and −0.4102; a lag maximizer alone isn't a detector. The simple event-window result was about 0.49 ms higher than LIGO's central value; it does not reproduce LIGO's inference method or validate its uncertainty.

Both detectors' input samples were used. This tests what the downstream lag query needs *after* pairing and processing, not which instrument data can be skipped or whether a summary can replace raw strain for other research. A conventional block reducer can carry the same sums and match exactly. Keep instrument records and provenance. To look for a genuine advantage, define competing downstream queries (including a different window, re-filtering or independent detector splits), compare bytes and runtime against an optimized baseline on untouched events and quiet windows, and report separately when the handoff no longer suffices.

## Reproduce

Download the official ZIP and extract only the two observed files using the names in the results. Run python3 replay_gw150914.py /path/to/extracted/Fig1_Data. The replay asserts the source SHA-256 hashes. Source: LIGO Scientific Collaboration and Virgo Collaboration, GW150914 public Figure 1 release; credit and [data usage](https://gwosc.org/events/GW150914/).
