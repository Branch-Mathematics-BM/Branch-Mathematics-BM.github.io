#!/usr/bin/env python3
import functools,json,random
from collections import Counter,deque
from itertools import combinations,combinations_with_replacement,permutations,product
def canon(xs):
    d={};return tuple(d.setdefault(x,len(d)) for x in xs)
def follow(F,x,w):
    for a in w:x=F[a][x]
    return x
def pair(r,s):return (min(r,s),max(r,s))
def stable_partition(V,n):
    states=list(combinations_with_replacement(range(n),2)); rev={u:[] for u in states}
    for x,y in states:
        for a,v in enumerate(V):rev[pair(v[x],v[y])].append(((x,y),a))
    mergeword={(x,x):() for x in range(n)};q=deque(mergeword)
    while q:
        end=q.popleft()
        for start,a in rev[end]:
            if start not in mergeword:mergeword[start]=(a,)+mergeword[end];q.append(start)
    unstable=set(states)-mergeword.keys();q=deque(unstable)
    while q:
        for start,a in rev[q.popleft()]:
            if start not in unstable:unstable.add(start);q.append(start)
    by=[tuple(y for y in range(n) if pair(x,y) not in unstable) for x in range(n)]
    block=canon(by)
    for x,y in states:
        assert (block[x]==block[y])==(pair(x,y) not in unstable)
    assert all(all(len({block[v[x]] for x in xs})==1 for xs in by) for v in V)
    # Collapse each stable class simultaneously, only decreases current images.
    rootsets=list(dict.fromkeys(by)); w=()
    while True:
        images=[sorted({follow(V,x,w) for x in z}) for z in rootsets]
        p=next((tuple(z[:2]) for z in images if len(z)>1),None)
        if p is None:break
        w=w+mergeword[p]
        assert sum(len({follow(V,x,w) for x in z}) for z in rootsets)<sum(map(len,images))
    return block,w,mergeword
def refine(F,out):
    p=canon(out)
    while True:
        proj=canon((p[x],*(p[a[x]] for a in F)) for x in range(len(p)))
        if proj==p:return p
        p=proj
def close_min(F,colors):
    # Brute force all partitions in independent restricted-growth order.
    for p in partitions(colors):
        if all(all(len({p[f[x]] for x in range(len(p)) if p[x]==z})==1 for z in set(p)) for f in F):
            return max(p)+1,p
    raise AssertionError
@functools.lru_cache(None)
def partitions(colors):
    def visit(p,masks):
        k=len(p)
        if k==len(colors):yield p;return
        c=1<<colors[k]
        for j,m in enumerate(masks):
            if not (c&m):
                n=list(masks);n[j]|=c
                yield from visit(p+(j,),tuple(n))
        yield from visit(p+(len(masks),),masks+(c,))
    return sorted(visit((),()),key=lambda p:max(p))
def model(actions,n,k,brute=True):
    V=tuple(tuple(a[r*k]//k for r in range(n)) for a in actions)
    C,w,words=stable_partition(V,n)
    R=refine(actions,tuple((C[x//k],follow(actions,x,w)%k) for x in range(n*k)))
    reps=[R.index(c) for c in range(max(R)+1)]
    G=tuple(tuple(R[a[x]] for x in reps) for a in actions)
    B=tuple(C[x//k] for x in reps)
    assert all(R[a[x]]==g[R[x]] for a,g in zip(actions,G) for x in range(n*k))
    width,plan=close_min(G,B)
    expanded=tuple(plan[R[x]] for x in range(n*k))
    assert all(len({expanded[x] for x in range(r*k,(r+1)*k)})==k for r in range(n))
    assert all(len({expanded[a[x]] for x in range(n*k) if expanded[x]==z})==1 for a in actions for z in set(expanded))
    if brute:assert width==close_min(actions,tuple(x//k for x in range(n*k)))[0]
    return dict(stable_block=C,word=w,types=R,quotient=G,width=width,old_total=n*k,reduced_total=len(reps),
                has_one_time_unstable_merge=any(C[x]!=C[y] and pair(x,y) in words for x,y in combinations(range(n),2)),
                tag_classes=expanded)
def actions_for(n,k):
    for v in product(range(n),repeat=n):
        for u in product(tuple(permutations(range(k))),repeat=n):
            yield tuple(k*v[i]+u[i][h] for i in range(n) for h in range(k))
def audit():
    totals={};counts=Counter();witness=None
    for n,k in [(1,2),(2,2),(3,2),(1,3),(2,3)]:
        states=list(actions_for(n,k));counts_here=Counter()
        for F in combinations_with_replacement(states,2):
            d=model(F,n,k);counts_here['systems']+=1
            if len(set(d['stable_block']))>1:
                counts_here['non_synchronizing']+=1
                if d['reduced_total']<d['old_total']:
                    counts_here['non_synchronizing_reduced']+=1
                    if d['has_one_time_unstable_merge'] and witness is None:witness=dict(actions=F,n=n,k=k,result=d)
        totals[f'{n}_profiles_{k}_values']=dict(counts_here)
    rng=random.Random(41409)
    for i in range(160):
        n=4;k=2
        F=tuple(tuple(2*r+(b^h) for r,h in zip([rng.randrange(n) for _ in range(n)],[rng.randrange(k) for _ in range(n)]) for b in range(k)) for _ in range(2))
        model(F,n,k);counts['larger_random']+=1
    ex=tuple(tuple(2*r+(b^h) for r,h in zip(v,f) for b in range(2))
             for v,f in [((0,1,0,0),(0,0,0,0)),((0,1,1,1),(0,1,0,0))])
    dx=model(ex,4,2)
    assert dx['has_one_time_unstable_merge'] and dx['reduced_total']<dx['old_total']
    if witness is None:witness=dict(actions=ex,n=4,k=2,result=dx)
    n=20
    profile=[x%2 for x in range(n)]
    F=tuple(tuple(2*r+(b^(f[i%2])) for i,r in enumerate(profile) for b in (0,1)) for f in ((0,0),(0,1)))
    g=model(F,n,2,False);assert g['reduced_total']==4 and g['width']==4
    return dict(exhaustive=totals,larger_controls=dict(counts),one_time_merge_witness=witness,twenty_profile_clones=g)
if __name__=='__main__':print(json.dumps(audit(),indent=2,sort_keys=True))
