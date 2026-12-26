"use strict";
// Fixed cap L, mask symbols 0,1,2 (unknown).
const key=(p,s,k,r)=>[p,s,k,r].join(","),pair=(k,r)=>[k,r].join(","),decode=s=>s.split(",").map(Number);
function add(M,k,v){if(!v)return;let z=(M.get(k)||0n)+v;if(z)M.set(k,z);else M.delete(k);}
function equal(a,b){return a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v);}
function word(a){let n=a.length,p=0,s=0,k=0,r=0,h=0,l=0;while(p<n&&a[p])p++;while(s<n&&a[n-1-s])s++;for(let b of a){if(b){k++;if(!l)r++;h=Math.max(h,++l);}else l=0;}return {p,s,k,r,h};}
function brute(a,L){let H=new Map(),num=0;function go(i,b){if(i===a.length){num++;let {p,s,k,r,h}=word(b);if(h<=L)add(H,key(p,s,k,r),1n);return;}for(let x=0;x<2;x++)if(a[i]===2||a[i]===x)go(i+1,[...b,x]);}go(0,[]);return {H,num};}
function fast(a,L){let n=a.length,H=new Map(),W=(n+1)*(n+1),ix=(k,r)=>k*(n+1)+r,suffix=Array(n+1).fill(true),ops=0;
 for(let i=n-1;i>=0;i--)suffix[i]=suffix[i+1]&&a[i]!==0;
 if(n<=L&&suffix[0])add(H,key(n,n,n,+(n>0)),1n);
 for(let p=0;p<n&&p<=L;p++){
  if(p&&a[p-1]===0)break;if(a[p]===1)continue;
  let D=[Array(W).fill(0n)],P=[Array(W).fill(0n)];D[0][0]=P[0][0]=1n;
  let get=(T,j,k,r)=>j>=0&&k>=0&&r>=0&&k<=n&&r<=n?T[j][ix(k,r)]:0n,last=0;
  function emit(j){let s=n-1-p-j;if(s>L||!suffix[p+j+1])return;
   for(let k=0;k<=j;k++)for(let r=0;r<=k;r++)if(D[j][ix(k,r)])add(H,key(p,s,k+p+s,r+(p>0?1:0)+(s>0?1:0)),D[j][ix(k,r)]);}
  emit(0);
  for(let j=1;j<n-p;j++){
   D.push(Array(W).fill(0n));P.push(Array(W).fill(0n));let v=a[p+j],lo=Math.max(0,j-L-1,last);
   for(let k=0;k<j;k++)for(let r=0;r<=k;r++){
    let t=0n;if(v!==1){t=get(D,j-1,k,r);if(lo<=j-2&&k&&r)t+=get(P,j-2,k-1,r-1)-get(P,lo-1,k-j+lo,r-1);}D[j][ix(k,r)]=t;ops++;
   }
   for(let k=0;k<=j;k++)for(let r=0;r<=k;r++)P[j][ix(k,r)]=D[j][ix(k,r)]+get(P,j-1,k-1,r);
   if(v===0)last=j;emit(j);
  }
 }
 return {H,ops};
}
function merge(A,n,B,t,L){let C=new Map();for(let [ka,x] of A)for(let [kb,y] of B){
 let [p,s,k,r]=decode(ka),[u,v,j,l]=decode(kb);if(s+u>L)continue;
 add(C,key(k===n?n+u:p,j===t?t+s:v,k+j,r+l-(s>0&&u>0?1:0)),x*y);
 }return C;}
function query(H,n,L,a,b){let Q=new Map();for(let [z,w] of H){let [p,s,k,r]=decode(z);
 if(k===n){if(n+a+b<=L)add(Q,pair(k+a+b,+(n+a+b>0)),w);continue;}
 if(a+p<=L&&b+s<=L)add(Q,pair(k+a+b,r+(a>0&&p===0?1:0)+(b>0&&s===0?1:0)),w);}
 return Q;}
function plain(H){let Q=new Map();for(let [z,w] of H){let [,,k,r]=decode(z);add(Q,pair(k,r),w);}return Q;}
function fromContext(n,L,Q){let H=new Map(),cells=Array.from({length:L+1},()=>Array.from({length:L+1},()=>new Map())),all=n<=L?(Q[L][L].get(pair(n,+(n>0)))||0n):0n;
 if(all)add(H,key(n,n,n,+(n>0)),all);
 for(let p=0;p<=L;p++)for(let s=0;s<=L;s++){
  let a=L-p,b=L-s,remaining=new Map();for(let [z,w] of Q[p][s]){let [k,r]=decode(z);add(remaining,pair(k-a-b,r),w);}
  if(all&&n+a+b<=L)add(remaining,pair(n,+(n+a+b>0)),-all);
  for(let u=0;u<=p;u++)for(let v=0;v<=s;v++)if(u!==p||v!==s){
   let d=+(a>0&&u===0)+ +(b>0&&v===0);for(let [z,w] of cells[u][v]){let [k,r]=decode(z);add(remaining,pair(k,r+d),-w);}
  }
  let d=+(a>0&&p===0)+ +(b>0&&s===0);for(let [z,w] of remaining){let [k,r]=decode(z);if(w<0n||r<d)throw Error("bad inverse");cells[p][s].set(pair(k,r-d),w);add(H,key(p,s,k,r-d),w);}
 }
 return H;
}
function prefixInverse(n,L,Q){
 let A=Array.from({length:L+1},()=>Array.from({length:L+1},()=>new Map())),H=new Map(),all=n<=L?(Q[L][L].get(pair(n,+(n>0)))||0n):0n;
 if(all)add(H,key(n,n,n,+(n>0)),all);
 function shift(M,N,d,v){for(let [z,w] of N){let [k,r]=decode(z);add(M,pair(k,r+d),w*v);}}
 function correction(M,N,v){shift(M,N,1,v);shift(M,N,0,-v);}
 for(let p=0;p<=L;p++)for(let s=0;s<=L;s++){
  let a=L-p,b=L-s,da=+(a>0),db=+(b>0),T=new Map(),C=new Map();for(let [z,w] of Q[p][s]){let [k,r]=decode(z);add(T,pair(k-a-b,r),w);}
  if(all&&n+a+b<=L)add(T,pair(n,+(n+a+b>0)),-all);
  if(!p&&!s)shift(C,T,-da-db,1n);
  else if(!p){shift(C,T,-da,1n);if(db)correction(C,A[0][0],-1n);}
  else if(!s){shift(C,T,-db,1n);if(da)correction(C,A[0][0],-1n);}
  else{shift(C,T,0,1n);if(da)correction(C,A[0][s],-1n);if(db)correction(C,A[p][0],-1n);if(da&&db){shift(C,A[0][0],2,-1n);shift(C,A[0][0],1,2n);shift(C,A[0][0],0,-1n);}}
  A[p][s]=C;let J=new Map(C);if(p)shift(J,A[p-1][s],0,-1n);if(s)shift(J,A[p][s-1],0,-1n);if(p&&s)shift(J,A[p-1][s-1],0,1n);
  for(let [z,w] of J){let [k,r]=decode(z);if(w<0n||r<0)throw Error("bad prefix inverse");add(H,key(p,s,k,r),w);}
 }
 return H;
}
let stats={prefixInverseChecks:0,masks:0,completions:0,capTables:0,entries:0,diagonalOps:0,splitChecks:0,contextGrids:0,contextQueries:0,independentContextQueries:0,weightedGrids:0,threeWayChecks:0,longMasks:0,longCompletions:0},detail=[];
const assert=(b,m)=>{if(!b)throw Error(m);};
function grid(H,n,L,a,independent){let Q=[];for(let p=0;p<=L;p++){let q=[];for(let s=0;s<=L;s++){let u=L-p,v=L-s,w=query(H,n,L,u,v);q.push(w);stats.contextQueries++;
 if(independent){let z=plain(brute([...Array(u).fill(1),...a,...Array(v).fill(1)],L).H);assert(equal(w,z),"context");stats.independentContextQueries++;}}
 Q.push(q);}
 assert(equal(H,fromContext(n,L,Q)),"inversion");assert(equal(H,prefixInverse(n,L,Q)),"prefix inversion");stats.prefixInverseChecks++;stats.contextGrids++;
}
for(let n=0;n<=7;n++)for(let z=0;z<3**n;z++){
 let a=[],q=z;for(let j=0;j<n;j++){a.push(q%3);q=Math.floor(q/3);}stats.masks++;
 for(let L=0;L<=n;L++){let f=fast(a,L),b=brute(a,L);stats.capTables++;if(!L)stats.completions+=b.num;
 assert(equal(f.H,b.H),"table "+[a,L]);stats.diagonalOps+=f.ops;stats.entries+=f.H.size;
 for(let j=0;j<=n;j++){let l=fast(a.slice(0,j),L).H,r=fast(a.slice(j),L).H;assert(equal(merge(l,j,r,n-j,L),b.H),"split");stats.splitChecks++;}
 if(n<=5)grid(f.H,n,L,a,true);
 }
}
let seed=430;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
for(let z=0;z<220;z++){
 let n=8+rnd(12),L=rnd(n+1),a=Array.from({length:n},()=>rnd(3)),i=rnd(n+1),j=i+rnd(n-i+1);
 let A=fast(a.slice(0,i),L).H,B=fast(a.slice(i,j),L).H,C=fast(a.slice(j),L).H,F=fast(a,L).H,b=brute(a,L);stats.longMasks++;stats.longCompletions+=b.num;
 assert(equal(F,b.H),"long");let u=merge(merge(A,i,B,j-i,L),j,C,n-j,L),v=merge(A,i,merge(B,j-i,C,n-j,L),n-i,L);assert(equal(F,u)&&equal(u,v),"assoc");stats.threeWayChecks++;
 grid(F,n,L,a,false);
 let W=new Map();for(let t=0;t<40;t++){let x=Array.from({length:n},()=>rnd(2)),w=word(x);if(w.h<=L)add(W,key(w.p,w.s,w.k,w.r),BigInt(1+rnd(20)));}grid(W,n,L,a,false);stats.weightedGrids++;
}
function hist(words,L){let H=new Map();for(let a of words){let w=word([...a].map(Number));if(w.h<=L)add(H,key(w.p,w.s,w.k,w.r),1n);}return H;}
const diag=["101101101","110101011"],off=["101011011","110110101"];
let H=hist(diag,2),J=hist(off,2);
function marginal(M,i){let Q=new Map();for(let [z,w] of M){let a=decode(z);add(Q,[a[i],a[2],a[3]].join(","),w);}return Q;}
assert(equal(plain(H),plain(J))&&equal(marginal(H,0),marginal(J,0))&&equal(marginal(H,1),marginal(J,1)),"marginals");
let q=query(H,9,2,1,1),w=query(J,9,2,1,1);assert(q.size===1&&w.size===0,"joint counterexample");
let b1=fast([1,0],1).H,b2=fast([0,1],1).H;assert(equal(plain(b1),plain(b2))&&!equal(query(b1,2,1,1,0),query(b2,2,1,1,0)),"boundary counterexample");
let large=fast(Array(36).fill(2),6),total=0n;for(let x of large.H.values())total+=x;let recurrence=[1n];for(let n=1;n<=36;n++){let v=0n;for(let k=1;k<=Math.min(7,n);k++)v+=recurrence[n-k];if(n<=6)v++;recurrence.push(v);}assert(total===recurrence[36],"large cap");
console.log(JSON.stringify({stats,jointCounterexample:{diag,off,sharedTotals:[...plain(H)].map(([k,v])=>[k,String(v)]),diagExtended:[...q].map(([k,v])=>[k,String(v)]),offExtended:[...w]},large:{length:36,cap:6,entries:large.H.size,completions:total.toString(),diagonalOps:large.ops}}));
