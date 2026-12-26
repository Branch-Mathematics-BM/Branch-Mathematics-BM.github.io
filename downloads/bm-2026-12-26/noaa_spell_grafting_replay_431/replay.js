"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const dir=process.argv[2];if(!dir)throw Error("SOURCE_DIRECTORY required");
const full=process.argv.includes("--full");
const pins={FL_Everglades_City_5_NE:"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2",GA_Brunswick_23_S:"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd",SC_McClellanville_7_NE:"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"};
const slots=Array.from({length:24},(_,i)=>String(i).padStart(2,"0")+"00");
const dates=Array.from({length:366},(_,i)=>new Date(Date.UTC(2024,0,1+i)).toISOString().slice(0,10).replaceAll("-",""));
const thresholds=[80,150,250],layouts={contiguous8:[8,9,10,11,12,13,14,15],twoBlock8:[3,4,5,6,15,16,17,18],odd12:[1,3,5,7,9,11,13,15,17,19,21,23]},partitions={halves:[0,12,24],thirds:[0,8,16,24]},caps=[5,11,23,24];
function ok(v,s){if(!v)throw Error(s);}
function pop(n){n>>>=0;let z=0;while(n){n&=n-1;z++;}return z;}
function runs(x){return pop(x&~(x<<1));}
function longest(x){let h=0;while(x){x&=x<<1;h++;}return h;}
const counters={days:0,excluded:0,contracts:0,assignmentChecks:0,blockQueries:0,blockCacheHits:0,blockTables:0,blockDPCells:0,wholeQueries:0,wholeCacheHits:0,exactPairProducts:0,discardedCrossCapPairs:0,resetPairProducts:0,exactCellChecks:0,resetCapMonotonicChecks:0,cachedBlockEntries:0};
const key=(p,s,k,r)=>[p,s,k,r].join(","),decode=x=>x.split(",").map(Number);
function add(M,k,v){if(v)M.set(k,(M.get(k)||0)+v);}
const bc=new Map(),wc=new Map();
function make(a,L){let cacheKey=a.join("")+":"+L;counters.blockQueries++;if(bc.has(cacheKey)){counters.blockCacheHits++;return bc.get(cacheKey);}counters.blockTables++;
 let n=a.length,H=new Map(),W=(n+1)*(n+1),ix=(k,r)=>k*(n+1)+r,suffix=Array(n+1).fill(true);
 for(let i=n-1;i>=0;i--)suffix[i]=suffix[i+1]&&a[i]!==0;
 if(n<=L&&suffix[0])add(H,key(n,n,n,+(n>0)),1);
 for(let p=0;p<n&&p<=L;p++){
  if(p&&a[p-1]===0)break;if(a[p]===1)continue;
  let D=[new Int32Array(W)],P=[new Int32Array(W)];D[0][0]=P[0][0]=1;
  let get=(T,j,k,r)=>j>=0&&k>=0&&r>=0&&k<=n&&r<=n?T[j][ix(k,r)]:0,last=0;
  function emit(j){let s=n-1-p-j;if(s>L||!suffix[p+j+1])return;
   for(let k=0;k<=j;k++)for(let r=0;r<=k;r++)if(D[j][ix(k,r)])add(H,key(p,s,k+p+s,r+(p>0?1:0)+(s>0?1:0)),D[j][ix(k,r)]);}
  emit(0);
  for(let j=1;j<n-p;j++){
   D.push(new Int32Array(W));P.push(new Int32Array(W));let v=a[p+j],lo=Math.max(0,j-L-1,last);
   for(let k=0;k<j;k++)for(let r=0;r<=k;r++){
    let t=0;if(v!==1){t=get(D,j-1,k,r);if(lo<=j-2&&k&&r)t+=get(P,j-2,k-1,r-1)-get(P,lo-1,k-j+lo,r-1);}D[j][ix(k,r)]=t;counters.blockDPCells++;
   }
   for(let k=0;k<=j;k++)for(let r=0;r<=k;r++)P[j][ix(k,r)]=D[j][ix(k,r)]+get(P,j-1,k-1,r);
   if(v===0)last=j;emit(j);
  }
 }
 let arr=[...H].map(([k,v])=>[...decode(k),v]);bc.set(cacheKey,arr);counters.cachedBlockEntries+=arr.length;return arr;
}
function join(A,n,B,t,L){let C=new Map();for(const [p,s,k,r,x] of A)for(const [u,v,j,l,y] of B){
 counters.exactPairProducts++;if(s+u>L){counters.discardedCrossCapPairs++;continue;}add(C,key(k===n?n+u:p,j===t?t+s:v,k+j,r+l-(s>0&&u>0?1:0)),x*y);
 }return [...C].map(([k,v])=>[...decode(k),v]);}
// The reset interpretation may create more than 12 runs, so use 25 run slots in both output arrays.
function broad(H){let Q=new Int32Array(625);for(const [p,s,k,r,v] of H)Q[k*25+r]+=v;return Q;}
function convolution(A,B){let C=new Int32Array(625),a=[],b=[];for(let i=0;i<625;i++){if(A[i])a.push([Math.floor(i/25),i%25,A[i]]);if(B[i])b.push([Math.floor(i/25),i%25,B[i]]);}
 for(let [k,r,x] of a)for(let [j,l,y] of b){ok(k+j<=24&&r+l<=24,"reset index");C[(k+j)*25+r+l]+=x*y;counters.resetPairProducts++;}return C;}
function table(p,L,cuts){let k=p.join("")+":"+L+":"+cuts.join(",");counters.wholeQueries++;if(wc.has(k)){counters.wholeCacheHits++;return wc.get(k);}
 let A=[[0,0,0,0,1]],R=new Int32Array(625);R[0]=1;
 for(let i=1;i<cuts.length;i++){let s=cuts[i-1],t=cuts[i],B=make(p.slice(s,t),L);A=join(A,s,B,t-s,L);R=convolution(R,broad(B));}
 let out=[broad(A),R];wc.set(k,out);return out;}
function direct(known,missing){let H=caps.map(()=>new Int32Array(625)),sub=missing;
 for(;;){let x=known|sub,k=pop(x),r=runs(x),h=longest(x);for(let i=0;i<caps.length;i++)if(h<=caps[i])H[i][k*25+r]++;counters.assignmentChecks++;if(!sub)break;sub=(sub-1)&missing;}return H;}
function sparse(A){let a=[];for(let i=0;i<A.length;i++)if(A[i])a.push([Math.floor(i/25),i%25,A[i]]);return a;}
function agg(){return {cases:0,differentTables:0,falsePositiveCells:0,falseNegativeCells:0,differentCells:0,resetImpossibleRunCells:0,extraCappedCompletions:0,truthCountDifferent:0,truthFeasibleFalsePositive:0,truthFeasibleFalseNegative:0,truthExcludedAtNoCap:0,capTotalExact:0,capTotalReset:0};}
function bins(){return Object.fromEntries(Object.keys(partitions).map(n=>[n,Object.fromEntries(caps.map(L=>[L,agg()]))]));}
const overall=bins(),byLayout=Object.fromEntries(Object.keys(layouts).map(n=>[n,bins()])),byThreshold=Object.fromEntries(thresholds.map(T=>[T,bins()])),stations={},ledger=[],excluded=[],examples={};
function compare(a,b,k,r,L,truthH){let d=agg();d.cases=1;for(let i=0;i<a.length;i++){let x=a[i],y=b[i];d.capTotalExact+=x;d.capTotalReset+=y;if(x!==y)d.differentCells++;if(!x&&y)d.falsePositiveCells++;if(x&&!y)d.falseNegativeCells++;if(i%25>12&&y)d.resetImpossibleRunCells++;}
 d.differentTables=+(d.differentCells>0);d.extraCappedCompletions=d.capTotalReset-d.capTotalExact;ok(d.extraCappedCompletions>=0,"cap total");let x=a[k*25+r],y=b[k*25+r];d.truthCountDifferent=+(x!==y);d.truthFeasibleFalsePositive=+(!x&&y>0);d.truthFeasibleFalseNegative=+(x>0&&!y);d.truthExcludedAtNoCap=+(L===24&&!y);ok(L>=truthH?x>0:true,"truth missing");return d;}
function accumulate(S,d){for(let k of Object.keys(d))S[k]+=d[k];}
function day(station,date,v){counters.days++;stations[station].days++;const records=[];
 for(let threshold of thresholds){let truth=v.map(x=>+(x<threshold)),bits=truth.reduce((s,x,i)=>s|(x<<i),0),k=pop(bits),r=runs(bits),h=longest(bits);
 for(let [layout,indices] of Object.entries(layouts)){let missing=indices.reduce((s,i)=>s|(1<<i),0),known=bits&~missing,p=truth.map((x,i)=>missing&(1<<i)?2:x),H=direct(known,missing);counters.contracts++;let tables=[];
 let previous={};for(let i=0;i<caps.length;i++){let L=caps[i],B=H[i],row={L,exact:full?sparse(B):undefined,reset:{}};
 for(let [part,cuts] of Object.entries(partitions)){let [A,R]=table(p,L,cuts);for(let j=0;j<625;j++){ok(A[j]===B[j],"exact mismatch");counters.exactCellChecks++;if(previous[part]){ok(previous[part][j]<=R[j],"reset monotonic");counters.resetCapMonotonicChecks++;}}
 previous[part]=R;let d=compare(B,R,k,r,L,h);for(let S of [overall,byLayout[layout],byThreshold[threshold],stations[station].all])accumulate(S[part][L],d);
 let e={station,date,v,threshold,layout,part,L,truth:[k,r,h],p:p.join(""),exactActual:B[k*25+r],resetActual:R[k*25+r],exactTotal:d.capTotalExact,resetTotal:d.capTotalReset};
 for(let f of ["truthFeasibleFalsePositive","truthFeasibleFalseNegative","truthExcludedAtNoCap","extraCappedCompletions","resetImpossibleRunCells"])if(d[f]&&!examples[f])examples[f]=e;
 if(full)row.reset[part]=sparse(R);}
 if(full)tables.push(row);}
 if(full)records.push({threshold,layout,p:p.join(""),k,r,h,tables});}}
 if(full)ledger.push({station,date,v,records});}
for(const [station,pin] of Object.entries(pins)){
 stations[station]={days:0,excluded:0,all:bins()};let f=path.join(dir,station+".txt");if(!fs.existsSync(f))f=path.join(dir,"CRNH0203-2024-"+station+".txt");
 const bytes=fs.readFileSync(f);ok(crypto.createHash("sha256").update(bytes).digest("hex")===pin,"pin "+station);let dm=new Map();
 for(let line of bytes.toString("utf8").trim().split(/\r?\n/)){let q=line.trim().split(/\s+/);if(!slots.includes(q[2]))continue;let m=dm.get(q[1]);if(!m){m=new Map();dm.set(q[1],m);}ok(!m.has(q[2]),"duplicate");let x=Number(q[29]);m.set(q[2],Number.isFinite(x)&&x>=0?Math.round(x*1000):null);}
 for(let date of dates){let m=dm.get(date)||new Map(),v=slots.map(s=>m.get(s)??null);if(v.some(x=>x===null)){stations[station].excluded++;counters.excluded++;if(full)excluded.push({station,date,v});}else day(station,date,v);}
}
const out={run:431,source:{pins,slots,field:30,thresholds,layouts,partitions,caps},counters,overall,byLayout,byThreshold,stations,examples,scope:"Pinned NOAA records; synthetic masks, hypothetical joint receipts, no actual restoration or calibrated probabilities. Block reset is an intentionally lossy comparator."};
if(full){out.days=ledger;out.excluded=excluded;}console.log(JSON.stringify(out));
