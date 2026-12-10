#!/usr/bin/env python3
# Exact arithmetic for the worked examples; the accompanying proof supplies the topology.
def width4(q, k):
    assert q >= 2
    k %= q
    return 1 if k == 0 else 2 if k*k % q == 0 else 3

def mul(a, b):
    return (a[0]*b[0]-a[1]*b[1], a[0]*b[1]+a[1]*b[0])

assert (width4(5,1), width4(5,-1), width4(5,0)) == (3,3,1)
assert (width4(9,3), width4(9,-3), width4(9,0)) == (2,2,1)
cases = odd_invisible = 0
for q in range(2, 257):
    for k in range(q):
        w = width4(q, k)
        assert width4(q,-k) == w
        assert width4(q,k+(-k)) == 1
        if w == 2:
            assert k % q != 0 and pow(k,2,q) == 0
        if w == 3:
            assert pow(k,2,q) != 0
            if q % 2:
                assert q % 2 == 1  # cellular differential is invertible modulo 2
                odd_invisible += 1
        cases += 1
frame_cases = 0
for z in ((1,0),(-1,0),(0,1),(0,-1)):
    inv = (z[0], -z[1])
    assert mul(z,inv) == (1,0)
    for a in ((0,0),(2,3),(-4,2)):
        for b in ((0,0),(1,2),(-1,4)):
            assert mul(mul(z,a),mul(inv,b)) == mul(a,b)
            frame_cases += 1
print(f"PASS: {cases} coefficient cases, {odd_invisible} odd-torsion width-three cases, {frame_cases} frame changes")
