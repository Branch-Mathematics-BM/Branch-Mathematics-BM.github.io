#!/usr/bin/env python3
"""Exact replay for one total request and two native states per profile."""
from itertools import product
from random import Random


def cycles(v):
    done = set()
    for r in range(len(v)):
        at, trail = {}, []
        while r not in done and r not in at:
            at[r] = len(trail)
            trail.append(r)
            r = v[r]
        if r in at:
            yield trail[at[r]:]
        done.update(trail)


def native(v, s, r, b):
    return v[r], b ^ s[r]


def construct(v, s):
    recurrent = [(c, sum(s[r] for r in c) % 2) for c in cycles(v)]
    orders = sorted({2 * (len(c) & -len(c)) for c, p in recurrent if p})
    offsets, update = {}, []
    for d in orders:
        k = offsets[d] = len(update)
        update.extend(k + (j + 1) % d for j in range(d))
    fixed = len(update)
    uncovered = any(not p and not any(len(c) % d == 0 for d in orders)
                    for c, p in recurrent)
    if uncovered:
        update.extend((fixed, fixed + 1))
    h = {}
    for c, p in recurrent:
        m = len(c)
        if p:
            d = 2 * (m & -m)
            x = (c[0], 0)
            for j in range(2 * m):
                h[x] = offsets[d] + j % d
                x = native(v, s, *x)
        else:
            d = next((d for d in orders if m % d == 0), None)
            for b in (0, 1):
                x = (c[0], b)
                for j in range(m):
                    h[x] = fixed + b if d is None else offsets[d] + (j + b) % d
                    x = native(v, s, *x)
    inverse = {q: j for j, q in enumerate(update)}
    for r in range(len(v)):
        trail = []
        while (r, 0) not in h:
            trail.append(r)
            r = v[r]
        for r in reversed(trail):
            for b in (0, 1):
                h[r, b] = inverse[h[native(v, s, r, b)]]
    for r in range(len(v)):
        assert h[r, 0] != h[r, 1]
        for b in (0, 1):
            assert update[h[r, b]] == h[native(v, s, r, b)]
    assert set(h.values()) == set(range(len(update)))
    return len(update)


def candidates(n):
    """Restricted growth strings enumerate unlabeled tag assignments once."""
    def visit(a, k):
        i = len(a)
        if i == 2 * n:
            reps = {}
            eqs = []
            for j, g in enumerate(a):
                if g in reps:
                    eqs.append((j, reps[g]))
                else:
                    reps[g] = j
            yield k, a, tuple(eqs)
            return
        for g in range(k + 1):
            if i % 2 == 0 or g != a[-1]:
                yield from visit(a + (g,), max(k, g + 1))
    return sorted(visit((), 0))


def brute(v, s, partitions):
    dest = tuple(2 * v[r] + (s[r] ^ b)
                 for r in range(len(v)) for b in (0, 1))
    return next(k for k, a, eqs in partitions
                if all(a[dest[i]] == a[dest[j]] for i, j in eqs))


def build(*spec):
    v, s = [], []
    for m, parity in spec:
        k = len(v)
        v += [k + (i + 1) % m for i in range(m)]
        s += [parity] + [0] * (m - 1)
    return v, s


def main():
    checked = 0
    for n in range(1, 5):
        parts = candidates(n)
        for v in product(range(n), repeat=n):
            for s in product(range(2), repeat=n):
                exact = brute(v, s, parts)
                actual = construct(v, s)
                assert actual == exact, (v, s, actual, exact)
                checked += 1
    for spec, expected in [
        (((2, 1),), 4), (((2, 1), (3, 0)), 6),
        (((2, 1), (4, 0)), 4), (((3, 1), (6, 1)), 6),
        (((1, 1), (8, 1), (16, 0)), 18),
        (((4, 1), (8, 1), (3, 0)), 26), (((7, 0),), 2),
    ]:
        assert construct(*build(*spec)) == expected
    rng = Random(20261211)
    for _ in range(400):
        spec = [(rng.randrange(1, 18), rng.randrange(2))
                for _ in range(rng.randrange(1, 12))]
        v, s = build(*spec)
        before = construct(v, s)
        for _ in range(rng.randrange(25, 126)):
            v.append(rng.randrange(len(v)))
            s.append(rng.randrange(2))
        assert construct(v, s) == before
    print(f"Passed {checked:,} exact partition comparisons, "
          "7 named cases and 400 transient extensions.")


if __name__ == "__main__":
    main()
