#!/usr/bin/env python3
"""Phase-sensitive receiver for pinned EHT M87* CSV data."""
import cmath,csv,hashlib,io,itertools,json,math,pathlib,struct,sys,tarfile
SHA='8fa8964ad5b1c80dd78bc3e023f849bb33312b2d8af95d6718439f529f361911'
Q=2**40
SNR=5
def rad(z):return math.atan2(z.imag,z.real)
def circle(a):return cmath.rect(1,math.radians(a))
def pack(z):return (1,round(Q*z.real),round(Q*z.imag))
def combine(ps):return tuple(map(sum,zip(*ps)))
def one(raw):
    times={}; duplicate=set(); count=0
    for stamp,a,b,u,v,amp,phase,noise in csv.reader(line for line in io.StringIO(raw.decode()) if not line.startswith('#')):
        count+=1
        if a==b or float(noise)<=0 or float(amp)<SNR*float(noise):continue
        x,y=sorted([a,b])
        z=circle(float(phase) if a==x else -float(phase)); m=times.setdefault(stamp,{})
        if (x,y) in m:duplicate.add((stamp,x,y))
        m[x,y]=z
    events={};max_gauge=0;max_conj=0;max_phase_cross=0;checks=0
    for t,edges in sorted(times.items()):
        edges={k:z for k,z in edges.items() if (t,*k) not in duplicate}
        stations=sorted({s for k in edges for s in k})
        # Time-varying, independently assigned station phases (synthetic).
        rng={s:circle(int.from_bytes(hashlib.sha256((t+':'+s).encode()).digest()[:2],'little')/100) for s in stations}
        for a,b,c in itertools.combinations(stations,3):
            ab,bc,ac=edges.get((a,b)),edges.get((b,c)),edges.get((a,c))
            if None in (ab,bc,ac):continue
            z=ab*bc*ac.conjugate()
            zz=(rng[a]*ab*rng[b].conjugate())*(rng[b]*bc*rng[c].conjugate())*(rng[a]*ac*rng[c].conjugate()).conjugate()
            cz=ab.conjugate()*bc.conjugate()*ac
            max_gauge=max(max_gauge,abs(z-zz));max_conj=max(max_conj,abs(z.conjugate()-cz))
            tangle=math.remainder(rad(ab)+rad(bc)-rad(ac),2*math.pi)
            max_phase_cross=max(max_phase_cross,abs(z-cmath.rect(1,tangle)))
            checks+=1
            events.setdefault((a,b,c),{})[t]=z
    summarized={}; max_component_error=0.
    for triangle,m in events.items():
        z=list(m.values()); p=[pack(x) for x in z]; row=combine(p)
        for block in (7,31,127):
            assert combine(list(reversed([combine(p[i:i+block]) for i in range(0,len(p),block)])))==row
        n,ss,tt=row
        assert n<2**32 and max(abs(ss),abs(tt))<2**63
        real=math.fsum(x.real for x in z); imag=math.fsum(x.imag for x in z)
        err=max(abs(ss/Q-real),abs(tt/Q-imag))/n
        assert err<=.5/Q+2e-16
        max_component_error=max(max_component_error,err)
        summarized['/'.join(triangle)]=dict(n=n,cos_fixed=ss,sin_fixed=tt,
                       mean_phase_deg=math.degrees(rad(complex(ss,tt))) if ss or tt else None,
                       resultant_fraction=abs(complex(ss,tt))/(n*Q))
    assert max(max_gauge,max_conj,max_phase_cross)<2e-14
    # Declared binary query-wire comparison excluding identical triangle keys/headers:
    # original already-formed ordered closure phasors as two doubles; packet is u32 + two i64.
    return dict(rows=count,triangles=len(events),measurements=checks,ambiguous_edges_excluded=len(duplicate),
          station_phase_max_change=max_gauge,conjugation_max_error=max_conj,angle_replay_max_error=max_phase_cross,
          max_quantization_error_per_mean_component=max_component_error,phasor_baseline_bytes=checks*struct.calcsize('<dd'),
          packet_bytes=len(events)*struct.calcsize('<Iqq'),fixed_angle_receivers=summarized),events
def main(archive):
    p=pathlib.Path(archive); assert hashlib.sha256(p.read_bytes()).hexdigest()==SHA
    results={}; rows={}
    with tarfile.open(p,'r:gz') as g:
        files=sorted(x for x in g.getnames() if x.endswith('StokesI.csv'));assert len(files)==8
        for path in files:
            key=pathlib.Path(path).name.split('_')
            r,events=one(g.extractfile(path).read())
            key=key[3]+'_'+key[4];results[key]=r;rows[key]=events
    paired={}
    for day in ('095','096','100','101'):
        a=rows[day+'_hi'];b=rows[day+'_lo']; angles=[]
        for t in sorted(a.keys()&b.keys()):
            for stamp in sorted(a[t].keys()&b[t].keys()):
                angles.append(abs(math.degrees(rad(a[t][stamp]*b[t][stamp].conjugate()))))
        v=sorted(angles); n=len(v)
        paired[day]=dict(exact_time_and_triangle_matches=n,median_abs_wrapped_phase_difference_deg=
           (v[n//2]+v[(n-1)//2])/2 if n else None)
    example=rows['101_hi'][('AA','AZ','LM')]['02.46249998']
    assert abs(math.degrees(rad(example))-49.5355)<1e-10
    # The previous amplitude result cannot distinguish this real-case sign flip.
    # A circular moment can, but a reversed time-order sequence with identical phasors cannot be identified.
    a=[circle(0),circle(90)]
    assert combine(list(map(pack,a)))==combine(list(map(pack,a[::-1]))) and a[0]!=a[-1]
    return dict(dataset_url='https://github.com/eventhorizontelescope/2019-D01-01',sha256=SHA,
      source_object='M87*',minimum_each_edge_snr=SNR,files=results,matched_bands=paired,
      example_closure_phase_deg=math.degrees(rad(example)),
      example_conjugated_phase_deg=math.degrees(rad(example.conjugate())),
      output_contract='Counts and means by day/band and oriented triangle only. Packet cannot recover time, distribution, time-aligned cross-band contrasts, or a sky image.')
if __name__=='__main__':print(json.dumps(main(sys.argv[1]),indent=2,sort_keys=True,allow_nan=False))
