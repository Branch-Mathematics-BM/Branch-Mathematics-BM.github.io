# Run 485: Spherical-enclosure ambiguity and certified annulus force intervals

## Why
Before using an independent galaxy survey to test a frozen spherical weak-field candidate, determine whether the available source measurements actually identify its Newtonian input. Test the precise danger of treating integrated H I mass, an enclosed-mass proxy, or a disk surface-density estimate as if it were the force of a known spherical source. Preserve unused target rotation measurements for a genuine later validation.

## Exact geometric obstruction

Use Newtonian units G=1 and define positive radial acceleration g as inward. An ideal uniform circular ring of mass m and radius a in the same plane as an evaluation point of radius r>0 has potential
  Φ(r)=−m/(2π) ∫_0^{2π} (r²+a²−2ra cosφ)^(-1/2) dφ.
Take r≠a. Let t=min(r,a)/max(r,a), u=t², c_k=[binom(2k,k)/4^k]², k≥0. Expanding both factors (1−t e^{iφ})^(-1/2) and its complex conjugate, uniform absolute convergence for t<1 permits termwise integration; only equal Fourier powers survive. Thus Φ=−m/max(r,a) sum_{k≥0} c_k t^{2k}. Termwise differentiation on compact subsets away from r=a gives
  g(r;a)/m = (1/r²) sum_{k≥0}(2k+1)c_k (a/r)^{2k},     a<r,
  g(r;a)/m = −(1/a²) sum_{k≥1}2k c_k (r/a)^{2k−1},      a>r.
In particular a ring outside the measurement radius exerts an outward force and one inside exerts a stronger inward force than the spherical point-mass approximation for the same positive mass (except the limit a=0). A uniform spherical shell at the same radius a has zero force inside and m/r² outside by Newton's shell theorem. The ring and shell have exactly the same total mass and spherical enclosed mass function M(<s) for every s, but distinct forces. This is not ambiguity caused by noisy readings or a mismatch in total mass.

### Arbitrarily bad two-radius inference with positive force at both radii
Fix a central mass of one unit, plus mass 1/4 supported at radius a∈[3/2,2). Compare a spherical shell to a ring, both sharing the same spherical radial mass function. At r_1=1 and r_2=2 the spherical accelerations are 1 and 5/16, hence source ratio 5/16 and positive decreasing force. For the ring, c_k≤1 gives the magnitude of the outward force at r_1 at most
  (1/4) (2/a³)/(1−1/a²)² ≤ 12/25
(the maximum is at a=3/2), so 13/25≤g_1≤1. Also c_1=1/4 and c_{k+1}/c_k=((2k+1)/(2k+2))²≥k/(k+1) for k≥1 imply c_k≥1/(4k). At r_2 let u=(a/2)². The inward force at r_2 obeys
  g_2≥1/4+(1/16)[1+u/(2(1−u))].
This diverges as a approaches 2 from below. Since g_1≤1 and is strictly positive, g_2/g_1 has the same lower bound and is unbounded as a increases. The measured spherical masses at the two evaluation radii stay fixed. For a=1999/1000, the certified ratio lower is 4035991/127968 (>31), while the spherical value is 5/16. The cumulative radial mass functions of shell and ring match within each paired world. These are ideal Newtonian models; no actual galaxy is claimed to have an infinitely thin singular ring. For any fixed a away from either evaluation point, smooth compact annuli and smooth spherical-shell approximations give close finite forces by continuity of the kernel; the obstruction does not require taking an actual singular force at the point. A positive thickness or minimum separation that is known uniformly can limit this discrepancy; it is additional source information.

## Sharp separated-annulus receiver

For a fixed evaluation radius r and an annular radial interval [a_lo,a_hi] strictly separated from r, the signed inward kernel above increases with source radius a on that interval. For a<r this follows from every nonconstant series term being positive and increasing; for a>r, the negative terms have magnitudes decreasing in a. Thus any nonnegative axisymmetric thin planar mass distribution of known mass m supported on that bin has inward force between m K(r,a_lo) and m K(r,a_hi). For several bins with independently prescribed masses, sum endpoint bounds; limits are sharp because each bin's mass can concentrate at its chosen endpoint. For distributions required to have smooth profiles the endpoints are infimum/supremum limits. With multiple evaluation radii, the bounds are marginal: all radii share the same profile, so independent endpoints are not a general joint vector certificate. A bin containing the evaluation radius is not covered; finite thickness, profile regularity or a resolved density/Green-function calculation is required there.

To compute a certified interval, truncate at k=N with exact rational c_k and u, and bound remaining c_k≤1. For S_in=sum_{k≥0}(2k+1)c_k u^k the remaining positive sum is ≤
  u^(N+1)[(2N+3)/(1−u)+2u/(1−u)²].
For the outer ring formula write g=−m/(a² t) sum_{k≥1}2k c_k u^k; replace (2N+3) by (2N+2) in the tail expression and reverse interval signs. This produces rational enclosures for rational r,a. Applying the endpoints yields rigorously conservative bin bounds without pretending thin ring singularities are realistic. Compare spherical Newtonian, the constant-speed baseline v(r2)/v(r1)=1 (acceleration ratio r1/r2), and the spherical candidate only in its supported domain; none of these is a measurement from this run. An algebraic substitution of a disk Newtonian field into a spherical nonlinear response formula is a distinct empirical model, not a derivation of its non-spherical field solution. In particular AQUAL requires solving its nonlinear field equation outside spherical symmetry; a curl-free relation between the two fields cannot be assumed solely from spherical algebra.

## Independent verification

The replay uses rational recurrence c_{k+1}=c_k ((2k+1)/(2k+2))² and exact positive tail enclosures at N=32, plus an independently integrated force kernel (4,096 midpoint samples per ring) for numerical cross-checks. The quadrature is not certified interval arithmetic and is not used to prove the rigorous analytic inequalities. Rational bounds are evaluated for 392 distinct rings. At four evaluation radii and sixteen separated annular interval patterns, exact conservative endpoint enclosures are combined with four ring masses; 256 contracts, all 256 excluding the spherical proxy with their exact rational interval. In each case the independent force quadrature for eleven allocation fractions falls within the bound; 2,816 mixture checks. Interior radii were checked numerically for monotonicity as well. The exact growing ratio proof is replayed on 18 separations, 10 certified greater than one and four greater than ten. 1,605,632 quadrature nodes. Synthetic ledger contains 666 records. The combined replay additionally includes the identity-only snapshot described below; 969 records, 454,506 ASCII bytes; two fresh full outputs matched exactly, compact also matched. Node.js, no data files. The synthetic data and programs are public-safe, not observations.

## Independent survey metadata audit (no rotation-curve values queried)

The official WALLABY DR2 https://wallaby-survey.org/data/data-pilot-survey-dr2/ describes standard 30-arcsec and high-resolution 12-arcsec source products, a model catalogue, H I surface density and kinematic arrays. Dataset DOI https://doi.org/10.25919/7w8n-9h19 (registry https://researchdata.edu.au/askap-project-as102-model-catalogue/3385056) includes combined Phase 1/2 model catalogue, with Phase 2 model files. See the primary release paper https://doi.org/10.1017/pasa.2024.91 Appendix C/D for duplicate matching and catalogue schema; it distinguishes high- and standard-resolution crossmatches and possible one-to-many source splits. Deg et al. https://arxiv.org/abs/2411.06993 report 236 available combined models, 148 robust structural measurements, 92 with photometrically estimated stellar masses and 61 with consistent inclinations. These are aggregate metadata only; no individual measured target rotation values used. SPARC https://astroweb.case.edu/SPARC/ specifically supplies Newtonian baryonic mass models and photometric profiles, so its data structure is different; all SPARC development samples remain excluded from a claimed independent holdout.

The documented CADC schema endpoint attempt failed (HTTP 503). The official CASDA TAP service https://research.csiro.au/casda/services/ at https://casda.csiro.au/casda_vo_tools/tap succeeded. The example legacy table names on the survey website produced empty schema selections. A metadata-only query:
  SELECT table_name,description FROM TAP_SCHEMA.tables WHERE table_name LIKE '%wallaby%dr2%'
returned three actual table names below. Next metadata-only query:
  SELECT table_name,column_name,datatype,unit,description FROM TAP_SCHEMA.columns WHERE table_name IN ('AS102.wallaby_pdr2_sourcecatalogue_v01','AS102.wallaby_pdr2_kinematic_models_v01','AS102.wallaby_pdr2_hr_catalogue_v01') ORDER BY table_name,column_name
returned HTTP 200 and 148 column records (71 high-resolution, 34 kinematics, 43 source). Both calls GET /sync with REQUEST=doQuery, LANG=ADQL, FORMAT=csv and URL-encoded QUERY. No catalogue science rows in these calls. The column inventory below records exact returned field names, types and unit labels (empty field means empty unit). The TAP schema lists freq with deg and qflag_model with deg despite frequency/quality descriptions; check the underlying source documentation and FITS units before using any such field, not assume those labels are correct. Identity selection may use name/ra/dec plus release IDs; catalogue_id/id are not presumed universal cross-survey identities. Do not select vrot_model, vrot uncertainties, systemic velocity, linewidths, or kinematic fit outcomes during holdout selection. Future independent source construction should separately pin distance, optical inclination, H I flux/beam and thickness, helium/molecular gas, stellar radial light profiles and mass-to-light uncertainties, spatial extent including exterior gas, covariance and pressure corrections. In particular sd_fo_model is kinematically deprojected, not fully independent of the target kinematic geometry. Neither documented table supplies a direct, independent Newtonian baryonic radial-force curve. Global stellar mass does not close that gap. The published spherical chord diagnostic remains unchanged and no observational score is reported.

Actual schema inventory (field|datatype|unit):

```
AS102.wallaby_pdr2_hr_catalogue_v01
catalogue_id|long|
comments|char|
dec|double|deg
dec_model|double|deg
dist_h|double|Mpc
e_dec_model|double|deg
e_inc_model|double|deg
ell3s_maj|double|pix
ell3s_min|double|pix
ell3s_pa|double|deg
ell_maj|double|pix
ell_min|double|pix
ell_pa|double|deg
e_pa_model|double|deg
e_ra_model|double|deg
err_f_sum|double|Jy*Hz
err_f_sum_corr|double|Jy*Hz
err_f_sum_corr_30|double|Jy*Hz
err_x|double|pix
err_y|double|pix
err_z|double|pix
e_sd_fo_model_inc|char|msol/pc^2
e_sd_model|char|msol/pc^2
e_vrot_model|char|km.s-1
e_vrot_model_inc|char|km.s-1
e_vsys_model|double|km.s-1
e_x_model|double|pix
e_y_model|double|pix
f_max|double|Jy/beam
f_min|double|Jy/beam
freq|double|deg
f_sum|double|Jy*Hz
f_sum_corr|double|Jy Hz
f_sum_corr_30|double|Jy*Hz
id|long|
inc_model|double|deg
kflag|double|
kin_pa|double|deg
log_m_hi|double|log10(Msol)
log_m_hi_corr|double|log10(Msol)
name|char|
n_pix|double|
pa_model|double|deg
pa_model_g|double|deg
qflag|double|
qflag_model|double|deg
ra|double|deg
rad|char|arcsec
rad_sd|char|arcsec
ra_model|double|deg
rel|double|
rms|double|Jy/beam
sd_fo_model|char|msol/pc^2
sd_model|char|msol/pc^2
team_release|char|
team_release_kin|char|
vrot_model|char|km.s-1
vsys_model|double|km.s-1
w20|double|Hz
w50|double|Hz
x|double|pix
x_max|double|pix
x_min|double|pix
x_model|double|pix
y|double|pix
y_max|double|pix
y_min|double|pix
y_model|double|pix
z|double|pix
z_max|double|pix
z_min|double|pix

AS102.wallaby_pdr2_kinematic_models_v01
catalogue_id|long|
dec|double|deg
dec_model|double|deg
e_dec_model|double|deg
e_inc_model|double|deg
e_pa_model|double|deg
e_pa_model_g|double|deg
e_ra_model|double|deg
e_sd_fo_model_inc|char|msol/pc^2
e_sd_model|char|msol/pc^2
e_vrot_model|char|km.s-1
e_vrot_model_inc|char|km.s-1
e_vsys_model|double|km.s-1
e_x_model|double|pix
e_y_model|double|pix
freq|double|deg
id|long|
inc_model|double|deg
name|char|
pa_model|double|deg
pa_model_g|double|deg
qflag_model|double|deg
ra|double|deg
rad|char|arcsec
rad_sd|char|arcsec
ra_model|double|deg
sd_fo_model|char|msol/pc^2
sd_model|char|msol/pc^2
team_release|char|
team_release_kin|char|
vrot_model|char|km.s-1
vsys_model|double|km.s-1
x_model|double|pix
y_model|double|pix

AS102.wallaby_pdr2_sourcecatalogue_v01
catalogue_id|long|
comments|char|
dec|double|deg
dist_h|double|Mpc
ell3s_maj|double|pix
ell3s_min|double|pix
ell3s_pa|double|deg
ell_maj|double|pix
ell_min|double|pix
ell_pa|double|deg
err_f_sum|double|Jy*Hz
err_f_sum_corr|double|Jy*Hz
err_x|double|pix
err_y|double|pix
err_z|double|pix
f_max|double|Jy/beam
f_min|double|Jy/beam
freq|double|deg
f_sum|double|Jy*Hz
f_sum_corr|double|Jy*Hz
id|long|
kflag|double|
kin_pa|double|deg
log_m_hi|double|log10(Msol)
log_m_hi_corr|double|log10(Msol)
name|char|
n_pix|double|
qflag|double|
ra|double|deg
rel|double|
rms|double|Jy/beam
team_release|char|
w20|double|Hz
w50|double|Hz
x|double|pix
x_max|double|pix
x_min|double|pix
y|double|pix
y_max|double|pix
y_min|double|pix
z|double|pix
z_max|double|pix
z_min|double|pix
```

### Identity-only model catalogue snapshot

The live lookup successfully used only:
  SELECT name,ra,dec,team_release,team_release_kin FROM AS102.wallaby_pdr2_kinematic_models_v01 ORDER BY name,team_release,team_release_kin
against the same public CASDA endpoint, 2026-12-27 UTC. HTTP 200; original CSV 26,481 bytes SHA-256 8be995f27aa59eb44590b8887d9dece0a5a1d0baf8ffe5dec73a7e732ca8afc7. The replay embeds the exact text rows with LF instead of CRLF and no final newline; adding a final CRLF and replacing all LF by CRLF restores original line formatting. It independently recomputes the row/name and duplicate-pair counts. There are 303 model-catalogue rows but 236 distinct source names, matching the published aggregate count of 236, not 303 independent galaxies. 181 names appear once, 43 twice, 12 three times, giving 79 same-name row pairs; 47 of those have differing centroid positions, maximum separation about 6.59747 arcsec (double-precision spherical angular distance). Same-name rows must stay grouped, not randomly split between training and validation. Source-name grouping alone is not a proven physical-object crossmatch across surveys or across split sources. We have not yet resolved SPARC overlaps, so no target velocities were opened or scored. The raw snapshot and duplicate counts are public catalogue identity metadata, not physical measurements of the candidate response.


Release-pair counts (identity metadata only):
```json
{"Vela TR1 | Vela Kin TR1":17,"Hydra TR2 | Hydra Kin TR2":31,"Hydra TR1 | Hydra Kin TR1":19,"NGC 4636 TR1 | NGC 4636 Kin TR1":43,"NGC 4808 TR1 | NGC 4808 Kin TR1":18,"NGC5044 TR3 | NGC5044 Kin TR3":85,"NGC 5044 TR2 | NGC 5044 Kin TR2":36,"NGC 5044 TR1 | NGC 5044 Kin TR1":23,"Norma TR1 | Norma Kin TR1":31}
```
