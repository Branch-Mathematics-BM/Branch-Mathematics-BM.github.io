#!/usr/bin/env python3
"""Exact finite-group cover vs independent native partition search."""
from functools import lru_cache
from heapq import heappop, heappush
from itertools import combinations_with_replacement, permutations, product
from random import Random


def native(v, s):
    return tuple(2 * v[r] + (b ^ s[r]) for r in range(len(v)) for b in (0, 1))


def compose(a, b):
    return tuple(a[x] for x in b)


def generated(gens):
    e = tuple(range(len(gens[0])))
    group, queue = {e}, [e]
    for u in queue:
        for v in gens:
            w = compose(u, v)
            if w not in group:
                group.add(w)
                queue.append(w)
    return tuple(sorted(group))


@lru_cache(None)
def quotient_tables(group):
    """Return (cost, action on cosets), including all subgroups."""
    n = len(group)
    inds = {g: i for i, g in enumerate(group)}
    mul = tuple(tuple(inds[compose(g, h)] for h in group) for g in group)
    assert group[0] == tuple(range(len(group[0])))
    subs, queue = {frozenset((0,))}, [frozenset((0,))]
    for L in queue:
        for x in range(1, n):
            if x in L:
                continue
            gens = tuple(L - {0}) + (x,)
            closure, seen = [0], {0}
            for u in closure:
                for v in gens:
                    y = mul[u][v]
                    if y not in seen:
                        seen.add(y)
                        closure.append(y)
            new = frozenset(seen)
            if new not in subs:
                subs.add(new)
                queue.append(new)
    data = []
    for L in subs:
        coord, reps = {}, []
        for g in range(n):
            if g not in coord:
                for l in L:
                    coord[mul[g][l]] = len(reps)
                reps.append(g)
        stabilizers = tuple(frozenset(g for g in range(n) if coord[mul[g][r]] == c)
                            for c, r in enumerate(reps))
        data.append((len(reps), stabilizers))
    return tuple(data)


def cover(gens):
    group = generated(gens)
    m = len(gens[0]) // 2
    tests, seen = [], set()
    for r in range(m):
        if r in seen:
            continue
        seen.update(g[2 * r] // 2 for g in group)
        K = frozenset(i for i, g in enumerate(group) if g[2*r] // 2 == r)
        H = frozenset(i for i in K if group[i][2*r] == 2*r)
        tests.append((K, H))
    target = tuple(2 if K == H else 1 for K, H in tests)
    prices = {}
    for cost, stabs in quotient_tables(group):
        counts = tuple(
            min(2, sum(K <= S for S in stabs)) if K == H
            else int(any(K & S == H for S in stabs))
            for K, H in tests
        )
        if any(counts):
            prices[counts] = min(cost, prices.get(counts, cost))
    start = (0,) * len(target)
    dist, queue = {start: 0}, [(0, start)]
    while queue:
        cost, state = heappop(queue)
        if state == target:
            return cost
        if dist[state] != cost:
            continue
        for counts, tag_cost in prices.items():
            nxt = tuple(min(t, x+y) for t, x, y in zip(target, state, counts))
            d = cost + tag_cost
            if d < dist.get(nxt, float("inf")):
                dist[nxt] = d
                heappush(queue, (d, nxt))
    raise AssertionError("The native action is always feasible")


@lru_cache(None)
def partitions(m):
    def visit(a, n):
        i = len(a)
        if i == 2*m:
            reps, eq = {}, []
            for j, label in enumerate(a):
                if label in reps:
                    eq.append((j, reps[label]))
                else:
                    reps[label] = j
            yield n, a, tuple(eq)
        else:
            for label in range(n+1):
                if not i % 2 or a[-1] != label:
                    yield from visit(a + (label,), max(n, label+1))
    return sorted(visit((), 0))


def brute(gens):
    return next(n for n, h, eq in partitions(len(gens[0]) // 2)
                if all(h[g[x]] == h[g[y]] for g in gens for x, y in eq))


def check(gens, expected=None):
    actual = cover(gens)
    independent = brute(gens)
    assert actual == independent and (expected is None or actual == expected), (
        gens, actual, independent, expected
    )
    return actual


def main():
    exhaustive = 0
    for m in (1, 2, 3):
        maps = [native(v, s) for v in permutations(range(m))
                for s in product(range(2), repeat=m)]
        for a, b in combinations_with_replacement(maps, 2):
            check((a, b))
            exhaustive += 1
    rng = Random(20261211)
    maps = [native(v, s) for v in permutations(range(3))
            for s in product(range(2), repeat=3)]
    for _ in range(240):
        check(tuple(rng.choices(maps, k=rng.randrange(3, 6))))
    a = native((1, 0, 3, 2), (0, 1, 0, 1))
    b = native((2, 3, 0, 1), (0, 1, 1, 0))
    check((a,), 4)
    check((b,), 4)
    check((a, b), 8)
    a = native((1, 0, 2), (0, 0, 0))
    b = native((1, 0, 2), (1, 1, 0))
    check((a,), 2)
    check((b,), 2)
    check((a, b), 4)
    a = native((0, 2, 1, 4, 3), (1, 0, 0, 0, 0))
    b = native((0, 3, 4, 1, 2), (0, 0, 0, 0, 0))
    check((a, b), 2)
    # Independent explicit map, tag = b XOR phase(r).
    phase = (0, 0, 1, 0, 1)
    h = tuple((x % 2) ^ phase[x // 2] for x in range(10))
    for x in range(10):
        assert h[x] != h[x ^ 1]
        assert h[a[x]] == (h[x] ^ 1)
        assert h[b[x]] == h[x]
    print(f"Passed {exhaustive:,} exhaustive two-request comparisons, "
          "240 multi-request comparisons and 7 named comparisons.")


if __name__ == "__main__":
    main()
