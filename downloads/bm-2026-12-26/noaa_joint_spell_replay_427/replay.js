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
const N=24,K=24,R=12,W=(K+1)*(R+1),J=N+1;
const ord=["none","count","runs","joint"],durations=[3,6,12,18,24];
function ix(k,r){return k*(R+1)+r;}
const cache=new Map(),counters={days:0,excluded:0,contracts:0,uniqueMasks:0,thresholdTables:0,dpCells:0,assignmentChecks:0,histogramCells:0,fullJointCellChecks:0,nestingChecks:0};
function longest(x){let h=0;while(x){h++;x&=x<<1;}return h;}
function table(p){
 let key=p.join("");if(cache.has(key))return cache.get(key);
 counters.uniqueMasks++;let result=[];let prev=new Int32Array(W);
 for(let L=0;L<=N;L++){
  counters.thresholdTables++;
  const D=new Int32Array((J+1)*W),P=new Int32Array((J+1)*W);D[0]=P[0]=1;let last=0;
  for(let j=1;j<=J;j++){
   let v=j===J?0:p[j-1],lo=Math.max(0,j-L-1,last),base=j*W;
   for(let k=0;k<=Math.min(K,j);k++)for(let r=0;r<=Math.min(R,k);r++){
    let i=ix(k,r),d=0;
    if(v!==1&&k<j){
     d=D[base-W+i];
     if(lo<=j-2&&k&&r){
      d+=P[(j-2)*W+ix(k-1,r-1)];
      let q=k-j+lo;
      if(lo&&q>=0)d-=P[(lo-1)*W+ix(q,r-1)];
     }
    }
    D[base+i]=d;P[base+i]=d+(k?P[base-W+ix(k-1,r)]:0);counters.dpCells++;
   }
   if(v===0)last=j;
  }
  const now=D.slice(J*W),delta=now.map((v,i)=>v-prev[i]);ok(delta.every(v=>v>=0),"negative delta");result.push(delta);prev=now;
 }
 cache.set(key,result);return result;
}
function direct(known,missing){
 let h=Array.from({length:N+1},()=>new Int32Array(W)),sub=missing;
 for(;;){let x=known|sub;h[longest(x)][ix(pop(x),runs(x))]++;counters.assignmentChecks++;if(!sub)break;sub=(sub-1)&missing;}
 return h;
}
function receipts(H,k,r){
 const q=Array.from({length:4},()=>Array(N+1).fill(0));
 for(let h=0;h<=N;h++)for(let a=0;a<=K;a++)for(let b=0;b<=R;b++){const v=H[h][ix(a,b)];q[0][h]+=v;if(a===k)q[1][h]+=v;if(b===r)q[2][h]+=v;if(a===k&&b===r)q[3][h]+=v;}
 return q;
}
function interval(hist){let s=hist.flatMap((v,h)=>v?[h]:[]);ok(s.length,"empty support");let min=s[0],max=s.at(-1),holes=[];for(let i=min;i<=max;i++)if(!hist[i])holes.push(i);return {s,min,max,holes};}
function classification(s,d){return s.min>=d?1:s.max<d?-1:0;}
function agg(){return {cases:0,jointStrictBoth:0,jointUniqueNeitherSingle:0,jointTrimCount:0,jointTrimRuns:0,stats:ord.map(()=>[0,0,0,0,0,0]),alerts:ord.map(()=>durations.map(()=>[0,0,0,0,0,0]))};}
const overall=agg(),byLayout=Object.fromEntries(Object.keys(layouts).map(l=>[l,agg()])),byThreshold=Object.fromEntries(thresholds.map(t=>[t,agg()])),stations={},joint={},ledger=[],excluded=[];
let firstGap=null,firstJointStrict=null,firstJointUnique=null,firstJointGap=null;
function update(S,s,h,h0){
 S.cases++;S.jointStrictBoth+=+(s[3].s.length<s[1].s.length&&s[3].s.length<s[2].s.length);S.jointUniqueNeitherSingle+=+(s[3].s.length===1&&s[1].s.length>1&&s[2].s.length>1);S.jointTrimCount+=+(s[3].s.length<s[1].s.length);S.jointTrimRuns+=+(s[3].s.length<s[2].s.length);
 for(let i=0;i<4;i++){
  let t=S.stats[i],v=s[i];t[0]+=+(v.s.length===1);t[1]+=+(v.s.length<s[0].s.length);t[2]+=v.s.length;t[3]+=v.max-v.min;t[4]+=+(v.holes.length>0);t[5]+=v.holes.length;
  for(let j=0;j<durations.length;j++){
   let d=durations[j],a=classification(v,d),b=classification(s[0],d),u=S.alerts[i][j];u[a===1?0:a===-1?1:2]++;
   u[3]+=+(b===0&&a!==0);u[4]+=+(a===0&&h0<d);u[5]+=+(h>=d&&h0<d);
   ok(a!==1||h>=d,"false yes");ok(a!==-1||h<d,"false no");
  }
 }
}
function day(station,date,v){
 counters.days++;stations[station].days++;const records=[];
 for(const threshold of thresholds){
  const truth=v.map(x=>+(x<threshold)),bits=truth.reduce((s,x,i)=>s|(x<<i),0),k=pop(bits),r=runs(bits),h=longest(bits);
  for(const [layout,indices] of Object.entries(layouts)){
   const missing=indices.reduce((s,i)=>s|(1<<i),0),known=bits&~missing,p=truth.map((x,i)=>missing&(1<<i)?2:x);
   const H=table(p),B=direct(known,missing);counters.contracts++;
   // Every full joint histogram cell, including zeros, checked without conditioning on truth.
   for(let m=0;m<=N;m++)for(let i=0;i<W;i++){ok(H[m][i]===B[m][i],"joint table mismatch");counters.fullJointCellChecks++;}
   const Q=receipts(H,k,r),T=receipts(B,k,r);
   for(let i=0;i<4;i++)for(let j=0;j<=N;j++){ok(Q[i][j]===T[i][j],"receipt histogram mismatch");counters.histogramCells++;}
   const s=Q.map(interval),h0=longest(known);
   for(let j=0;j<=N;j++){ok(Q[3][j]<=Q[1][j]&&Q[3][j]<=Q[2][j]&&Q[1][j]<=Q[0][j]&&Q[2][j]<=Q[0][j],"hist nesting");counters.nestingChecks+=4;}
   ok(Q.every(x=>x[h]>0),"truth missing");
   for(const S of [overall,byLayout[layout],byThreshold[threshold],stations[station].all,joint[station][layout][threshold]])update(S,s,h,h0);
   const row={threshold,layout,p:p.join(""),k,r,h,missingAsNormal:h0,histograms:Q,support:s};
   const e={station,date,v,...row};
   if(!firstGap&&s.some(x=>x.holes.length))firstGap=e;
   if(!firstJointGap&&s[3].holes.length)firstJointGap=e;
   if(!firstJointStrict&&s[3].s.length<s[1].s.length&&s[3].s.length<s[2].s.length)firstJointStrict=e;
   if(!firstJointUnique&&s[3].s.length===1&&s[1].s.length>1&&s[2].s.length>1)firstJointUnique=e;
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
  if(v.some(x=>x===null)){stations[station].excluded++;counters.excluded++;if(full)excluded.push({station,date,v});}
  else day(station,date,v);
 }
}
const out={run:427,source:{pins,slots,field:30,thresholds,layouts},ord,durations,statsColumns:["singleton","narrowedVsNone","supportCardinalitySum","widthSum","gappedCases","holes"],alertColumns:["yes","no","unresolved","decisiveFromNoneUnresolved","unresolvedMissingAsNormalClear","actualFalseClearMissingAsNormal"],counters,overall,byLayout,byThreshold,stations,firstGap,firstJointGap,firstJointStrict,firstJointUnique,scope:"Pinned historical readings, simulated masks, hypothetical exact receipts. Completion counts are not calibrated probabilities. No outage recovery or independent field validation."};
if(full){out.stationLayoutThreshold=joint;out.days=ledger;out.excluded=excluded;}
console.log(JSON.stringify(out));
