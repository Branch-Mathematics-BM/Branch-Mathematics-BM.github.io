"""Offline adaptive acquisition on NOAA USCRN hourly02, 10 cm VWC."""
from pathlib import Path
from datetime import datetime,timedelta
from fractions import Fraction
from hashlib import sha256
import json
from collections import Counter
from random import Random

HOUR=timedelta(hours=1)
SITES=('FL_Sebring_23_SSE','FL_Titusville_7_E')
HASHES={
 (2024,SITES[0]):'1d112e04fc3ca297bdd911a5a918f9c8c23e8870a384fbdfcc50abbb099f3600',
 (2024,SITES[1]):'2c5fced0c5d53a23a25d37e5d949db8234ab6073a6331d934b44eba929c735bd',
 (2025,SITES[0]):'24fc7468603185c37b871b8e117a626c93221d2030e9e2055cf19fb63dd85de4',
 (2025,SITES[1]):'453c6af8ab92f0cd92ce6043688afc6791cb59cbbe39049beb361dc18a8f3900',
}

def load(year,site):
    data=Path(f'CRNH0203-{year}-{site}.txt').read_bytes()
    assert sha256(data).hexdigest()==HASHES[year,site], 'NOAA source version differs'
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
        stats.append((min(0,quantile(ds,1,200)),max(0,quantile(ds,199,200))))
    return threshold,stats

def guard(n,get,threshold,stats):
    reads=[]; alerts=[]; band={}
    for t in range(n):
        h=t-reads[-1] if reads else 24
        if h<24:
            lo,hi=stats[h-1]
            if last+hi<threshold or last+lo>=threshold:
                band[t]=last+lo,last+hi
                alerts.append(last<threshold)
                continue
        reads.append(t)
        last=get(t)
        alerts.append(last<threshold)
    return reads,alerts,band

def periodic(n,get,threshold,indices):
    reads=[];alerts=[]
    for t in range(n):
        if t in indices:reads.append(t);last=get(t)
        alerts.append(last<threshold)
    return reads,alerts,{}

def score(series,outputs,threshold):
    totals=Counter(reads=0,false=0,missed=0,undetected=0,dry=0,episodes=0,breaches=0,up_breaches=0,down_breaches=0)
    delays=[]
    for s,(reads,alerts,band) in zip(series,outputs,strict=True):
        totals['reads']+=len(reads)
        prev=False; start=None; found=False
        for i,(v,a) in enumerate(zip(s,alerts,strict=True)):
            d=v<threshold
            totals['dry']+=d
            totals['false']+=a and not d
            totals['missed']+=d and not a
            if d and not prev:
                totals['episodes']+=1;start=i;found=False
            if d and a and not found:delays.append(i-start);found=True
            if prev and not d:totals['undetected']+=not found
            if i in band:
                lo,hi=band[i]
                totals['up_breaches']+=v>hi
                totals['down_breaches']+=v<lo
                totals['breaches']+=(v<lo or v>hi)
            prev=d
        if prev:totals['undetected']+=not found
    return dict(totals,delay_mean=round(sum(delays)/len(delays),4) if delays else None,delay_max=max(delays,default=None))

def replay(site):
    calibration,cal_audit=load(2024,site)
    threshold,stats=fit(calibration)
    data,audit=load(2025,site)
    rng=Random(47)
    grouped={key:[] for key in ('guard','matched',1,2,4,8,12,24)}
    for s in data:
        touched=[]
        def read(i):touched.append(i);return s[i]
        readings,predicted,band=guard(len(s),read,threshold,stats)
        assert touched==readings
        seen=set(readings)
        altered=[v if i in seen else rng.randrange(1001) for i,v in enumerate(s)]
        assert guard(len(s),altered.__getitem__,threshold,stats)==(readings,predicted,band)
        grouped['guard'].append((readings,predicted,band))
        m=len(readings); n=len(s)
        indices={j*n//m for j in range(m)}
        assert len(indices)==m
        grouped['matched'].append(periodic(n,s.__getitem__,threshold,indices))
        for step in (1,2,4,8,12,24):
            grouped[step].append(periodic(n,s.__getitem__,threshold,range(0,n,step)))
    return dict(threshold_millivwc=threshold,delta_bounds_1h=stats[0],delta_bounds_23h=stats[-1],
        calibration=cal_audit,holdout=audit,policies={str(key):score(data,val,threshold) for key,val in grouped.items()})

def self_test():
    assert quantile([9,3,5,7],1,4)==3
    x=[60,45,49,52,60,48,53]
    fixed=periodic(len(x),x.__getitem__,50,{0,2,4,6})
    q=score([x],[fixed],50)
    assert (q['false'],q['missed'],q['undetected'],q['delay_max'])==(1,2,1,1)
    probe=[70,70,70,55,55,49,49]
    reads,alerts,_=guard(len(probe),probe.__getitem__,50,[(-2,2)]*23)
    assert reads==[0] and not any(alerts), 'skips never secretly see probe data'
    vals=[51,49]
    o=guard(2,vals.__getitem__,50,[(-2,2)]*23)
    assert o[:2]==([0,1],[False,True])

if __name__=='__main__':
    self_test()
    print(json.dumps({site:replay(site) for site in SITES},indent=2))
