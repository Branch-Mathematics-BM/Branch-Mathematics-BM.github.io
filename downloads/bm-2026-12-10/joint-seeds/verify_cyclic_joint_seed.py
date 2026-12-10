from itertools import product
def refine(h):
    p=len(h);X=list(product(range(p),range(2)))
    labels=[2*a+(a^h[i]) for i,a in X]
    while True:
        keys=[(labels[2*i+a],tuple(sorted((labels[2*((i+1)%p)],labels[2*((i+1)%p)+1])))) for i,a in X]
        canon={};new=[canon.setdefault(k,len(canon)) for k in keys]
        if len(set(new))==len(set(labels)):return X,new
        labels=new
cases=0
for p in range(1,11):
    for h in product(range(2),repeat=p):
        d=next(s for s in range(1,p+1) if all(h[i]==h[(i+s)%p] for i in range(p)))
        X,labels=refine(h)
        assert len(set(labels))==2*d
        groups=[{labels[2*i+a] for i,a in X if (a,a^h[i])==pair} for pair in product(range(2),repeat=2)]
        assert max(map(len,groups))==max(h[:d].count(0),h[:d].count(1))
        cases+=1
print(f'{cases} exact cyclic interfaces passed independent partition refinement.')
