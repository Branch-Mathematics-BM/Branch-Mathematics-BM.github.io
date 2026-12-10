#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import product
from argparse import ArgumentParser
R=Q(2,3)
T=Q(1,2)
Z=Q(0)
C=(Z,1-R)
def candidates(edges):
    rows=[[] for _ in range(len(edges)//2)]
    rows[0].append((-1,0))
    for k,dst in enumerate(edges):
        rows[dst].append((k//2,k%2))
    return rows

def solve_policy(rows,policy):
    result=[]
    for start in range(len(rows)):
        u=start
        a,b=Q(1),Z
        seen={}
        while u>=0 and u not in seen:
            seen[u]=(a,b)
            u,c=rows[u][policy[u]]
            if u>=0:
                b+=a*C[c]
                a*=R
        if u<0:
            result.append(b)
        else:
            A,B=seen[u]
            result.append(B+A*(b-B)/(A-a))
    return result

def optimum(rows,minimum):
    policy=[0]*len(rows)
    def step(v,j): return Z if j[0]<0 else R*v[j[0]]+C[j[1]]
    pick=min if minimum else max
    while True:
        v=solve_policy(rows,policy)
        changed=False
        for i,row in enumerate(rows):
            best=pick(range(len(row)),key=lambda j:step(v,row[j]))
            if step(v,row[best])!=v[i]:
                policy[i]=best
                changed=True
        if not changed:
            assert all(v[i]==pick(step(v,j) for j in row) for i,row in enumerate(rows))
            return v

def evaluate(edges, labels=None):
    rows=candidates(edges)
    L,H=optimum(rows,True),optimum(rows,False)
    low=[max(Z,high-T) for high in H]
    high=[max(Z,T-lo) for lo in L]
    if labels is None: labels=tuple(int(b<a) for a,b in zip(low,high))
    return max(b if i else a for a,b,i in zip(low,high,labels)), list(zip(L,H)), labels

def rooted_canonical(edges,n):
    seen=1
    for i,j in enumerate(edges):
        if i//2>=seen or j>seen: return False
        if j==seen: seen+=1
    return seen==n

def reachable(edges,labels=None):
    order=[0]; ids={0:0}; out=[]
    for u in order:
        for j in edges[2*u:2*u+2]:
            if j not in ids: ids[j]=len(order); order.append(j)
            out.append(ids[j])
    return tuple(out),None if labels is None else tuple(labels[u] for u in order)

def scan(n):
    best=None; count=0; winners=[]
    for edges in product(range(n),repeat=2*n):
        if not rooted_canonical(edges,n): continue
        count+=1
        d,_,_=evaluate(edges)
        if best is None or d<best: best=d; winners=[]
        if d==best: winners.append(edges)
    return count,best,winners

def baseline(k):
    shift=tuple((2*i+a)%(2**k) for i in range(2**k) for a in (0,1))
    grid=tuple(round(R*i+(2**k-1)*b) for i in range(2**k) for b in C)
    edges, labels=reachable(grid,tuple(int(i>Q(2**k-1,2)) for i in range(2**k)))
    return evaluate(shift)[0],evaluate(edges,labels)[0],evaluate(edges)[0],len(edges)//2

def main():
    p=ArgumentParser()
    p.add_argument('--states',type=int,default=4,choices=range(1,5))
    for n in range(1,p.parse_args().states+1):
        ct,b,w=scan(n)
        assert (ct,b,len(w)) == {
            1:(1,Q(1,2),1), 2:(12,Q(1,6),1),
            3:(216,Q(1,6),15), 4:(5248,Q(1,10),1),
        }[n]
        if n==4:
            assert w[0]==(0,1,0,2,1,3,2,3)
            assert evaluate(w[0])[2]==(0,0,1,1)
        print(n,ct,b,len(w),w[0],evaluate(w[0]),flush=True)
    assert baseline(1)==(Q(1,6),Q(1,2),Q(1,2),1)
    assert baseline(2)==(Q(1,6),Q(1,6),Q(1,6),3)
    for k in (1,2): print("baseline",k,baseline(k),flush=True)
if __name__=="__main__": main()
