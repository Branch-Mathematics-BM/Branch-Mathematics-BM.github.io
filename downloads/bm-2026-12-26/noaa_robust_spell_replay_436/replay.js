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
const ord=["none","trusted","diamond","rectangle"],durations=[3,6,12,18,24];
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
function hist(){return Array(N+1).fill(0)}
function reports(k,r){return [[k,r,"honest"],[k-1,r,"k-1"],[k+1,r,"k+1"],[k,r-1,"r-1"],[k,r+1,"r+1"]].filter(([a,b])=>a>=0&&a<=K&&b>=0&&b<=R)}
function fromTable(H,Q){
 let none=H.map(row=>row.reduce((s,x)=>s+x,0));
 return {none,rows:Q.map(([k,r])=>{let T=[hist(),hist(),hist()];
 for(let h=0;h<=N;h++)for(let a=Math.max(0,k-1);a<=Math.min(K,k+1);a++)for(let b=Math.max(0,r-1);b<=Math.min(R,r+1);b++){
 let v=H[h][ix(a,b)],d=Math.abs(a-k)+Math.abs(b-r);
 if(d===0)T[0][h]+=v;if(d<=1)T[1][h]+=v;T[2][h]+=v;
 }return T;})};
}
function direct(known,missing,Q){
 let none=hist(),rows=Q.map(()=>[hist(),hist(),hist()]),sub=missing;
 for(;;){let x=known|sub,h=longest(x),k=pop(x),r=runs(x);none[h]++;counters.assignmentChecks++;
 for(let j=0;j<Q.length;j++){let a=Math.abs(k-Q[j][0]),b=Math.abs(r-Q[j][1]);if(a===0&&b===0)rows[j][0][h]++;if(a+b<=1)rows[j][1][h]++;if(a<=1&&b<=1)rows[j][2][h]++;counters.reportAssignmentChecks++;}
 if(!sub)break;sub=(sub-1)&missing;}
 return {none,rows};
}
function support(H){let s=H.flatMap((x,i)=>x?[i]:[]);if(!s.length)return {s,min:null,max:null,holes:[]};let min=s[0],max=s.at(-1),holes=[];for(let i=min;i<=max;i++)if(!H[i])holes.push(i);return {s,min,max,holes};}
function classify(s,d){return !s.s.length?2:s.min>=d?1:s.max<d?-1:0;}
function agg(){return {reports:0,diamondTrimRectangle:0,diamondUniqueRectangleNot:0,stats:ord.map(()=>Array(8).fill(0)),alerts:ord.map(()=>durations.map(()=>Array(6).fill(0))),diamondDecidesRectangleUnresolved:durations.map(()=>0)};}
const overall=agg(),byLayout=Object.fromEntries(Object.keys(layouts).map(l=>[l,agg()])),byThreshold=Object.fromEntries(thresholds.map(t=>[t,agg()])),byError=Object.fromEntries(["honest","k-1","k+1","r-1","r+1"].map(x=>[x,agg()])),stations={},ledger=[],excluded=[],examples={};
counters.reportAssignmentChecks=0;counters.reportScenarios=0;
function update(S,s,h){
 S.reports++;S.diamondTrimRectangle+=+(s[2].s.length<s[3].s.length);S.diamondUniqueRectangleNot+=+(s[2].s.length===1&&s[3].s.length>1);
 for(let k=0;k<4;k++){let v=s[k],t=S.stats[k],valid=v.s.length>0;t[0]+=+!valid;t[1]+=+(v.s.length===1);t[2]+=v.s.length;t[3]+=valid?v.max-v.min:0;t[4]+=+(v.holes.length>0);t[5]+=v.holes.length;t[6]+=+(valid&&!v.s.includes(h));t[7]+=+(valid&&v.s.length<s[0].s.length);
 for(let j=0;j<durations.length;j++){let d=durations[j],p=classify(v,d),u=S.alerts[k][j];u[p===1?0:p===-1?1:p===0?2:3]++;u[4]+=+(p===1&&h<d);u[5]+=+(p===-1&&h>=d);
 if(k!==1)ok(p!==2&&(p!==1||h>=d)&&(p!==-1||h<d),"robust truth check");
 }}
 for(let j=0;j<durations.length;j++)S.diamondDecidesRectangleUnresolved[j]+=+(classify(s[3],durations[j])===0&&classify(s[2],durations[j])!==0);
}
function day(station,date,v){
 counters.days++;stations[station].days++;const records=[];
 for(const threshold of thresholds){
 const truth=v.map(x=>+(x<threshold)),bits=truth.reduce((s,x,i)=>s|(x<<i),0),k=pop(bits),r=runs(bits),h=longest(bits),Q=reports(k,r);
 for(const [layout,indices] of Object.entries(layouts)){
 let missing=indices.reduce((s,i)=>s|(1<<i),0),known=bits&~missing,p=truth.map((x,i)=>missing&(1<<i)?2:x);
 const A=fromTable(table(p),Q),B=direct(known,missing,Q);counters.contracts++;
 for(let j=0;j<=N;j++){ok(A.none[j]===B.none[j],"none");counters.histogramCells++;}
 let rows=[];
 for(let i=0;i<Q.length;i++){let T=[A.none,...A.rows[i]],U=[B.none,...B.rows[i]],s=T.map(support),[K0,R0,error]=Q[i];counters.reportScenarios++;
 for(let j=0;j<=N;j++){for(let a=1;a<4;a++){ok(T[a][j]===U[a][j],"independent histogram");counters.histogramCells++;}
 ok(T[1][j]<=T[2][j]&&T[2][j]<=T[3][j]&&T[3][j]<=T[0][j],"nested support counts");counters.nestingChecks+=3;}
 ok(T[2][h]>0&&T[3][h]>0&&T[0][h]>0,"truth lost by declared model");
 if(error==="honest")ok(T[1][h]>0,"honest truth");
 for(let g of [overall,byLayout[layout],byThreshold[threshold],byError[error],stations[station].all])update(g,s,h);
 let row={report:[K0,R0],error,histograms:T.slice(1),support:s.map(z=>z.s)};
 let e={station,date,v,threshold,layout,p:p.join(""),actual:[k,r,h],none:A.none,...row};
 if(!examples.trustedEmpty&&!s[1].s.length)examples.trustedEmpty=e;
 if(!examples.trustedExcludesH&&s[1].s.length&&!s[1].s.includes(h))examples.trustedExcludesH=e;
 if(!examples.trustedWrongAlert&&durations.some(d=>{let z=classify(s[1],d);return(z===1&&h<d)||(z===-1&&h>=d)}))examples.trustedWrongAlert=e;
 if(!examples.diamondTrims&&s[2].s.length<s[3].s.length)examples.diamondTrims=e;
 if(!examples.diamondSettles&&durations.some(d=>classify(s[3],d)===0&&classify(s[2],d)!==0))examples.diamondSettles=e;
 if(!examples.diamondGap&&s[2].holes.length)examples.diamondGap=e;
 if(full)rows.push(row);
 }
 if(full)records.push({threshold,layout,p:p.join(""),actual:[k,r,h],none:A.none,reports:rows});
 }}
 if(full)ledger.push({station,date,v,records});
}
for(const [station,pin] of Object.entries(pins)){
 stations[station]={days:0,excluded:0,all:agg()};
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
const out={run:436,source:{pins,slots,field:30,thresholds,layouts},ord,durations,statsColumns:["infeasible","singleton","supportCardinalitySum","widthSumFeasible","gappedCases","holes","feasibleExcludesTruth","feasibleTrimNone"],alertColumns:["yes","no","unresolved","infeasible","falseYes","falseNo"],counters,overall,byLayout,byThreshold,byError,stations,examples,scope:"Previously seen historical readings, simulated masks and deterministic hypothetical count errors. No field error frequency, calibrated probability, outage recovery or independent validation."};if(full){out.days=ledger;out.excluded=excluded;}console.log(JSON.stringify(out));
