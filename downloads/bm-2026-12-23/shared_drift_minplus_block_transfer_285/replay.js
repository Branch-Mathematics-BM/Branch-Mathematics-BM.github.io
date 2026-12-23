// Run 285: exact shared-slope min-plus block transfer.
const assert=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=Math.abs(a);while(b){let t=a%b;a=b;b=t}return a||1}
function Q(a,b=1){let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],lo=(a,b)=>cmp(a,b)<=0?a:b,hi=(a,b)=>cmp(a,b)>=0?a:b;
const LOW=Q(-2),HIGH=Q(2),INF=999;
let stat={cases:0,pointCellChecks:0,transferEntryChecks:0,arbitraryVectorChecks:0,actualReceiverChecks:0,incorrectLocalSum:0,localSlopeRelaxations:0,peakEntryLabels:0,labelIntersections:0,firstLocalSumFailure:null,firstLocalSlopeFailure:null};
function merge(xs){
 let out=[];for(let x of xs.slice().sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]))){let z=out[out.length-1];if(!z||cmp(z[1],x[0])<0)out.push(x.slice());else z[1]=hi(z[1],x[1]);}return out;
}
function canonical(xs){
 let by=new Map();for(let [c,a,b] of xs){if(!by.has(c))by.set(c,[]);by.get(c).push([a,b])}
 let cover=[],out=[];
 for(let c of [...by.keys()].sort((a,b)=>a-b)){
  let group=merge(by.get(c));
  for(let [a,b] of group)if(!cover.some(([l,h])=>cmp(l,a)<=0&&cmp(b,h)<=0))out.push([c,a,b]);
  cover=merge([...cover,...group]);
 }
 stat.peakEntryLabels=Math.max(stat.peakEntryLabels,out.length);return out;
}
function ident(U){return Array.from({length:U},(_,i)=>Array.from({length:U},(_,j)=>i===j?[[0,LOW,HIGH]]:[]))}
function matmul(A,B){
 let U=A.length,R=Array.from({length:U},()=>Array.from({length:U},()=>[]));
 for(let i=0;i<U;i++)for(let j=0;j<U;j++){
   let xs=[];for(let k=0;k<U;k++)for(let [ca,a,b] of A[i][k])for(let [cb,c,d] of B[k][j]){
    stat.labelIntersections++;let l=hi(a,c),h=lo(b,d);if(cmp(l,h)<=0)xs.push([ca+cb,l,h]);
   }
   R[i][j]=canonical(xs);
 }return R;
}
function seg(y,t,e,i,j){
 let a=LOW,b=HIGH;for(let p=i;p<j;p++)for(let q=p+1;q<j;q++){
  a=hi(a,Q(y[q]-y[p]-2*e,t[q]-t[p]));b=lo(b,Q(y[q]-y[p]+2*e,t[q]-t[p]));
 }return cmp(a,b)<=0?[a,b]:null;
}
function transfer(y,t,e,L,U,j){
 let A=Array.from({length:U},()=>Array.from({length:U},()=>[]));
 for(let r=1;r<U;r++)A[r][r-1]=[[0,LOW,HIGH]];
 for(let d=L;d<=Math.min(U,j);d++){let I=seg(y,t,e,j-d,j);if(I)A[0][d-1]=[[1,...I]];}
 return A;
}
function product(xs,U){let A=ident(U);for(let x of xs)A=matmul(x,A);return A}
function evalEntry(E,b){let x=INF;for(let [c,l,h] of E)if(cmp(l,b)<=0&&cmp(b,h)<=0)x=Math.min(x,c);return x}
function apply(A,v,b){return A.map(row=>Math.min(...row.map((E,j)=>Math.min(INF,v[j]+evalEntry(E,b)))))}
function stream(y,t,e,L,U,l,h,b,v){
 v=v.slice();for(let j=l+1;j<=h;j++){
  let m=INF;for(let d=L;d<=Math.min(U,j);d++){
   let mn=Infinity,mx=-Infinity;for(let i=j-d;i<j;i++){let z=y[i]*b[1]-t[i]*b[0];mn=Math.min(mn,z);mx=Math.max(mx,z)}
   if(mx-mn<=2*e*b[1])m=Math.min(m,v[d-1]+1);
  }
  v=[Math.min(INF,m),...v.slice(0,U-1)];
 }return v;
}
function grid(y,t,e){
 let M=new Map([[LOW.toString(),LOW],[HIGH.toString(),HIGH]]);
 for(let i=0;i<y.length;i++)for(let j=i+1;j<y.length;j++)for(let s of [-1,1]){
  let b=Q(y[j]-y[i]+s*2*e,t[j]-t[i]);if(cmp(LOW,b)<=0&&cmp(b,HIGH)<=0)M.set(b.toString(),b);
 }
 let p=[...M.values()].sort(cmp),g=[];for(let i=0;i<p.length;i++){
  if(i){let a=p[i-1],b=p[i];g.push(Q(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]));}g.push(p[i]);
 }return g;
}
function run(y,t,e,L,U,cut){
 stat.cases++;let n=y.length,ts=Array.from({length:n},(_,i)=>transfer(y,t,e,L,U,i+1));
 let A=product(ts.slice(0,cut),U),B=product(ts.slice(cut),U),C=matmul(B,A),F=product(ts,U);
 let init=Array(U).fill(INF);init[0]=0;
 let first=INF,second=INF,global=INF,localShared=INF;
 const sy=y.slice(cut),st=t.slice(cut);let localBad=false;
 for(let b of grid(y,t,e)){
  stat.pointCellChecks++;
  for(let c=0;c<U;c++){
   let seed=Array(U).fill(INF);seed[c]=0;
   let v=stream(y,t,e,L,U,0,n,b,seed),vb=stream(y,t,e,L,U,cut,n,b,seed);
   for(let i=0;i<U;i++){
    assert(evalEntry(C[i][c],b)===v[i]&&evalEntry(F[i][c],b)===v[i],"full product");
    assert(evalEntry(B[i][c],b)===vb[i],"conditional chunk");
    stat.transferEntryChecks+=3;
   }
  }
  let arbitrary=Array.from({length:U},(_,i)=>(i*7+n+cut)%5+1);
  let expected=stream(y,t,e,L,U,cut,n,b,arbitrary),got=apply(B,arbitrary,b);
  assert(expected.every((v,i)=>v===got[i]),"arbitrary arrival context");stat.arbitraryVectorChecks++;
  let a=stream(y,t,e,L,U,0,cut,b,init)[0],d=stream(sy,st,e,L,U,0,n-cut,b,init)[0],g=stream(y,t,e,L,U,0,n,b,init)[0];
  let out=apply(C,init,b)[0];assert(out===g,"actual");stat.actualReceiverChecks++;
  first=Math.min(first,a);second=Math.min(second,d);global=Math.min(global,g);localShared=Math.min(localShared,a+d,INF);
  if(Math.min(INF,a+d)!==g){localBad=true;if(!stat.firstLocalSumFailure)stat.firstLocalSumFailure={y,t,e,L,U,cut,b,whole:g,forcedBoundary:Math.min(INF,a+d)};}
 }
 if(localBad)stat.incorrectLocalSum++;
 if(Math.min(INF,first+second)<localShared){
  stat.localSlopeRelaxations++;if(!stat.firstLocalSlopeFailure)stat.firstLocalSlopeFailure={y,t,e,L,U,cut,independentSlope:Math.min(INF,first+second),forcedBoundarySharedSlope:localShared,whole:global};
 }
}
function rec(a,n){if(a.length===n){for(let e of [0,1])for(let L of [1,2])for(let U of [2,3]){let t=a.map((_,i)=>i);run(a,t,e,L,U,Math.floor(n/2));}return}for(let v=0;v<3;v++)rec([...a,v],n);}
for(let n of [4,5,6])rec([],n);
let seed=285;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let z=0;z<500;z++){
 let n=5+rand(5),t=[0],y=Array.from({length:n},()=>rand(9)-4);for(let i=1;i<n;i++)t.push(t[i-1]+1+rand(3));
 let U=2+rand(3),L=1+rand(U);run(y,t,rand(3),L,U,1+rand(n-1));
}
console.log(JSON.stringify(stat,null,2));
