def lift_bockstein(m, a, lift):
    assert (lift-a)%2==0 and (m*lift)%2==0
    return (m*lift//2)%m

n=0; cases=0
for m in range(2,513,2):
    for a in (0,1):
        v={lift_bockstein(m,a,a+2*k) for k in range(-24,25)}
        assert v=={m//2 if a else 0}
        beta=v.pop()
        lift_possible=any(m*j==0 and (j-a)%2==0 for j in range(-24,25))
        assert lift_possible==(beta==0)
        if a:
            assert beta!=0 and (2*beta)%m==0
            square=beta%2
            assert (square==0)==(m%4==0)
            n+=square==0
        cases+=1
assert lift_bockstein(4,1,1)==2
print(f"PASS: {cases} cellular Bockstein cases; {n} nontrivial classes invisible to the square.")
