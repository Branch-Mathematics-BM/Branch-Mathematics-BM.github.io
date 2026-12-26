// Exact structured vector spherical mass calibration certificates.
// Standalone Node/ECMAScript. --full includes every synthetic contract and witness.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4432026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("denominator");let g=gcd(a,b);return[a/g,b/g]}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,F(-b[0],b[1])),str=a=>a[1]===1n?String(a[0]):a.join("/"),max=(a,b)=>cmp(a,b)>=0?a:b;
function assert(x,s){if(!x)throw Error(s)}
function solve(P,N){let M=P.map(([q,r])=>[...q,r]);for(let i=0;i<N;i++){let j=i;while(j<N&&!M[j][i])j++;if(j===N)return null;[M[i],M[j]]=[M[j],M[i]];
 for(let k=i+1;k<N;k++)if(M[k][i]){let a=M[i][i],b=M[k][i];for(let h=i;h<=N;h++)M[k][h]=a*M[k][h]-b*M[i][h];let g=M[k].reduce(gcd,0n);if(g>1n)for(let h=i;h<=N;h++)M[k][h]/=g}}
 let q=A(N,()=>0n),den=1n;for(let i=N-1;i>=0;i--){let a=M[i][i],b=M[i][N]*den;for(let j=i+1;j<N;j++)b-=M[i][j]*q[j];for(let j=i+1;j<N;j++)q[j]*=a;q[i]=b;den*=a;let g=q.reduce(gcd,den);if(g>1n){den/=g;q=q.map(x=>x/g)}if(den<0n){den=-den;q=q.map(x=>-x)}}return[q,den]}

let counts={rawSystems:0,rawActive:0,rawFeasible:0,projectionSystems:0,projectionActive:0,projectionFeasible:0,exactSupportMatches:0,rawVertexChecks:0,projectionWitnessChecks:0,certificateTests:0,mixedCertificates:0,sharpFamilies:0,sharpWithdrawals:0,sharpCurvatureIdentities:0};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const V=(k,f)=>A(k,f);
function ineq(rows,B,k){
 const R=[{x:0,l:0,u:0,h:V(k,()=>0)},...rows],I=[];
 const put=(a,b,ids,kind)=>I.push({a:a.map(BigInt),b:BigInt(b),ids:[...new Set(ids.filter(x=>x>=0))],kind});
 for(let i=1;i<R.length;i++){
  let {x,l,u,h}=R[i];put(h,B*x-l,[i-1],"cap");
  for(let j=0;j<=i;j++){let p=R[j];put(V(k,d=>p.h[d]-h[d]),u-p.l,[i-1,j-1],"shape")}
  for(let j=0;j<i;j++)for(let q=i+1;q<R.length;q++){
   let P=R[j],Q=R[q],v=Q.x-x,w=x-P.x,d=Q.x-P.x;
   put(V(k,z=>v*P.h[z]+w*Q.h[z]-d*h[z]),d*u-v*P.l-w*Q.l,[i-1,j-1,q-1],"shape")
  }
 }
 assert(I.every(r=>r.a.every(x=>r.kind==="cap"?x>=0n:x<=0n)),"coefficient signs");return I
}
function box(k,lo,hi){return A(2*k,i=>({a:V(k,j=>BigInt(j===i%k?(i<k?1:-1):0)),b:BigInt(i<k?hi[i%k]:-lo[i%k]),kind:"domain",ids:[]}))}
function norm(I){
 let M=new Map();for(let r of I){let g=r.a.reduce(gcd,0n);if(!g){if(r.b<0n)return [r];continue}
 // Same rational direction, keep smallest normalized right side, preserving witness.
 let key=r.a.map(x=>x/g).join(","),p=M.get(key);if(!p||r.b*p.g<p.r.b*g)M.set(key,{r,g})
 }return [...M.values()].map(z=>z.r)
}
function enumerate(I,k,kind,first=false){
 I=kind==="projection"?norm(I):I;
 if(I.some(z=>z.a.every(a=>a===0n)&&z.b<0n))return [];
 counts[kind+"Systems"]++;let S=[],out=[],seen=new Set();
 function go(start){if(S.length===k){counts[kind+"Active"]++;let z=solve(S.map(r=>[r.a,r.b]),k);if(!z)return false;let [q,d]=z;if(!I.every(r=>dot(r.a,q)<=r.b*d))return false;counts[kind+"Feasible"]++;let key=q.map(x=>str(F(x,d))).join(",");if(!seen.has(key)){out.push(z);seen.add(key)}return first}
 for(let i=start;i<=I.length-(k-S.length);i++){S.push(I[i]);let stop=go(i+1);S.pop();if(stop)return true}return false}
 go(0);return out
}
function raw(rows,B,k,lo,hi){
 let n=rows.length,N=n+k,I=[];const P=(a,b)=>I.push({a:a.map(BigInt),b:BigInt(b)});
 for(let i=0;i<n;i++){let r=rows[i];P(V(N,j=>j===i?-1:j>=n?r.h[j-n]:0),-r.l);P(V(N,j=>j===i?1:j>=n?-r.h[j-n]:0),r.u)}
 for(let r of box(k,lo,hi))P([...V(n,()=>0),...r.a],r.b);
 P(V(N,j=>j===0?1:0),B*rows[0].x);
 P(V(N,j=>j===n-1?-1:j===n-2?1:0),0);
 for(let i=0;i<n-1;i++){let dx=rows[i].x-(i?rows[i-1].x:0),dy=rows[i+1].x-rows[i].x;P(V(N,j=>j===i+1?dx:j===i?-(dx+dy):j===i-1?dy:0),0)}
 return enumerate(I,N,"raw").map(([q,d])=>[q.slice(n),d])
}
function shapeWitness(rows,B,q,d){
 const R=[{x:0,l:0,u:0,h:V(q.length,()=>0)},...rows];
 const L=R.map(r=>F(BigInt(r.l)*d+dot(r.h.map(BigInt),q),d));
 const yy=R.map((r,i)=>{let best=L[0];for(let j=0;j<=i;j++)best=max(best,L[j]);for(let j=0;j<i;j++)for(let h=i+1;h<R.length;h++){
 let a=R[j].x,b=R[h].x;best=max(best,add(mul(L[j],F(b-r.x,b-a)),mul(L[h],F(r.x-a,b-a))))}
 let cap=F(B*r.x);return cmp(best,cap)>0?cap:best});
 assert(cmp(yy[0],F(0))===0,"origin");let prev=F(B);
 for(let i=1;i<R.length;i++){let s=mul(sub(yy[i],yy[i-1]),F(1,R[i].x-R[i-1].x));assert(cmp(s,F(0))>=0&&cmp(s,prev)<=0,"shape witness");prev=s;let U=F(BigInt(R[i].u)*d+dot(R[i].h.map(BigInt),q),d);assert(cmp(yy[i],L[i])>=0&&cmp(yy[i],U)<=0,"reading witness")}
 return yy.slice(1).map(str)
}
function support(v,w){if(!v.length)return null;let z=v.map(([q,d])=>F(dot(q,w),d)),l=z[0],h=z[0];for(let x of z){if(cmp(x,l)<0)l=x;if(cmp(x,h)>0)h=x}return [str(l),str(h)]}
function gen(n,k,i){
 let B=4+rnd(16),x=0,m=0,s=B,h=V(k,()=>0),ds=V(k,()=>1+rnd(5)),c0=V(k,()=>rnd(3)),rows=[];
 for(let j=0;j<n;j++){let dx=1+rnd(3);x+=dx;s=rnd(s+1);m+=s*dx;for(let z=0;z<k;z++){ds[z]=rnd(ds[z]+1);h[z]+=dx*ds[z]}let a=m-h.reduce((t,v,z)=>t+v*c0[z],0)+(i%2?rnd(13)-6:0);rows.push({x,h:[...h],l:a-rnd(3),u:a+rnd(3)})}
 return {B,rows,k,lo:V(k,()=>0),hi:V(k,()=>2)}
}
let small=[],large=[];
for(let k=1;k<=2;k++)for(let n=1;n<=4;n++)for(let i=0;i<12;i++){
 let z=gen(n,k,i),{B,rows,lo,hi}=z,I=[...ineq(rows,B,k),...box(k,lo,hi)],v=enumerate(I,k,"projection"),w=raw(rows,B,k,lo,hi);
 assert(!!v.length===!!w.length,"feasible mismatch");
 for(let [q,d] of w){assert(I.every(r=>dot(r.a,q)<=r.b*d),"raw vertex projection");counts.rawVertexChecks++}
 for(let [q,d] of v){shapeWitness(rows,B,q,d);counts.projectionWitnessChecks++}
 let ranges=[];for(let j=0;j<3**k;j++){let a=j,u=V(k,()=>{let x=a%3;a=Math.floor(a/3);return BigInt(x-1)});let s=support(v,u),t=support(w,u);assert(JSON.stringify(s)===JSON.stringify(t),"directional support");counts.exactSupportMatches++;ranges.push(s)}
 if(full)small.push({...z,ranges})
}
function rejectCertificate(rows,B,k,lo,hi){
 let J=ineq(rows,B,k),C=box(k,lo,hi),feasible=I=>!!enumerate([...I,...C],k,"projection",true).length;
 if(feasible(J))return null;
 // The top corner is maximal for all shape inequalities. If one fails there,
 // it is already inconsistent with the box. Otherwise delete irrelevant halfspaces.
 let top=hi.map(BigInt),bad=J.find(r=>r.kind==="shape"&&dot(r.a,top)>r.b),W;
 if(bad)W=[bad];else {
  W=norm(J);
  for(let i=W.length-1;i>=0;i--){let S=W.filter((_,j)=>i!==j);if(!feasible(S))W=S}
  assert(W.length<=k+1&&W.some(r=>r.kind==="cap"),"Helly core");
  if(W.some(r=>r.kind==="shape"))counts.mixedCertificates++;
 }
 let ids=[...new Set(W.flatMap(r=>r.ids))];assert(ids.length<=3*k+1,"reading bound");
 assert(!feasible(ineq(rows.filter((_,i)=>ids.includes(i)),B,k)),"replay reading certificate");
 counts.certificateTests++;
 return {ids:ids.map(i=>i+1),core:W.map(r=>({a:r.a.map(String),b:String(r.b),ids:r.ids.map(i=>i+1),kind:r.kind}))}
}
for(let k=1;k<=3;k++)for(let i=0;i<24;i++){
 let z=gen(5+rnd(5),k,i),{B,rows,lo,hi}=z,cert=rejectCertificate(rows,B,k,lo,hi);if(full)large.push({...z,cert})
}
function sharp(k){
 let B=10*k+10,base=B+1,rows=[{x:1,base}],m=V(k,j=>3*j+3);
 for(let j=0;j<k;j++){let S=10*(k-j);base+=S+5;rows.push({x:3*j+2,base});base+=S;rows.push({x:3*j+3,base});base+=S;rows.push({x:3*j+4,base})}
 rows=rows.map(r=>{let h=m.map(z=>Math.min(r.x,z)),l=r.base-h.reduce((a,b)=>a+b,0);return {x:r.x,l,u:l,h}});
 return {B,rows,k,lo:V(k,()=>0),hi:V(k,()=>1)}
}
let families=[];
for(let k=1;k<=12;k++){
 let z=sharp(k),{B,rows,lo,hi}=z;
 assert(rows[0].l===B+1-k&&rows[0].h.every(x=>x===1),"sum cap");
 for(let j=0;j<k;j++){let [a,b,c]=rows.slice(1+3*j,4+3*j);assert(2*b.l-a.l-c.l===-1,"constant curvature");
 for(let t=0;t<k;t++){assert(2*b.h[t]-a.h[t]-c.h[t]===+(j===t),"independent curvature");counts.sharpCurvatureIdentities++}}
 let deletion=rows.map((r,i)=>{
  let q=V(k,j=>BigInt(i===0||j!==Math.floor((i-1)/3)?1:0)),S=rows.filter((_,j)=>i!==j),y=shapeWitness(S,B,q,1n);counts.sharpWithdrawals++;
  return {removed:i+1,c:q.map(Number),masses:y}
 });
 if(k<=3){let v=enumerate([...ineq(rows,B,k),...box(k,lo,hi)],k,"projection");assert(!v.length,"sharp full feasible")}
 if(k<=2){let cert=rejectCertificate(rows,B,k,lo,hi);assert(cert.ids.length===3*k+1,"sharp witness size")}
 counts.sharpFamilies++;if(full||k<=2)families.push({...z,deletion})
}
let perturbed=[];
for(let k=1;k<=2;k++)for(let i=0;i<12;i++){
 let z=sharp(k),{B,rows,lo,hi}=z;
 for(let j=0;j<rows.length;j++){let r=rows[j],w=rnd(2);r.l-=w*(i%3===0?1:0);r.u+=rnd(2)*(i%3===1?1:0)}
 let delta=rnd(5)-2;rows[0].l+=delta;rows[0].u+=delta;
 let cert=rejectCertificate(rows,B,k,lo,hi);
 let v=enumerate([...ineq(rows,B,k),...box(k,lo,hi)],k,"projection",true);
 assert((cert===null)===!!v.length,"perturbed checker");
 if(v.length){shapeWitness(rows,B,...v[0]);counts.projectionWitnessChecks++}
 if(full)perturbed.push({...z,cert})
}
console.log(JSON.stringify({counts,families,...(full?{small,large,perturbed}:{})},null,full?0:2));

