#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import product

ZERO=Q(0); HALF=Q(1,2)
NOMINAL=(0,1,0,2,1,3,2,3)

def tables(n):
    for edges in product(range(n),repeat=2*n):
        seen=1
        for i,j in enumerate(edges):
            if i//2>=seen or j>seen: break
            if j==seen: seen+=1
        else:
            if seen==n: yield edges

def rows(edges):
    out=[[] for _ in range(len(edges)//2)]
    out[0].append((-1,0))
    for k,dst in enumerate(edges):
        out[dst].append((k//2,k%2))
    return out

def solve_policy(incoming, policy, rules):
    result=[]
    for start in range(len(incoming)):
        u=start; a=Q(1); b=ZERO; seen={}
        while u>=0 and u not in seen:
            seen[u]=(a,b)
            u,kind=incoming[u][policy[u]]
            if u>=0:
                slope,offset=rules[kind]
                b+=a*offset
                a*=slope
        if u<0:
            result.append(b)
        else:
            A,B=seen[u]
            result.append(B+A*(b-B)/(A-a))
    return result

def extreme(incoming,rules,choose):
    policy=[0]*len(incoming)
    def value(v,e):
        p,kind=e
        r,c=rules[kind]
        return ZERO if p<0 else r*v[p]+c
    while True:
        v=solve_policy(incoming,policy,rules)
        changes=0
        for q,row in enumerate(incoming):
            best=choose(range(len(row)),key=lambda j:value(v,row[j]))
            if value(v,row[best])!=v[q]:
                policy[q]=best; changes+=1
        if not changes:
            assert all(v[q]==choose(value(v,j) for j in row) for q,row in enumerate(incoming))
            return v

def evaluate(edges,a,b,out=None):
    incoming=rows(edges)
    L=extreme(incoming,((a,0),(b,1-b)),min)
    H=extreme(incoming,((b,0),(a,1-a)),max)
    errs=[(max(ZERO,h-HALF),max(ZERO,HALF-l)) for l,h in zip(L,H)]
    if out is None:
        out=tuple(int(e[1]<e[0]) for e in errs)
    return max(e[z] for e,z in zip(errs,out)),out,tuple(zip(L,H))

def scan(n,a,b):
    best=None; wins=[]; ct=0
    for edges in tables(n):
        ct+=1
        value,*_=evaluate(edges,a,b)
        if best is None or value<best: best=value; wins=[]
        if value==best: wins.append(edges)
    return ct,best,wins

def main():
    configs=[
        (Q(13,20),Q(17,25),Q(71,558),1),
        (Q(3,5),Q(7,10),Q(11,58),1),
        (Q(1,2),Q(3,4),Q(1,4),148),
        (Q(2,5),Q(7,10),Q(1,5),130),
    ]
    for a,b,expected,count in configs:
        opt=[]
        for n,c in zip(range(1,5),(1,12,216,5248)):
            k,v,w=scan(n,a,b)
            assert k==c
            opt.append((v,w))
        best=min(v for v,w in opt)
        assert best==expected and opt[-1][0]==best and len(opt[-1][1])==count
        nominal=evaluate(NOMINAL,a,b,(0,0,1,1))[0]
        tuned=evaluate(NOMINAL,a,b)[0]
        one=evaluate((0,1,0,1),a,b)[0]
        last2=evaluate((0,1,2,3,0,1,2,3),a,b)[0]
        assert nominal==(1-a)/(1-a*b)-HALF
        assert tuned==nominal
        if count==1: assert opt[-1][1]==[NOMINAL]
        if a==Q(1,2): assert one==last2==best and nominal==Q(3,10)
        if a==Q(2,5): assert one==last2==best and nominal==Q(1,3)
        minstates=next(i+1 for i,(v,w) in enumerate(opt) if v==best)
        assert minstates==(4 if count==1 else 2)
        print(f"[{a},{b}] opt {best} min states {minstates} 4-state winners {count} old {nominal} last-1 {one} last-2 {last2}",flush=True)
    # Exact cuts at the fixed included rate 2/3; no inverse endpoint is reached.
    x=HALF
    for k in range(1,150):
        x=Q(3,2)*x if x<=Q(2,3) else (3*x-1)/2
        assert 0<x<1 and x.denominator==2**(k+1)
    print("PASS: 21908 exact graph evaluations and 149 inverse-cut checks",flush=True)
if __name__=="__main__": main()
