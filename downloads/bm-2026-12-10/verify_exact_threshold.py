import unittest
from fractions import Fraction as F

A,B=F(33,50),F(337,1000)
T,U=F(873,2000),A*(1-B)

def cut_list(t,a=A,b=B):
    assert a+b<1
    out=[]
    while 0<=t<1 and t not in out:
        out.append(t)
        if t<=a:
            t=t/a
        elif t>=1-b:
            t=(t-(1-b))/b
        else:
            break
    return out

def verify(t, cuts, table, accept):
    boundaries=sorted({F(0),F(1),*cuts})
    starts=sorted(set(boundaries+[ (l+r)/2 for l,r in zip(boundaries,boundaries[1:]) ]+
                      [p+d*F(1,10**8) for p in cuts for d in (-1,1) if 0<=p+d*F(1,10**8)<=1]))
    count=0
    nexts=[(x,sum(x>p for p in cuts)) for x in starts]
    for _ in range(11):
        following=[]
        for x,s in nexts:
            assert (x>t)==accept[s], (x,s,t)
            assert s==sum(x>p for p in cuts), (x,s,cuts)
            following.extend(((A*x,table[0][s]),(1-B+B*x,table[1][s])))
            count+=1
        nexts=following
    return count

class Tests(unittest.TestCase):
    def test_bits_and_edges(self):
        self.assertEqual(cut_list(T),[T,F(291,440)])
        self.assertEqual(cut_list(A*A),[A*A,A])
        self.assertEqual(cut_list(U),[U,1-B,F(0)])
        self.assertEqual(cut_list(F(1)),[])
        n=verify(T,cut_list(T),([0,0,1],[2,2,2]),[False,True,True])
        n+=verify(U,cut_list(U),([0,1,1,2],[2,3,3,3]),[False,False,True,True])
        print(f'{n:,} exact forward class and alert checks')
    def test_arbitrarily_large_finite(self):
        mid=(A+(1-B))/2
        for n in range(65):
            self.assertEqual(cut_list(A**n*mid),[A**k*mid for k in reversed(range(n+1))])
    def test_infinite_overlap_example(self):
        x=F(1,2)
        for k in range(1,129):
            x=4*x/3 if x<=F(3,4) else (4*x-1)/3
            self.assertTrue(0<x<1)
            self.assertEqual(x.denominator,3**k)
    def test_distinct_initial_states_are_observable(self):
        self.assertEqual(A*(1-B),U)
        self.assertGreater(A*(1-B+B*F(1,10**8)),U)

if __name__=='__main__':
    unittest.main(verbosity=2)
