# Run 359: Exact nonidentification of spherical density from orbit passage time and angle

## Why
Run 356 supplied sharp interior potential and passage-time envelopes when endpoint masses, endpoint potential difference, and a density ceiling were specified. The inverse question is whether adding a measured passage time and angular sweep can determine the interior mass profile. This adversarial test constructs physically admissible profiles in an ideal spherical Newtonian model with exactly the same endpoint data, travel time, and angular sweep but differing interior density and mass. It does not use any observed black-hole or galaxy data.

## Model and construction
Use G=1 in dimensionless units. On 1≤r≤3, take the static spherical baseline Φ_0(r)=r²/2, so enclosed mass M_0=r²Φ_0'=r³ and 4πρ_0=Φ_0''+2Φ_0'/r=3. The potential may have any additive constant. For a test particle of specific energy E and nonzero angular momentum L, with 8≤E≤12 and 1/4≤L≤1, define the reciprocal positive radial speed

w_0(r) = [2E−r²−L²/r²]^(-1/2).

The radicand D is between 6 and 24 on the shell. On a monotonic radial transit the passage time is τ=∫_1^3 w dr and angular sweep θ=L∫_1^3 w/r² dr. These are exact Newtonian test-particle relations with fixed E,L. There is no turning point for the constructed profiles.

Choose three disjoint closed intervals [c_i−h,c_i+h] strictly inside (1,3) with c_1<c_2<c_3, equal half-width h≥3/20. Put B_i(r)=(1−((r−c_i)/h)²)^3 inside its interval and zero outside. These functions are C² including the joins. Define

a_1=c_3²−c_2², a_2=c_1²−c_3², a_3=c_2²−c_1²,

then divide all three by max_i |a_i| (and optionally multiply all by −1). They satisfy sum a_i=0 and sum a_i c_i²=0, and are not all zero. Perturb the inverse speed directly:

w_ε = w_0 + ε sum_i a_i r² B_i(r).

The new potential is defined by inversion, Φ_ε=E−L²/(2r²)−1/(2 w_ε²). The perturbed potential equals the old one outside the three intervals, including endpoint neighborhoods; consequently both endpoint potential values and forces, enclosed masses, and their difference are exactly unchanged. Extend the potential by the same original spherical profile outside this shell. For nonzero sufficiently small ε the interior potential differs, and the enclosed mass must differ somewhere: otherwise its derivative would agree everywhere and its compactly supported difference would be constant zero.

## Exact equality of the two additional orbit observables
Let t=(r−c_i)/h. The even polynomial B=(1−t²)^3 on [−1,1] has ∫B dt=32/35, ∫t B dt=0, ∫t² B dt=32/315. Thus

∫ B_i dr=32h/35,
∫ r² B_i dr=(32h/35)(c_i²+h²/9).

The increment of angular sweep is εL(32h/35) sum a_i=0. The increment of passage time is ε(32h/35) sum a_i(c_i²+h²/9)=0. These are exact algebraic identities, not numerical near-equalities. The inverse-speed construction avoids solving a nonlinear parameter adjustment to match time and angle.

## Quantitative admissibility for the test family
On the stated domain w_0≥1/5, and |w_0'|,|w_0''|≤1: using D≥6, |D'|≤8, |D''|≤8, differentiate D^(-1/2). At a given radius at most one bump is nonzero, |a_i|≤1, |B_i|≤1, |B_i'|≤6/h, |B_i''|≤6/h² (the quadratic −6+36t²−30t⁴ ranges between −6 and 4.8). For ε=2×10^−7 in absolute value, the sup norms d_0,d_1,d_2 of w_ε−w_0 and its first two derivatives satisfy d_0≤9|ε|, d_1≤(6+54/h)|ε|≤366|ε|, d_2≤(2+72/h+54/h²)|ε|≤2882|ε|. In particular w_ε≥1/6>0 and d_1≤1.

From the potential formula, Φ'=L²/r³+w'/w³ and Φ''=−3L²/r⁴+w''/w³−3(w')²/w⁴. A mean-value bound on negative powers of w, using lower bound 1/6, yields
|δ(w'/w³)|≤216d_1+3888d_0,
|δ(w''/w³)|≤216d_2+3888d_0,
|δ((w')²/w⁴)|≤3888d_1+31104d_0.
For the third inequality use |w_ε'^2−w_0'^2|≤(2+d_1)d_1≤3d_1. Combining these with 2/r≤2 gives

|δ(Φ''+2Φ'/r)|≤216d_2+12096d_1+104976d_0≤1.1988864.

Therefore density is strictly positive and below a declared ceiling 6/(4π) throughout the shell, for the whole test family, not merely sampled radii. Endpoint mass positive and interior mass monotone follow from M'=r²(Φ''+2Φ'/r)>0. The radius, endpoint masses, and exterior mass are not altered by a redistribution inside the shell.

## Verification and limits
The replay uses integer twentieths for centers and half-widths, verifying the two vanishing coefficient identities as exact integer equalities before floating-point evaluation. It checks 501 synthetic contracts, 1,002 exact moment identities, 4,008 values at shell and bump boundaries, 200,901 interior profile checks, and 2,004 Simpson quadratures. Maximum absolute numerical time difference 2.22e−16 and angle difference 5.55e−17; sampled Laplacian ranged 2.98015 to 3.01985, within the analytically proved bound. The largest sampled interior enclosed-mass difference across contracts was about 0.00405; every tested contract had a nonzero sampled difference. These small finite perturbations demonstrate identifiability failure, not a large astrophysical effect. For centers 1.25,2,2.75, h=.15, E=10,L=1, transit ≈.51480595512 and angular sweep ≈.16486786379 are shared, while the sample maximum enclosed-mass difference ≈.00249204. Rounding and quadrature are only illustrative verification; the equality and positivity follow from the analytic construction.

The construction generalizes to any finite list of fixed linear functionals of the same inverse-speed profile: more disjoint smooth bumps than independent functionals admit a nonzero null vector. It does not establish matching transit observations at several different particle energies or angular momenta, because each such experiment has its own nonlinear inverse-speed map. Nor is this a relativistic horizon, physical spacetime surface-tension, dark matter, or SHGD/GURF validation. It is a classical Newtonian inverse-problem boundary under explicitly declared data and density cap.
