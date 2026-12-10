# When dropping phase symmetry saves a coordinate without losing the signal

## Same signal, two wire contracts

For integer k let L_k be the Hermitian complex line on S² with first Chern number k. Its data are the vectors of norm at most one. At handoff the receiver knows the base point but has no supplied local frame. Both wire contracts require a continuous encoder and a decoder that reconstructs the vector with uniform fiber error strictly below one. The unrestricted wire is R^m. The phase-preserving wire is C^j with e(zv)=z e(v) for all unit complex z; count each such coordinate as two real slots. The choice of output norm is the original fiber norm in either case. The decoder can be continuous and exact for every construction below. The lower bounds do not need decoder continuity.

| Chern number k | Exact unrestricted real width | Exact phase-preserving width |
| --- | ---: | ---: |
| Zero | 2 real | 1 complex (2 real slots) |
| Nonzero even | 3 real | 2 complex (4 real slots) |
| Odd | 4 real | 2 complex (4 real slots) |

**Why any approximate encoder yields an odd sphere map.** The antipodal vectors v and −v cannot share a code on the unit circle: their distance is two. Thus the normalized difference (e(v)−e(−v))/||e(v)−e(−v)|| maps the unit circle bundle S(L_k) to S^(m−1) continuously and is odd in v. With m=1 this is impossible on any connected fiber; width zero is also impossible.

**Two real coordinates require k=0.** For m=2 restrict that odd map to each fiber circle. Its degree d is odd: a continuous argument changes by π modulo 2π across a half-turn; the integer multiple is constant, so the full turn changes by 2π times an odd integer. Pulling back the integral H¹ generator of the target circle gives an H¹ class of S(L_k) whose integration over each oriented fiber is d. In the integral Gysin sequence, the image of fiber integration H¹(S(L_k);Z) → H⁰(S²;Z) is the kernel of multiplication by the Euler class k, with target H²(S²;Z). Hence dk=0 in Z, forcing k=0. A trivial line has a global frame giving two real slots.

**Three real coordinates rule out odd k.** An odd map to S² descends to P(L_k), the bundle of real lines in the underlying oriented plane, with target RP². The class a=w1(tautological real line) pulls back from the degree-one generator there: the original equivariant map induces an isomorphism of the associated sign lines. Over F₂ the projective bundle theorem makes H*(P(L_k)) a free H*(S²)-module on 1 and a, with relation a²=(k mod 2)u, where u is the pulled-back base generator. This uses w1(L_k)=0 for the underlying oriented plane and w2(L_k)=c1(L_k) mod 2. For odd k, a³=ua is nonzero by freeness, whereas the cube of the generator on RP² vanishes. Thus even a nonlinear continuous encoder cannot use three real slots in that case.

**Three real coordinates suffice for nonzero even k.** The oriented tangent plane of S² has Chern number 2 and sits in R³. Choose a map F:S²→S² of degree k/2. Pull back the tangent plane, with its induced complex structure. By the classification of complex lines on S² this is L_k; the isomorphism can be made isometric. The encoder sends the ambient R³ vector in the plane perpendicular to F(x), and the decoder projects onto that plane and undoes the isomorphism. Norm clipping outside the unit disk does not affect exact recovery on valid inputs. For k=2 take F to be the identity: e(x,v)=v, d(x,w)=w−(w·x)x before clipping.

**Phase-preserving width.** The phase test of the previous note gives one complex coordinate if k=0, otherwise two: the first class is nonzero but its square vanishes on S². One cannot use a partial complex coordinate in that wire contract. Regarding the two complex coordinates as four reals gives the upper bound completing the odd-k case.

## Why the distinction matters in BM

The native Branches describe the same local vector through different frames. A lawful Interaction translates between them at the same base point; the resulting Leaf retains the vector and its base. The realized Tree supplies the full-vector Response, not merely a phase-invariant magnitude or a product. Once the Passport drops the requirement that the wire itself transform by one common scalar, the even-k example loses one real slot without losing the original vector. A recipient that gets x can recover the vector and compute later interactions, including phase rotations. This is distinct from the product example, in which a cheaper Root loses both individual inputs. If x is not supplied or the wire must perform phase rotations by a fixed complex scalar action, these bounds do not silently carry over. Coordinate counts are not encoding bit counts or wall-clock speed measurements.

The proof uses classical topology: [Hatcher, Vector Bundles and K-Theory, characteristic classes and projectivization](https://pi.math.cornell.edu/~Hatcher/VBKT/VB.pdf) and [Hatcher, Algebraic Topology, sphere-bundle Gysin sequence](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf). The accompanying replay checks the integer and mod-two decisions and verifies the k=2 projection example on rational points with exact arithmetic. It is illustrative; the topological argument proves the lower bounds. No priority claim is made.
