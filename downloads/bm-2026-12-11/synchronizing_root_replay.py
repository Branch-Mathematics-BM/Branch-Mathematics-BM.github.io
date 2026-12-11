#!/usr/bin/env python3
"""Exact checks for receiver-aware finite Roots under total fiber permutations."""
from collections import Counter,deque
from itertools import combinations,combinations_with_replacement,product
import json,random
def action(v,p):
    return tuple(2*v[r]+(b^p[r]) for r in range(len(v)) for b in (0,1))
def reset_word(actions,n):
    initial=(1<<n)-1
    words={initial:()}; queue=deque([initial])
    while queue:
        key=queue.popleft()
        if key.bit_count()==1:return words[key]
        for i,g in enumerate(actions):
            mask=0
            for r in range(n):
                if key>>r&1:mask|=1<<(g[r*2]//2)
            if mask not in words:
                words[mask]=words[key]+(i,);queue.append(mask)
    return None
def conflict_reverse(actions,n):
    bad={(2*r,2*r+1) for r in range(n)}
    back={p:[] for p in combinations(range(2*n),2)}
    for p in back:
        x,y=p
        for g in actions:
            u,v=g[x],g[y]
            if u!=v:back[tuple(sorted((u,v)))].append(p)
    todo=deque(bad)
    while todo:
        for p in back[todo.popleft()]:
            if p not in bad:bad.add(p);todo.append(p)
    return bad
def canonical(xs):
    values={};out=[]
    for y in xs:
        if y not in values:values[y]=len(values)
        out.append(values[y])
    return tuple(out)
def rooted_trace(actions,seed):
    states=len(actions[0]); ret=[]
    for x in range(states):
        for i in seed:x=actions[i][x]
        ret.append(x%2)
    prev=canonical(ret)
    while True:
        nxt=canonical([(prev[x],*(prev[g[x]] for g in actions)) for x in range(states)])
        if nxt==prev:return prev
        prev=nxt
def each_partition(n):
    def rec(p,hi,left):
        if not left:
            if all(p[2*r]!=p[2*r+1] for r in range(n)):yield p
            return
        for z in range(hi+2):
            yield from rec(p+(z,),max(hi,z),left-1)
    yield from rec((0,),0,2*n-1)
PART={n:sorted(each_partition(n),key=lambda p:max(p)) for n in range(1,4)}
def brute(actions,n):
    for p in PART[n]:
        ok=True
        for g in actions:
            maps={}
            for x,z in enumerate(p):
                q=p[g[x]]
                if maps.setdefault(z,q)!=q:ok=False;break
            if not ok:break
        if ok:return max(p)+1
def check(actions,n,with_brute):
    w=reset_word(actions,n)
    bad=conflict_reverse(actions,n)
    def ok(u,v):return (min(u,v),max(u,v)) not in bad
    witness=None
    for b,a,c in product(range(2*n),repeat=3):
        if ok(a,b) and ok(b,c) and not ok(a,c):witness=(a,b,c);break
    assert (w is None)==(witness is not None)
    if w is None:return None,witness
    p=rooted_trace(actions,w)
    assert p==rooted_trace(actions,(0,)+w+(len(actions)-1,))
    for x,y in combinations(range(2*n),2): assert (p[x]==p[y])==ok(x,y)
    width=max(p)+1
    if with_brute:assert width==brute(actions,n)
    return width,None
def audit():
    out={}
    for n in range(1,4):
        lib=[action(v,k) for v in product(range(n),repeat=n) for k in product(range(2),repeat=n)]
        ctr=Counter()
        for aa in combinations_with_replacement(lib,2):
            w,wit=check(aa,n,True);ctr[f'width_{w}' if w is not None else 'nonreset']+=1
        out[n]=dict(sorted(ctr.items()))
    tests=0; ran=random.Random(1126)
    for n in (4,5,8,13,21):
        for ri in range(80):
            # Above eight states no need to explore an exponential subset BFS
            # in random non-synchronizing examples: enforce a reset or an
            # invariant 2-color separation, then use independently chosen pairs.
            maps=[]
            for a in range(3):
                v=[ran.randrange(n) for _ in range(n)] if ri%2==0 else [r%2+2*ran.randrange((n+1-r%2)//2) for r in range(n)]
                if ri%2==0 and a==0:v=[0]*n
                maps.append(action(v,[ran.randrange(2) for _ in range(n)]))
            if n>8 and ri%2:continue
            w,wit=check(maps,n,False);assert (w is not None)==(ri%2==0);tests+=1
    assert sum(sum(d.values()) for d in out.values())==23575
    realized=0
    for n in range(1,22):
        r=action([0]*n,[0]*n)
        for k in range(1,n+1):
            profile_classes=[i if i<k else 0 for i in range(n)]
            cycle=action([(j+1)%k for j in profile_classes],[int(j==0) for j in profile_classes])
            w,_=check((r,cycle),n,False)
            assert w==2*k;realized+=1
    a=action((0,0,2),(0,1,0))
    w,wit=check((a,),3,True)
    assert w is None
    return dict(exhaustive_two_request_cases=out,larger_seeded_checks=tests,constructive_realized_width_cases=realized,
                nonreset_nonreversible_example=dict(profile_map=[0,0,2],flips=[0,1,0],nontransitivity_witness=wit))
if __name__=='__main__':print(json.dumps(audit(),sort_keys=True,indent=2))
