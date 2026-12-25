"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const I=Infinity;
let stats={unrestricted_checks:0,baseline_candidate_transitions:0,stream_slots:0,deque_pushes:0,deque_dominance_pops:0,deque_expiry_pops:0,deque_forbidden_clears:0,block_candidates:0};
function solve(a,k,c){let {e,up,down,start,end}=a,n=e.length,p=Array(n+1).fill(0),bad=Array(n+1).fill(0);
 for(let i=0;i<n;i++){p[i+1]=p[i]+(Number.isFinite(e[i][1])?e[i][1]:0);bad[i+1]=bad[i]+(!Number.isFinite(e[i][1])?1:0);}
 // Unrestricted prefix and suffix min-plus two-state DP.
 let F=[],S=Array(n);for(let i=0;i<n;i++){let last=F[i-1];F.push([e[i][0]+(i?Math.min(last[0],last[1]+down[i]):start[0]),e[i][1]+(i?Math.min(last[1],last[0]+up[i]):start[1])]);}
 for(let i=n-1;i>=0;i--){let next=S[i+1];S[i]=[e[i][0]+(i<n-1?Math.min(next[0],up[i+1]+next[1]):end[0]),e[i][1]+(i<n-1?Math.min(next[1],down[i+1]+next[0]):end[1])];}
 let yes=I;for(let j=0;j+k<=n;j++){let b=j+k-1;c.block_candidates++;if(bad[b+1]!==bad[j])continue;let v=F[j][1]+S[b][1]+p[b+1]-p[j]-e[j][1]-e[b][1];yes=Math.min(yes,v);}
 // Minimum cost with all runs shorter than k. Queue of possible run starts.
 let z=I,o=I,Q=[],head=0,peak=0;
 for(let i=0;i<n;i++){c.stream_slots++;let zz=e[i][0]+(i?Math.min(z,o+down[i]):start[0]);
 if(!Number.isFinite(e[i][1])){Q=[];head=0;c.deque_forbidden_clears++;}
 else {let v=(i?z+up[i]:start[1])-p[i];if(Number.isFinite(v)&&k>1){while(Q.length>head&&Q.at(-1)[1]>=v){Q.pop();c.deque_dominance_pops++;}Q.push([i,v]);c.deque_pushes++;}}
 while(head<Q.length&&Q[head][0]<i-k+2){head++;c.deque_expiry_pops++;}
 o=Q.length>head?p[i+1]+Q[head][1]:I;z=zz;peak=Math.max(peak,Q.length-head);
 }
 let no=Math.min(z+end[0],o+end[1]),any=Math.min(F[n-1][0]+end[0],F[n-1][1]+end[1]);if(Math.min(yes,no)!==any)throw Error("partition");c.unrestricted_checks++;return {yes,no,any,peak};}
function baseline(a,k,c){let {e,up,down,start,end}=a,n=e.length,dp=Array.from({length:2},()=>Array(k+1).fill(I));
 for(let b=0;b<2;b++)dp[b>=k?1:0][b]=start[b]+e[0][b];
 for(let i=1;i<n;i++){let next=Array.from({length:2},()=>Array(k+1).fill(I));
 for(let f=0;f<2;f++)for(let r=0;r<=k;r++){if(!Number.isFinite(dp[f][r]))continue;for(let b=0;b<2;b++){c.baseline_candidate_transitions++;let nr=b?Math.min(k,r+1):0,nf=f||nr===k?1:0,v=dp[f][r]+e[i][b]+(b&&r===0?up[i]:!b&&r>0?down[i]:0);next[nf][nr]=Math.min(next[nf][nr],v);}}dp=next;}
 return {no:Math.min(...dp[0].map((x,r)=>x+end[r?1:0])),yes:Math.min(...dp[1].map((x,r)=>x+end[r?1:0]))};}

const dir=process.argv[2];if(!dir||dir==="--full")throw Error("SOURCE_DIRECTORY required");
const pins={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"};
const stationSummary={},daily=[],allDates=Array.from({length:366},(_,i)=>new Date(Date.UTC(2024,0,1+i)).toISOString().slice(0,10).replaceAll("-",""));
const slots=["0000","0300","0600","0900","1200","1500","1800","2100"];
function decimal(s){let m=/^(-?)(\d+)(?:\.(\d{1,3}))?$/.exec(s);if(!m)throw Error("decimal "+s);return (m[1]?-1:1)*(1000*Number(m[2])+Number((m[3]||"").padEnd(3,"0")));}
for(let [station,sha] of Object.entries(pins)){let filename=path.join(dir,"CRNH0203-2024-"+station+".txt");if(!fs.existsSync(filename))filename=path.join(dir,station+".txt");let data=fs.readFileSync(filename);if(crypto.createHash("sha256").update(data).digest("hex")!==sha)throw Error("hash "+station);
 let outsideYearSelected=0,map=new Map();for(let line of data.toString().trim().split(/\r?\n/)){let p=line.trim().split(/\s+/),i=slots.indexOf(p[2]);if(i<0)continue;let date=p[1];if(!allDates.includes(date)){if(date==="20250101"){outsideYearSelected++;continue;}throw Error("date");}let key=date+":"+i;if(map.has(key))throw Error("duplicate");let v=decimal(p[29]);map.set(key,v<0?null:v);}
 let summary={outside_year_selected_slots:outsideYearSelected,complete:0,excluded:0,absent_selected_slots:0,negative_selected_slots:0,months:Array.from({length:12},()=>[0,0])};
 for(let date of allDates){let values=slots.map((_,i)=>{let key=date+":"+i;if(!map.has(key)){summary.absent_selected_slots++;return null;}let v=map.get(key);if(v===null)summary.negative_selected_slots++;return v;});let mo=Number(date.slice(4,6))-1;
 if(values.some(x=>x===null)){summary.excluded++;summary.months[mo][1]++;}else{summary.complete++;summary.months[mo][0]++;daily.push({station,date,values});}}
 stationSummary[station]=summary;
}
const thresholds=[50,80,150,250],masks=["none","withhold_06_15"],prices=[[2,1],[1,3]],ks=[2,3,5],policies=["absolute0","min_plus0","min_plus1","min_plus2","min_plus4","min_plus8"];
const counts={complete_days:daily.length,excluded_days:1098-daily.length,day_threshold_mask_price_contracts:0,brute_words:0,threshold_contracts:0,budget_checks:0,hard_mask_checks:0,contradictions_observed_admitted:0,observed_word_admitted:0,observed_word_excluded:0,settled_opposite_observed:0,hard_mask_different:0};
let groups={},examples={},ledger=[];
function maxrun(bits){let r=0,b=0;for(let x of bits){r=x?r+1:0;b=Math.max(b,r);}return b;}
function cost(bits,a){let v=0;for(let i=0;i<8;i++){let b=bits[i];v+=a.e[i][b];if(i&&b!==bits[i-1])v+=b?a.up[i]:a.down[i];}return v;}
function classify(y,n,B){return y<=B?(n<=B?"unresolved":"necessary"):(n<=B?"impossible":"infeasible");}
const words=Array.from({length:256},(_,m)=>{let b=Array.from({length:8},(_,i)=>(m>>i)&1);return {bits:b,run:maxrun(b)};});
for(let dayId=0;dayId<daily.length;dayId++){let d=daily[dayId];
 for(let t of thresholds){let obs=d.values.map(v=>v<t?1:0),observedRun=maxrun(obs);
 for(let mask=0;mask<2;mask++){let hidden=i=>mask===1&&(i===2||i===5);
 let hardMin=maxrun(obs.map((b,i)=>hidden(i)?0:b)),hardMax=maxrun(obs.map((b,i)=>hidden(i)?1:b));
 for(let pi=0;pi<prices.length;pi++){let [up,down]=prices[pi],a={e:obs.map((b,i)=>hidden(i)?[0,0]:b?[1+Math.floor(Math.abs(d.values[i]-t)/10),0]:[0,1+Math.floor(Math.abs(d.values[i]-t)/10)]),up:Array(8).fill(up),down:Array(8).fill(down),start:[0,0],end:[0,0]};
 let bins=Array(9).fill(I),lo=9,hi=-1,obsCost=cost(obs,a);
 for(let w of words){let v=cost(w.bits,a);bins[w.run]=Math.min(bins[w.run],v);if(w.bits.every((b,i)=>hidden(i)||b===obs[i])){lo=Math.min(lo,w.run);hi=Math.max(hi,w.run);}counts.brute_words++;}
 if(lo!==hardMin||hi!==hardMax)throw Error("hard mask");
 counts.day_threshold_mask_price_contracts++;
 let rows=[],any=Math.min(...bins);
 for(let k of ks){let y=Math.min(...bins.slice(k)),n=Math.min(...bins.slice(0,k)),s=solve(a,k,stats),b=baseline(a,k,stats);
 if(s.yes!==y||s.no!==n||b.yes!==y||b.no!==n||s.any!==any)throw Error("three way agreement");
 counts.threshold_contracts++;counts.hard_mask_checks++;
 let hard=hardMin>=k?"necessary":hardMax<k?"impossible":"unresolved",observed=observedRun>=k,verdicts=[];
 for(let j=0;j<policies.length;j++){let B=j===0?0:any+[0,1,2,4,8][j-1],cl=classify(s.yes,s.no,B);
 if(cl!==classify(y,n,B))throw Error("budget");
 let key=masks[mask]+"|"+prices[pi].join("_")+"|"+policies[j];
 let g=groups[key]??(groups[key]={necessary:0,impossible:0,unresolved:0,infeasible:0,observed_admitted:0,observed_excluded:0,settled_opposite_observed:0,hard_mask_different:0});
 g[cl]++;counts.budget_checks++;let admitted=obsCost<=B,opp=(cl==="necessary"&&!observed)||(cl==="impossible"&&observed);
 if(admitted){g.observed_admitted++;counts.observed_word_admitted++;if(opp||cl==="infeasible"){counts.contradictions_observed_admitted++;throw Error("admitted observed word");}}
 else{g.observed_excluded++;counts.observed_word_excluded++;}
 if(opp){g.settled_opposite_observed++;counts.settled_opposite_observed++;}
 if(cl!==hard){g.hard_mask_different++;counts.hard_mask_different++;}
 if(cl!==hard&&!examples[key])examples[key]={station:d.station,date:d.date,values:d.values,t,mask:masks[mask],price:prices[pi],k,B,yes:y,no:n,any,obsCost,observedRun,hard,verdict:cl};
 if(opp&&!examples["first_opposite"])examples["first_opposite"]={station:d.station,date:d.date,values:d.values,t,mask:masks[mask],price:prices[pi],k,B,yes:y,no:n,any,obsCost,observedRun,hard,verdict:cl};
 verdicts.push(cl);}
 rows.push([k,y,n,hard,verdicts]);}
 ledger.push([dayId,t,mask,pi,any,obsCost,observedRun,hardMin,hardMax,rows]);
 }}}}
let result={source:"https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/2024/",pins,slots,thresholds,masks,prices,ks,policies,stationSummary,counts,receiver_operations:stats,groups,examples,ledger_schema:["day_index","threshold","mask_index","price_index","any_cost","observed_cost","observed_maxrun","hard_minrun","hard_maxrun","rows: [k,yes_cost,no_cost,hard_mask_status,verdicts_by_policy]"]};
if(process.argv.includes("--full")){result.daily_records=daily;result.ledger=ledger;}
console.log(JSON.stringify(result,null,2));
