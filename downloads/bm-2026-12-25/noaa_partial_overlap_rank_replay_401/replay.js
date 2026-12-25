"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),dir=process.argv[2];if(!dir)throw Error("SOURCE_DIRECTORY required");
const full=process.argv.includes("--full"),D=40320;
const pins={FL_Everglades_City_5_NE:"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2",GA_Brunswick_23_S:"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd",SC_McClellanville_7_NE:"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"};
const slots=["0000","0300","0600","0900","1200","1500","1800","2100"],dates=Array.from({length:366},(_,i)=>new Date(Date.UTC(2024,0,1+i)).toISOString().slice(0,10).replaceAll("-",""));
const ok=(x,m)=>{if(!x)throw Error(m);};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fr=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g;};
const layouts=[];for(let r=0;r<6;r++){let v=Array.from({length:6},(_,i)=>(r+i)%6);for(let s=0;s<=3;s++)layouts.push({r,s,A:v.slice(0,3),B:v.slice(3-s,6-s)});}
const K=[];for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)K.push([a,b]);
const hist=()=>Array(16).fill(0),tally=(h,a,b)=>{let z=0;for(let i=a;i<=3;i++)for(let j=b;j<=3;j++)z+=h[4*i+j];return z;};
let count={completeDays:0,excludedDays:0,tiedDays:0,layouts:0,thresholdContracts:0,weakOrders:0,categoryWords:0,directTieOrders:0,directComparisons:0,referenceTailChecks:0,strictVsTieDifferences:0,pairedThresholdComparisons:0};
function categories(a,b,c){let rem=[a,b,c,1,1],h=hist(),den=0;
 function rec(A,B,x,y,left){if(!left){h[4*x+y]++;den++;count.categoryWords++;return;}
 for(let j=0;j<5;j++)if(rem[j]){rem[j]--;rec(A+(j===0||j===2),B+(j===1||j===2),j===3?A:x,j===4?B:y,left-1);rem[j]++;}}
 rec(0,0,0,0,a+b+c+2);return {h,den};}
const refs=Array.from({length:4},(_,s)=>categories(3-s,3-s,s));
for(let s=1;s<=3;s++)for(const [a,b] of K){let P=refs[s-1],Q=refs[s];ok(tally(Q.h,a,b)*P.den>tally(P.h,a,b)*Q.den,"strict reference overlap");count.referenceTailChecks++;}
function strict(v,L){return [L.A.filter(i=>v[i]<v[6]).length,L.B.filter(i=>v[i]<v[7]).length];}
function tie(v,L){let [a,b]=strict(v,L),h=hist(),A=L.A.filter(i=>v[i]===v[6]),B=L.B.filter(i=>v[i]===v[7]);
 if(v[6]!==v[7]){for(let i=0;i<=A.length;i++)for(let j=0;j<=B.length;j++)h[4*(a+i)+b+j]++;return {h,den:(A.length+1)*(B.length+1)};}
 let c=A.filter(i=>B.includes(i)).length,R=categories(A.length-c,B.length-c,c);for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)if(R.h[4*i+j])h[4*(a+i)+b+j]=R.h[4*i+j];return {h,den:R.den};}
function part(v){let p=[...new Set(v)].sort((a,b)=>a-b);return v.map(x=>p.indexOf(x));}
function perm(a,fn){function rec(i){if(i===a.length){fn(a);return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];rec(i+1);[a[i],a[j]]=[a[j],a[i]];}}rec(0);}
const cache=new Map();
function weak(v){let p=part(v),key=p.join(",");if(cache.has(key))return cache.get(key);count.weakOrders++;
 let fast=layouts.map(L=>tie(p,L)),H=layouts.map(()=>hist()),groups=Array.from({length:Math.max(...p)+1},(_,g)=>p.map((x,i)=>x===g?i:-1).filter(i=>i>=0)),den=0;
 function rec(j,ord){if(j===groups.length){let ranks=Array(8);ord.forEach((x,i)=>ranks[x]=i);for(let z=0;z<layouts.length;z++){let [a,b]=strict(ranks,layouts[z]);H[z][4*a+b]++;}den++;count.directTieOrders++;return;}perm(groups[j].slice(),q=>rec(j+1,ord.concat(q)));}
 rec(0,[]);ok(D%den===0,"scale full");
 for(let z=0;z<layouts.length;z++){let F=fast[z];ok(D%F.den===0,"scale fast");for(let i=0;i<16;i++){ok(F.h[i]*den===H[z][i]*F.den,"tie oracle");count.directComparisons++;}}
 cache.set(key,fast);return fast;}
function summary(){return {days:0,excluded:0,tied:0,strict:Array.from({length:4},()=>Array(9).fill(0)),tie:Array.from({length:4},()=>Array(9).fill(0)),strictUp:0,strictDown:0,strictSame:0,tieUp:0,tieDown:0,tieSame:0,difference:0};}
const pooled=summary(),per={},ledger=[],excluded=[];let firstTie=null,firstDecline=null;
function mark(S,key,d){S[key+(d>0?"Up":d<0?"Down":"Same")]++;}
function day(station,date,v){let S=per[station];count.completeDays++;S.days++;pooled.days++;if(new Set(v).size<8){S.tied++;pooled.tied++;count.tiedDays++;}
 let F=weak(v),records=[],by=[];
 for(let z=0;z<layouts.length;z++){let L=layouts[z],ij=strict(v,L),R=F[z],u=[],w=[];count.layouts++;
 for(let j=0;j<K.length;j++){let [a,b]=K[j],x=+(ij[0]>=a&&ij[1]>=b),y=tally(R.h,a,b)*(D/R.den);count.thresholdContracts++;
 for(const X of [S,pooled]){X.strict[L.s][j]+=x;X.tie[L.s][j]+=y;}
 if(x*D!==y){count.strictVsTieDifferences++;S.difference++;pooled.difference++;if(!firstTie)firstTie={station,date,v,L,K:K[j],strict:x,tie:fr(y,D)};}
 u.push(x);w.push(y);}
 if(L.s){let P=by[z-1];for(let j=0;j<9;j++){count.pairedThresholdComparisons++;let a=u[j]-P.u[j],b=w[j]-P.w[j];for(const X of [S,pooled]){mark(X,"strict",a);mark(X,"tie",b);}
 if(!firstDecline&&b<0)firstDecline={station,date,v,rotation:L.r,overlapFrom:L.s-1,overlapTo:L.s,K:K[j],strictFrom:P.u[j],strictTo:u[j],tieFrom:fr(P.w[j],D),tieTo:fr(w[j],D)};}}
 by.push({u,w});records.push([ij[0],ij[1],R.den,R.h]);}
 if(full)ledger.push({station,date,v,layouts:records});}
for(const [station,pin] of Object.entries(pins)){per[station]=summary();let f=path.join(dir,station+".txt");if(!fs.existsSync(f))f=path.join(dir,"CRNH0203-2024-"+station+".txt");let bytes=fs.readFileSync(f);ok(crypto.createHash("sha256").update(bytes).digest("hex")===pin,"pinned source");let dayMap=new Map();
 for(const line of bytes.toString("utf8").trim().split(/\r?\n/)){let q=line.trim().split(/\s+/);if(!slots.includes(q[2]))continue;let m=dayMap.get(q[1]);if(!m){m=new Map();dayMap.set(q[1],m);}ok(!m.has(q[2]),"duplicate slot");let x=Number(q[29]);m.set(q[2],Number.isFinite(x)&&x>=0?Math.round(x*1000):null);}
 for(const date of dates){let m=dayMap.get(date)||new Map(),v=slots.map(s=>m.get(s)??null);if(v.some(x=>x===null)){count.excludedDays++;per[station].excluded++;pooled.excluded++;excluded.push({station,date,missing:slots.filter((_,i)=>v[i]===null),values:v});}else day(station,date,v);}}
function report(S){let z={...S};z.strict=S.strict.map(r=>r.map(v=>fr(v,S.days*6)));z.tie=S.tie.map(r=>r.map(v=>fr(v,S.days*6*D)));return z;}
const reference=refs.map((R,s)=>({s,den:R.den,h:R.h,upper:K.map(([a,b])=>fr(tally(R.h,a,b),R.den))}));
let result={run:401,source:{pins,slots,field:30},count,K,layouts,reference,pooled:report(pooled),stations:Object.fromEntries(Object.entries(per).map(([k,v])=>[k,report(v)])),firstTie,firstDecline,scope:"Real pinned NOAA readings, fictional rank layout and tie law; exchangeable reference is mathematical, not a temporal calibration or causal overlap claim."};
if(full){result.rawSummary={pooled,per,scale:D};result.days=ledger;result.excluded=excluded;}
console.log(JSON.stringify(result,null,2));

