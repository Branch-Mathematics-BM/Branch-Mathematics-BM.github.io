// Run 287: exact finite-alphabet boundary receipt, continuous-slope separating grid.
const assert=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=Math.abs(a);while(b){let t=a%b;a=b;b=t}return a||1}
function Q(a,b=1){let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function grid(h,A,tol,B){
 let M=new Map([[String(Q(-B)),Q(-B)],[String(Q(B)),Q(B)]]);
 for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)for(let d=-(A-1);d<=A-1;d++)for(let off of [-tol,0,tol]){
  let q=Q(d+off,j-i);if(q[0]>=-B*q[1]&&q[0]<=B*q[1])M.set(String(q),q);
 }
 let p=[...M.values()].sort(cmp),g=[];
 for(let i=0;i<p.length;i++){
  if(i){let a=p[i-1],b=p[i];g.push(Q(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]))}g.push(p[i]);
 }return g;
}
function words(h,A,fn,p=[]){if(p.length===h){fn(p);return}for(let i=0;i<A;i++)words(h,A,fn,[...p,i]);}
function probes(h,A,tol,b){
 let q=new Set();for(let i=0;i<h;i++)for(let v=0;v<A;v++){
  let z=v*b[1]-i*b[0];q.add(z-tol*b[1]);q.add(z+tol*b[1]);
 }
 let p=[...q].sort((a,b)=>a-b),out=[2*p[0]-1];for(let i=0;i<p.length;i++){
  if(i)out.push(p[i-1]+p[i]);out.push(2*p[i]);
 }out.push(2*p[p.length-1]+1);return out;
}
let stats={contracts:0,histories:0,pointSuffixChecks:0,continuationChecks:0,multiContinuationChecks:0,firstPooledFailure:null,firstReceiptCollision:null,results:[]};
let seed=287;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function run(h,A,tol,B,L){
 stats.contracts++;let gs=grid(h,A,tol,B),pgs=gs.map(b=>probes(h,A,tol,b)),receipts=new Map(),truths=new Map(),pooled=new Map(),worst=0;
 words(h,A,y=>{
  stats.histories++;let receipt=[],truth="",pool=[];
  for(let j=0;j<gs.length;j++){
   let b=gs[j],ps=pgs[j],z=y.map((v,i)=>v*b[1]-i*b[0]),T=tol*b[1],q=0,bits=0;
   for(let r=1;r<=h;r++){
    let s=z.slice(h-r),a=Math.min(...s),c=Math.max(...s),ok=c-a<=T;
    let v=ok?[a,c]:null;receipt.push(v);if(r===h)pool.push(v);stats.pointSuffixChecks++;
    // Pad the continuation to at least L if needed. All padded future adjusted
    // readings equal x; their times can be distinct and their raw y rational.
    let m=Math.max(1,L-r);
    for(let x of ps){
     let raw=[...s.map(v=>2*v),...Array(m).fill(x)];
     let direct=Math.max(...raw)-Math.min(...raw)<=2*T;
     let predicted=ok&&x>=2*(c-T)&&x<=2*(a+T);
     assert(direct===predicted,"one-value probe");stats.continuationChecks++;
     q=(q<<1)|(direct?1:0);bits++;if(bits===24){truth+=String.fromCharCode(q>>12,q&4095);q=bits=0;}
    }
    // Arbitrary multi-value future continuation with the legal length range.
    for(let k=0;k<3;k++){
     let len=m+rand(h+1-r-m+1),future=Array.from({length:len},()=>ps[rand(ps.length)]);
     let direct=Math.max(...s.map(v=>2*v),...future)-Math.min(...s.map(v=>2*v),...future)<=2*T;
     let lo=Math.min(...future),hi=Math.max(...future);
     let predicted=ok&&hi-lo<=2*T&&lo>=2*(c-T)&&hi<=2*(a+T);
     assert(direct===predicted,"future sequence");stats.multiContinuationChecks++;
    }
   }
   if(bits)truth+=String.fromCharCode(q>>12,q&4095);
  }
  let key=JSON.stringify(receipt),pkey=JSON.stringify(pool),old=receipts.get(key);
  if(old){assert(old.truth===truth,"receipt not sufficient");old.count++;worst=Math.max(worst,old.count);if(!stats.firstReceiptCollision)stats.firstReceiptCollision={h,A,tol,B,L,left:old.y,right:y};}
  else{receipts.set(key,{truth,y,count:1});worst=Math.max(worst,1)}
  if(truths.has(truth))assert(truths.get(truth)===key,"receiver not necessary");else truths.set(truth,key);
  if(pooled.has(pkey)){let p=pooled.get(pkey);if(p.key!==key&&!stats.firstPooledFailure)stats.firstPooledFailure={h,A,tol,B,L,left:p.y,right:y};}else pooled.set(pkey,{key,y});
 });
 let classes=receipts.size;
 let zeroToleranceFormula=null;
 if(tol===0){
  let q=0;for(let v=0;v<A;v++)if(Math.max(v,A-1-v)>B)q++;
  for(let r=2;r<=h;r++)for(let d=-Math.min(A-1,B);d<=Math.min(A-1,B);d++)q+=Math.max(0,A-(r-1)*Math.abs(d));
  zeroToleranceFormula=q;assert(q===classes,"closed-form receipt count");
 }
 assert(classes===truths.size,"partition mismatch");
 stats.results.push({h,A,tol,B,L,slopePoints:gs.length,rawHistories:A**h,classes,pooledClasses:pooled.size,rawBits:Math.ceil(Math.log2(A**h)),minimalReceiptBits:Math.ceil(Math.log2(classes)),largestClass:worst,zeroToleranceFormula});
}
for(let [h,A] of [[3,3],[4,3],[5,3],[4,4]])for(let tol of [0,1,2])for(let B of [0,1,2])run(h,A,tol,B,Math.min(h+1,3));
console.log(JSON.stringify(stats,null,2));
