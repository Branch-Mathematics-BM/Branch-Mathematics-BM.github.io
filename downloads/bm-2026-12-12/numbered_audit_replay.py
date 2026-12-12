from itertools import product
from collections import Counter
from fractions import Fraction as F
import json

def parts(n):
    if n==0:yield ();return
    for p in parts(n-1):
        for v in range(max(p,default=-1)+2):yield p+(v,)

def constant(keys,vals):
    seen={}
    for k,v in zip(keys,vals):
        if seen.setdefault(k,v)!=v:return False
    return True

def t53():
    count=Counter()
    for n in (2,3):
        Y=range(2)
        X=range(n)
        xy=tuple(product(X,Y))
        for r,s,f,k in product(tuple(parts(n)),tuple(parts(2)),product(X,repeat=n),product(range(3),repeat=2*n)):
            codes=[(r[x],s[y]) for x,y in xy]
            quot=tuple(sorted(set(codes)))
            joint=[]
            for i,(x,y) in enumerate(xy):
                block={z:0 for z in quot}
                for yy,p in enumerate((k[i],2-k[i])):
                    block[(r[f[x]],s[yy])]+=p
                joint.append(tuple(block[z] for z in quot))
            beta=[]
            for i,(x,y) in enumerate(xy):
                beta.append(tuple(sum(p for yy,p in enumerate((k[i],2-k[i])) if s[yy]==b) for b in sorted(set(s))))
            expected=constant(r,[r[f[a]] for a in X]) and constant(codes,beta)
            got=constant(codes,joint)
            assert got==expected
            count['T53 mixed closure sufficiency and converse']+=1
            if got:count['T53 closed cases']+=1
    # On nonproduct legal input with no common y, converse for r can fail.
    # Legal diagonal worlds, observe y exactly, r constant would close anyway;
    # use r=(0,0,1,1), legal only (x,x); y distinguishes all four.
    r=(0,0,1,1); f=(0,2,0,2)
    assert not constant(r,[r[f[x]] for x in range(4)])
    assert len({(r[x],x) for x in range(4)})==4
    return count

def t44():
    u=list(product((0,1),repeat=2))
    rels=[set(v for j,v in enumerate(u) if m>>j&1) for m in range(1,16)]
    count=Counter()
    for A,B,C in product(rels,repeat=3):
        agreed={v for _,v in A}=={u for u,_ in B} and {v for _,v in B}=={u for u,_ in C}
        glob={(a,b,c,d) for a,b,c,d in product((0,1),repeat=4) if (a,b) in A and (b,c) in B and (c,d) in C}
        projected=({(a,b) for a,b,c,d in glob},{(b,c) for a,b,c,d in glob},{(c,d) for a,b,c,d in glob})
        assert agreed==(projected==(A,B,C))
        count['T44 full join projection comparisons']+=1
        if agreed:count['T44 separator-consistent cases']+=1
    Eq={(0,0),(1,1)}; Ne={(0,1),(1,0)}
    for n in range(3,11):
        miss=[]
        for a in product((0,1),repeat=n):
            v=list(zip(a,a[1:]+a[:1]))
            if all(e in Eq for e in v[:-1]) and v[-1] in Ne:miss.append(a)
        assert not miss
        count['T25/T49 cyclic fixtures']+=1
    return count

def t26():
    count=Counter()
    for n in range(1,14):
        for a in product((0,1),repeat=n):
            first=a[0] and not a[-1]
            local=any(x and not y for x,y in zip(a,a[1:]))
            assert not first or local
            absorbing=all(x or not y for x,y in zip(a,a[1:]))
            assert not absorbing or bool(first)==local
            count['T26 finite truth histories']+=1
    a=(0,1,0); assert any(x and not y for x,y in zip(a,a[1:])) and not a[0]
    a=(1,0,1); assert any(x and not y for x,y in zip(a,a[1:])) and a[-1]
    return count

def t54_55():
    count=Counter()
    for n in (2,3):
        xs=range(n)
        for row_masks,R,T in product(product(range(2**n),repeat=n),tuple(parts(n)),product((0,1),repeat=n)):
            observable=tuple(frozenset(R[y] for y in xs if mask>>y&1) for mask in row_masks)
            expected=all(not observable[i]&observable[j] or T[i]==T[j] for i,j in product(xs,repeat=2))
            expected2=constant(R,observable)
            # Independent oracle enumerate possible decoder and successor rows.
            m=len(set(R))
            found=any(all(not(row_masks[i]>>j&1) or D[R[j]]==T[i] for i,j in product(xs,repeat=2)) for D in product((0,1),repeat=m))
            # Candidate reduced relation is the push-forward of all edges; compare each row to it directly.
            E={(R[i],R[j]) for i,j in product(xs,repeat=2) if row_masks[i]>>j&1}
            found2=all(((R[i],k) in E)==any((row_masks[i]>>j&1) and R[j]==k for j in xs) for i,k in product(xs,range(m)))
            assert found==expected and found2==expected2
            count['T54 exact relational task decoders']+=1
            count['T55 exact relational closures']+=1
    return count

def nonabelian():
    from itertools import permutations
    G=tuple(permutations(range(3)))
    e=tuple(range(3))
    def mul(a,b):return tuple(a[i] for i in b)
    def inv(a):return tuple(a.index(i) for i in range(3))
    V=range(4)
    chords=((1,2),(1,3),(2,3))
    edges=((0,1),(0,2),(0,3))+chords
    generated={tuple(mul(inv(h[i]),h[j]) for i,j in edges)
               for h in [(e,)+tail for tail in product(G,repeat=3)]}
    c=Counter()
    for labels in product(G,repeat=len(edges)):
        admissible=all(mul(inv(labels[i-1]), labels[j-1])==given for (i,j),given in zip(chords,labels[3:]))
        assert admissible==(labels in generated)
        c["T39/T40 noncommuting group labelings"]+=1
    def matmul(A,B):return tuple(tuple(sum(x*y for x,y in zip(a,b)) for b in zip(*B)) for a in A)
    def matinv(A):
        (a,b),(c,d)=A
        f=F(1,a*d-b*c)
        return ((f*d,-f*b),(-f*c,f*a))
    def trace(A):return A[0][0]+A[1][1]
    mats=[((1,0),(0,1)),((1,1),(0,1)),((2,0),(0,1)),((0,1),(-1,0)),((0,-1),(1,1))]
    for A,B,C,g,h,j in product(mats,repeat=6):
        raw=trace(matmul(matmul(A,B),C))
        a=matmul(matmul(g,A),matinv(h))
        b=matmul(matmul(h,B),matinv(j))
        c1=matmul(matmul(j,C),matinv(g))
        assert trace(matmul(matmul(a,b),c1))==raw
        c["T35 exact rational conjugation comparisons"]+=1
    return c

if __name__=='__main__':
    c=t53()+t44()+t26()+t54_55()+nonabelian()
    print(json.dumps(dict(sorted(c.items())), indent=2))
    print('Comparisons (exclude diagnostic subsets):',sum(v for k,v in c.items() if k not in ('T53 closed cases','T44 separator-consistent cases')))
