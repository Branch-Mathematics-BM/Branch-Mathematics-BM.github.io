from fractions import Fraction as F
from itertools import product

def frontier(d,x,y):
    z=F(1,d*d); t=1-z
    assert z<=x<=1 and z<=y<=1
    s=y-z*x-t*(1-x)
    return s<=0 or s*s<=4*z*t*x*(1-x)

def witness(d,a,b):
    # Unnormalized sparse vectors sqrt(d)(a*p_j+b*q_j).
    L=a*a+b*b+F(2*a*b,d)
    S=[{},{}]
    for j in range(d):
        V={}
        for i in range(d):
            p=(i,i,j);q=(i,j,i)
            V[p]=V.get(p,0)+a; V[q]=V.get(q,0)+b
        for (r,x,y),v in V.items():
            for (s,u,w),z in V.items():
                k=F(v*z,d*d)/L
                if y==w:
                    key=(r,x,s,u)
                    S[0][key]=S[0].get(key,0)+k
                if x==u:
                    key=(r,y,s,w)
                    S[1][key]=S[1].get(key,0)+k
    c=F(1,d)
    expect=((a+c*b)**2/L,(b+c*a)**2/L)
    assert frontier(d,*expect) and frontier(d,*expect[::-1])
    x,y=expect
    z=c*c
    q=y-z*x-(1-z)*(1-x)
    assert q>=0 and q*q==4*z*(1-z)*x*(1-x)
    for branch,f in zip(S,expect):
        eta=(f-c*c)/(1-c*c)
        for i,j,k,l in product(range(d),repeat=4):
            target=(eta/d if i==j and k==l else 0)
            target+=(1-eta)/d**2 if i==k and j==l else 0
            assert branch.get((i,j,k,l),0)==target
        for i,j in product(range(d),repeat=2):
            assert sum(branch.get((i,k,j,k),0) for k in range(d))==(c if i==j else 0)
    return expect

count=0
for d in range(2,8):
    for a,b in product((0,1,2,5),repeat=2):
        if not a and not b: continue
        witness(d,a,b); count+=1
    f=(1+F(1,d))/2
    assert witness(d,1,1)==(f,f)
    assert (f-F(1,d*d))/(1-F(1,d*d))==F(d+2,2*(d+1))
    assert not frontier(d,(f+1)/2,(f+1)/2)

to_f=lambda eta:F(1,4)+F(3,4)*eta
high=to_f(F(3,4)); mixed=to_f(F(3,8))
assert not frontier(2,high,high) and frontier(2,mixed,mixed)
fstar=to_f(F(2,3))
assert 2*(high-fstar)==F(1,8)
assert frontier(2,high-F(1,16),high-F(1,16))
assert not frontier(2,high-F(1,17),high-F(1,17))
print(f"PASS: {count} exact Choi boundary matrices, six symmetric limits and the 1/8 flagged repair.")
