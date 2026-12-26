# Run 414: SPARC one-anchor rotation comparison and conventional baselines

## Why
A parallel December 24 exploration tested whether an extra inward acceleration K/r predicts the outer rotation speed of a galaxy once K is calibrated at one inner radius. Before making a physical inference, independently reproduce the reported comparisons and give the extra term the same calibration information as several other simple shapes. This is a reconciliation of existing BM research, not a new independent survey or a new discovery claim.

## Data and provenance
Primary SPARC release https://astroweb.case.edu/SPARC/ and Lelli, McGaugh & Schombert (2016), https://arxiv.org/abs/1606.09251 (DOI 10.3847/0004-6256/152/6/157). The archived December 11 contract and preprocessing are public: https://branch-mathematics-bm.github.io/downloads/bm-2026-12-11/sparc/TEST_CONTRACT.md and https://branch-mathematics-bm.github.io/downloads/bm-2026-12-11/sparc/run_sparc.py . Prior split retained 141 galaxies after inclination >=30°, quality 1–2, positive accelerations, relative speed errors <=10%, minimum three radii; stellar mass-to-light disk 0.5 and bulge 0.7, signed gas contribution. The SHA256-name split selected 29 evaluation galaxies with 630 rows. This reanalysis reuses that evaluation subset and gives the calibrated methods one observed speed from each target galaxy, unlike the prior December 11 no-target-speed comparison.

Fresh independent execution of the original public Python program using the archived primary source files reproduced the entire old results.json and test_predictions.csv byte-for-byte. Source hashes:
- Rotmod_LTG.zip: 0a80cc90714828cc28b7dd57923576714d209f2490328c087c4a4ad607faf588.
- SPARC_Lelli2016c.mrt: 5aa0501f6b0d881fa579030e315e7b5b6ef561a5bd3a07472f9929c7e5728243.
- run_sparc.py: 69e8623886d2d284db032d840caab4db016b7070108be3be586d8f46a01331f7.
- test_predictions.csv: a59e4821a0a8131cb9e85c71c4b3ee81defaf8ebe93c4ca2fce8b3b7310633df.
- rerun results.json: 48de84dbda6df6f60b963b2188fdcff178a5e9c5b6bcaaf05058ed9c852af6a3.
The replay embeds all 630 exact round-trippable binary64 radius/log baryonic acceleration/log observed acceleration triples. Its data-only compact JSON matches archived extract SHA256 860a244de8dc431a04b3e84df5c3eb21870b58f6f4e7dce27e6c9977e5bb5842 (no final newline). Published RAR recomputation matches archived log prediction to 1.78e-15. Original observations and modeling assumptions can be reconstructed through the cited release rather than by claiming the derived panel is raw telescope data.

## Frozen retrospective scoring contract
Prior aggregate findings were already known. Before reading individual rows in this pass, froze 40/50/60% radial anchor selection and nine comparison shapes. For each galaxy choose nearest retained non-endpoint radius to the stated fraction of its min–max range; ties to lower radius. Use B(r)=r*10^log10_gbar, O(r)=r*10^log10_gobs in common squared-speed units; let r0 be chosen radius and K=max(0,O(r0)−B(r0)). Predictions in squared-speed units:
1. Baryonic B, no local anchor.
2. Extra 1/r acceleration B+K.
3. Flat speed O(r0).
4. Added point mass B+K/(r/r0).
5. Constant added acceleration B+K(r/r0).
6. Uniform spherical extra density B+K(r/r0)^2.
7. Scaled baryonic B*O(r0)/B(r0).
8. Published empirical RAR B/[1−exp(−sqrt(gbar/(1.2e−10 m/s²)))], no local anchor. Source https://doi.org/10.1103/PhysRevLett.117.201101 ; developed on SPARC, not independent.
9. Pure Kepler O(r0)/(r/r0).
The seven locally calibrated shapes receive the same single observed speed. No fitted parameters use later observed velocities; no shape is selected after the outer errors. Mass model and retained data use observed quantities in sample construction as before. Note that these are simple shape baselines, not optimized fitted halo models.

## Observational replay results
Endpoint median absolute percentage speed errors:
| Anchor | Baryonic | Extra 1/r | Flat | Extra point mass | Extra constant acceleration | Extra uniform density | Scaled baryonic | Published RAR | Kepler |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|40%|49.19|10.07|5.22|27.11|15.23|66.45|20.47|7.19|34.10|
|50%|49.19|7.07|3.72|22.95|14.83|44.58|14.87|7.19|25.29|
|60%|49.19|5.52|3.22|16.68|10.34|29.04|13.30|7.19|20.04|

The original three headline numbers (49.2%, 7.1%, 3.7% at midpoint) reproduce, as does the 25/29 extra-1/r underprediction count. All anchors had positive K. Flat speed has lower median *and mean* endpoint error at each choice; at midpoint it wins against the extra-1/r shape in 13 galaxies while extra-1/r wins in 16; larger misses account for the median/mean ordering. At all strictly later radii, equal-galaxy median of each galaxy's mean absolute speed error is 5.78/4.20/3.81% for extra 1/r versus 4.51/3.19/2.53% for flat. The extra term improves substantially on the fixed baryonic model but does not beat the simplest calibrated flat predictor by these aggregate metrics. Published RAR without local calibration gives 7.19% endpoint median, competitive at this scope. All three anchor tests reuse the same galaxies, so the 741 later-radius cases are overlapping, not independent samples. No uncertainty or generalization claim is made. All 6,669 later predictions, endpoint errors, signed undercounts, per-galaxy wins/ties and equal-weight aggregation are reproducible; with --full the ledger includes every predicted speed and error. Independent Python comparison using original CSV and archived RAR compared all 162 summary fields exactly at seven decimals. Hosted JS and fresh Node produced identical compact output. Full Node ledger 194,478 bytes SHA256 09e50a9b113b539a69b30d217cb1b1055bc1c4499ff45b30a4de4f3a536ae67a.

## Mathematical interpretation and limits
In Newtonian circular motion an extra acceleration K/r is exactly equivalent over the sampled range to a spherical positive enclosed mass K r/G (density K/(4 pi G r²)). This is a kinematic identity, not an identification of matter or modified gravity, not a derivation of K from SHGD, and not proof that such a spherical model holds outside that range. A flat-speed interpolation by itself is likewise a benchmark, not a physical explanation. The original prior holdout tests did not establish a BM-specific numerical advantage; this same-sample retrospective response cannot change that. A fair subsequent test would require a frozen K prediction from independent physical inputs before any target velocity, a separately reserved galaxy survey, uncertainties, and competing physical models including lensing where applicable. No inference about the truth or falsity of dark matter or dimensional gravity is substantiated here.

## Independent archive cross-check program
Run this against the independently regenerated original test_predictions.csv; its JSON array equals the summaries field of the replay below.

```python
import csv,math,statistics as S,json
from collections import defaultdict
gs=defaultdict(list)
for a in csv.DictReader(open('test_predictions.csv')):
 gs[a['galaxy']].append([float(a[k]) for k in ['r_kpc','log10_gbar','log10_gobs','RAR_published']])
names=['baryonic','extra1overR','flat','extraPointMass','extraConstantAccel','extraUniformDensity','scaledBaryonic','publishedRAR','kepler']
out=[]
for p in (40,50,60):
 allv=[]
 for g,rows in gs.items():
  r=sorted(rows);target=(r[0][0]*(100-p)+r[-1][0]*p)/100
  a=min(range(len(r)-1),key=lambda i:(round(abs(r[i][0]-target),10),r[i][0]))
  r0,b0,o0,_=r[a];B0=r0*10**b0;O0=r0*10**o0;k=max(0,O0-B0)
  vals=[]
  for ri,bi,oi,rar in r[a+1:]:
   B=ri*10**bi;O=ri*10**oi;h=ri/r0
   ps=[B,B+k,O0,B+k/h,B+k*h,B+k*h*h,B*O0/B0,ri*10**rar,O0/h]
   vals.append([100*(math.sqrt(v/O)-1) for v in ps])
  allv.append((vals[-1],[S.mean(abs(v[i]) for v in vals) for i in range(len(names))],len(vals)))
 metrics={}
 for i,n in enumerate(names):
  e=[v[0][i] for v in allv];a=list(map(abs,e))
  d=[abs(v[0][i])-abs(v[0][1]) for v in allv]
  metrics[n]={'endpointMedianAPE':round(S.median(a),7),'endpointMeanAPE':round(S.mean(a),7),'undercount':sum(v<-1e-9 for v in e),'allLaterMedianGalaxyMAPE':round(S.median(v[1][i] for v in allv),7),'winsVsExtra':sum(v<-1e-9 for v in d),'tiesVsExtra':sum(abs(v)<=1e-9 for v in d)}
 out.append(dict(percent=p,galaxies=len(allv),laterRows=sum(v[2] for v in allv),metrics=metrics))
print(json.dumps(out,separators=(',',':')))
```
