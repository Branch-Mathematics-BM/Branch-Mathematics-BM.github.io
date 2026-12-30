const full=process.argv.includes("--full");let seed=6452026,checks=0,policyCount=0,prunedCandidates=0,supportCalls=0,nativeNodes=0,preCount=0,dirs=0,priorBreaks=0,witnessChecks=0;const records=[],D=4n;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>(process.argv.includes('--low-bit-trial')?8:24))%n}
function ok(v,m){checks++;if(!v)throw Error(m)}
const add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],key=v=>v.join(","),eq=(a,b)=>key(a)===key(b);
const mv=(M,u)=>M.map(row=>dot(row,u)),mtv=(M,v)=>[M[0][0]*v[0]+M[1][0]*v[1],M[0][1]*v[0]+M[1][1]*v[1]];
const sumM=(A,B)=>A.map((row,i)=>add(row,B[i])),cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),sortv=(a,b)=>a.v[0]<b.v[0]?-1:a.v[0]>b.v[0]?1:a.v[1]<b.v[1]?-1:a.v[1]>b.v[1]?1:0;
function hull(rows){let a=[...new Map(rows.map(r=>[key(r.v),r])).values()].sort(sortv);if(a.length<=1)return a;let lo=[],hi=[];for(let r of a){while(lo.length>=2&&cross(lo.at(-2).v,lo.at(-1).v,r.v)<=0n)lo.pop();lo.push(r)}for(let r of [...a].reverse()){while(hi.length>=2&&cross(hi.at(-2).v,hi.at(-1).v,r.v)<=0n)hi.pop();hi.push(r)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
function maxscore(rows,u){return rows.reduce((s,r)=>s===null||dot(r.v,u)>s?dot(r.v,u):s,null)}
function exactRatio(n,d){if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){let q=a%b;a=b;b=q}let g=a||1n;return[n/g,d/g]}
function compare(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function makeAction(){let M=Array.from({length:2},()=>Array.from({length:2},()=>[0n,0n]));for(let i=0;i<2;i++)for(let k=0;k<4;k++){let y=rnd(2),j=rnd(2);M[y][j][i]++}return M}
const I=[[4n,0n],[0n,4n]],Z=[[0n,0n],[0n,0n]],SW=[[0n,4n],[4n,0n]],S=[[4n,4n],[0n,0n]],F=[[0n,0n],[4n,4n]],reveal=[[[4n,0n],[0n,0n]],[[0n,0n],[0n,4n]]],hidden=[I,Z],swap=[SW,Z],noop=[hidden,hidden];
function fixture(name,stages,c,control){
 let T=stages.length,den=D**BigInt(T),n=(1<<T)-1;
 for(let a of stages.flat())for(let i=0;i<2;i++)ok(a.reduce((s,M)=>s+M[0][i]+M[1][i],0n)===D&&a.every(M=>M.every(row=>row.every(x=>x>=0n))),"lawful instrument");
 // Independent native forward propagation of each complete deterministic policy
 function native(mask){let out=[];for(let x=0;x<2;x++){function go(s,node,u){nativeNodes++;if(s===T)return dot(c,u);let a=(mask>>node)&1;return go(s+1,2*node+1,mv(stages[s][a][0],u))+go(s+1,2*node+2,mv(stages[s][a][1],u))}out.push(go(0,0,x===0?[1n,0n]:[0n,1n]))}return out}
 let pure=[];for(let mask=0;mask<(1<<n);mask++){let v=native(mask);ok(v.every(x=>0n<=x&&x<=den),"effect probability bounds");pure.push({mask,v});policyCount++}
 function composeMask(a,m0,m1,remaining){let out=a;function copy(local,from,to,depth){if(!depth)return;if((local>>from)&1)out|=1<<to;copy(local,2*from+1,2*to+1,depth-1);copy(local,2*from+2,2*to+2,depth-1)}copy(m0,0,1,remaining-1);copy(m1,0,2,remaining-1);return out}
 let P=[{v:c,mask:0}],layer=[1],candidates=[];
 for(let s=T-1;s>=0;s--){let list=[];for(let a=0;a<2;a++)for(let p of P)for(let q of P){let v=add(mtv(stages[s][a][0],p.v),mtv(stages[s][a][1],q.v)),mask=composeMask(a,p.mask,q.mask,T-s);list.push({v,mask});prunedCandidates++}candidates.push(list.length);P=hull(list);layer.push(P.length)}
 let H=hull(pure),canonical=P=>P.map(r=>key(r.v)).sort().join("|");ok(canonical(P)===canonical(H),"independent native hull equals backward hull");
 for(let p of P){ok(eq(native(p.mask),p.v),"native vertex witness");witnessChecks++}
 let pre=[];for(let k=0;k<(1<<T);k++){let v=c;for(let s=T-1;s>=0;s--){let a=(k>>s)&1;v=mtv(sumM(...stages[s][a]),v)}let mask=0;for(let s=0;s<T;s++)if((k>>s)&1)for(let node=(1<<s)-1;node<(1<<(s+1))-1;node++)mask|=1<<node;ok(eq(v,native(mask)),"open loop native");pre.push({v,k,mask});preCount++}
 let Q=hull(pre);
 function sup(s,u){supportCalls++;if(s===T)return {v:dot(c,u),mask:0};let best=null;for(let a=0;a<2;a++){let p=sup(s+1,mv(stages[s][a][0],u)),q=sup(s+1,mv(stages[s][a][1],u)),v=p.v+q.v,mask=composeMask(a,p.mask,q.mask,T-s);if(best===null||v>best.v)best={v,mask}}return best}
 let directionList=[];for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)directionList.push([BigInt(x),BigInt(y)]);
 for(let poly of [H,Q])for(let j=0;j<poly.length;j++){let p=poly[j].v,q=poly[(j+1)%poly.length].v,d=[q[1]-p[1],p[0]-q[0]];directionList.push(d,d.map(x=>-x));if(poly.length===2)directionList.push([q[0]-p[0],q[1]-p[1]],[p[0]-q[0],p[1]-q[1]])}
 let directionRecords=[],strictSigned=0;
 for(let u of [...new Map(directionList.map(x=>[key(x),x])).values()]){let a=sup(0,u),b=maxscore(pure,u),p=maxscore(P,u),q=maxscore(pre,u);ok(a.v===b&&p===b&&q<=b,"support and inclusion");ok(dot(pure[a.mask].v,u)===a.v,"support witness");dirs++;if(b>q)strictSigned++;directionRecords.push({u,a,p,q})}
 // On prior t∈[0,1], piecewise-linear difference; breakpoints from pairs of pure hull vertices.
 let events=[[0n,1n],[1n,1n]];for(let poly of [P,Q])for(let i=0;i<poly.length;i++)for(let j=i+1;j<poly.length;j++){let v=poly[i].v,w=poly[j].v,d=v[0]-v[1]-w[0]+w[1],z=w[1]-v[1];if(d){let r=exactRatio(z,d);if(r[0]>=0n&&r[0]<=r[1])events.push(r)}}
 events=[...new Map(events.map(r=>[key(r),r])).values()].sort(compare);
 let best=[0n,1n],eventRecords=[];
 for(let t of events){let u=[t[0],t[1]-t[0]],a=maxscore(P,u),b=maxscore(Q,u),g=exactRatio(a-b,t[1]*den);ok(a>=b,"prior support");if(compare(g,best)>0)best=g;priorBreaks++;eventRecords.push({t,g})}
 let equal=canonical(P)===canonical(Q);ok(equal===(strictSigned===0),"normal direction separates distinct hulls");if(control==="no observation")ok(equal,"unobserved open-loop exact");if(control==="reveal")ok(eq(best,[1n,2n]),"reveal gain half");if(control==="dominated")ok(eq(best,[0n,1n]),"dominated success guess no prior gain");ok(sup(0,[0n,0n]).v===0n,"zero occupancy support");
 records.push({name,stages,c,T,den,policies:pure.length,layer,candidates,P,Q,equal,strictSigned,best,...(full?{pure,pre,directionRecords,eventRecords}:{})})
}
fixture("no observations",[[hidden,swap],[hidden,swap],[hidden,swap]],[1n,0n],"no observation");
fixture("revealed bit then guess",[ [reveal,reveal],noop,[hidden,swap] ],[1n,0n],"reveal");
fixture("dominated last actions",[ [reveal,reveal],noop,[[S,Z],[F,Z]] ],[1n,0n],"dominated");
fixture("two-stage reveal",[ [reveal,reveal],[hidden,swap] ],[1n,0n],"reveal");
for(let t=0;t<60;t++){let T=t%3===0?2:3;fixture("rational instrument "+t,Array.from({length:T},()=>[makeAction(),makeAction()]),[1n,0n],"")}
let summary={run:645,checks,fixtures:records.length,policyCount,prunedCandidates,supportCalls,nativeNodes,preCount,dirs,priorBreaks,witnessChecks,equalHulls:records.filter(r=>r.equal).length,strictHulls:records.filter(r=>!r.equal).length,priorGain:records.filter(r=>r.best[0]>0n).length,strictHullsWithoutPriorGain:records.filter(r=>!r.equal&&r.best[0]===0n).length};console.log(JSON.stringify({summary,records:full?records:records.slice(0,4)},(_,v)=>typeof v==="bigint"?String(v):v));
