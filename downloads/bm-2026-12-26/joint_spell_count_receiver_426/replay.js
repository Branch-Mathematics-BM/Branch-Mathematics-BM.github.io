// Joint exact completion counting for ternary (0,1,?) masks.
// 1 is below threshold, 2 means unknown. BigInt counts.
function fast(a,L,K=a.length,R=Math.ceil(a.length/2)){
 let n=a.length,J=n+1,W=(K+1)*(R+1),D=[],P=[],ops=0;
 let z=()=>Array(W).fill(0n),ix=(k,r)=>k*(R+1)+r;
 let get=(T,j,k,r)=>j>=0&&k>=0&&k<=K&&r>=0&&r<=R?T[j][ix(k,r)]:0n;
 D.push(z());P.push(z());D[0][0]=P[0][0]=1n;let last=0;
 for(let j=1;j<=J;j++){
  D.push(z());P.push(z());let v=j===J?0:a[j-1],lo=Math.max(0,j-L-1,last);
  for(let k=0;k<=Math.min(K,j-1);k++)for(let r=0;r<=Math.min(R,k);r++){
   let d=0n;
   if(v!==1){d=get(D,j-1,k,r);if(lo<=j-2&&k&&r)d+=get(P,j-2,k-1,r-1)-get(P,lo-1,k-j+lo,r-1);}
   D[j][ix(k,r)]=d;ops++;
  }
  // Prefix sums along diagonals, including k=j (may carry prior mass).
  for(let k=0;k<=Math.min(K,j);k++)for(let r=0;r<=Math.min(R,k);r++)P[j][ix(k,r)]=D[j][ix(k,r)]+get(P,j-1,k-1,r);
  if(v===0)last=j;
 }
 return {d:D[J],ops,ix};
}
function brute(a){let n=a.length,R=Math.ceil(n/2),W=(n+1)*(R+1),H=Array.from({length:n+1},()=>Array(W).fill(0n)),num=0;
 function go(i,k,r,l,h){if(i===n){H[h][k*(R+1)+r]++;num++;return}for(let b=0;b<2;b++)if(a[i]===2||a[i]===b){let q=b?l+1:0;go(i+1,k+b,r+(b&&l===0?1:0),q,Math.max(h,q));}}go(0,0,0,0,0);return {H,num};}
function choose(n,k){if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b;}
function unrestricted(n,k,r,L){if(!r)return k===0?1n:0n;let p=Array(k+1).fill(0n);p[0]=1n;for(let j=0;j<r;j++){let q=Array(k+1).fill(0n);for(let i=0;i<=k;i++)for(let b=1;b<=L&&b<=i;b++)q[i]+=p[i-b];p=q;}return p[k]*choose(n-k+1,r);}
let s={masks:0,completions:0,thresholdTables:0,cellChecks:0,exactLongestChecks:0,ops:0,countGapCells:0,longestGapCells:0,firstCountGap:null,firstLongestGap:null,randomMasks:0,randomCompletions:0,randomCellChecks:0,largeFormulaChecks:0,largeCount:null,gadgetChecks:0};
let rows=[];
function check(a,small){let n=a.length,R=Math.ceil(n/2),b=brute(a),cum=b.H[0].map(()=>0n),prev=cum.slice();if(small){s.masks++;s.completions+=b.num;}else{s.randomMasks++;s.randomCompletions+=b.num;}
 let hs=b.H[0].map(()=>[]);for(let L=0;L<=n;L++){let f=fast(a,L);if(small){s.thresholdTables++;s.ops+=f.ops;}for(let i=0;i<cum.length;i++){
 cum[i]+=b.H[L][i];if(f.d[i]!==cum[i]||f.d[i]-prev[i]!==b.H[L][i])throw Error("table "+a+" "+L+" "+i);if(small){s.cellChecks++;s.exactLongestChecks++;}else s.randomCellChecks++;if(b.H[L][i])hs[i].push(L);}
 prev=f.d;
 if(small)for(let r=0;r<=R;r++){let ks=[];for(let k=0;k<=n;k++)if(f.d[f.ix(k,r)])ks.push(k);if(ks.length&&ks.at(-1)-ks[0]+1>ks.length){s.countGapCells++;s.firstCountGap??={mask:a.join(""),L,r,ks};}}
 }
 if(small)for(let i=0;i<hs.length;i++){let h=hs[i];if(h.length&&h.at(-1)-h[0]+1>h.length){s.longestGapCells++;s.firstLongestGap??={mask:a.join(""),k:Math.floor(i/(R+1)),r:i%(R+1),h};}}
 if(typeof process!=="undefined"&&process.argv.includes("--full"))rows.push({a:a.join(""),H:b.H.map(x=>x.map(String))});
}
for(let n=0;n<=8;n++)for(let m=0;m<3**n;m++){let q=m,a=[];for(let j=0;j<n;j++){a.push(q%3);q=Math.floor(q/3);}check(a,true);}
let seed=426;function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
for(let z=0;z<160;z++){let a=Array.from({length:12+rnd(13)},()=>rnd(3));let u=a.filter(v=>v===2).length;if(u>14){let excess=u-14;for(let i=0;i<a.length&&excess;i++)if(a[i]===2){a[i]=rnd(2);excess--;}}check(a,false);}
for(let n of [12,24,48,96])for(let L of [0,1,2,3,6,n]){let f=fast(Array(n).fill(2),L),R=Math.ceil(n/2);for(let k=0;k<=n;k++)for(let r=0;r<=R;r++){let v=unrestricted(n,k,r,L);if(v!==f.d[f.ix(k,r)])throw Error("formula");s.largeFormulaChecks++;}if(n===96&&L===n)s.largeCount=f.d[f.ix(48,24)].toString();}
for(let g=1;g<=14;g++){let a=[];for(let i=0;i<g;i++)a.push(2,0,1,2,1,0);let f=fast(a,3),ks=[];for(let k=0;k<=a.length;k++)if(f.d[f.ix(k,2*g)])ks.push(k);if(ks.join()!==Array.from({length:g+1},(_,i)=>2*g+2*i).join())throw Error("parity gadget");s.gadgetChecks++;}
for(let t=3;t<=32;t++){let a=[1,2,...Array(t).fill(1),2,...Array(t).fill(1)],n=a.length,h=[];let prev=0n;for(let L=0;L<=n;L++){let f=fast(a,L,n-1,2),v=f.d[f.ix(n-1,2)];if(v>prev)h.push(L);prev=v;}if(h.join()!==[t+2,2*t+1].join())throw Error("longest gadget");s.gadgetChecks++;}
console.log(JSON.stringify(typeof process!=="undefined"&&process.argv.includes("--full")?{summary:s,rows}:s,null,2));
