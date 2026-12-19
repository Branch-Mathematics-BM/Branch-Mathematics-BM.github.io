# GURF J2141: measured-versus-intrinsic rotation operator control

Nominal Dec 19, 2026 14:30 UTC. Development diagnostic, no mass fit, no blind test, frozen V1 unchanged.

## Why
SWELLS II Table 4, https://arxiv.org/html/1101.1622v2 (sections 6.1–6.4), publishes ten folded DEIMOS gas rotation velocities and listed errors for J2141. They are measured line-of-sight velocities, uncorrected for slit width and seeing. Before using this table to compare gravitation models, test how different the observation operator can be from inclination-scaled point sampling. A prior J2141 development exercise makes this galaxy unsuitable as a blind benchmark. No use or disclosure of private prior materials in this diagnostic.

## Protocol and implementation
Fix ten published aperture centers and error scales (do not use the measured velocities to fit or select a synthetic profile). Circular thin disk projected onto x major axis, R=hypot(x,y/cos i) and v_los=V(R)sin(i)x/R, with sin(i)=1/1.021. Use three synthetic rising-to-flat circular speeds, V=280*(1−exp(−R/a)) km/s for a=0.5,1,2 arcsec. Emission weight exp(−R/h) with h=0.75,1.51,3 arcsec, proportional intensity normalization canceling. Seeing is a circular Gaussian of 0.60 arcsec FWHM, integrated through a 1 arcsec slit and assumed 0.593 arcsec extraction length based on spacing. Compare the flux-weighted integral to V(x)sin(i), not to the reported velocities. The aperture kernel separates by axis, so integrate the Gaussian in each rectangular aperture dimension, then use tensor midpoint quadrature on the emitting sky plane out to eight Gaussian standard deviations beyond each aperture edge. Alternate calculations use Gaussian CDF approximation with 100 midpoint nodes/axis versus direct Simpson integration of the Gaussian aperture probability and 200 midpoint nodes/axis. This is a convergence/sanity comparison, not a rigorous numerical error bound. Center symmetry separately checked (odd velocity times even projected brightness and even centered aperture response).

## Result, comparison, and limits
Across all 90 radius/profile cases the two numerical implementations differed by at most 0.01843 km/s. At the six radii above 2 arcsec used in the source paper's mass fits, the largest synthetic point-vs-aperture change was 39.36 km/s (x=2.370 arcsec, h=3, turnover 0.5); with the central emissivity scale h=1.51 it was 34.09 km/s. These are model-response differences, not observed residuals, errors in the paper, or significance estimates; normalizing by Table 4 errors is only a scale comparison, not a likelihood. Largest inner change was 77.42 km/s, consistent with treating the omitted inner points as a sensitivity diagnostic rather than fitting targets. The source uses an approximate treatment of emission and one side beyond 3.5 arcsec because of a warp; the symmetric model here does not reproduce that correction or model the warp. A joint lensing test still needs calibrated image data, mask/subtraction and PSF provenance; no image score, SHGD test, or new physical claim. Standard aperture forward modeling is the baseline.

## Program

Standalone [program](replay.js) and [raw output](result.json).
