import argparse, collections, datetime as dt, gzip, hashlib, json, urllib.request
from pathlib import Path
EXPECTED="bd8daf5f5ff0a709ac63635e669ba19f4d6ee1e330f68e45dd132477a63c3322"
START=dt.datetime(2024,1,1,tzinfo=dt.timezone.utc)
def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("records",help="JSONL or gzip archive produced by the pinned Boulder replay")
    args=ap.parse_args()
    data=Path(args.records).read_bytes()
    if data.startswith(b"\x1f\x8b"):
        data=gzip.decompress(data)
    assert hashlib.sha256(data).hexdigest()==EXPECTED
    rows=[json.loads(x) for x in data.splitlines()]
    monthly=collections.defaultdict(lambda:[0,0,0,0,0,0])
    persistence=collections.defaultdict(list)
    bykey={}
    for t,k,w,e,s,a in rows:
        assert a in s
        key=(t,k,w,e)
        assert key not in bykey
        bykey[key]=s,a
        m=(START+dt.timedelta(hours=e-1)).strftime("%Y-%m")
        v=monthly[m]
        v[0]+=1
        v[1]+=s==[3]
        v[2]+=3 not in s
        if 3 in s and s!=[3]:
            v[3]+=1
            if a==3:
                v[5]+=1
                persistence[(t,k,w)].append(e)
            else:
                v[4]+=1
    # Aggregate again from each contract, for independent accounting checks.
    tally=[0]*6
    for t in [50,100,150]:
        for k in [3,12,24]:
            for w in [168,720]:
                for e in range(w,8785,6):
                    s,a=bykey[(t,k,w,e)]
                    bits=sum(1<<x for x in s)
                    tally[0]+=1
                    tally[1]+=bits==8
                    tally[2]+=bits<8
                    tally[3]+=bits>8
                    tally[4]+=bits>8 and a<3
                    tally[5]+=bits>8 and a==3
    assert tally==[sum(v[i] for v in monthly.values()) for i in range(6)]
    windows=[]
    for key,E in sorted(persistence.items()):
        start=previous=E[0]
        for e in E[1:]+[E[-1]+12]:
            if e!=previous+6:
                windows.append((1+(previous-start)//6,key,start,previous))
                start=e
            previous=e
    windows.sort(reverse=True)
    print(json.dumps({"records_sha256":EXPECTED,
        "columns":["total","certain_cap","ruled_out_cap","unresolved","unresolved_assumed_clear","unresolved_assumed_alert"],
        "totals":tally,"month_of_last_hour":dict(sorted(monthly.items())),
        "longest_unresolved_as_alert_streaks":[{"windows":n,"contract":k,"first_end_hour":a,"last_end_hour":b}
            for n,k,a,b in windows[:8]]},indent=2))
if __name__=="__main__":
    main()
