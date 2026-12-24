"use strict";
const box=[{a:1,b:0,c:10,i:-1},{a:-1,b:0,c:10,i:-1},{a:0,b:1,c:10,i:-1},{a:0,b:-1,c:10,i:-1}];
const P=1009,mod=x=>((x%P)+P)%P;
function inv(x){let r=1;for(let k=P-2;k;k>>=1,x=mod(x*x))if(k&1)r=mod(r*x);return r}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function frac(n,d){if(d<0){n=-n;d=-d}let a=Math.abs(n),b=d;while(b){let t=a%b;a=b;b=t}return [n/a,d/a]}
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
function min(a,b){return a===null||cmp(b,a)<0?b:a}
function active(R,m){return box.concat(R.filter(r=>!(m&(1<<r.i))))}
function vertices(A){
 let V=[];
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
  let u=A[i],v=A[j],d=u.a*v.b-u.b*v.a;if(!d)continue;
  let x=u.c*v.b-u.b*v.c,y=u.a*v.c-u.c*v.a;
  if(d<0){d=-d;x=-x;y=-y}
  if(A.every(w=>w.a*x+w.b*y<=w.c*d))V.push([x,y,d]);
 }
 return V;
}
function primal(V,q){let r=null;for(let [x,y,d] of V){let f=frac(q[0]*x+q[1]*y,d);if(r===null||cmp(f,r)>0)r=f}return r}
function dual(R,q){
 let A=box.concat(R),D=new Map();
 function add(U,w){let m=0;for(let u of U)if(u.i>=0)m|=1<<u.i;
  if(!D.has(m)||cmp(w,D.get(m).w)<0)D.set(m,{m,w})}
 for(let i=0;i<A.length;i++){
  let u=A[i],z=u.a||u.b,t=u.a?q[0]:q[1];
  if(u.a*q[1]===u.b*q[0]&&t*z>0)add([u],frac(t*u.c,z));
  for(let j=0;j<i;j++){
   let v=A[j],d=u.a*v.b-u.b*v.a;if(!d)continue;
   let l=q[0]*v.b-q[1]*v.a,k=u.a*q[1]-u.b*q[0];
   if(l*d>0&&k*d>0)add([u,v],frac(l*u.c+k*v.c,d));
  }
 }
 return [...D.values()].sort((a,b)=>cmp(a.w,b.w)||a.m-b.m);
}
function conflicts(R,n){
 let ans=[];
 for(let m=1;m<(1<<n);m++)if(pop(m)<=3&&!vertices(box.concat(R.filter(r=>m&(1<<r.i)))).length)ans.push({m,w:[0,1]});
 return ans;
}
function ext(m,n,h,d){
 let k=h+d,cols=[];
 for(let i=0;i<n;i++)if(m&(1<<i))cols.push(i+1);
 while(cols.length<h)cols.push(n+1+cols.length);
 let v=new Array(1<<k).fill(0);v[0]=1;
 for(let x of cols){
  let powers=[1];for(let j=1;j<k;j++)powers.push(mod(powers[j-1]*x));
  let w=new Array(1<<k).fill(0);
  for(let s=0;s<v.length;s++)if(v[s])for(let j=0;j<k;j++)if(!(s&(1<<j))){
   let t=s|(1<<j),sign=pop(s>>(j+1))%2?-1:1;
   w[t]=mod(w[t]+sign*v[s]*powers[j]);
  }v=w;
 }
 return v.filter((_,i)=>pop(i)===h);
}
function compress(C,n,h,d){
 let basis=[],keep=[];
 for(let item of C){let v=ext(item.m,n,h,d);
  for(let [j,b] of basis){let t=v[j];if(t)for(let k=j;k<v.length;k++)v[k]=mod(v[k]-t*b[k])}
  let j=v.findIndex(x=>x!==0);if(j<0)continue;let t=inv(v[j]);
  for(let k=j;k<v.length;k++)v[k]=mod(v[k]*t);
  basis.push([j,v]);keep.push(item);
 }
 return keep;
}
function best(C,m){for(let c of C)if(!(c.m&m))return c.w;return null}
function choose(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v}
function eq(a,b){return a===null||b===null?a===b:cmp(a,b)===0}

function upper(R,y){
 let r=null;for(let u of R)if(u.a>0)r=min(r,frac(u.c*y[1]-u.b*y[0],u.a*y[1]));return r;
}
function probes(R){
 let U=box.concat(R).filter(u=>u.a>0),A=[[-10,1],[10,1]];
 for(let i=0;i<U.length;i++)for(let j=0;j<i;j++){
  let u=U[i],v=U[j],d=u.b*v.a-v.b*u.a;
  if(!d)continue;let f=frac(u.c*v.a-v.c*u.a,d);
  if(cmp(f,A[0])>=0&&cmp(f,A[1])<=0)A.push(f);
 }
 A.sort(cmp);A=A.filter((x,i)=>i===0||cmp(x,A[i-1])!==0);
 let B=A.slice();for(let i=1;i<A.length;i++){let [a,b]=A[i-1],[c,d]=A[i];B.push(frac(a+c,b+d))}return B.sort(cmp);
}
function profileReceipt(R,Y,d){
 let mask=0;
 for(let y of Y){
  let U=new Map();
  for(let r of box.concat(R))if(r.a>0){
   let val=frac(r.c*y[1]-r.b*y[0],r.a*y[1]);
   U.set(r.i,min(U.get(r.i)||null,val));
  }
  let rank=[...U.entries()].sort((a,b)=>cmp(a[1],b[1])||a[0]-b[0]);
  let k=0;
  for(let [i] of rank){if(i<0)break;mask|=1<<i;if(++k>d)break}
 }
 return mask;
}
function strip(R,m,lo,hi){
 let A=active(R,m);
 return vertices(A.concat([{a:0,b:hi[1],c:hi[0]},{a:0,b:-lo[1],c:-lo[0]}]));
}
let seed=342,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
let S={families:0,contracts:0,withdrawals:0,projectionChecks:0,profileChecks:0,stripChecks:0,stripFeasible:0,stripEmpty:0,retainedCounts:[],example:null,mandatoryUpperFacets:0,droppedLowerFacets:0,explicitFamilies:0};
for(let d=0;d<=2;d++)S.retainedCounts.push({d,full:0,profile:0,all:0,strictlyReduced:0});
for(let trial=0;trial<400;trial++){
 let n=6+rand(4),R=[];
 for(let i=0;i<n;i++){
  let a=rand(7)-3,b=rand(7)-3;if(!a&&!b)a=1;
  let c=rand(30)-7;R.push({a,b,c,i});
  if(rand(3)===0)R.push({a:-a,b:-b,c:rand(20)-c,i});
 }
 let Y=probes(R),F=conflicts(R,n),U=dual(R,[0,1]),L=dual(R,[0,-1]);S.families++;
 for(let d=0;d<=2;d++){
  let H=profileReceipt(R,Y,d),K=H;
  for(let c of compress(F,n,3,d).concat(compress(U,n,2,d),compress(L,n,2,d)))K|=c.m;
  let N=S.retainedCounts[d];N.full+=n;N.profile+=pop(H);N.all+=pop(K);if(pop(K)<n)N.strictlyReduced++;
  let omit=((1<<n)-1)^K;S.contracts++;
  for(let m=0;m<(1<<n);m++)if(pop(m)<=d){
   let A=active(R,m),B=active(R,m|omit),Va=vertices(A),Vb=vertices(B);S.withdrawals++;
   for(let q of [[0,1],[0,-1]]){if(!eq(primal(Va,q),primal(Vb,q)))throw Error("projection");S.projectionChecks++}
   for(let y of Y){if(!eq(upper(A,y),upper(B,y)))throw Error("profile");S.profileChecks++}
   for(let k=0;k<4;k++){
    let lo=Y[rand(Y.length)],hi=k===0?lo:Y[rand(Y.length)];if(cmp(lo,hi)>0)[lo,hi]=[hi,lo];
    let a=primal(strip(R,m,lo,hi),[1,0]),b=primal(strip(R,m|omit,lo,hi),[1,0]);
    if(!eq(a,b))throw Error("strip");S.stripChecks++;if(a===null)S.stripEmpty++;else S.stripFeasible++;
    if(!S.example&&pop(K)<=n-3&&a!==null)S.example={R,d,m,profileMask:H,retainedMask:K,lo,hi,maximum:a};
   }
  }
 }
}
// Every one of n upper facets can be necessary for a future point strip.
// All arithmetic in this explicit check remains small exact integers.
for(let n=1;n<=40;n++){
 let D=n+1,upperRows=[];for(let j=1;j<=n;j++)upperRows.push({a:D*D,b:2*j*D,c:5*D*D+j*j,i:j});
 let lowerRows=[];for(let j=1;j<=n;j++)lowerRows.push({a:-100*D*D,b:20*j*D,c:800*D*D+j*j,i:j});
 for(let j=1;j<=n;j++){
  let y=frac(j,D),full=upper(box.concat(upperRows),y),omit=upper(box.concat(upperRows.filter(r=>r.i!==j)),y);
  if(cmp(full,omit)>=0)throw Error("mandatory upper");S.mandatoryUpperFacets++;
  // At y=j/(10D) each lower tangent uniquely sets minimum x.
  let z=frac(j,10*D),neg=lowerRows.map(r=>({a:-r.a,b:r.b,c:r.c,i:r.i}));
  let l=upper(box.concat(neg),z),lWithout=upper(box.concat(neg.filter(r=>r.i!==j)),z);
  if(cmp(l,lWithout)>=0)throw Error("active lower");
  // All lower bounds stay below x=5 over the whole box.
  if(!lowerRows.every(r=>[-10,10].every(y=>r.a*5+r.b*y<=r.c)))throw Error("lower bounds");
  S.droppedLowerFacets++;
 }
 S.explicitFamilies++;
}
console.log(JSON.stringify(S,null,2));
