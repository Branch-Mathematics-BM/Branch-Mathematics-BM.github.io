"""Scalar shared slope, free group intercepts. No numerical optimization required.
For interval-valued abscissae the slope must be nonnegative.
"""
from collections import defaultdict
from dataclasses import dataclass
from fractions import Fraction as F
from math import inf, isfinite
from itertools import permutations

@dataclass(frozen=True)
class Row:
    name: str
    group: str
    x: object
    z: object
    e: object = 0
    a: object = 0

def groups(rows):
    by = defaultdict(list)
    for r in rows:
        assert r.a >= 0 and r.e >= 0
        by[r.group].append(r)
    return by

def inequalities(rows):
    for block in groups(rows).values():
        for i, j in permutations(block, 2):
            yield (i.z-i.e-j.z-j.e, i.x+i.a-j.x+j.a, (i.name, j.name))

def bounds(rows, extra=0, positive=False):
    """End values, then supporting rows. Reversed ends mean impossible."""
    assert extra >= 0 and (positive or all(not r.a for r in rows))
    lo, hi, pl, ph = (F(0) if positive else -inf), inf, (), ()
    for c,d,ids in inequalities(rows):
        v = c-2*extra
        if d>0 and v/d>lo:
            lo, pl = v/d, ids
        if d<0 and v/d<hi:
            hi, ph = v/d, ids
        if d==0 and v>0:
            return inf,-inf,ids,()
    return lo,hi,pl,ph

def forecast(rows, group, x, extra=0, positive=False):
    """Return the exact outer envelope when the target lies to the right.
    A missing target group implies an unconstrained intercept.
    """
    lo,hi,p,q = bounds(rows,extra,positive)
    if lo>hi:
        raise ValueError('No common completion')
    target=groups(rows)[group]
    if not target:
        return -inf,inf,()
    assert x>=max(r.x+r.a for r in target)
    def term(s,d):
        return s*d if d else 0
    L,i=max((r.z-r.e-extra+term(lo,x-r.x-r.a),r.name) for r in target)
    U,j=min((r.z+r.e+extra+term(hi,x-r.x+r.a),r.name) for r in target)
    return L,U,tuple(dict.fromkeys(p+q+(i,j)))

def repair(rows,positive=False):
    """Smallest extra vertical halfwidth for feasibility. The search for
    supports uses floats. Re-evaluate the bound and check all rows exactly
    when the supplied coordinates and widths are rational.
    """
    assert positive or all(not r.a for r in rows)
    left, right=[],[]
    best,source=0,()
    for c,d,ids in inequalities(rows):
        if d==0 or (positive and d<0):
            if c/2>best:
                best,source=c/2,ids
        if d:
            (left if d>0 else right).append((float(c),float(d),c,d,ids))
    if left and right:
        a,b=max(((u,v) for u in left for v in right),
                key=lambda ij:(ij[0][1]*ij[1][0]-ij[1][1]*ij[0][0])/(ij[0][1]-ij[1][1]))
        cost=(a[3]*b[2]-b[3]*a[2])/(2*(a[3]-b[3]))
        if cost>best:
            best,source=cost,tuple(dict.fromkeys(a[4]+b[4]))
    l,h,*_=bounds(rows,best,positive)
    if any(isinstance(r.x,float) for r in rows):
        assert l<=h+1e-8
    else:
        assert l<=h
    return best,l,h,source

def examples():
    def make(g,z0,z1,e):
        return [Row(g+str(i),g,F(i),F(z),F(e)) for i,z in enumerate((z0,z1))]
    four=make('C',0,0,'1/8')+make('D',0,1,'1/8')
    six=make('A',0,'1/2','1/4')+make('B',0,'-1/4','1/4')+make('T',0,'3/8','1/4')
    return four,six

if __name__=='__main__':
    four,six=examples()
    for rr in (four,six):
        print('Example size',len(rr),'repair',repair(rr))
        for n in [None]+rr:
            t=[r for r in rr if r!=n]
            print('Omit',n.name if n else '-',bounds(t),end=' ')
            if len(rr)==6:
                l,u,w=forecast(t,'T',F(2))
                print(l,u,u-l,w)
            else:
                print()

