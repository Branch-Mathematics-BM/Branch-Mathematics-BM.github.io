from fractions import Fraction as F
from itertools import product
from collections import Counter
from interval_handoff import endpoints,supports,risk,choose,mass
C=Counter()
def iterate(p,word):
    for a,b in word:p=(1-p)*a+p*b
    return p
# Independent explicit action word enumeration and native matrix step, plus
# rational finite-horizon outer endpoint witness from contraction.
for d in range(1,5):
    vals=tuple(F(k,d) for k in range(d+1))
    K=tuple(product(vals,repeat=2))
    for p,A,B in product(vals,K,K):
        actions=(A,B)
        lo,hi=endpoints(p,actions)
        reached={iterate(p,w) for h in range(6) for w in product(actions,repeat=h)}
        assert lo<=min(reached)<=max(reached)<=hi
        assert all(lo<=iterate(x,[a])<=hi for a in actions for x in (lo,hi))
        slopes=[abs(x-y) for x,y in actions if abs(x-y)<1]
        if slopes:
            rho=max(slopes)
            opt={p,1-p} if (1,0) in actions else {p}
            m,M=min(opt),max(opt)
            # A complement is a zero-cost isometry in this oracle.
            for _ in range(12):
                out=opt|{iterate(x,[a]) for x in (m,M) for a in actions if abs(a[0]-a[1])<1}
                if (1,0) in actions:out|={1-u for u in tuple(out)}
                m,M=min(out),max(out)
            assert lo<=m<=M<=hi and m-lo<=rho**12 and hi-M<=rho**12
        else:
            assert (lo,hi)==(min(reached),max(reached))
        expected={int(x<1)+2*int(x>0) for x in reached}
        sup=supports(p,actions)
        assert set(sup)==expected
        C['reachable endpoints and supports']+=1
        for scope in (1,2,3):
            for bad in range(4):
                if bad&~scope:continue
                bounds,least,worst,path=risk(p,actions,scope,bad)
                assert bounds==(lo,hi)
                assert least==min(mass(lo,scope),mass(hi,scope))
                if any(mass(x,scope)==0 for x in reached):
                    assert worst is None and mass(iterate(p,tuple(actions[i] for i in path)),scope)==0
                else:
                    assert path is None and all(F(mass(x,bad))/mass(x,scope)<=worst for x in reached)
                C['risk and finite zero checks']+=1
        for scope,tol in product((1,2,3),(F(0),F(1,2),F(1))):
            center,result=choose(p,actions,scope,(0,2),tol)
            if center is None:
                assert any(mass(x,scope)==0 for x in reached)
            else:
                inside=[x for i,x in enumerate((0,2)) if scope>>i&1]
                pts=sorted({x+s*tol for x in inside for s in (-1,1)})
                pts+= [(a+b)/2 for a,b in zip(pts,pts[1:])]
                if scope==3:
                    oracle=min(max(sum(y for z,y in zip((0,2),(1-x,x)) if abs(z-c)>tol) for x in (lo,hi)) for c in pts)
                else:oracle=0
                assert result[2]==oracle
            C['optimal fixed chance centers']+=1
# Finite positive mass but zero infimum: u -> u/2 from 1.
assert risk(1,((0,F(1,2)),),2,2)==((0,1),0,1,None)
# Finite failure at word length 1: reset to 0.
assert risk(1,((0,0),),2,2)==((0,1),0,None,(0,))
# Any bounded test can pass while infinite fails: p_n=1-(1-δ)^n.
n=1000; delta=F(1,10000)
assert iterate(0,((delta,1),)*n)<F(1,10)
assert risk(0,((delta,1),),3,2)[2]==1
# Three-state exact coordinate extrema hide correlation; finite reachable set
# has start plus one reset law, which allows independent exact enumeration.
a=(F(1,2),F(1,4),F(1,4)); b=(0,F(1,2),F(1,2)); fake=(F(1,4),F(1,2),F(1,4))
assert sum(fake)==1 and all(min(x,y)<=z<=max(x,y) for x,y,z in zip(a,b,fake))
assert {x[1]/(x[1]+x[2]) for x in (a,b)}=={F(1,2)} and fake[1]/(fake[1]+fake[2])==F(2,3)
for k,v in C.items():print(f'{k}: {v}')
print('Three-state box counterexample and finite/limit edge fixtures passed.')
print('Total enumerated comparisons:',sum(C.values()))
