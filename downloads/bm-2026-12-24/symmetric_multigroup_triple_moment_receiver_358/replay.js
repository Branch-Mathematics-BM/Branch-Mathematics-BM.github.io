"use strict";
let seed=3582026;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(x){if(!x)throw Error("check")}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("zero denominator");let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return add(a,F(-b[0],b[1]))}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1])}
function div(a,b){return F(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let c=a[0]*b[1]-b[0]*a[1];return c<0n?-1:c>0n?1:0}
const Z=F(0),O=F(1);
function show(a){return a[0]+"/"+a[1]}
function ch(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
function fact(n){let x=1n;for(let j=1;j<=n;j++)x*=BigInt(j);return x}
function inc(M,k,v){M.set(k,(M.get(k)||0n)+v)}
function tally(I,G,d,k){
 let n=G*d,base=G+1,pow=Array.from({length:d+1},(_,j)=>base**j);
 const decode=h=>pow.map(p=>Math.floor(h/p)%base);
 const metric=h=>decode(h).reduce((a,x,j)=>[a[0]+x*j,a[1]+x*j*j,a[2]+x*j*j*j],[0,0,0]);
 function dp(C,force){
  let M=new Map([[0,1n]]);
  for(let g=0;g<G;g++){let T=new Map();for(let [h,w] of M)for(let j=0;j<=d;j++){
   let q=ch(C[g],j-(g===force?1:0));if(q)inc(T,h+pow[j],w*q);
  }M=T;}
  return M;
 }
 let total=dp(Array(G).fill(d),-1),succ=new Map();
 let order=I.map(([l,u],i)=>({l,u,i,g:Math.floor(i/d)})).sort((a,b)=>a.u-b.u||a.i-b.i);
 for(let t=0;t<n;t++){let v=order[t],C=Array(G).fill(0);for(let h=t+1;h<n;h++)if(order[h].l<=v.u)C[order[h].g]++;
  for(let [h,w] of dp(C,v.g))if(metric(h)[0]===k)inc(succ,h,w);
 }
 let directN=new Map(),directC=new Map(),masks=0;
 for(let s=1;s<2**n;s++){let J=Array(G).fill(0),r=0,l=-Infinity,u=Infinity;
  for(let i=0;i<n;i++)if(s>>i&1){r++;J[Math.floor(i/d)]++;l=Math.max(l,I[i][0]);u=Math.min(u,I[i][1])}
  if(r!==k)continue;masks++;let h=J.reduce((a,j)=>a+pow[j],0);inc(directN,h,1n);if(l<=u)inc(directC,h,1n);
 }
 let rows=[];
 for(let [h,N] of total){let [r,S,T]=metric(h);if(r!==k)continue;let f=decode(h),closed=fact(G),den=1n;
  for(let j=0;j<=d;j++){den*=fact(f[j]);closed*=ch(d,j)**BigInt(f[j])}ok(closed/den===N);
  let C=succ.get(h)||0n;ok(directN.get(h)===N&&(directC.get(h)||0n)===C);
  rows.push({f,N,S,T,v:F(C,N)});
 }
 ok(rows.length===directN.size&&rows.reduce((s,r)=>s+r.N,0n)===ch(n,k));return {rows,masks}
}
function extremes(R,m,t){
 let lo=null,hi=null,vertices=0;
 function consider(ids,w){if(w.some(x=>cmp(x,Z)<0))return;let z=Z,a=Z,b=Z,c=Z;
  for(let j=0;j<ids.length;j++){let R0=R[ids[j]];a=add(a,w[j]);b=add(b,mul(w[j],F(R0.S)));c=add(c,mul(w[j],F(R0.T)));z=add(z,mul(w[j],R0.v));}
  if(cmp(a,O)||cmp(b,m)||(t!==null&&cmp(c,t)))return;vertices++;
  if(lo===null||cmp(z,lo.z)<0)lo={z,ids,w};if(hi===null||cmp(z,hi.z)>0)hi={z,ids,w};
 }
 for(let i=0;i<R.length;i++)consider([i],[O]);
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let A=R[i],B=R[j],w;
  if(A.S!==B.S)w=div(sub(F(B.S),m),F(B.S-A.S));
  else if(t!==null&&A.T!==B.T)w=div(sub(F(B.T),t),F(B.T-A.T));
  else continue;consider([i,j],[w,sub(O,w)]);
 }
 if(t!==null)for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let h=j+1;h<R.length;h++){
  let A=R[i],B=R[j],C=R[h],det=(A.S-C.S)*(B.T-C.T)-(B.S-C.S)*(A.T-C.T);
  if(!det)continue;let x=sub(m,F(C.S)),y=sub(t,F(C.T));
  let p=div(sub(mul(x,F(B.T-C.T)),mul(y,F(B.S-C.S))),F(det)),q=div(sub(mul(F(A.S-C.S),y),mul(F(A.T-C.T),x)),F(det));
  consider([i,j,h],[p,q,sub(sub(O,p),q)]);
 }ok(lo!==null);return {lo,hi,vertices}
}
function moments(R,W){let n=W.reduce((a,b)=>a+b,0n),m=Z,t=Z,z=Z;R.forEach((r,i)=>{let w=F(W[i],n);m=add(m,mul(w,F(r.S)));t=add(t,mul(w,F(r.T)));z=add(z,mul(w,r.v))});return {m,t,z}}
let stats={families:0,subsetMasks:0,profileCells:0,contracts:0,pairVertices:0,tripleVertices:0,tripleTightens:0,tripleNonidentified:0,gridMixtures:0,gridMomentPairs:0};
function test(I,G,d,k,grid){
 let {rows:R,masks}=tally(I,G,d,k);stats.families++;stats.subsetMasks+=masks;stats.profileCells+=R.length;
 function check(M){let a=extremes(R,M.m,null),b=extremes(R,M.m,M.t);stats.contracts++;stats.pairVertices+=a.vertices;stats.tripleVertices+=b.vertices;
  ok(cmp(a.lo.z,b.lo.z)<=0&&cmp(a.hi.z,b.hi.z)>=0&&cmp(b.lo.z,M.z)<=0&&cmp(M.z,b.hi.z)<=0);
  if(cmp(a.lo.z,b.lo.z)<0||cmp(a.hi.z,b.hi.z)>0)stats.tripleTightens++;
  if(cmp(b.lo.z,b.hi.z)<0)stats.tripleNonidentified++;
  return {a,b};
 }
 let U=moments(R,R.map(r=>r.N)),E=check(U);
 for(let t=0;t<5;t++)check(moments(R,R.map(()=>BigInt(1+rnd(7)))));
 if(grid){let W=R.map(()=>0n),memo=new Map();function rec(i,left){
  if(i===W.length-1){W[i]=BigInt(left);let M=moments(R,W),key=show(M.m)+","+show(M.t),e=memo.get(key);
   if(!e){e=extremes(R,M.m,M.t);memo.set(key,e)}ok(cmp(e.lo.z,M.z)<=0&&cmp(M.z,e.hi.z)<=0);stats.gridMixtures++;return}
  for(let v=0;v<=left;v++){W[i]=BigInt(v);rec(i+1,left-v)}
 }if(R.length<=8)rec(0,6);stats.gridMomentPairs+=memo.size;}
 return {R,U,E}
}
function example(G,d,k){let I=Array.from({length:G*d},(_,i)=>[Math.floor(i/d),Math.floor(i/d)]),{R,U,E}=test(I,G,d,k,true);
 function bound(v){return {value:show(v.z),support:v.ids.map((i,j)=>({profile:R[i].f,weight:show(v.w[j])}))}}
 return {G,d,k,meanS:show(U.m),meanT:show(U.t),uniform:show(U.z),pair:[bound(E.a.lo),bound(E.a.hi)],triple:[bound(E.b.lo),bound(E.b.hi)]}
}
for(let t=0;t<300;t++){let G=3+rnd(3),d=2+rnd(2),k=1+rnd(G*d);let I=Array.from({length:G*d},()=>{let l=rnd(12)-6;return [l,l+rnd(7)]});test(I,G,d,k,t<100)}
let ex3=example(3,3,3),ex4=example(4,4,4);
ok(ex3.pair[0].value==="0/1"&&ex3.pair[1].value==="1/4"&&ex3.uniform==="1/28");
console.log(JSON.stringify({stats,examples:[ex3,ex4]},null,2));
