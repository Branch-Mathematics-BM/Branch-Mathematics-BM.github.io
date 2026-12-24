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
let seed=341,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const qs=[[1,0],[0,-1],[1,1],[-2,1]];
let S={families:0,contracts:0,withdrawalMasks:0,feasibilityChecks:0,feasibleSupportChecks:0,dualChecks:0,retainedUnionChecks:0,empty:0,naiveFailure:0,counts:[],example:null};
for(let d=0;d<=3;d++)S.counts.push({d,fullConflict:0,keptConflict:0,fullSupport:0,keptSupport:0,maxConflict:0,maxSupport:0});
for(let trial=0;trial<600;trial++){
 let n=6+rand(4),R=[];
 for(let i=0;i<n;i++){
  let a=rand(7)-3,b=rand(7)-3;if(!a&&!b)a=1;
  let c=rand(31)-10;R.push({a,b,c,i});
  if(rand(3)===0)R.push({a:-a,b:-b,c:rand(18)-c,i});
 }
 let F=conflicts(R,n),C=qs.map(q=>dual(R,q));S.families++;
 let V=[];for(let m=0;m<(1<<n);m++)if(pop(m)<=3)V.push([m,vertices(active(R,m))]);
 for(let d=0;d<=3;d++){
  let cf=compress(F,n,3,d),cc=C.map(c=>compress(c,n,2,d)),K=S.counts[d];
  if(cf.length>choose(3+d,3)||cc.some(c=>c.length>choose(2+d,2)))throw Error("width");
  K.fullConflict+=F.length;K.keptConflict+=cf.length;K.maxConflict=Math.max(K.maxConflict,cf.length);
  for(let i=0;i<qs.length;i++){K.fullSupport+=C[i].length;K.keptSupport+=cc[i].length;K.maxSupport=Math.max(K.maxSupport,cc[i].length)}
  let retained=0;for(let c of cf.concat(...cc))retained|=c.m;
  S.contracts++;
  for(let [m,v] of V)if(pop(m)<=d){
   S.withdrawalMasks++;let bad=best(F,m)!==null,small=best(cf,m)!==null;
   if(bad!==!v.length||bad!==small)throw Error("feasibility");
   S.feasibilityChecks++;
   let vr=vertices(active(R,m|(((1<<n)-1)^retained)));
   if(!v.length!==!vr.length)throw Error("union feasibility");S.retainedUnionChecks++;
   if(bad){S.empty++;continue}
   for(let i=0;i<qs.length;i++){
    let p=primal(v,qs[i]),full=best(C[i],m),r=best(cc[i],m);
    if(!eq(p,full))throw Error("LP dual");S.dualChecks++;
    if(!eq(p,r)||!eq(p,primal(vr,qs[i])))throw Error("receipt");
    S.feasibleSupportChecks++;S.retainedUnionChecks++;
    let naive=best(C[i].slice(0,choose(2+d,2)),m);
    if(!eq(p,naive)){S.naiveFailure++;if(!S.example)S.example={R,q:qs[i],d,m,exact:p,naive,kept:cc[i]}}
   }
  }
 }
}
const counter=[{a:1,b:0,c:1,i:0},{a:0,b:1,c:1,i:1},{a:0,b:1,c:1,i:2},{a:0,b:1,c:1,i:3},{a:1,b:0,c:3,i:4}];
let Q=dual(counter,[1,1]),c=compress(Q,5,2,1);
S.explicitWithdrawal={bestBefore:best(Q,0),after:best(Q,1),naive:best(Q.slice(0,3),1),receipt:best(c,1),selected:c};
if(!eq(S.explicitWithdrawal.after,[4,1])||S.explicitWithdrawal.naive!==null||!eq(S.explicitWithdrawal.receipt,[4,1]))throw Error("explicit");
let old=[{a:1,b:0,c:5,i:0},{a:1,b:1,c:6,i:1},{a:1,b:-1,c:6,i:2}],next={a:0,b:-1,c:-4,i:3};
let oldC=compress(dual(old,[1,0]),3,2,0),oldRet=old.filter(r=>oldC[0].m&(1<<r.i));
S.appendCounterexample={before:primal(vertices(active(old,0)),[1,0]),fullAfter:primal(vertices(active(old.concat(next),0)),[1,0]),receiptOnlyAfter:primal(vertices(active(oldRet.concat(next),0)),[1,0])};
if(!eq(S.appendCounterexample.fullAfter,[2,1])||!eq(S.appendCounterexample.receiptOnlyAfter,[5,1]))throw Error("append");
console.log(JSON.stringify(S,null,2));
