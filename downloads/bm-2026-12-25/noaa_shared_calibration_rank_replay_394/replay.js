const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=process.argv[2];if(!dir)throw Error('SOURCE_DIRECTORY required');
const pins={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"};
const D=40320,slots=['0000','0300','0600','0900','1200','1500','1800','2100'],dates=Array.from({length:366},(_,i)=>new Date(Date.UTC(2024,0,1+i)).toISOString().slice(0,10).replaceAll('-',''));
function assert(x,m){if(!x)throw Error(m);}
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b>0n,'den');let g=gcd(a,b);return [a/g,b/g];}
const Z=rat(0),O=rat(1);function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function neg(a){return [-a[0],a[1]];}function mul(a,b){return rat(a[0]*b[0],a[1]*b[1]);}function str(a){return a[1]===1n?String(a[0]):a.join('/');}
function moments(a,b,m){let r=[O];for(let i=0;i<m;i++)r.push(mul(r[i],rat(a+i,b+i)));return r;}
function pgf(n,K){let P=[[O]],last=0;for(let k of K.slice().sort((a,b)=>a-b)){let j=P.length-1,M=last?moments(last,k,j):[O],Q=Array.from({length:j+2},()=>Array(j+2).fill(Z));
for(let a=0;a<=j;a++)for(let b=0;b<=j;b++)if(P[a][b][0]){let c=mul(P[a][b],M[a]);Q[a][b+1]=add(Q[a][b+1],c);Q[a+1][b]=add(Q[a+1][b],c);Q[a+1][b+1]=add(Q[a+1][b+1],neg(c));}P=Q;last=k;}
let m=K.length,M=moments(last,n+1,m),p=Array(m+1).fill(Z);for(let a=0;a<=m;a++)for(let b=0;b<=m;b++)p[b]=add(p[b],mul(P[a][b],M[a]));return p;}
function independent(n,K){let p=[O];for(let k of K){let q=Array(p.length+1).fill(Z);for(let i=0;i<p.length;i++){q[i]=add(q[i],mul(p[i],rat(k,n+1)));q[i+1]=add(q[i+1],mul(p[i],rat(n+1-k,n+1)));}p=q;}return p;}
function relative(K){let h=Array(5).fill(0);function rec(c,S,z){if(c===4&&S===15){h[z]++;return;}if(c<4)rec(c+1,S,z);for(let j=0;j<4;j++)if(!(S&(1<<j)))rec(c,S|(1<<j),z+(c>=K[j]?1:0));}rec(0,0,0);return h;}
const Ks=[[2,2,2,2],[3,3,3,3],[1,2,3,4],[4,3,2,1]],layouts=[{name:'chronological',C:[0,1,2,3],F:[4,5,6,7]},{name:'interleaved',C:[0,2,4,6],F:[1,3,5,7]}],contracts=layouts.flatMap(L=>Ks.map((K,i)=>({...L,K,id:L.name+'_'+i})));
let reference=Ks.map(K=>{let p=pgf(4,K),q=independent(4,K),oracle=relative(K);assert(oracle.reduce((s,v)=>s+v,0)===1680,'relative total');for(let j=0;j<5;j++)assert(str(p[j])===str(rat(oracle[j],1680)),'PGF');return {K,pgf:p,independent:q,relative:oracle};});
function strict(vals,C,F,K){let c=C.map(i=>vals[i]).sort((a,b)=>a-b);return F.reduce((s,i,j)=>s+(vals[i]>c[K[j]-1]?1:0),0);}
function orderCount(order,c){let n=0,z=0;for(let i of order){if(c.C.includes(i))n++;else if(n>=c.K[c.F.indexOf(i)])z++;}return z;}
function part(vals){let a=[...new Set(vals)].sort((a,b)=>a-b);return vals.map(v=>a.indexOf(v));}
function perm(a,fn){function rec(i){if(i===a.length){fn(a);return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];rec(i+1);[a[i],a[j]]=[a[j],a[i]];}}rec(0);}
function counts(){return Array.from({length:8},()=>Array(5).fill(0));}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function tieLaw(p){let groups=Array.from({length:Math.max(...p)+1},(_,g)=>p.map((x,i)=>x===g?i:-1).filter(i=>i>=0)),h=counts(),total=0;
function rec(j,order){if(j===groups.length){let ranks=Array(8);order.forEach((x,i)=>ranks[x]=i);for(let z=0;z<8;z++){let c=contracts[z];h[z][strict(ranks,c.C,c.F,c.K)]++;}total++;return;}
perm(groups[j].slice(),a=>rec(j+1,order.concat(a)));}
rec(0,[]);assert(D%total===0,'tie denom');return {permutations:total,hist:h.map(a=>a.map(x=>x*D/total))};}
let daily=[],stationSummary={};function decimal(s){let m=/^(-?)(\d+)(?:\.(\d{1,3}))?$/.exec(s);if(!m)throw Error('decimal '+s);return (m[1]?-1:1)*(1000*Number(m[2])+Number((m[3]||'').padEnd(3,'0')));}
for(let [station,sha] of Object.entries(pins)){let f=path.join(dir,'CRNH0203-2024-'+station+'.txt');if(!fs.existsSync(f))f=path.join(dir,station+'.txt');let b=fs.readFileSync(f);assert(crypto.createHash('sha256').update(b).digest('hex')===sha,'source hash');
let map=new Map,ss={complete:0,excluded:0,absent_selected_slots:0,negative_selected_slots:0,outside_year_selected_slots:0,tied:0};
for(let line of b.toString().trim().split(/\r?\n/)){let p=line.trim().split(/\s+/),j=slots.indexOf(p[2]);if(j<0)continue;let day=p[1];if(!dates.includes(day)){assert(day==='20250101','date');ss.outside_year_selected_slots++;continue;}let key=day+':'+j;assert(!map.has(key),'duplicate');let v=decimal(p[29]);map.set(key,v<0?null:v);}
for(let day of dates){let v=slots.map((_,j)=>{let k=day+':'+j;if(!map.has(k)){ss.absent_selected_slots++;return null;}let x=map.get(k);if(x===null)ss.negative_selected_slots++;return x;});if(v.some(x=>x===null)){ss.excluded++;continue;}
let p=part(v);ss.complete++;if(new Set(p).size<8)ss.tied++;daily.push({station,day,v,p});}stationSummary[station]=ss;}
let cache=new Map;for(let d of daily){let k=d.p.join(',');if(!cache.has(k))cache.set(k,tieLaw(d.p));}
// Independent exhaustive all-label permutation oracle, filtered by weak order partition.
let perms=[];perm([0,1,2,3,4,5,6,7],a=>perms.push({a:a.slice(),z:contracts.map(c=>orderCount(a,c))}));assert(perms.length===D,'perm length');
for(let j=0;j<8;j++){let h=Array(5).fill(0);for(let p of perms)h[p.z[j]]++;assert(same(h,reference[j%4].relative.map(v=>v*24)),'all labels');}
let audit={partitions:0,permutationFilters:0,acceptedPermutations:0,histogramChecks:0};for(let k of [...cache.keys()].sort()){let p=k.split(',').map(Number),h=counts(),total=0;
for(let {a,z} of perms){audit.permutationFilters++;let ok=true;for(let j=1;j<8;j++)if(p[a[j-1]]>p[a[j]]){ok=false;break;}if(!ok)continue;total++;for(let j=0;j<8;j++)h[j][z[j]]++;}
let b=cache.get(k);assert(total===b.permutations,'tie count');assert(same(h.map(a=>a.map(x=>x*D/total)),b.hist),'tie law');audit.partitions++;audit.acceptedPermutations+=total;audit.histogramChecks+=40;}
let agg={},examples={},ledger=[],strictDifferent=0,layoutDifferent=0;
function group(name){if(!agg[name])agg[name]={days:0,tied:0,strict:counts(),random:counts()};return agg[name];}
for(let d of daily){let b=cache.get(d.p.join(',')),s=contracts.map(c=>strict(d.v,c.C,c.F,c.K)),tied=new Set(d.p).size<8,row={station:d.station,day:d.day,values:d.v,orderedTiePartition:d.p,tiePermutations:b.permutations,strict:s,randomNumerators:b.hist};ledger.push(row);
for(let name of [d.station,'pooled']){let g=group(name);g.days++;if(tied)g.tied++;for(let j=0;j<8;j++){g.strict[j][s[j]]++;for(let k=0;k<5;k++)g.random[j][k]+=b.hist[j][k];}}
for(let j=0;j<8;j++)if(b.hist[j][s[j]]!==D){strictDifferent++;if(!examples.strictVsTie)examples.strictVsTie={...row,contract:contracts[j].id};}
for(let j=0;j<4;j++)if(s[j]!==s[j+4]||!same(b.hist[j],b.hist[j+4])){layoutDifferent++;if(!examples.layout)examples.layout={...row,K:Ks[j]};}
}
function tv(h,den,p){let r=Z;for(let i=0;i<5;i++){let v=rat(BigInt(h[i])*p[i][1]-p[i][0]*BigInt(den),BigInt(den)*p[i][1]);r=add(r,[abs(v[0]),v[1]]);}return str(mul(r,rat(1,2)));}
function mean(h,den){return str(rat(h.reduce((s,v,i)=>s+v*i,0),den));}
let summary={};for(let [name,g] of Object.entries(agg)){summary[name]={days:g.days,tied:g.tied,contracts:contracts.map((c,i)=>{let r=reference[i%4],s=g.strict[i],h=g.random[i],n=g.days,d=n*D;assert(s.reduce((s,v)=>s+v,0)===n&&h.reduce((s,v)=>s+v,0)===d,'mass');return {id:c.id,strict:s,randomNumerators:h,randomDenominator:d,strictMean:mean(s,n),randomMean:mean(h,d),TVstrictExchangeable:tv(s,n,r.pgf),TVrandomExchangeable:tv(h,d,r.pgf),TVstrictIndependent:tv(s,n,r.independent),TVrandomIndependent:tv(h,d,r.independent)};})};}
let output={run:394,sourcePins:pins,stationSummary,completeDays:daily.length,excludedDays:1098-daily.length,contracts,reference:reference.map(r=>({K:r.K,exchangeable:r.pgf.map(str),independent:r.independent.map(str),relativeOrders:r.relative})),tieDenominator:D,uniquePartitions:cache.size,audit,strictVsTieContracts:strictDifferent,layoutDifferences:layoutDifferent,summary,examples,...(process.argv.includes('--full')?{ledger}:{})};
console.log(JSON.stringify(output,null,2));
