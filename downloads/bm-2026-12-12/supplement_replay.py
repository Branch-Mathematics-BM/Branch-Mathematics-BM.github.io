"""Exact supplemental replay. Python standard library plus SymPy 1.14."""
from fractions import Fraction as F
from itertools import product
from collections import Counter
import sympy as S

def strict_price(c):
    t=S.symbols('t')
    J=(S.Rational(17,2)-15*t+S.Rational(17,2)*t**2)*(9+t**2)/(1+t**2)**2
    polynomial=S.Poly(15*t**4-136*t**3+360*t**2-136*t-135,t)
    assert S.cancel(S.diff(J,t)-polynomial.as_expr()/(1+t*t)**3)==0
    intervals=[(S.Rational(a),S.Rational(b)) for a,b in [('-0.428','-0.427'),('1.1331774435','1.1331774437')]]
    # The exact polynomial isolates exactly two real roots in total.
    all_intervals=polynomial.intervals()
    assert len(all_intervals)==2 and sum(x[1] for x in all_intervals)==2
    for lo,hi in intervals: assert polynomial.count_roots(lo,hi)==1
    # Certify a narrow minimum interval by positive rational monotone factor bounds.
    lo,hi=intervals[1]
    bounds=[]
    for l,r in intervals:
        sq_lo=min(l*l,r*r);sq_hi=max(l*l,r*r)
        a=S.Rational(17,2)
        bounds.append(((a-15*r+a*sq_lo)*(9+sq_lo)/(1+sq_hi)**2,
                       (a-15*l+a*sq_hi)*(9+sq_hi)/(1+sq_lo)**2))
    L,U=bounds[1]
    assert U<min(bounds[0][0],S.Rational(17,2))
    assert S.Rational('4.76470')<L<U<S.Rational('4.76471')
    assert S.limit(J,t,S.oo)==S.Rational(17,2)
    assert S.Rational('1.72929')<(85-S.sqrt(6649))/2<S.Rational('1.72931')
    c['exact strict-price quartic and rational enclosures']+=1

def projections(c):
    n=3
    for k,s,w in product(tuple(a for a in product(range(1,4),repeat=n) if sorted(a)==list(a)),
                         tuple(a for a in product(range(1,4),repeat=n) if sorted(a,reverse=True)==list(a)),
                         product(range(-1,2),repeat=n)):
        if not any(w):continue
        unit=sum(x*x for x in w)
        H=[[F(i==j)-F(2*w[i]*w[j],unit) for j in range(n)] for i in range(n)]
        for r in range(1,n):
            Q=[[sum(H[i][j]*H[l][j] for j in range(r)) for l in range(n)] for i in range(n)]
            wts=tuple(a*b for a,b in zip(k,s))
            assert all(sum(x*x for x in Q[i])==Q[i][i] for i in range(n))
            direct=sum(k[i]*s[j]*Q[i][j]**2 for i,j in product(range(n),repeat=2))
            linear=sum(wts[i]*Q[i][i] for i in range(n))
            corr=sum((k[i]-k[j])*(s[j]-s[i])*Q[i][j]**2 for i in range(n) for j in range(i+1,n))
            optimum=sum(sorted(wts)[:r])
            assert direct==linear+corr and corr>=0 and linear>=optimum
            c['oppositely ordered spectrum decomposition']+=1

def symbolic_models(c):
    x,y,z,t,a,r,A,k,c0,e,n,mu,kappa,Om=S.symbols('x y z t a r A k c e n mu kappa Om',real=True)
    xyz=(x,y,z)
    def grad(f):return S.Matrix([S.diff(f,b) for b in xyz])
    def div(f):return sum(S.diff(p,b) for p,b in zip(f,xyz))
    def curl(f):return S.Matrix([S.diff(f[(i+2)%3],xyz[(i+1)%3])-S.diff(f[(i+1)%3],xyz[(i+2)%3]) for i in range(3)])
    def lap(f):return sum(S.diff(f,b,2) for b in xyz)
    def chk(name,*equations):
        assert all(S.trigsimp(S.simplify(v))==0 for v in equations),name
        c[name]+=len(equations)
    radius=x*x+y*y+z*z+a*a
    phi=-mu/radius**S.Rational(1,2)
    chk('galactic central force',*(-grad(phi)+mu*S.Matrix(xyz)/radius**S.Rational(3,2)))
    theta=S.symbols('theta',real=True)
    v=S.Matrix([r*S.cos(Om*t),r*S.sin(Om*t),0])
    chk('galactic circular kinematics',*(v.diff(t,2)+Om**2*v), v.dot(v)-r*r)
    u=S.Matrix([S.sin(z)+S.cos(y),S.sin(x)+S.cos(z),S.sin(y)+S.cos(x)])
    chk('ABC field divergence, curl, diffusion',div(u),*(curl(u)-u),*(S.Matrix([lap(p) for p in u])+u))
    chk('ABC field stationary Euler',*(u.jacobian(xyz)*u-grad(u.dot(u)/2)))
    avg=sum(S.integrate(p*p,(x,0,2*S.pi),(y,0,2*S.pi),(z,0,2*S.pi)) for p in u)/((2*S.pi)**3*2)
    chk('ABC mean energy', avg-S.Rational(3,2))
    q=S.Matrix([x,y,z])
    qs=S.Matrix([x*S.cos(Om*t)-y*S.sin(Om*t),x*S.sin(Om*t)+y*S.cos(Om*t),z])
    chk('qubit rotation and norm',*(qs.diff(t)-Om*S.Matrix([0,0,1]).cross(qs)),qs.dot(qs)-q.dot(q))
    D=1-e*S.cos(theta)
    pos=S.Matrix([a*(S.cos(theta)-e),a*S.sqrt(1-e**2)*S.sin(theta)])
    dtime=lambda Y:Y.diff(theta)*n/D
    vel=dtime(pos); acc=dtime(vel)
    chk('Kepler acceleration',*(acc+n*n*pos/D**3))
    chk('Kepler energy and angular momentum',vel.dot(vel)/2-a*a*n*n/D+a*a*n*n/2,pos[0]*vel[1]-pos[1]*vel[0]-a*a*n*S.sqrt(1-e*e))
    rv=S.Matrix(xyz);rs=rv.dot(rv)
    f=-mu*rv/rs**S.Rational(3,2)
    chk('Kepler tidal derivative',*(f.jacobian(xyz)-mu*(3*rv*rv.T/rs-S.eye(3))/rs**S.Rational(3,2)))
    wave=A*S.cos(k*z-c0*k*t)
    E=S.Matrix([wave,0,0]); B=S.Matrix([0,wave/c0,0])
    chk('plane wave Maxwell equations',div(E),div(B),*(B.diff(t)+curl(E)),*(E.diff(t)-c0*c0*curl(B)))
    T=1+A*S.exp(-2*kappa*t)*S.cos(x)*S.cos(y)
    chk('heat surface',T.diff(t)-kappa*lap(T),
        S.integrate(T-1,(x,0,2*S.pi),(y,0,2*S.pi)),
        S.integrate((T-1)**2,(x,0,2*S.pi),(y,0,2*S.pi))/(4*S.pi*S.pi)-A*A*S.exp(-4*kappa*t)/4)

if __name__=='__main__':
    c=Counter()
    strict_price(c); projections(c); symbolic_models(c)
    for k,v in sorted(c.items()): print(f'{k}: {v}')
    print('Total comparisons:',sum(c.values()))
