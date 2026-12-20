import csv, hashlib, itertools, json, sys, urllib.request
from datetime import datetime, timedelta
from decimal import Decimal
from pathlib import Path

URL = "https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-CO_Boulder_14_W.txt"
SHA = "66863f27832be77e646944022e4085a1135799853430e428c4d27939593b48af"
raw = Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else urllib.request.urlopen(URL,timeout=40).read()
assert hashlib.sha256(raw).hexdigest() == SHA
begin=datetime(2024,1,1)
data={}
for line in raw.decode("ascii").splitlines():
    row=line.split()
    t=datetime.strptime(row[1]+row[2],"%Y%m%d%H%M")-timedelta(hours=1)
    v=Decimal(row[29])
    assert t not in data and int(v*1000)==v*1000
    data[t]=int(v*1000) if v>=0 else None

mask=(1,2,3,7,8,9)
designs=((), ((0,12),), ((0,6),(6,12)), ((0,6),(6,12),(2,9)))
names=("visible","whole","halves","halves_crossing")
stats={key:{s:0 for s in ("clear","forced","ambiguous")} for key in names}
separate={}
per_window=[]
skipped=missing_slots=absent_slots=0
solutions=list(itertools.product((0,1),repeat=len(mask)))
def monotone_floyd(edges):
    D=[[0 if a==b else 10000 for b in range(13)] for a in range(13)]
    for a,b,w in edges: D[a][b]=min(D[a][b],w)
    for i in range(13):
        for a in range(13):
            step=D[a][i]
            for b in range(13): D[a][b]=min(D[a][b],step+D[i][b])
    return D

for h in range(0,8784,12):
    times=[begin+timedelta(hours=h+j) for j in range(12)]
    values=[data.get(t) for t in times]
    absent_slots+=sum(t not in data for t in times)
    missing_slots+=sum(t in data and data[t] is None for t in times)
    if None in values:
        skipped+=1
        continue
    for threshold in (80,150,250):
        actual=[int(v<threshold) for v in values]
        candidates=[]
        for free in solutions:
            word=actual[:]
            for j,b in zip(mask,free): word[j]=b
            candidates.append(word)
        for k in (3,4):
            outcomes=[]
            true=any(all(actual[a:a+k]) for a in range(13-k))
            for name,design in zip(names,designs):
                eligible=[w for w in candidates if all(sum(w[a:b])==sum(actual[a:b]) for a,b in design)]
                flags={any(all(w[a:a+k]) for a in range(13-k)) for w in eligible}
                edges=[]
                for j,x in enumerate(actual):
                    edges.extend([(j,j+1,1),(j+1,j,0)] if j in mask else [(j,j+1,x),(j+1,j,-x)])
                for a,b in design:
                    total=sum(actual[a:b]);edges.extend([(a,b,total),(b,a,-total)])
                D=monotone_floyd(edges)
                assert all(D[i][i]==0 for i in range(13))
                yes=any(D[a][a+k]==k for a in range(13-k))
                D=monotone_floyd(edges+[(a,a+k,k-1) for a in range(13-k)])
                no=all(D[i][i]==0 for i in range(13))
                assert yes==(True in flags) and no==(False in flags) and true in flags
                label="ambiguous" if yes and no else "forced" if yes else "clear"
                stats[name][label]+=1
                sk=f"{threshold}_run{k}"
                cell=separate.setdefault(sk,{}).setdefault(name,[0,0,0])
                cell[("clear","forced","ambiguous").index(label)]+=1
                outcomes.append(label)
            per_window.append([times[0].isoformat()+"Z",threshold,k,int(true),*outcomes])
if len(sys.argv)>2:
    with open(sys.argv[2],"w",newline="") as f:
        w=csv.writer(f);w.writerow(["block_start_utc","threshold_milli_vwc","target_run","observed_alert",*names]);w.writerows(per_window)
print(json.dumps({"sha256":SHA,"input_rows":len(data),"missing_measurements":missing_slots,"absent_hours":absent_slots,"excluded_windows":skipped,"included_windows":732-skipped,"queries_per_design":len(per_window),"counts":stats,"cell_order":["clear","forced","ambiguous"],"by_threshold_run":separate},indent=2))
