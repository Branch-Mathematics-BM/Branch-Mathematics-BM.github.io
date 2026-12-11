"""Exhaustive regressions for Root-local toggle tags, standard Python."""
from functools import lru_cache
from itertools import combinations_with_replacement, product

@lru_cache(None)
def partitions(n):
    out=[]
    def build(q,k):
        i=len(q)
        if i==n:out.append((k,q));return
        for c in range(k+1):
            build(q+(c,),max(k,c+1))
    build((),0)
    return sorted(out)

@lru_cache(None)
def candidates(m):
    return tuple((n,q) for n,q in partitions(2*m)
        if all(q[2*i]!=q[2*i+1] for i in range(m)))

def legal(tags, signatures, contexts):
    trans={}
    for i,sig in enumerate(signatures):
        for a,c in enumerate(contexts):
            d=(sig>>a)&1
            for b in range(2):
                key=(a,c[i],tags[2*i+b])
                nxt=tags[2*i+(b^d)]
                if key in trans and trans[key]!=nxt:return False
                trans[key]=nxt
    return True

def opt(signatures,contexts):
    return next(k for k,q in candidates(len(signatures)) if legal(q,signatures,contexts))

fixed=live=full_states=0
for m in range(1,5):
    ctx=[q for _,q in partitions(m)]
    for sig in combinations_with_replacement(range(4),m):
        for c in ctx:
            actual=opt(sig,(c,c))
            expected=2*max(len({u for i,u in enumerate(sig) if c[i]==v}) for v in set(c))
            assert actual==expected,(sig,c,actual,expected)
            fixed+=1
        for cs in product(ctx,repeat=2):
            using_two=any(k==2 and legal(q,sig,cs) for k,q in candidates(m) if k<=2)
            compatible=all(len({(sig[i]>>a)&1 for i in range(m) if c[i]==v})==1
                           for a,c in enumerate(cs) for v in set(c))
            assert using_two==compatible
            live+=1

for k in range(1,9):
    sig=tuple(range(1<<k))
    for ell in range(k+1):
        c=tuple(s&((1<<ell)-1) for s in sig)
        tags=[2*(s>>ell)+b for s in sig for b in range(2)]
        assert len(set(tags))==2**(k+1-ell)
        assert legal(tags,sig,(c,)*k)
        assert legal([0,1]*len(sig),sig,tuple(tuple(s>>a&1 for s in sig) for a in range(k)))
        full_states+=len(tags)
print(f'{fixed} fixed-context partitions, {live} live-context cases, and {full_states} constructive states passed.')
