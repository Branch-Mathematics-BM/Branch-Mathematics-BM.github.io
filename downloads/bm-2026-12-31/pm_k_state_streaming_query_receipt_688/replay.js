// Run 688: exact K-state query streaming via canonical occupancy/correlation rows.
const old=[[[1],4,4,4],[[1,1],16,12,12],[[1,1,1],48,36,34],[[1,1,1,1],128,88,84],[[1,1,1,1,1],320,220,202],[[1,1,1,1,1,1],768,504,468],[[5,7],96,76,76],[[2,1],24,20,20],[[0,5],40,40,40],[[4,5],72,56,56],[[2,4],48,40,40],[[6,4],80,64,64],[[6,0],48,48,48],[[5,2,0],112,96,96],[[6,4,4],224,168,160],[[5,0,7],192,152,152],[[4,0,4],128,96,96],[[2,1,5],128,104,104],[[6,2,4],192,144,144],[[0,0,2],32,32,32],[[2,6,0,6],448,336,328],[[0,1,1,2],128,96,96],[[1,7,7,3],576,424,404],[[2,4,6,4],512,368,352],[[5,2,3,1],352,260,256],[[0,7,1,6],448,336,336],[[6,6,4,0],512,384,352],[[4,3,1,2,4],896,624,600],[[3,2,0,4,0],576,432,424],[[5,6,7,0,6],1536,1072,1024],[[1,1,7,7,4],1280,928,872],[[7,7,6,3,4],1728,1192,1120],[[6,6,2,4,7],1600,1108,1064],[[3,6,3,6,1],1216,856,824],[[2,6,0,5,2,0],1920,1392,1344],[[0,2,3,5,2,4],2048,1424,1344],[[7,1,2,0,4,1],1920,1416,1408],[[4,0,5,7,5,2],2944,2040,1952],[[7,1,0,1,4,3],2048,1488,1472],[[1,2,2,7,5,0],2176,1568,1536],[[4,3,7,7,7,2],3840,2616,2480]];
const full=process.argv.includes("--full"),dump=process.argv.includes("--states"),seq=n=>Array.from({length:n},(_,i)=>i),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sign=(x,j)=>(x>>j&1)?1:-1, sum=a=>a.reduce((s,x)=>s+x,0);
let stats={assertions:0,capacities:0,momentStates:0,momentTransitions:0,mergedTransitions:0,contractionChecks:0,equalityChecks:0,lossTransitions:0,nativeStates:0,nativeMaps:0,nativeMomentChecks:0,fixtures:0,offlineCodebooks:0,nativeScores:0,witnesses:0,streamStrict:0,sourceMatches:0,exactCases:0},records=[],levelsOut=[],controls=[];
const ck=(x,m)=>{stats.assertions++;if(!x)throw Error(m)},key=rows=>rows.map(r=>r.join(",")).join(";");
const sortRows=rows=>rows.map((r,i)=>({r,i})).sort((a,b)=>{for(let j=0;j<a.r.length;j++)if(a.r[j]!==b.r[j])return a.r[j]-b.r[j];return a.i-b.i});
const canonTruth=v=>{let d=new Map;return v.map(x=>{if(!d.has(x))d.set(x,d.size);return d.get(x)})};
function momentOf(v,t){let rows=seq(Math.max(...v)+1).map(()=>Array(t+1).fill(0));for(let x=0;x<v.length;x++){let q=rows[v[x]];q[0]++;for(let j=0;j<t;j++)q[j+1]+=sign(x,j)}return sortRows(rows).map(o=>o.r)}
const mapsCache=new Map;
function partitions(N,K){let id=N+","+K;if(mapsCache.has(id))return mapsCache.get(id);let a=[];function rec(v,max){if(v.length===N){a.push(v);return}for(let j=0;j<=Math.min(max+1,K-1);j++)rec([...v,j],Math.max(max,j))}rec([],-1);mapsCache.set(id,a);return a}
function nextRows(rows,map,t){let R=seq(1+Math.max(...map)).map(()=>Array(t+2).fill(0)),positive=seq(R.length).map(()=>Array(t).fill(false)),negative=seq(R.length).map(()=>Array(t).fill(false));
 for(let m=0;m<rows.length;m++)for(let bit=0;bit<2;bit++){let i=map[2*m+bit],r=rows[m];for(let j=0;j<=t;j++){R[i][j]+=r[j];if(j>0){if(r[j]>0)positive[i][j-1]=true;if(r[j]<0)negative[i][j-1]=true}}R[i][t+1]+=(bit?1:-1)*r[0]}
 let lost=false;for(let j=0;j<t;j++){let a=2*sum(rows.map(r=>Math.abs(r[j+1]))),b=sum(R.map(r=>Math.abs(r[j+1])));ck(b<=a,"correlation contraction");stats.contractionChecks++;let mix=positive.some((v,i)=>v[j]&&negative[i][j]);ck((a===b)===!mix,"lossless iff no cancellation");stats.equalityChecks++;if(b<a)lost=true}
 if(lost)stats.lossTransitions++;
 ck(sum(R.map(r=>r[0]))===2**(t+1)&&seq(t+1).every(j=>sum(R.map(r=>r[j+1]))===0),"row mass and sign balance");
 ck(R.every(r=>r[0]>0&&r.slice(1).every(x=>Math.abs(x)<=r[0]&&(r[0]-x)%2===0)),"row count validity");
 let q=sortRows(R),per=[];q.forEach((o,i)=>per[o.i]=i);return {rows:q.map(o=>o.r),map:map.map(i=>per[i])}
}
function reachable(K,H){let L=[new Map([["1",{rows:[[1]],parent:null,map:null}]])];
 for(let t=0;t<H;t++){let N=new Map;for(let [p,S] of L[t])for(let map of partitions(2*S.rows.length,K)){let R=nextRows(S.rows,map,t),k=key(R.rows);stats.momentTransitions++;if(N.has(k))stats.mergedTransitions++;else N.set(k,{rows:R.rows,parent:p,map:R.map})}
 L.push(N);stats.momentStates+=N.size}return L}
function independent(K,H){let L=[new Map([["0",[0]]])];for(let t=0;t<H;t++){let N=new Map;
 for(let v of L[t].values()){let s=Math.max(...v)+1,total=K**(2*s);for(let id=0;id<total;id++){let q=id,a=seq(2*s).map(()=>{let j=q%K;q=Math.floor(q/K);return j});let w=canonTruth([...v.map(x=>a[2*x]),...v.map(x=>a[2*x+1])]);N.set(w.join(","),w);stats.nativeMaps++}}
 L.push(N);stats.nativeStates+=N.size}return L}
function stableWitness(L,t,k){let path=[];for(let j=t;j>0;j--){let o=L[j].get(k);path.unshift(o.map);k=o.parent}let v=[0];for(let map of path)v=[...v.map(x=>map[2*x]),...v.map(x=>map[2*x+1])];return {path,v}}
function offline(n,K,w){let N=1<<n,W=sum(w),mat=seq(N).map(x=>seq(N).map(v=>sum(w.map((p,j)=>p*((x>>j&1)===(v>>j&1))))));
 let best=-1,ties=0,chosen=null;function rec(C,i){if(C.length===Math.min(K,N)){let val=sum(mat.map(r=>Math.max(...C.map(v=>r[v]))));stats.offlineCodebooks++;if(val>best){best=val;chosen=C;ties=0}if(val===best)ties++;return}for(let j=i;j<=N-(Math.min(K,N)-C.length);j++)rec([...C,j],j+1)}rec([],0);return {best:2*best,chosen,ties}}
function evaluate(K,t,L,N,w,name){let W=sum(w),den=2*(1<<t)*W,best=-1,opt=[];
 for(let [k,S]of L[t]){let val=sum(w.map((p,j)=>p*sum(S.rows.map(r=>Math.abs(r[j+1])))));if(val>best){best=val;opt=[]}if(val===best)opt.push(k)}
 let score=(1<<t)*W+best,D=offline(t,K,w);ck(score<=D.best,"streaming cannot beat offline");if(score<D.best)stats.streamStrict++;if(score===den)stats.exactCases++;
 ck((score===den)===(K>=2**w.filter(p=>p>0).length),"perfect query width");
 if(K>=2**(t-1))ck(score===D.best,"prefix storage reaches arbitrary offline encoder");
 let witness=stableWitness(L,t,opt[0]),mom=momentOf(witness.v,t);ck(key(mom)===opt[0],"actual path realizes moment");
 // Independent majority score directly by state/coordinate counts, no correlation recurrence.
 function nativeScore(v){let R=seq(K).map(()=>seq(t).map(()=>[0,0]));for(let x=0;x<v.length;x++)for(let j=0;j<t;j++)R[v[x]][j][x>>j&1]++;
  return 2*sum(R.map(rr=>sum(rr.map((q,j)=>Math.max(...q)*w[j]))))}
 ck(nativeScore(witness.v)===score,"witness decoder majority");stats.witnesses++;
 let nativeTies=null;if(N&&N[t]){let b=-1,ties=[];for(let [k,v]of N[t]){let y=nativeScore(v);stats.nativeScores++;if(y>b){b=y;ties=[]}if(y===b)ties.push(k)}ck(b===score,"native optimum");nativeTies=ties.length;if(full)witness.nativeTies=ties}
 if(K===2){let o=old.find(a=>eq(a[0],w));if(o){ck(score*o[1]===o[3]*den&&D.best*o[1]===o[2]*den,"source685 score");stats.sourceMatches++}}
 stats.fixtures++;let row={K,t,name,w,den,stream:score,offline:D.best,momentTies:opt.length,nativeTies,chosenOffline:D.chosen,offlineTies:D.ties};controls.push(row);
 if(full)records.push({...row,opt,witness});
}
function digest(m){let h=2166136261;for(let [k,v] of m){let s=k+"|"+(v.parent??"")+"|"+(v.map??[]).join(",")+"\n";for(let j=0;j<s.length;j++)h=Math.imul(h^s.charCodeAt(j),16777619)>>>0}return h}
function packLevel(m,parents){
 const ids=new Map([...parents.keys()].map((s,i)=>[s,i])),alpha="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let a=0,n=0,chunk="",parts=[];function byte(x){a=(a<<8)|x;n+=8;while(n>=6){n-=6;chunk+=alpha[(a>>n)&63]}a&=(1<<n)-1;if(chunk.length>=65536){parts.push(chunk);chunk=""}}
 for(let v of m.values()){let p=ids.get(v.parent),q=v.map.reduce((s,x,i)=>s|(x<<(2*i)),0);
  if(p===undefined||p>65535||v.map.length>8||v.map.some(x=>x<0||x>3))throw Error("packed state domain");
  byte(p>>8);byte(p&255);byte(q>>8);byte(q&255)}
 if(n)chunk+=alpha[(a<<(6-n))&63];parts.push(chunk);let data=parts.join("");while(data.length%4)data+="=";
 // Independently decode the byte stream and compare every input parent/mapping word.
 let idx=0,acc=0,bits=0,bytes=[],iter=m.values();
 for(let ch of data){if(ch==="=")break;let v=alpha.indexOf(ch);acc=(acc<<6)|v;bits+=6;if(bits>=8){bits-=8;bytes.push((acc>>bits)&255);acc&=(1<<bits)-1;if(bytes.length===4){let old=iter.next().value,p=(bytes[0]<<8)|bytes[1],q=(bytes[2]<<8)|bytes[3];if(!old||p!==ids.get(old.parent)||old.map.some((x,i)=>x!==((q>>(2*i))&3)))throw Error("packed replay mismatch");bytes=[];idx++}}}
 if(idx!==m.size||bytes.length||!iter.next().done)throw Error("packed length");
 return {encoding:"base64 of four-byte records: parent insertion index uint16 BE, 2-bit map uint16 BE (earliest column least significant); map length=2*parent row count; parent row order and canonical destination labels preserved",count:m.size,data};
}
let seed=6882026;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
for(let [K,H,T]of [[1,4,4],[2,6,5],[3,4,4],[4,4,3]]){stats.capacities++;let L=reachable(K,H),N=independent(K,T);
 for(let t=1;t<=T;t++){let moments=new Set([...N[t].values()].map(v=>key(momentOf(v,t))));ck(moments.size===L[t].size,"reachable quotient cardinality");for(let k of moments){ck(L[t].has(k),"native exact moment set");stats.nativeMomentChecks++}}
 for(let t=1;t<=H;t++){let cases=[{name:"uniform",w:seq(t).map(()=>1)}];if(t>=2){cases.push({name:"single queried",w:seq(t).map(j=>j===t-1?1:0)},{name:"alternating weights",w:seq(t).map(j=>j%2?3:1)});for(let i=0;i<4;i++){let w=seq(t).map(()=>rnd(5));if(!w.some(Boolean))w[0]=1;cases.push({name:"seed "+i,w})}}
 if(K===2)for(let o of old.filter(a=>a[0].length===t))if(!cases.some(q=>eq(q.w,o[0])))cases.push({name:"source685 weighted",w:o[0]});
 for(let q of cases)evaluate(K,t,L,N,q.w,q.name)}
 levelsOut.push({K,counts:L.map(x=>x.size),nativeCounts:N.map(x=>x.size),fingerprints:L.map(digest),...(full?{levels:L.map((x,i)=>x.size<=50000?[...x].map(([k,v])=>[k,v.parent,v.map]):packLevel(x,L[i-1]))}:{})});
 if(dump)for(let t=0;t<L.length;t++)for(let[k,v]of L[t])console.log(JSON.stringify({K,t,k,parent:v.parent,map:v.map}));
}
const compact={run:688,source:{run:685,assertions:173040,compactBytes:13527,scoreCases:old.length},summary:stats,levels:levelsOut.map(x=>({K:x.K,counts:x.counts,nativeCounts:x.nativeCounts,fingerprints:x.fingerprints})),controls};
console.log(JSON.stringify(full?{...compact,levelsOut,records}:compact));
