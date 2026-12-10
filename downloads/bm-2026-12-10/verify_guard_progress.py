from functools import lru_cache
from random import Random

def succ(T,S,a):
    if any(not T[x][a] for x in S): return None
    D={}
    for x in S:
        for y,o in T[x][a]:
            D.setdefault(o,set()).add(y)
    return tuple(frozenset(z) for z in D.values())

rng=Random(941)
comp=0
for _ in range(120):
    n=rng.randrange(1,5); m=rng.randrange(1,4)
    T=[[[(y,o) for y in range(n) for o in range(2) if rng.randrange(5)==0]
        for a in range(m)] for x in range(n)]
    G={x for x in range(n) if rng.randrange(2)}
    S=[frozenset(x for x in range(n) if k>>x&1) for k in range(1,1<<n)]
    A={z:[w for a in range(m) if (w:=succ(T,z,a)) is not None] for z in S}
    W={z for z in S if z<=G}
    @lru_cache(None)
    def brute(z,h):
        if z<=G: return True
        if h==0: return False
        for a in range(m):
            # Directly recompute partial enabledness and all observation states.
            if any(len(T[x][a])==0 for x in z): continue
            targets=[frozenset(y for x in z for y,o in T[x][a] if o==i) for i in range(2)]
            if all(brute(w,h-1) for w in targets if w): return True
        return False
    for h in range(len(S)+1):
        assert W=={z for z in S if brute(z,h)}
        comp+=len(S)
        W|={z for z in S if any(all(w in W for w in ws) for ws in A[z])}

def native(i,b,j):
    if i>j: return b
    if i<j: return 0 if b else None
    return 1 if not b else None

beliefs=0
for n in range(1,13):
    bound=(1<<n)-1
    for k in range(bound+1):
        state=[(i,(k>>i)&1) for i in range(n)]
        safe={}
        for j in range(n):
            out=[native(i,b,j) for i,b in state]
            if None not in out: safe[j]=sum(b<<i for i,b in enumerate(out))
        if k<bound: assert list(safe.values())==[k+1]
        else: assert not safe
        assert all(native(i,0,i)==1 for i in range(n))
        beliefs+=1
print(f"PASS: {comp} independent game-rank checks and {beliefs} legal counter beliefs.")
