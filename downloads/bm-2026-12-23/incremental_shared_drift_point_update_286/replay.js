// Run 285: exact shared-slope min-plus block transfer.
const assert=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){a=Math.abs(a);while(b){let t=a%b;a=b;b=t}return a||1}
function Q(a,b=1){let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],lo=(a,b)=>cmp(a,b)<=0?a:b,hi=(a,b)=>cmp(a,b)>=0?a:b;
const LOW=Q(-2),HIGH=Q(2),INF=999;
let stat={peakEntryLabels:0,labelIntersections:0};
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

function leafTree(xs,U){
 let N=1;while(N<xs.length)N*=2;
 let T=Array(N*2);for(let i=0;i<N;i++)T[N+i]=i<xs.length?xs[i]:ident(U);
 for(let i=N-1;i>=1;i--)T[i]=matmul(T[2*i+1],T[2*i]);
 return {T,N};
}
function suffixTransfer(y,t,e,L,U,j){
 let A=Array.from({length:U},()=>Array.from({length:U},()=>[]));
 for(let r=1;r<U;r++)A[r][r-1]=[[0,LOW,HIGH]];
 let a=LOW,b=HIGH;
 for(let d=1;d<=Math.min(U,j);d++){
  let p=j-d;
  for(let q=p+1;q<j;q++){
   a=hi(a,Q(y[q]-y[p]-2*e,t[q]-t[p]));b=lo(b,Q(y[q]-y[p]+2*e,t[q]-t[p]));result.localPairChecks++;
  }
  if(cmp(a,b)>0)break;
  if(d>=L)A[0][d-1]=[[1,a,b]];
 }
 return A;
}
function update(tree,y,t,e,L,U,p){
 let {T,N}=tree,dirty=new Set(),rechecked=0,changed=0,combined=0,checkRows=[];
 for(let j=p+1;j<=Math.min(y.length,p+U);j++){
  let A=suffixTransfer(y,t,e,L,U,j),q=N+j-1;rechecked++;
  if(JSON.stringify(A)!==JSON.stringify(T[q])){
   T[q]=A;dirty.add(q>>1);changed++;checkRows.push(j);
  }
 }
 while(dirty.size){
  let next=new Set();
  for(let i of dirty){if(i===0)continue;T[i]=matmul(T[2*i+1],T[2*i]);combined++;if(i>1)next.add(i>>1)}
  dirty=next;
 }
 return {rechecked,changed,combined,checkRows}
}
function shortGrid(y,t,e,U){
 let M=new Map([[LOW.toString(),LOW],[HIGH.toString(),HIGH]]);
 for(let i=0;i<y.length;i++)for(let j=i+1;j<Math.min(y.length,i+U);j++)for(let s of [-1,1]){
  let b=Q(y[j]-y[i]+s*2*e,t[j]-t[i]);if(cmp(LOW,b)<=0&&cmp(b,HIGH)<=0)M.set(b.toString(),b);
 }
 let p=[...M.values()].sort(cmp),g=[];for(let i=0;i<p.length;i++){
  if(i){let a=p[i-1],b=p[i];g.push(Q(a[0]*b[1]+b[0]*a[1],2*a[1]*b[1]));}g.push(p[i]);
 }return g;
}
let result={fixtures:0,edits:0,localPairChecks:0,fullPairChecks:0,fullNestedSuffixPairChecks:0,candidateLeafChecks:0,changedLeaves:0,unchangedCandidateLeaves:0,noOpEdits:0,localMatrixProducts:0,fullMatrixProducts:0,localLabelIntersections:0,fullLabelIntersections:0,pointCellChecks:0,rootEntryChecks:0,dpChecks:0,shortGridPoints:0,allPairGridPoints:0,firstMaxLocalChange:null,firstMaskedEdit:null,maxLocalProducts:0,fullResultChanges:0};
function optimum(E){
 if(!E.length)return [INF,[]];
 let c=Math.min(...E.map(a=>a[0]));return [c,merge(E.filter(a=>a[0]===c).map(a=>a.slice(1)))];
}
function run(y,t,e,L,U,edits){
 result.fixtures++;
 let n=y.length,base=Array.from({length:n},(_,i)=>transfer(y,t,e,L,U,i+1)),tree=leafTree(base,U);
 let initial=Array(U).fill(INF);initial[0]=0;
 for(let [p,v] of edits){
  let old=y[p],oldOpt=optimum(tree.T[1][0][0]),oldRoot=tree.T[1];
  let previous=Array.from({length:n},(_,i)=>tree.T[tree.N+i]);
  y[p]=v;result.edits++;
  let before=stat.labelIntersections, rec=update(tree,y,t,e,L,U,p);
  result.localLabelIntersections+=stat.labelIntersections-before;
  result.candidateLeafChecks+=rec.rechecked;result.changedLeaves+=rec.changed;result.unchangedCandidateLeaves+=rec.rechecked-rec.changed;
  result.localMatrixProducts+=rec.combined;result.maxLocalProducts=Math.max(result.maxLocalProducts,rec.combined);
  if(!rec.changed){result.noOpEdits++;assert(tree.T[1]===oldRoot,"root identity");if(old!==v&&!result.firstMaskedEdit)result.firstMaskedEdit={y:y.slice(),p,old,v,t,e,L,U}}
  if(rec.changed===U&&!result.firstMaxLocalChange)result.firstMaxLocalChange={y:y.slice(),p,old,v,t,e,L,U,affected:rec.checkRows};
  let freshLeaves=Array.from({length:n},(_,i)=>transfer(y,t,e,L,U,i+1));for(let j=1;j<=n;j++)for(let d=L;d<=Math.min(U,j);d++)result.fullPairChecks+=d*(d-1)/2;
  let save=result.localPairChecks;
  for(let j=1;j<=n;j++)assert(JSON.stringify(suffixTransfer(y,t,e,L,U,j))===JSON.stringify(freshLeaves[j-1]),"nested suffix");
  result.fullNestedSuffixPairChecks+=result.localPairChecks-save;result.localPairChecks=save;
  for(let i=0;i<n;i++){
   let eq=JSON.stringify(previous[i])===JSON.stringify(freshLeaves[i]);
   if(i<p||i>=p+U)assert(eq,"out-of-halo leaf");
   assert(JSON.stringify(tree.T[tree.N+i])===JSON.stringify(freshLeaves[i]),"updated leaf");
  }
  before=stat.labelIntersections;let fresh=leafTree(freshLeaves,U);result.fullLabelIntersections+=stat.labelIntersections-before;
  result.fullMatrixProducts+=fresh.N-1;
  let opt=optimum(tree.T[1][0][0]);assert(JSON.stringify(opt)===JSON.stringify(optimum(fresh.T[1][0][0])),"opt set");
  if(JSON.stringify(opt)!==JSON.stringify(oldOpt))result.fullResultChanges++;
  let pts=shortGrid(y,t,e,U),all=grid(y,t,e);result.shortGridPoints+=pts.length;result.allPairGridPoints+=all.length;
  for(let b of pts){
   result.pointCellChecks++;
   for(let i=0;i<U;i++)for(let j=0;j<U;j++){
    assert(evalEntry(tree.T[1][i][j],b)===evalEntry(fresh.T[1][i][j],b),"root");result.rootEntryChecks++;
   }
   let dp=stream(y,t,e,L,U,0,n,b,initial)[0];assert(evalEntry(tree.T[1][0][0],b)===dp,"direct DP");result.dpChecks++;
  }
 }
}
let seed=286;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let z=0;z<100;z++){
 let n=[8,16,32,64][z%4],U=2+(z%4),L=1+rand(U),e=rand(3),t=[0],y=[];
 for(let i=1;i<n;i++)t.push(t[i-1]+1+rand(4));
 for(let i=0;i<n;i++)y.push(z%3===0?(Math.floor(i/5)*2+rand(3)):rand(15)-7);
 let edits=[];for(let j=0;j<5;j++)edits.push([rand(n),rand(19)-9]);
 run(y,t,e,L,U,edits);
}
run([0,0,0,0,0,0],[0,1,2,3,4,5],0,1,3,[[2,5],[2,0]]);
run([0,0,0,0],[0,1,2,3],100,1,3,[[1,1]]);
console.log(JSON.stringify({...result,peakEntryLabels:stat.peakEntryLabels},null,2));
