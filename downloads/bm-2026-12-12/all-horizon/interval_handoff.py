"""Exact rational two-state all-finite-word reachability certificates."""
from fractions import Fraction as F
from itertools import combinations
from collections import deque
from functools import lru_cache

def rational(x):
    if type(x) not in (int,F): raise ValueError("exact rational data required")
    return F(x)

def one(x):
    x=rational(x)
    if not 0<=x<=1: raise ValueError("probability outside unit interval")
    return x

def inputs(seed, actions):
    p=one(seed)
    rows=tuple((one(a),one(b)) for a,b in actions)
    return p,rows

def endpoints(p, actions):
    """Least closed forward invariant interval (lo,hi); includes the seed."""
    return _endpoints(*inputs(p,actions))

@lru_cache(maxsize=4096)
def _endpoints(p,K):
    # Halfplanes A*lo+B*hi<=C. Every map is q -> a+(b-a)q.
    cons=[(-1,0,0),(0,1,1),(1,-1,0),(1,0,p),(0,-1,-p)]
    for a,b in K:
        t=b-a
        if t>=0:
            cons.extend(((1-t,0,a),(0,t-1,-a)))
        else:
            cons.extend(((1,-t,a),(t,-1,-a)))
    vertices=[]
    for (a,b,c),(d,e,f) in combinations(cons,2):
        z=a*e-b*d
        if z:
            lo=F(c*e-b*f)/z; hi=F(a*f-c*d)/z
            if all(u*lo+v*hi<=w for u,v,w in cons):
                vertices.append((lo,hi))
    if not vertices: raise AssertionError("unit interval supplies feasible constraint")
    return min(vertices,key=lambda x:x[1]-x[0])

def supports(p, actions):
    """First finite action word reaching each exact positive support."""
    return dict(_supports(*inputs(p,actions)))

@lru_cache(maxsize=4096)
def _supports(p,K):
    vis={(1 if p<1 else 0)|(2 if p>0 else 0):()}
    queue=deque(vis)
    while queue:
        x=queue.popleft()
        for i,row in enumerate(K):
            hit=0
            for j,y in enumerate(row):
                if x>>j&1:
                    hit|=(1 if y<1 else 0)|(2 if y>0 else 0)
            if hit not in vis:
                vis[hit]=vis[x]+(i,);queue.append(hit)
    return tuple(vis.items())

def mass(p,mask):
    return ((1-p) if mask&1 else 0)+(p if mask&2 else 0)

def risk(p, actions, scope, fail):
    if type(scope) is not int or not 0<scope<=3 or type(fail) is not int or fail<0 or fail&~scope:
        raise ValueError("scope/failure mask")
    p,K=inputs(p,actions)
    lo,hi=endpoints(p,K)
    support_paths=supports(p,K)
    zeros=[word for tag,word in support_paths.items() if not tag&scope]
    least=min(mass(lo,scope),mass(hi,scope))
    if zeros:
        return ((lo,hi),least,None,min(zeros,key=lambda w:(len(w),w)))
    # Denominator may vanish at an *unattained* hull endpoint. In two states
    # this only happens for a singleton scope, for which the ratio is constant.
    if scope in (1,2):
        upper=F(bool(fail))
    else:
        upper=max(mass(lo,fail),mass(hi,fail))
    return ((lo,hi),least,upper,None)

def choose(p, actions, scope, values, tolerance):
    """Find a fixed scalar center minimizing worst risk at every finite word."""
    p,K=inputs(p,actions)
    base=risk(p,K,scope,0)
    L,U=base[0]
    if base[3] is not None: return None,base
    tol=rational(tolerance)
    if len(values)!=2 or tol<0:raise ValueError("values or tolerance")
    vals=tuple(map(rational,values))
    xs={vals[i] for i in range(2) if scope>>i&1}
    def option(left):
        center=left+tol
        bad=sum(1<<i for i in range(2) if scope>>i&1 and abs(vals[i]-center)>tol)
        if scope==3: upper=max(mass(L,bad),mass(U,bad))
        else: upper=F(bool(bad))
        return upper, center
    upper, c=min(map(option,xs))
    return c, ((L,U),base[1],upper,None)
