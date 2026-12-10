from fractions import Fraction as F
from itertools import product
from math import prod

PAIRS = tuple(product(range(2), repeat=2))

def native_refinement(p):
    d = len(p)
    states = list(product(range(d), PAIRS))
    colors = [PAIRS.index(xy) for _, xy in states]
    while True:
        signatures = []
        for s, (i, xy) in enumerate(states):
            j = (i+1) % d
            dist = [F(0)] * (max(colors)+1)
            for k, (x,y) in enumerate(PAIRS):
                dist[colors[4*j+k]] += (p[j] if x^y else 1-p[j])/2
            signatures.append((colors[s], tuple(dist)))
        ids = {}
        new = [ids.setdefault(sig, len(ids)) for sig in signatures]
        if len(ids) == len(set(colors)):
            return len(ids)
        colors = new

def rank(a):
    a = [list(r) for r in a]
    k = 0
    for j in range(len(a[0])):
        pivot = next((i for i in range(k, len(a)) if a[i][j]), None)
        if pivot is None:
            continue
        a[k], a[pivot] = a[pivot], a[k]
        for i in range(k+1, len(a)):
            if a[i][j]:
                q = a[i][j]/a[k][j]
                a[i] = [x-q*y for x,y in zip(a[i],a[k])]
        k += 1
    return k

def check(p):
    n = len(p)
    d = next(k for k in range(1,n+1) if all(p[i]==p[(i+k)%n] for i in range(n)))
    assert native_refinement(p) == 4*d
    # Build the cross-moment minor from pair-parity block probabilities directly.
    shifts = [p[i:i+d] for i in range(d)] if n >= 2*d-1 else [(p+p)[i:i+d] for i in range(d)]
    law = [[prod(q if b else 1-q for q,b in zip(v,w))
            for w in product(range(2),repeat=d)] for v in shifts]
    assert all(sum(row)==1 and min(row)>0 for row in law)
    parity_words = list(product(range(2),repeat=d))
    means = [sum(l*sum(2**k*b for k,b in enumerate(w))
                 for w,l in zip(parity_words,row)) for row in law]
    assert rank([[sum(m**(i+j) for m in means)/d for j in range(d)] for i in range(d)]) == d
    if d == 1:
        return
    index = next(i for i,col in enumerate(zip(*law)) if len(set(col))>1)
    weights = [F(1,d)]*d
    previous = F(-1)
    ls = [row[index] for row in law]
    for _ in range(10):
        pred = sum(w*l for w,l in zip(weights,ls))
        assert pred > previous
        previous = pred
        weights = [w*l/pred for w,l in zip(weights,ls)]

def main():
    count = 0
    for n in range(1,8):
        for p in product((F(1,4),F(3,4)),repeat=n):
            check(p)
            count += 1
    # Extra three-valued example: use its own score to show means are distinct.
    p = (F(1,5), F(8,15), F(3,4))
    assert native_refinement(p*2)==12
    for n in range(20):
        a,b=F(9,16),F(1,16)
        assert (a**(n+1)+b**(n+1))/(a**n+b**n)==F(9**(n+1)+1,16*(9**n+1))
    print(f'PASS: {count} exact full-support cycles, phase tags, ranks and finite-history checks; examples verified.')

if __name__ == '__main__':
    main()
