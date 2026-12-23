// Run 300: all-threshold/all-duration exact compositional low-run receipt.
const assert=(v,m)=>{if(!v)throw Error(m)};
let stats={fixtures:0,allThresholdQueries:0,allDurationChecks:0,mergeChecks:0,associativityChecks:0,activationSteps:0,unionSteps:0,mergeBreakpointSteps:0,rawScanSteps:0,storedBreakpoints:0,rawReadings:0,minimumBreakpoints:null,maximumBreakpoints:0,firstCompression:null,strictIncreaseWitness:null};
function eq(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
function push(A,v,P,S,M){let w=[P,S,M],last=A[A.length-1];if(!last||!eq(last.slice(1),w))A.push([v,...w]);}
function build(y){
 let n=y.length,A=[],parent=Array(n).fill(-1),size=Array(n).fill(0),order=Array.from({length:n},(_,i)=>i).sort((i,j)=>y[i]-y[j]),M=0;
 function root(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}return i}
 function join(i,j){if(j<0||j>=n||parent[j]<0)return;let a=root(i),b=root(j);if(a===b)return;if(size[a]<size[b])[a,b]=[b,a];parent[b]=a;size[a]+=size[b];M=Math.max(M,size[a]);stats.unionSteps++;}
 for(let k=0;k<n;){
  let value=y[order[k]];
  while(k<n&&y[order[k]]===value){let i=order[k++];parent[i]=i;size[i]=1;M=Math.max(M,1);join(i,i-1);join(i,i+1);stats.activationSteps++;}
  let P=parent[0]<0?0:size[root(0)],S=parent[n-1]<0?0:size[root(n-1)];push(A,value,P,S,M);
 }return {n,A}
}
function merge(X,Y){
 let A=X.A,B=Y.A,a=[0,0,0],b=[0,0,0],i=0,j=0,out=[];
 while(i<A.length||j<B.length){
  let v=Math.min(A[i]?.[0]??Infinity,B[j]?.[0]??Infinity);
  if(i<A.length&&A[i][0]===v)a=A[i++].slice(1);
  if(j<B.length&&B[j][0]===v)b=B[j++].slice(1);
  let P=a[0]===X.n?X.n+b[0]:a[0],S=b[1]===Y.n?Y.n+a[1]:b[1],M=Math.max(a[2],b[2],a[1]+b[0]);
  push(out,v,P,S,M);stats.mergeBreakpointSteps++;
 }return {n:X.n+Y.n,A:out}
}
function query(X,t){let lo=0,hi=X.A.length;while(lo<hi){let m=(lo+hi)>>1;if(X.A[m][0]<=t)lo=m+1;else hi=m}return lo?X.A[lo-1].slice(1):[0,0,0]}
function brute(y,t){
 let P=0,S=0,M=0,num=0,p=true;
 for(let v of y){stats.rawScanSteps++;if(v<=t){num++;if(p)P++;M=Math.max(M,num)}else{p=false;num=0}}
 S=num;return [P,S,M]
}
function stackMinMax(y){
 let n=y.length,L=Array(n),R=Array(n),s=[],A=Array(n+1).fill(Infinity);
 for(let i=0;i<n;i++){while(s.length&&y[s[s.length-1]]<=y[i])s.pop();L[i]=s.length?s[s.length-1]:-1;s.push(i);}
 s=[];for(let i=n-1;i>=0;i--){while(s.length&&y[s[s.length-1]]<=y[i])s.pop();R[i]=s.length?s[s.length-1]:n;s.push(i)}
 for(let i=0;i<n;i++){let len=R[i]-L[i]-1;A[len]=Math.min(A[len],y[i]);}
 for(let k=n-1;k>=1;k--)A[k]=Math.min(A[k],A[k+1]);return A;
}
function run(y,allCuts){
 let X=build(y),n=y.length,A=stackMinMax(y);stats.fixtures++;stats.rawReadings+=n;stats.storedBreakpoints+=X.A.length;
 stats.maximumBreakpoints=Math.max(stats.maximumBreakpoints,X.A.length);
 if(n&&(!stats.minimumBreakpoints||X.A.length/n<stats.minimumBreakpoints.ratio))stats.minimumBreakpoints={ratio:X.A.length/n,n,breakpoints:X.A.length};
 if(n&&X.A.length<n&&!stats.firstCompression)stats.firstCompression={y,receipt:X};
 let values=[...new Set(y)].sort((a,b)=>a-b),ts=n?[values[0]-1]:[0];
 for(let j=0;j<values.length;j++){ts.push(values[j]);if(j+1<values.length)ts.push((values[j]+values[j+1])/2);}
 for(let t of ts){
  let r=query(X,t),q=brute(y,t);assert(eq(r,q),"raw query");stats.allThresholdQueries++;
  for(let k=1;k<=n;k++){assert((A[k]<=t)===(r[2]>=k),"all durations");stats.allDurationChecks++}
 }
 for(let c of allCuts?Array.from({length:n+1},(_,i)=>i):[0,Math.floor(n/3),Math.floor(n/2),n]){
  let Y=merge(build(y.slice(0,c)),build(y.slice(c)));
  assert(JSON.stringify(Y)===JSON.stringify(X),"merge canonical");stats.mergeChecks++;
 }
 let p=Math.floor(n/3),q=Math.floor(2*n/3),B=build(y.slice(0,p)),C=build(y.slice(p,q)),D=build(y.slice(q));
 assert(JSON.stringify(merge(merge(B,C),D))===JSON.stringify(merge(B,merge(C,D))),"association");stats.associativityChecks++;
}
function rec(a,n){if(a.length===n){run(a,true);return}for(let v=0;v<3;v++)rec([...a,v],n)}
for(let n=0;n<=7;n++)rec([],n);
let seed=300;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/2**32*n)}
for(let z=0;z<300;z++){let n=16+rand(113),A=[3,8,64,1000][z%4];run(Array.from({length:n},()=>rand(A)-Math.floor(A/2)),false);}
let y=Array.from({length:128},(_,i)=>i),X=build(y);assert(X.A.length===y.length,"worst case");stats.strictIncreaseWitness={n:y.length,breakpoints:X.A.length};
console.log(JSON.stringify(stats,null,2));
