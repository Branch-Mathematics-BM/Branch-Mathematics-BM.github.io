import csv, hashlib, io, itertools, json, sys, urllib.request
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime, timedelta
from decimal import Decimal
from pathlib import Path

BASE="https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/CRNH0203-2024-"
SOURCES={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"}
def run(spec):
    station,folder=spec
    SHA=SOURCES[station]
    url=BASE+station+".txt"
    raw=(Path(folder)/(station+".txt")).read_bytes() if folder else urllib.request.urlopen(url,timeout=45).read()
    assert hashlib.sha256(raw).hexdigest()==SHA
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
    result={"station":station,"source":url,"source_sha256":SHA,"input_rows":len(data),"missing_measurements":missing_slots,"absent_hours":absent_slots,"excluded_windows":skipped,"included_windows":732-skipped,"queries_per_design":len(per_window),"counts":stats,"by_threshold_run":separate}
    return result,per_window,names

if __name__=="__main__":
    folder=sys.argv[1] if len(sys.argv)>1 else None
    with ProcessPoolExecutor(max_workers=3) as pool:
        records=list(pool.map(run,[(s,folder) for s in SOURCES]))
    raw=io.StringIO(newline="")
    writer=csv.writer(raw)
    writer.writerow(["station","block_start_utc","threshold_milli_vwc","target_run","observed_alert",*records[0][2]])
    for summary,rows,_ in records:
        for row in rows: writer.writerow([summary["station"],*row])
    csv_bytes=raw.getvalue().encode()
    if len(sys.argv)>2: Path(sys.argv[2]).write_bytes(csv_bytes)
    print(json.dumps({"all_queries_csv_sha256":hashlib.sha256(csv_bytes).hexdigest(),"raw_query_rows":sum(len(r[1]) for r in records),"cell_order":["clear","forced","ambiguous"],"stations":[r[0] for r in records]},indent=2))
