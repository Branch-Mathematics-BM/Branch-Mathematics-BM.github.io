#!/usr/bin/env python3
from collections import Counter,deque
from functools import lru_cache
from itertools import permutations,product,combinations_with_replacement
import json,random
@lru_cache(None)
def inv(p):return tuple(p.index(i) for i in range(len(p)))
def comp(a,b):return tuple(a[b[i]] for i in range(len(b)))
@lru_cache(None)
def perms(k):return tuple(permutations(range(k)))
def gauge(V,Q):
    n=len(V[0]);k=len(Q[0][0]);u=len(V); gph=[[] for _ in range(n)]
    for a,v in enumerate(V):
        for r,s in enumerate(v):
            q=Q[a][r]
            gph[r].append((s,a,q,False));gph[s].append((r,a,q,True))
    for actions in product(perms(k),repeat=u):
        known={};fail=False
        for start in range(n):
            if start in known:continue
            solved=None
            seeds=(tuple(range(k)),) if start==0 else perms(k)
            # Since we enumerate all global action tables, normalize g_0=id
            # by global tag renaming. Other components pick independent seeds.
            for seed in seeds:
                part={start:seed};queue=deque([start]);valid=True
                while queue and valid:
                    r=queue.popleft()
                    for s,a,q,back in gph[r]:
                        p=actions[a]
                        h=comp(inv(p),comp(part[r],q)) if back else comp(p,comp(part[r],inv(q)))
                        if s not in part:part[s]=h;queue.append(s)
                        elif part[s]!=h:valid=False;break
                if valid:solved=part;break
            if solved is None:fail=True;break
            known.update(solved)
        if not fail:
            res=tuple(known[r] for r in range(n))
            assert all(comp(res[s],Q[a][r])==comp(actions[a],res[r])
                       for a,v in enumerate(V) for r,s in enumerate(v))
            return actions,res
    return None
def enumerate_gauges(V,Q):
    n=len(V[0]);k=len(Q[0][0])
    for gg in product(perms(k),repeat=n-1):
        charts=(tuple(range(k)),)+gg
        if all(len({tuple(charts[s][Q[a][r][inv(charts[r])[t]]] for t in range(k))
                    for r,s in enumerate(v)})==1 for a,v in enumerate(V)):
            return charts
    return None
def rooted_orbit(local,start):
    mp={start:0};seq=[start];edges=[]
    for x in seq:
        row=[]
        for a in local:
            y=a[x]
            if y not in mp:mp[y]=len(seq);seq.append(y)
            row.append(mp[y])
        edges.append(tuple(row))
    return tuple(edges),set(seq)
def fixed_width(Q):
    k=len(Q[0][0]);total=Counter()
    for r in range(len(Q[0])):
        unused=set(range(k));local=tuple(a[r] for a in Q);parts=Counter()
        while unused:
            root=min(unused);_,orbit=rooted_orbit(local,root);unused-=orbit
            sig=min(rooted_orbit(local,y)[0] for y in orbit)
            parts[sig]+=1
        total|=parts
    return sum(len(t)*v for t,v in total.items())
@lru_cache(None)
def partitions(n,k):
    def rec(p,masks):
        if len(p)==n*k:yield p;return
        i=1<<(len(p)//k)
        for j,m in enumerate(masks):
            if i&m==0:
                r=list(masks);r[j]|=i
                yield from rec(p+(j,),tuple(r))
        yield from rec(p+(len(masks),),masks+(i,))
    return sorted(rec((),()),key=max)
def exact_width(V,Q):
    n=len(V[0]);k=len(Q[0][0]);F=tuple(tuple(k*v[r]+Q[a][r][b] for r in range(n) for b in range(k)) for a,v in enumerate(V))
    for tag in partitions(n,k):
        ok=True
        for f in F:
            d={}
            for x,z in enumerate(tag):
                w=tag[f[x]]
                if d.setdefault(z,w)!=w:ok=False;break
            if not ok:break
        if ok:return max(tag)+1
def action_basis(n,k):
    return [(v,q) for v in product(range(n),repeat=n) for q in product(perms(k),repeat=n)]
def reset_signatures(V,Q):
    # Each request may have its own target profile, independent of old r.
    assert V and all(len(set(v))==1 for v in V)
    return len({tuple(a[r][x] for a in Q) for r in range(len(V[0])) for x in range(len(Q[0][0]))})
def near_full_example(q):
    # Complete support minus (0,0), then bring both marginal sums to q+1.
    m=[[int(i!=0 or j!=0) for j in range(q)] for i in range(q)]
    for i,j in [(0,1),(0,2),(1,0),(2,0)]+[(i,i) for i in range(3,q)]:
        m[i][j]+=1
    assert all(sum(r)==q+1 for r in m) and all(sum(c)==q+1 for c in zip(*m))
    rows=[]
    while any(m[0]):
        def extend(prefix,used):
            r=len(prefix)
            if r==q:return prefix
            for j in range(q):
                if m[r][j] and j not in used:
                    e=extend(prefix+(j,),used|{j})
                    if e:return e
        p=extend((),set())
        assert p is not None
        for i,j in enumerate(p):m[i][j]-=1
        rows.append(p)
    assert len(rows)==q+1 and not any(any(r) for r in m)
    maps=((0,)*len(rows),(0,)*len(rows))
    signatures=reset_signatures(maps,((tuple(range(q)),)*len(rows),tuple(rows)))
    assert signatures==q*q-1
    return rows
def report():
    exhaust={}; fixed_tests=0; reset_counts=Counter()
    for n,k in [(1,3),(2,3)]:
        tally=Counter()
        for pq in combinations_with_replacement(action_basis(n,k),2):
            V,Q=zip(*pq)
            g=gauge(V,Q);e=exact_width(V,Q)
            assert bool(g)==(e==k)==bool(enumerate_gauges(V,Q))
            if all(v==tuple(range(n)) for v in V):
                assert fixed_width(Q)==e;fixed_tests+=1
            if n==2 and all(len(set(v))==1 for v in V):
                assert reset_signatures(V,Q)==e
                reset_counts[e]+=1
            tally[e]+=1
        exhaust[f'{n}_profiles_{k}_values']=dict(sorted(tally.items()))
    rng=random.Random(80051);larger=Counter()
    for n,k,tests in [(3,3,240),(4,3,80),(3,4,72),(2,5,12)]:
        for i in range(tests):
            V=tuple(tuple(rng.randrange(n) for r in range(n)) for a in range(2))
            Q=tuple(tuple(rng.choice(perms(k)) for r in range(n)) for a in range(2))
            assert bool(gauge(V,Q))==bool(enumerate_gauges(V,Q))
            if n==3 and k==3:assert bool(gauge(V,Q))==(exact_width(V,Q)==k)
            larger[f'{n}_profiles_{k}_values']+=1
    # Two individually conjugate requests; joint relation differs.
    A=((1,0,2),(1,0,2)); B=((1,0,2),(0,2,1));fixed=(0,1)
    pair_width=exact_width((fixed,fixed),(A,B))
    assert pair_width==6==fixed_width((A,B))
    lone=[exact_width((fixed,),(x,)) for x in (A,B)];assert lone==[3,3]
    assert exact_width((fixed,fixed),(((1,0),(1,0)),)*2)==2
    # Move one transient profile to the other under both requests.
    moving=((0,0),(0,0))
    assert exact_width(moving,(A,B))==6 and gauge(moving,(A,B)) is None
    I=(0,1,2);moves_five=((I,I),(I,(1,0,2)))
    assert exact_width(moving,moves_five)==5 and gauge(moving,moves_five) is None
    assert set(reset_counts)=={3,5,6}
    return dict(exhaustive=exhaust,stationary_width_checks=fixed_tests,larger=larger,near_full_constructions={q:near_full_example(q) for q in range(3,13)},constant_update_counts=dict(sorted(reset_counts.items())),
                exchange_failure=dict(fixed=pair_width,separate=lone,parity_width=2,reset_width=6,single_overlap_reset_width=5,native_actions=(A,B)))
if __name__=='__main__':print(json.dumps(report(),indent=2,sort_keys=True))
