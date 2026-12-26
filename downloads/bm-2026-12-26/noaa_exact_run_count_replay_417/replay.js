"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const dir=process.argv[2];if(!dir)throw Error("SOURCE_DIRECTORY required");
const full=process.argv.includes("--full");
const pins={FL_Everglades_City_5_NE:"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2",GA_Brunswick_23_S:"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd",SC_McClellanville_7_NE:"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"};
const slots=Array.from({length:24},(_,i)=>String(i).padStart(2,"0")+"00");
const dates=Array.from({length:366},(_,i)=>new Date(Date.UTC(2024,0,1+i)).toISOString().slice(0,10).replaceAll("-",""));
const thresholds=[80,150,250],layouts={contiguous8:[8,9,10,11,12,13,14,15],stride8:[1,4,7,10,13,16,19,22],twoBlock8:[3,4,5,6,15,16,17,18],irregular8:[0,2,5,9,12,13,19,23],odd12:[1,3,5,7,9,11,13,15,17,19,21,23]};
function ok(v,s){if(!v)throw Error(s)}
function pop(n){n>>>=0;let z=0;while(n){n&=n-1;z++}return z;}
function runs(x){return pop(x&~(x<<1));}
function values(bits){let a=[];for(let i=0;i<31;i++)if(bits&(1<<i))a.push(i);return a;}
const counters={syntheticPatterns:0,syntheticCountQueries:0,syntheticAssignments:0,localBlocks:0,convolutionShifts:0,realDays:0,excludedDays:0,realContracts:0,realAssignments:0,gapTheoremChecks:0,isolatedFormulaChecks:0,isolatedWithZeroChecks:0,alternatingNoGapChecks:0};
function local(m,l,r,k){
 const ones=k+l+r,zeros=m+2-ones;
 let lo,hi;
 if(!ones)lo=hi=0;
 else if(!zeros)lo=hi=1;
 else {lo=Math.max(1,l+r);hi=Math.min(ones,zeros-1+l+r);}
 ok(lo<=hi,"local range");return [lo-l,hi-l];
}
function fast(pattern){
 const a=[0,...pattern,0];let f=[1];
 for(let i=0;i<a.length-1;){
  let j=i+1;while(a[j]===-1)j++;
  const m=j-i-1,g=Array(f.length+m).fill(0);counters.localBlocks++;
  for(let k=0;k<=m;k++){
   const [lo,hi]=local(m,a[i],a[j],k);
   for(let h=0;h<f.length;h++)if(f[h])for(let q=lo;q<=hi;q++){g[h+k]|=f[h]<<q;counters.convolutionShifts++;}
  }f=g;i=j;
 }return f;
}
function choices(indices){
 const groups=Array.from({length:indices.length+1},()=>[]);
 for(let m=0;m<(1<<indices.length);m++){
   let z=0;for(let i=0;i<indices.length;i++)if(m&(1<<i))z|=1<<indices[i];
   groups[pop(m)].push(z);
 }return groups;
}
function direct(pattern,groups,k){
 const known=pattern.reduce((s,v,i)=>s|(v===1?1<<i:0),0);
 let out=0;
 for(const z of groups[k])out|=1<<runs(known|z);
 return out;
}
function gaps(bits){
 const a=values(bits),out=[];ok(a.length>0,"empty");
 for(let i=1;i<a.length;i++){ok(a[i]-a[i-1]<=2,"two consecutive holes");if(a[i]-a[i-1]===2)out.push(a[i]-1);}
 counters.gapTheoremChecks++;return out;
}
function isolatedFormula(p,k){
 const ix=p.flatMap((v,i)=>v===-1?[i]:[]);if(ix.some((v,i)=>i>0&&v===ix[i-1]+1))return null;
 const weights=ix.map(i=>1-(p[i-1]??0)-(p[i+1]??0)),base=runs(p.reduce((s,v,i)=>s|(v===1?1<<i:0),0));
 const nneg=weights.filter(v=>v===-1).length,npos=weights.filter(v=>v===1).length,nzero=weights.length-nneg-npos;
 let predicted=0;
 if(!nzero){for(let j=Math.max(0,k-nneg);j<=Math.min(k,npos);j++)predicted|=1<<(base+2*j-k);}
 else {
  weights.sort((a,b)=>a-b);
  const lo=base+weights.slice(0,k).reduce((s,v)=>s+v,0),hi=base+(k?weights.slice(-k).reduce((s,v)=>s+v,0):0);
  for(let r=lo;r<=hi;r++)predicted|=1<<r;
  counters.isolatedWithZeroChecks++;
 }
 counters.isolatedFormulaChecks++;return predicted;
}
let synthGap=0,synthMissing=0,firstSynthetic=null;
for(let n=1;n<=8;n++)for(let code=0;code<3**n;code++){
 let z=code,p=[];for(let i=0;i<n;i++){p.push(z%3-1);z=Math.floor(z/3)}
 const ix=p.flatMap((v,i)=>v===-1?[i]:[]),groups=choices(ix),f=fast(p);counters.syntheticPatterns++;
 for(let k=0;k<groups.length;k++){
  const d=direct(p,groups,k);counters.syntheticCountQueries++;counters.syntheticAssignments+=groups[k].length;ok(d===f[k],"synthetic oracle");
  const h=isolatedFormula(p,k);if(h!==null)ok(h===d,'isolated synthetic');const g=gaps(d);if(g.length){synthGap++;synthMissing+=g.length;if(!firstSynthetic)firstSynthetic={p,k,possible:values(d),gaps:g};}
 }
}
const layoutGroups=Object.fromEntries(Object.entries(layouts).map(([name,ix])=>[name,choices(ix)]));
function agg(){return {contracts:0,uniqueWithCount:0,uniqueWithoutCount:0,strictNarrowing:0,noCountPossibleValues:0,exactPossibleValues:0,gappedContracts:0,intervalFalseAcceptValues:0,exactWidthSum:0,withoutCountWidthSum:0,maxMissingCount:0,maxGapValues:0};}
const pool=agg(),byLayout=Object.fromEntries(Object.keys(layouts).map(k=>[k,agg()])),byThreshold=Object.fromEntries(thresholds.map(k=>[k,agg()])),stations={},joint={};
const ledger=[],excluded=[];let firstGap=null,firstNarrow=null,maxGapExample=null;
function update(S,exact,all,g,k){
 S.contracts++;S.uniqueWithCount+=+(exact.length===1);S.uniqueWithoutCount+=+(all.length===1);S.strictNarrowing+=+(exact.length<all.length);S.noCountPossibleValues+=all.length;S.exactPossibleValues+=exact.length;S.gappedContracts+=+(g.length>0);S.intervalFalseAcceptValues+=g.length;S.exactWidthSum+=exact[exact.length-1]-exact[0];S.withoutCountWidthSum+=all[all.length-1]-all[0];S.maxMissingCount=Math.max(S.maxMissingCount,k);S.maxGapValues=Math.max(S.maxGapValues,g.length);
}
function day(station,date,v){
 counters.realDays++;stations[station].days++;
 const records=[];
 for(const threshold of thresholds){
  const truth=v.map(x=>+(x<threshold)),truthMask=truth.reduce((s,x,i)=>s|(x<<i),0),total=pop(truthMask),actual=runs(truthMask);
  for(const [layout,ix] of Object.entries(layouts)){
   const isMissing=new Set(ix),p=truth.map((x,i)=>isMissing.has(i)?-1:x),known=p.filter(x=>x===1).length,k=total-known;
   const f=fast(p),d=direct(p,layoutGroups[layout],k);counters.realAssignments+=layoutGroups[layout][k].length;counters.realContracts++;
   ok(d===f[k],"real oracle");ok((d&(1<<actual))!==0,"actual omitted");
   const h=isolatedFormula(p,k);if(h!==null)ok(h===d,'isolated replay');const g=gaps(d),exact=values(d),all=values(f.reduce((s,t)=>s|t,0)); if(layout==='odd12'){ok(!g.length,'alternating layout');counters.alternatingNoGapChecks++;}
   // Independent no-count oracle is the same assignment enumerator over every cardinality.
   let allDirect=0;for(let q=0;q<layoutGroups[layout].length;q++)allDirect|=direct(p,layoutGroups[layout],q);ok(values(allDirect).join(",")===all.join(","),"no count oracle");
   counters.realAssignments+=2**ix.length;
   for(const S of [pool,byLayout[layout],byThreshold[threshold],stations[station].all,joint[station][layout][threshold]])update(S,exact,all,g,k);
   const row={threshold,layout,p: p.map(x=>x===-1?"?":String(x)).join(""),total,missingLowCount:k,actualRuns:actual,exact,withoutCount:all,gaps:g};
   const example={station,date,v,...row};
   if(g.length&&!firstGap)firstGap=example;
   if(exact.length<all.length&&!firstNarrow)firstNarrow=example;
   if(g.length&&(!maxGapExample||g.length>maxGapExample.gaps.length))maxGapExample=example;
   if(full)records.push(row);
  }
 }
 if(full)ledger.push({station,date,v,records});
}
for(const [station,pin] of Object.entries(pins)){
 stations[station]={days:0,excluded:0,all:agg()};
 joint[station]=Object.fromEntries(Object.keys(layouts).map(L=>[L,Object.fromEntries(thresholds.map(T=>[T,agg()]))]));
 let f=path.join(dir,station+".txt");if(!fs.existsSync(f))f=path.join(dir,"CRNH0203-2024-"+station+".txt");
 const bytes=fs.readFileSync(f);ok(crypto.createHash("sha256").update(bytes).digest("hex")===pin,"pin "+station);
 const dm=new Map();for(const line of bytes.toString("utf8").trim().split(/\r?\n/)){
  const q=line.trim().split(/\s+/);if(!slots.includes(q[2]))continue;
  let m=dm.get(q[1]);if(!m){m=new Map();dm.set(q[1],m);}ok(!m.has(q[2]),"duplicate");
  const x=Number(q[29]);m.set(q[2],Number.isFinite(x)&&x>=0?Math.round(x*1000):null);
 }
 for(const date of dates){const m=dm.get(date)||new Map(),v=slots.map(s=>m.get(s)??null);
  if(v.some(x=>x===null)){stations[station].excluded++;counters.excludedDays++;if(full)excluded.push({station,date,v});}
  else day(station,date,v);
 }
}
const out={run:417,source:{pins,slots,field:30,thresholds,layouts},counters,synthGap,synthMissing,firstSynthetic,pool,byLayout,byThreshold,stations,firstGap,firstNarrow,maxGapExample,scope:"Pinned historical readings with synthetic masks and exact total; no outage recovery or field prediction."};
if(full){out.stationLayoutThreshold=joint;out.days=ledger;out.excluded=excluded;}
console.log(JSON.stringify(out,null,2));
