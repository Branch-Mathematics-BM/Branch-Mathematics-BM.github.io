from itertools import product

def native(n,x,a,visible):
    # n and n+1 are A and C; 0..n-1 represent B_1..B_n.
    if a=="u": return (x-1 if 0<x<n else n), "-"
    if a=="s": return ((2*n+1-x) if x>=n else x), "-"
    if x>=n: return x,str(x-n)
    return (x,"R") if visible else None

def weak(z,a):
    if a=="u": return 0,"-"
    if a=="s": return 1-z,"-"
    return z,str(z)

def strong_repair(z,t,a):
    if a=="u": return (0,max(0,t-1)),"-"
    if a=="s": return (1-z,t),"-"
    return (z,t),"R" if t else str(z)

def partitions(k,labels=(0,),maximum=0):
    if len(labels)==k:
        yield labels
    else:
        for z in range(maximum+2):
            yield from partitions(k,labels+(z,),max(maximum,z))

def is_weak_native_partition(n,labels):
    rules={}
    for x in range(n+2):
        for a in "usq":
            step=native(n,x,a,False)
            if step is None: continue
            y,val=step
            k=(labels[x],a)
            target=(labels[y],val)
            if rules.setdefault(k,target)!=target:
                return False
    return True

def refine_strong(n):
    labels=[0]*(n+2)
    while True:
        rules={}
        new=[]
        for x in range(n+2):
            sig=tuple((labels[y],out) for y,out in (native(n,x,a,True) for a in "usq"))
            new.append(rules.setdefault(sig,len(rules)))
        if len(set(new))==len(set(labels)):
            return len(rules)
        labels=new

checks=0; enumerated=0
for n in range(1,8):
    best=n+2
    for p in partitions(n+2):
        enumerated+=1
        if is_weak_native_partition(n,p): best=min(best,len(set(p)))
    assert best==n+2

for n in (*range(1,65),127,255):
    assert refine_strong(n)==n+2
    fibers={z:[] for z in (0,1)}
    for x,z in product(range(n+2),range(2)):
        if x>=n and z!=x-n: continue
        fibers[z].append(x)
        for a in "usq":
            legal=native(n,x,a,False)
            if legal is not None:
                y,val=legal
                zz,actual=weak(z,a)
                assert actual==val and (y<n or zz==y-n)
            y,val=native(n,x,a,True)
            got,actual=strong_repair(z,x+1 if x<n else 0,a)
            assert got[1]==(y+1 if y<n else 0) and actual==val
            assert y<n or got[0]==y-n
            checks+=1
    assert all(len(f)==n+1 for f in fibers.values())
print(f"PASS: {enumerated} native partitions and {checks} weak/strong transition checks.")
