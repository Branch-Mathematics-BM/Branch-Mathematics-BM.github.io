#!/usr/bin/env python3
"""Independent slot search and constructive replay of exact prefix horizons."""
def limit(d):
    return 0 if d==0 else 3*d*d-2*d+2

def exhaustive(d):
    # mode, phase (0 fresh, 1/2 inside a round, 3 may switch), idle count, balance
    frontier={(0,0,0,0)}
    slots=visits=0
    while frontier:
        visits+=len(frontier)
        next_states=set()
        for mode,phase,j,b in frontier:
            sign=1 if mode==0 else -1
            step=0 if phase==3 else phase
            nb=b+(sign if step!=1 else -sign)
            if j+abs(nb)<=d:
                next_states.add((mode,step+1,j,nb))
            if phase==3 and j+1+abs(b)<=d:
                next_states.add((1-mode,0,j+1,b))
        if not next_states:
            return slots,visits
        frontier=next_states
        slots+=1
        assert slots<=limit(d)+1

def witness(d):
    if d==0:
        return ''
    b=0; sign=1; chunks=[]
    s=d-1
    for j in range(1,s+1):
        dest=sign*(d-j)
        rounds=(dest-b)*sign
        assert rounds>=1
        chunks += [('XYX' if sign==1 else 'YXY')*rounds, '-']
        b=dest; sign=-sign
    rounds=(sign*(d-s)-b)*sign
    assert rounds>=1
    chunks.append(('XYX' if sign==1 else 'YXY')*rounds)
    return ''.join(chunks)

if __name__=='__main__':
    visits=0
    for d in range(26):
        got,c=exhaustive(d)
        assert got==limit(d), (d,got)
        visits+=c
    slots=0
    for d in range(101):
        w=witness(d); j=b=0
        assert len(w)==limit(d)
        for i,x in enumerate(w):
            j+=int(x=='-'); b+=int(x=='X')-int(x=='Y')
            assert j+abs(b)<=d
            if i>=2:
                assert 'X' in w[i-2:i+1] and 'Y' in w[i-2:i+1]
        slots+=len(w)
    print(f'{visits:,} independent slot states; {slots:,} constructive slots checked.')
