"""Offline adaptive acquisition on NOAA USCRN hourly02, 10 cm VWC."""
from pathlib import Path
from datetime import datetime,timedelta
from fractions import Fraction
from hashlib import sha256
import json
from collections import Counter
from random import Random

HOUR=timedelta(hours=1)
SITES=('FL_Everglades_City_5_NE','GA_Brunswick_23_S','SC_McClellanville_7_NE')
LOCK='7fc2fa0314298bac4b102f50c46e3692fc8a7aaf1f5cae4d7c14cb56ede4be16'
HASHES = dict((name,digest) for digest,name in map(str.split,Path('MANIFEST.sha256').read_text().splitlines()))
assert sha256(Path('preregister.txt').read_bytes()).hexdigest()==LOCK==HASHES['preregister.txt']

def load(year,site):
    name=f'CRNH0203-{year}-{site}.txt'
    data=Path(name).read_bytes()
    assert sha256(data).hexdigest()==HASHES[name], 'NOAA source version differs'
    prev=None; segments=[]; current=[]; counts=Counter()
    for row in data.decode('ascii').splitlines():
        fields=row.split()
        hh=int(fields[2][:2]); mm=int(fields[2][2:])
        assert mm==0 and 0<=hh<=24
        t=datetime.strptime(fields[1],'%Y%m%d')+hh*HOUR
        if prev is not None:
            assert t>prev
            if t-prev!=HOUR:
                counts['missing_timestamp']+=int((t-prev)/HOUR)-1
                if current:segments.append(current);current=[]
        prev=t
        v=1000*Fraction(fields[29])
        assert v.denominator==1
        counts['rows']+=1
        if v==-99000:
            counts['missing_value']+=1
            if current:segments.append(current);current=[]
        else:
            assert 0<=v<=1000
            current.append(int(v))
    if current:segments.append(current)
    counts.update(segments=len(segments),valid=sum(map(len,segments)),short_segments=sum(len(s)<24 for s in segments))
    return segments,dict(counts)

def quantile(series,num,den):
    data=sorted(series)
    return data[(len(data)*num+den-1)//den-1]

def fit(segments):
    threshold=quantile((x for s in segments for x in s),1,4)
    stats=[]
    for h in range(1,24):
        ds=[s[i+h]-s[i] for s in segments for i in range(len(s)-h)]
        stats.append((min(0,quantile(ds,1,200)),max(0,quantile(ds,199,200))) if ds else None)
    return threshold,stats

def policy(n,get,th,bounds,g,mode,phase=0):
    # Root = last sampled value + time; calendar mode also uses external clock.
    reads=[]; flags=[]
    for t in range(n):
        age=t-reads[-1] if reads else g
        force=t==0 or (mode in ('fixed','backbone') and t%g==phase)
        if mode!='fixed' and not force:
            band=bounds[age-1] if age<g else None
            force=band is None or last+band[0]<th<=last+band[1]
        if force:
            last=get(t);reads.append(t)
        flags.append(last<th)
    return reads, flags

def spells(s,th):
    starts=[]; start=None
    for i,v in enumerate(s):
        if v<th and start is None:start=i
        if v>=th and start is not None:starts.append((start,i));start=None
    if start is not None:starts.append((start,len(s)))
    return starts

def capcheck(n,reads,g):
    assert reads[0]==0 and n-1-reads[-1]<g
    assert all(0<b-a<=g for a,b in zip(reads,reads[1:]))

def replay(data,th,bounds,g,mode,phase=0):
    rng=Random(2350)
    tally=Counter(reads=0,long=0,long_hit=0,short=0,short_hit=0,false=0,missed=0)
    dlong=[];dshort=[];all_reads=[]
    for s in data:
        seen=[]
        def sample(t):
            seen.append(t)
            return s[t]
        reads, flags=policy(len(s),sample,th,bounds,g,mode,phase)
        assert seen==reads
        capcheck(len(s),reads,g)
        r=set(reads)
        altered=[v if i in r else rng.randrange(1001) for i,v in enumerate(s)]
        assert policy(len(s),altered.__getitem__,th,bounds,g,mode,phase)==(reads,flags)
        tally['reads']+=len(r)
        for i,f in enumerate(flags):
            dry=s[i]<th
            tally['false']+=f and not dry
            tally['missed']+=dry and not f
        for a,b in spells(s,th):
            delay=next((t-a for t in range(a,b) if t in r),None)
            key='long' if b-a>=g else 'short'
            tally[key]+=1
            if delay is not None:
                tally[key+'_hit']+=1
                (dlong if key=='long' else dshort).append(delay)
            if key=='long':assert delay is not None and delay<g
        all_reads.append(r)
    def delays(ds):
        return dict(sum=sum(ds),count=len(ds),max=max(ds,default=None))
    return dict(tally,long_delay=delays(dlong),short_delay=delays(dshort)),all_reads

def self_test():
    from itertools import product
    cases=0
    for n in range(1,10):
        for bits in product((0,1),repeat=n):
            for g in range(2,6):
                for mode in ('fixed','rolling','backbone'):
                    reads, _=policy(n,bits.__getitem__,1,[(-1,1),(0,0)]*12,g,mode)
                    capcheck(n,reads,g)
                    for a,b in spells(bits,1):
                        if b-a>=g:assert any(a<=t<a+g for t in reads)
                    cases+=1
    s=[51,60,60,60,45,51,51,51,51,51,51,51,51]
    pres={}
    for mode in ('fixed','rolling','backbone'):
        r,_=policy(len(s),s.__getitem__,50,[(-2,2)]*23,4,mode)
        pres[mode]=r
    assert 4 in pres['fixed'] and 4 not in pres['rolling']
    assert len(pres['rolling'])>len(pres['fixed']) and 4 in pres['backbone']
    fixed=lambda x:policy(len(x),x.__getitem__,1,[],4,'fixed')
    assert fixed([1,1,1,1,1])==fixed([1,0,0,0,1])
    assert fixed([1,0,0,0,0])[1][-1] is True
    return dict(cases=cases,pulse=s,pulse_reads=pres)

def main():
    res=dict(self_tests=self_test(),sites={})
    for site in SITES:
        try:
            calibration,cal_audit=load(2024,site)
            data,audit=load(2025,site)
        except FileNotFoundError as e:
            res['sites'][site]=dict(skipped=str(e));continue
        cur=res['sites'][site]=dict(calibration=cal_audit,holdout=audit)
        if not calibration or not data:
            cur['skipped']='no valid observations in one or both years';continue
        th,bounds=fit(calibration)
        cur.update(threshold_millivwc=th,delta_bounds=bounds,cap={})
        for g in (2,4,8,12,24):
            phases=[replay(data,th,bounds,g,'fixed',p) for p in range(g)]
            fixedsets=phases[0][1]
            rolling,_=replay(data,th,bounds,g,'rolling')
            backbone,backsets=replay(data,th,bounds,g,'backbone')
            assert all(a<=b for a,b in zip(fixedsets,backsets,strict=True))
            assert backbone['short_hit']>=phases[0][0]['short_hit']
            cur['cap'][g]=dict(fixed=[p[0] for p in phases],rolling=rolling,backbone=backbone)
    print(json.dumps(res,indent=2))

if __name__=='__main__':
    main()
