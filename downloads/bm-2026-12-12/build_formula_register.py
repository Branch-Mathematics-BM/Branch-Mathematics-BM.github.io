"""Occurrence index for the frozen edition, not a theorem detector."""
import csv
import hashlib
import re
from pathlib import Path

def source(name, expected):
    raw=Path(name).read_bytes()
    sha=hashlib.sha1(f'blob {len(raw)}\0'.encode()+raw, usedforsecurity=False).hexdigest()
    if sha!=expected:
        raise SystemExit(f'wrong edition for {name}: {sha}')
    return raw.decode()

text=source('V1.md','595ef7739f513d3dc944f733aca4e80327222636')
dep=source('dependency-map.md','bdefd03a16536c60ed82aaea79374fd472b4a77b')
lines=text.split('\n')
h=''; n=m=0; i=0
reviewed=[('V1-D002','V1-D003','factorization'),
          ('V1-D004','V1-D004','partial definedness'),
          ('V1-D005','V1-D008','set exactification'),
          ('V1-D009','V1-D012','dynamic and indexed descent'),
          ('V1-D013','V1-D014','joint refinement'),
          ('V1-D015','V1-D023','metric and successor bounds'),
          ('V1-D024','V1-D027','completion and path lifting')]
def review(ref):
    return next((topic for a,b,topic in reviewed if a<=ref<=b),'unreviewed in this pass')
with open('formula_occurrences.tsv','w',encoding='utf-8',newline='') as out:
    w=csv.writer(out,delimiter='\t',lineterminator='\n')
    w.writerow(['id','first_line','last_line','section','tex','coverage_in_this_pass'])
    while i<len(lines):
        s=lines[i]
        if re.match(r'^#{1,5} ',s):
            h=s.split(' ',1)[1]
        if s.strip()==r'\[':
            j=i+1
            while j<len(lines) and lines[j].strip()!=r'\]':
                j+=1
            if j==len(lines):assert False,('unclosed display',i+1)
            n+=1; ref=f'V1-D{n:03d}'
            w.writerow([ref,i+1,j+1,h,' '.join(lines[i+1:j]).strip(),review(ref)])
            i=j+1
            continue
        for a in re.findall(r'\\\((.*?)\\\)',s):
            m+=1
            w.writerow([f'V1-I{m:04d}',i+1,i+1,h,a,'inventory only; review via linked claim'])
        i+=1
with open('numbered_claim_index.tsv','w',encoding='utf-8',newline='') as out:
    w=csv.writer(out,delimiter='\t',lineterminator='\n')
    w.writerow(['id','title','existing_numbered_dependencies','existing_proof_basis','new_audit_status'])
    found=[]
    for line in dep.splitlines():
        if re.match(r'^\| T\d\d \|',line):
            row=[s.strip() for s in line.strip('|').split('|')]
            assert len(row)==4
            found.append(row[0])
            item={'T01':'verified set-level and finite replay','T11':'verified total and partial one-step descent; wider T11 not classified here','T55':'verified declared fixed-point form; exact finite replay on two binary Branches'}
            w.writerow(row+[item.get(row[0],'dependency map recorded; independent audit pending')])
assert n==185 and found==[f'T{i:02d}' for i in range(1,56)]
print(f'{n} display occurrences; {m} delimited single-line inline occurrences; {len(found)} numbered source results')
