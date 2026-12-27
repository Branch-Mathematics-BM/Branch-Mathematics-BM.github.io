// Run 469: exact three-receiver qubit parity gate, planar pair and perpendicular third.
"use strict";
let seed=46920261227>>>0;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const S=10, sq=a=>a.reduce((s,x)=>s+x*x,0), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const assert=(x,m)=>{if(!x)throw Error(m)};
const geRoot=(A,B,r)=>{if(A<0||B<0)return false;if(r<=0)return true;let z=r*r-A-B;return z<=0||z*z<=4*A*B};
const leRoot=(A,B,r)=>{if(r<0)return false;let z=r*r-A-B;return z>=0&&z*z>=4*A*B};
const floorRoot=x=>{let k=0;while((k+1)**2<=x)k++;return k};
const normPair=(a,b,sign)=>sq(a.map((x,i)=>x+sign*b[i]));
const counts={pairs:0,contracts:0,ordinaryChecks:0,ordinaryPass:0,pairwiseNotTriple:0,parityPairPass:0,accepted:0,allPairPassButTripleFail:0,ordinaryPassButCalibrationFail:0,zeroTripleVectorFail:0,gridAccepted:0,extraGridLoss:0,gridKTrials:0,gridPsdComparisons:0,realPsdChecks:0,marginalChecks:0,bandCases:0,bandChecks:0,bandMaxVerified:0};
const signs=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])signs.push([x,y,z]);
function effects(a,b,d,c,k){return signs.map(([x,y,z])=>[S+c*x*y,x*a[0]+y*b[0],x*a[1]+y*b[1],z*d+x*y*z*k])}
function psd(e,tol=0){return e[0]>=-tol&&e[0]*e[0]+tol>=sq(e.slice(1))}
function witness(a,b,d,c,k){let es=effects(a,b,d,c,k);assert(es.every(e=>psd(e,1e-7)),"real witness");counts.realPsdChecks+=8;
for(let mask=0;mask<8;mask++){const got=[0,0,0,0];es.forEach((e,i)=>{let ch=1;for(let j=0;j<3;j++)if(mask&(1<<j))ch*=signs[i][j];for(let j=0;j<4;j++)got[j]+=ch*e[j]/8});
let expect=mask===0?[S,0,0,0]:mask===1?[0,...a,0]:mask===2?[0,...b,0]:mask===4?[0,0,0,d]:mask===3?[c,0,0,0]:mask===7?[0,0,0,k]:[0,0,0,0];
assert(got.every((v,i)=>Math.abs(v-expect[i])<1e-8),"Fourier marginal");counts.marginalChecks++}}
let vec=[];for(let x=-S;x<=S;x++)for(let y=-S;y<=S;y++)if(x*x+y*y<=S*S)vec.push([x,y]);
let pairs=[[[5,0],[5,0]],[[6,0],[0,6]],[[0,0],[0,0]],[[10,0],[10,0]],[[10,0],[-10,0]],[[3,4],[4,-3]],[[8,0],[0,6]]];
for(let i=0;i<300;i++)pairs.push([vec[rnd(vec.length)],vec[rnd(vec.length)]]);
let examples={},ledger=[];
for(let id=0;id<pairs.length;id++){
const [a,b]=pairs[id],P=normPair(a,b,1),Q=normPair(a,b,-1),p=Math.sqrt(P),q=Math.sqrt(Q);
counts.pairs++;
const freePair=leRoot(P,Q,2*S);
const freeD=freePair?Math.sqrt(Math.max(0,4*S*S-(p+q)**2))/2:null;
const pref=p+q===0?0:S*(p-q)/(p+q);
let tests=[],bands=[];
for(let d=0;d<=S;d++){
const z=4*(S*S-d*d)-P-Q,free=z>=0&&z*z>=4*P*Q;
assert(free===(freeD!==null&&d<=freeD+1e-9),"standard scale");
const allPairs=freePair&&sq(a)+d*d<=S*S&&sq(b)+d*d<=S*S;
counts.ordinaryChecks++;if(free)counts.ordinaryPass++;if(allPairs&&!free){counts.pairwiseNotTriple++;examples.pairwiseNotTriple??={id,a,b,d}}
let row=[];
for(let c=-S;c<=S;c++){
let A=(S+c)**2-P,B=(S-c)**2-Q, ok=geRoot(A,B,2*d), pair=A>=0&&B>=0;
counts.contracts++;if(pair)counts.parityPairPass++;if(ok)counts.accepted++;
if(pair&&allPairs&&!ok){counts.allPairPassButTripleFail++;examples.pairPassButTripleFail??={id,a,b,c,d,A,B,free}}
if(pair&&free&&!ok){counts.ordinaryPassButCalibrationFail++;examples.calibrationFail??={id,a,b,c,d,A,B}}
let k=null,gridK=null,grid=false;
if(ok){
let lo=Math.max(-d-Math.sqrt(A),d-Math.sqrt(B)),hi=Math.min(-d+Math.sqrt(A),d+Math.sqrt(B));assert(lo<=hi+1e-9,"interval");k=(lo+hi)/2;witness(a,b,d,c,k);
if(A<d*d||B<d*d){counts.zeroTripleVectorFail++;examples.zeroVectorFails??={id,a,b,c,d,k,A,B}}
}
for(let g=-2*S;g<=2*S;g++){counts.gridKTrials++;
const direct=effects(a,b,d,c,g).map(e=>psd(e)).every(Boolean);counts.gridPsdComparisons+=8;
const algebra=pair&&(d+g)**2<=A&&(d-g)**2<=B;
assert(direct===algebra,"integer eight effects");
if(direct&&gridK===null)gridK=g;
}
grid=gridK!==null;
const integer=pair&&Math.max(-d-floorRoot(A),d-floorRoot(B))<=Math.min(-d+floorRoot(A),d+floorRoot(B));
assert(grid===integer,"integer interval");
if(grid){counts.gridAccepted++;assert(ok,"grid implies real")}
if(ok&&!grid){counts.extraGridLoss++;examples.gridLoss??={id,a,b,c,d,A,B,k}}
row.push({c,A,B,ok,pair,k,gridK});
}
tests.push({d,free,allPairs,row});
}
for(let t=0;t<18;t++){
let lo=rnd(2*S+1)-S,hi=rnd(2*S+1)-S;if(lo>hi)[lo,hi]=[hi,lo];
counts.bandCases++;
const l=Math.max(lo,p-S),h=Math.min(hi,S-q);
let opt=null,maxD=null;
const cap=c=>(Math.sqrt(Math.max(0,(S+c)**2-P))+Math.sqrt(Math.max(0,(S-c)**2-Q)))/2;
if(l<=h+1e-10){opt=Math.min(h,Math.max(l,pref));maxD=cap(opt);
for(let j=0;j<=160;j++){const c=l+(h-l)*j/160;assert(cap(c)<=maxD+1e-8,"band maximum");counts.bandChecks++}counts.bandMaxVerified++;
if(lo===-S&&hi===S)assert(Math.abs(maxD-freeD)<1e-8,"unconstrained");
}
for(let d=0;d<=S;d++)for(const r of tests[d].row)if(r.c>=lo&&r.c<=hi&&r.ok)assert(maxD!==null&&d<=maxD+1e-8,"band includes grid acceptance");
bands.push({lo,hi,opt,maxD});
}
ledger.push({id,a,b,P,Q,pref,freeD,tests,bands})
}
assert(ledger[0].tests[8].row[S].ok===false,"fixed zero example");
assert(ledger[0].tests[8].free,"free example");
assert(ledger[1].tests[6].allPairs&&!ledger[1].tests[6].free,"pairwise triple");
console.log(JSON.stringify({run:469,units:S,counts,examples,fixtures:[{a:[5,0],b:[5,0],d:8,c:0,free:true,fixed:false},{a:[6,0],b:[0,6],d:6,allPairs:true,free:false},{a:[5,0],b:[5,0],d:8,c:5,record:ledger[0].tests[8].row[15]}],...(process.argv.includes("--full")?{ledger}:{} )}));
