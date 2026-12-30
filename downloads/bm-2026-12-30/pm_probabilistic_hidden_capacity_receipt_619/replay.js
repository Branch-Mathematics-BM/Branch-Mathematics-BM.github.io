"use strict";
const I="inf", sum=a=>a.reduce((s,x)=>s+x,0),gcd=(a,b)=>b?gcd(b,a%b):a,canon=a=>{let g=a.reduce(gcd,0);return g?a.map(x=>x/g):a},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),width=n=>Math.ceil(Math.log2(Math.max(1,n)));
let counts={assertions:0,grids:0,gridPoints:0,distinctDenominators:0,initialLaws:0,nativeStates:0,nativeTransitions:0,phaseCounts:0,posteriorBounds:0,lawPairs:0,horizons:0,decisionPartitions:0,policyChecks:0,strictGain:0,sameSupportDifferent:0},gridRecords=[],lawRecords=[],pairRecords=[];
function ck(b,m){counts.assertions++;if(!b)throw Error(m)}
function choose(n,k){let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return r}
function* comps(d,q){if(d===1){yield [q];return}for(let i=0;i<=q;i++)for(let a of comps(d-1,q-i))yield [i,...a]}
const maxcap=a=>{for(let i=a.length-2;i>=0;i--)if(a[i])return i;return -1};
function predCount(a,o){let M=maxcap(a),N=[0,0],den=[0,0],inf=a.at(-1)>0;for(let j=0;j<=M;j++){N[(o+j)%2]++;if(a[j])den[(o+j)%2]=1}if(inf){N[0]++;N[1]++;for(let i=0;i<2;i++)N[i]+=den[i]}else{let f=(o+M)%2;N[1-f]+=den[1-f]}return N}
function cap(w){let s=w.p.map((p,i)=>p+w.q[i]);if(s.every(x=>x===0))return I;let k=Math.min(...s.map((x,i)=>x?Math.floor(w.B[i]/x):Infinity));let v=w.o?w.q:w.p;return 2*k+Number(v.every((x,i)=>x<=w.B[i]-k*s[i]))}
function step(w,a){if(a!==w.o)return ["N",w];let c=w.o?w.q:w.p;if(c.some((x,i)=>x>w.B[i]))return ["D",w];return ["S",{...w,o:1-w.o,B:w.B.map((x,i)=>x-c[i])}]}
function law(ws,d){let a=Array(d).fill(0);for(let w of ws){let l=cap(w);a[l===I?d-1:l]+=w.mass}return canon(a)}
function abstract(a,phase,cmd){let q=sum(a);if(cmd!==phase)return [["N",q,a]];let z=[];if(a[0])z.push(["D",a[0],[1,...Array(a.length-1).fill(0)]]);if(q>a[0]){let b=a.slice(1,-1).concat(0,a.at(-1));z.push(["S",q-a[0],canon(b)])}return z}
function synth(a,o,variant){let ws=[];for(let l=0;l<a.length;l++)if(a[l]){let p=variant? [1,2]:[1],q=variant?[2,1]:[1];let v=o?q:p,w=p.map((x,i)=>x+q[i]),B=w.map((x,i)=>Math.floor(l/2)*x+(l%2?v[i]:0));if(l===a.length-1){p=p.map(()=>0);q=q.map(()=>0);B=B.map(()=>0)}
// Split weights across distinct hidden resource scaling factors when possible.
let parts=a[l]>=2?[1,a[l]-1]:[a[l]];for(let j=0;j<parts.length;j++){let f=j+1;ws.push({p:p.map(x=>x*f),q:q.map(x=>x*f),B:B.map(x=>x*f),o,mass:parts[j]})}}return ws}
function checkNative(a,o,variant){
let d=a.length,ws=synth(a,o,variant),seen=new Set(),todo=[ws],classes=[new Set(),new Set()],records=[];ck(eq(law(ws,d),canon(a)),"initial native pushforward");
while(todo.length){let z=todo.pop(),key=JSON.stringify(z);if(seen.has(key))continue;seen.add(key);let ph=z[0].o,P=law(z,d),Q=sum(P),mass=sum(z.map(w=>w.mass));classes[ph].add(JSON.stringify(P));counts.nativeStates++;ck(sum(P)<=sum(a),"denominator bound");counts.posteriorBounds++;let edges=[];
for(let cmd of [0,1,2]){let groups={};for(let w of z){let [r,t]=step(w,cmd);(groups[r]??=[]).push(t)}let A=abstract(P,ph,cmd);ck(Object.keys(groups).length===A.length,"branch count");for(let [r,n,B] of A){let g=groups[r];ck(!!g,"native status");let m=sum(g.map(w=>w.mass));ck(m*Q===n*mass,"evidence probability");ck(eq(law(g,d),B),"posterior");ck(g.every(w=>w.o===(r==="S"?1-ph:ph)),"phase");counts.nativeTransitions++;todo.push(g);edges.push([cmd,r,m,mass,B])}}
records.push({phase:ph,law:P,worlds:z,edges})}
let N=classes.map(s=>s.size);ck(eq(N,predCount(a,o)),"fixed prior count");counts.phaseCounts++;return {a,o,variant,N,width:width(sum(N)),sideWidth:width(Math.max(...N)),records}
}
for(let d=1;d<=5;d++){let A=[0],all=new Set();for(let q=1;q<=8;q++){let rows=[...comps(d,q)],newCount=rows.filter(a=>a.reduce(gcd,0)===1).length;A[q]=choose(q+d-1,d-1);for(let k=1;k<q;k++)if(q%k===0)A[q]-=A[k];ck(rows.length===choose(q+d-1,d-1),"grid count");ck(newCount===A[q],"primitive count");for(let a of rows)all.add(JSON.stringify(canon(a)));ck(all.size===sum(A),"union denominator count");counts.grids++;counts.gridPoints+=rows.length;counts.distinctDenominators+=newCount;gridRecords.push({d,q,grid:rows.length,primitive:A[q],union:all.size,gridWidth:width(rows.length),unionWidth:width(all.size)});
if(d>=2){for(let i=0;i<rows.length;i++){let a=rows[i];if(q<=4||i%7===0||i===rows.length-1){let rec=checkNative(a,(i+q)%2,(i+q+d)%2);lawRecords.push(rec);counts.initialLaws++}}}
}}
function obs(a,t){let n=a.length-1,k=Math.min(n,t),b=a.slice(0,k);while(b.length<t)b.push(0);b.push(sum(a.slice(k)));return b}
function distance(a,b){let m=sum(a),n=sum(b);return sum(a.map((x,i)=>Math.abs(x*n-b[i]*m)))}
function nativeTrace(w,t,mask){let hist="";for(let j=0;j<t;j++){let cmd=(mask&(1<<j))?w.o:2;let [r,v]=step(w,cmd);hist+=r;w=v}return hist}
function scoreTrace(wa,wb,t,mask){let A={},B={};for(let w of wa){let k=nativeTrace(w,t,mask);A[k]=(A[k]||0)+w.mass}for(let w of wb){let k=nativeTrace(w,t,mask);B[k]=(B[k]||0)+w.mass}let keys=[...new Set([...Object.keys(A),...Object.keys(B)])];return distance(keys.map(k=>A[k]||0),keys.map(k=>B[k]||0))}
for(let d=2;d<=5;d++){let laws=[...comps(d,5)];for(let i=0;i<laws.length;i++)for(let j=i;j<laws.length;j++){if(d===5&&(i+j)%5)continue;let a=laws[i],b=laws[j],m=sum(a),n=sum(b),den=2*m*n,prev=0,first=0,h=[];
let diff=a.findIndex((x,k)=>x*n!==b[k]*m);let sameSupport=a.every((x,k)=>!!x===!!b[k]);if(sameSupport&&diff>=0)counts.sameSupportDifferent++;
for(let t=0;t<=d+1;t++){let x=obs(a,t),y=obs(b,t),D=distance(x,y);ck(D>=prev&&D<=den,"TV monotone");if(D>prev)counts.strictGain++;if(D&&!first)first=t;prev=D;counts.horizons++;
// Any binary decision on maximum observation; best event attains TV.
let best=0;for(let mask=0;mask<(1<<x.length);mask++){let z=0;for(let k=0;k<x.length;k++)if(mask&(1<<k))z+=x[k]*n-y[k]*m;best=Math.max(best,Math.abs(z));counts.decisionPartitions++;ck(2*Math.abs(z)<=D,"decision contraction")}ck(2*best===D,"attained TV");
if((i+j)%13===0&&t<=5){let wa=synth(a,0,0),wb=synth(b,0,1);for(let mask=0;mask<1<<t;mask++){let z=scoreTrace(wa,wb,t,mask);ck(z<=D,"native delayed strategy bound");if(mask===(1<<t)-1)ck(z===D,"native maximal trace");counts.policyChecks++}}
h.push([t,D,den])}ck(first===(diff<0?0:diff+1),"first distinguishing horizon");ck(prev===distance(a,b),"saturation");counts.lawPairs++;pairRecords.push({d,a,b,first,h})}}
let a=[1,0,3],b=[3,0,1],example={sameSupport:{a,b,TV:[0,1,2,3].map(t=>[t,distance(obs(a,t),obs(b,t)),2*sum(a)*sum(b)])},normalization:{prior:[1,1,2],success:abstract([1,1,2],0,0)},correlation:{sameMarginalA:[{B:[1],p:[1],q:[1],o:0,mass:1},{B:[2],p:[2],q:[2],o:0,mass:1}],sameMarginalB:[{B:[1],p:[2],q:[2],o:0,mass:1},{B:[2],p:[1],q:[1],o:0,mass:1}]}};example.correlation.lawA=law(example.correlation.sameMarginalA,4);example.correlation.lawB=law(example.correlation.sameMarginalB,4);ck(eq(example.correlation.lawA,[0,1,0,0])&&eq(example.correlation.lawB,[1,0,1,0]),"correlation");ck(eq(example.normalization.success[1][2],[1,0,2]),"thirds");
let full=process.argv.includes("--full");console.log(JSON.stringify({run:619,counts,gridRecords,lawRecords:full?lawRecords:lawRecords.slice(0,2),pairRecords:full?pairRecords:pairRecords.slice(0,8),example}));

