#!/usr/bin/env python3
"""Exact boundary-alert transfer benchmark, Python standard library only."""
import argparse
import hashlib
import json
import platform
import random
import sqlite3
import statistics
import tempfile
import time
import zlib
from itertools import product
from pathlib import Path
from fractions import Fraction as F

UP=((0,1,2,3),(0,1,1,2),(2,3,3,3),(0,1,1,1),
    (1,2,2,2),(3,3,3,3),(1,1,1,1),(2,2,2,2))
LO=((0,1,2),(0,0,1),(2,2,2),(0,0,0),(1,1,1))
EDGES=((0,1,1,2),(2,3,3,3))
LOW_EDGES=((0,0,1),(2,2,2))
DUAL=(0,1,2,3,4,2,3,4)
COMP=tuple(tuple(UP.index(tuple(y[s] for s in x)) for y in UP) for x in UP)

def from_word(w, edges, n):
    m=tuple(range(n))
    for e in w:
        m=tuple(edges[e][x] for x in m)
    return m

def code(v,n):
    # Event order is from low bit to high bit; n can be at least 3.
    if v==0:
        return 3
    high=1<<(n-1)
    if v&high:
        return 2 if v==high else 5
    high>>=1
    if v&high:
        return 4 if v==high else 7
    return 6

def proofs():
    found={(UP[0],LO[0]):''}
    todo=[(UP[0],LO[0])]
    for u,l in todo:
        for e in (0,1):
            k=(tuple(EDGES[e][x] for x in u),tuple(LOW_EDGES[e][x] for x in l))
            if k not in found:
                found[k]=found[(u,l)]+'DW'[e];todo.append(k)
    assert set(found)==set(zip(UP,(LO[k] for k in DUAL)))
    keys={tuple(i>=2 for i in (j,EDGES[0][j],EDGES[1][j],EDGES[0][EDGES[1][j]])) for j in range(4)}
    assert len(keys)==4
    ncheck=0
    for n in range(3,15):
        have=set()
        for v in range(1<<n):
            have.add(code(v,n))
            assert UP[code(v,n)]==from_word(((v>>i)&1 for i in range(n)),EDGES,4)
            ncheck+=1
        assert have==set(range(2,8))
    a,b=F(33,50),F(337,1000)
    upcuts=[F(0),a*(1-b),1-b]
    lowcuts=[F(873,2000),F(291,440)]
    for cuts,edges in [(upcuts,EDGES),(lowcuts,LOW_EDGES)]:
        points=[*cuts,F(0),F(1)]
        points+= [(x+y)/2 for x,y in zip(sorted(set(points)),sorted(set(points))[1:])]
        for v in points:
            for w in product((0,1),repeat=7):
                x=v;st=sum(x>c for c in cuts)
                for e in w:
                    x=1-b+b*x if e else a*x;st=edges[e][st]
                    assert st==sum(x>c for c in cuts)
    for i,j,k in product(range(8),repeat=3):
        assert COMP[COMP[i][j]][k]==COMP[i][COMP[j][k]]
    return ncheck

def classify(data,width):
    n=8*width
    return bytes(code(int.from_bytes(data[i:i+width],'little'),n) for i in range(0,len(data),width))

def pack3(data):
    return b''.join(sum(data[i+j]<<(3*j) for j in range(8)).to_bytes(3,'little') for i in range(0,len(data),8))

UNPACK=None
def fingerprint(frames):
    h=hashlib.sha256()
    # All per-frame transfer maps, hence all possible entering states and batched continuations.
    for p in frames:
        h.update(p)
    return h.hexdigest()

def run(args):
    global UNPACK
    UNPACK=[bytes((k>>(3*j))&7 for j in range(4)) for k in range(4096)]
    # Decode 24 bits in two 12-bit chunks to avoid an oversized lookup table.
    def dec3(data):
        out=bytearray()
        for i in range(0,len(data),3):
            k=int.from_bytes(data[i:i+3],'little')
            out.extend(UNPACK[k&4095]);out.extend(UNPACK[k>>12])
        return bytes(out)
    ncheck=proofs()
    stats={'sqlite':sqlite3.sqlite_version,'python':platform.python_version(),'zlib':zlib.ZLIB_RUNTIME_VERSION,
           'devices':args.devices,'frames':args.frames,'events_per_window':args.width*8,
           'repeats':args.repeats,'exact_word_checks':ncheck,'workloads':{}}
    WIDTH=args.width
    N=8*args.devices*WIDTH
    for scenario in ('balanced','sparse_1_in_128','all_dry'):
        rng=random.Random(20261210)
        blocks=[]
        for _ in range(args.frames):
            v=0 if scenario=='all_dry' else rng.getrandbits(N)
            if scenario.startswith('sparse'):
                for _ in range(6):
                    v &= rng.getrandbits(N)
            blocks.append(v.to_bytes(N//8,'little'))
        expected_frames=[classify(p,WIDTH) for p in blocks]
        expected=fingerprint(expected_frames)
        recipes={
            'SQLite bit-packed':(lambda p:p,lambda p:classify(p,WIDTH)),
            'SQLite zlib-6':(lambda p:zlib.compress(p,6),lambda p:classify(zlib.decompress(p),WIDTH)),
            'SQLite BM 3-bit':(lambda p:pack3(classify(p,WIDTH)),dec3),
            'SQLite BM 3-bit + zlib-6':(lambda p:zlib.compress(pack3(classify(p,WIDTH)),6),lambda p:dec3(zlib.decompress(p)))}
        rows={}
        for name,(enc,dec) in recipes.items():
            write=[];query=[]
            for _ in range(args.repeats):
                with tempfile.TemporaryDirectory() as d:
                    db=Path(d)/'benchmark.db'
                    with sqlite3.connect(db) as c:
                        c.execute('PRAGMA page_size=4096')
                        c.execute('CREATE TABLE frames(id INTEGER PRIMARY KEY, data BLOB NOT NULL)')
                        t=time.perf_counter()
                        payload=[enc(p) for p in blocks]
                        c.executemany('INSERT INTO frames VALUES(?,?)',enumerate(payload))
                        c.commit()
                        write.append(time.perf_counter()-t)
                        t=time.perf_counter()
                        actual=[dec(p) for p, in c.execute('SELECT data FROM frames ORDER BY id')]
                        query.append(time.perf_counter()-t)
                        assert actual==expected_frames
                    size=db.stat().st_size
            rows[name]={'payload_bytes':sum(map(len,payload)),'sqlite_bytes':size,
                        'encode_and_write_ms_median':round(1000*statistics.median(write),2),
                        'query_and_decode_ms_median':round(1000*statistics.median(query),2)}
        stats['workloads'][scenario]={'transfer_hash_all_window_starts':expected,'results':rows}
    print(json.dumps(stats,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--devices',type=int,default=512)
    p.add_argument('--frames',type=int,default=256)
    p.add_argument('--width',type=int,default=16,help='Bytes per device window')
    p.add_argument('--repeats',type=int,default=5)
    a=p.parse_args()
    assert a.devices>0 and a.devices%8==0 and a.frames>0 and a.width>0 and a.repeats>0
    run(a)
