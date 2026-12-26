// Exact structured common spherical mass calibration certificates.
// Standalone Node/ECMAScript. --full includes every synthetic contract and witness.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4422026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("denominator");let g=gcd(a,b);return[a/g,b/g]}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,F(-b[0],b[1])),str=a=>a[1]===1n?String(a[0]):a.join("/"),max=(a,b)=>cmp(a,b)>=0?a:b;
function assert(x,s){if(!x)throw Error(s)}
// row [x,L0,Ls,U0,Us] means lower/upper affine in the same c.
const origin=[0,0,0,0,0];
function inequalities(rows,B){let R=[origin,...rows],out=[];
 for(let i=0;i<R.length;i++){let [x,,,u,us]=R[i];
  for(let j=0;j<R.length;j++){let [r,l,ls]=R[j];out.push([ls-us,u-l+B*Math.max(0,r-x),[i,j]])}
  for(let j=0;j<R.length;j++)if(R[j][0]<x)for(let k=j+1;k<R.length;k++)if(R[k][0]>x){
   let [p,l,ls]=R[j],[q,h,hs]=R[k],v=q-x,w=x-p,d=q-p;
   out.push([v*ls+w*hs-d*us,d*u-v*l-w*h,[i,j,k]]);
  }
 }return out;
}
function interval(I,lo,hi){let a=F(lo),b=F(hi);for(let [s,t] of I){if(!s){if(t<0)return null;continue}let z=F(t,s);if(s>0&&cmp(z,b)<0)b=z;if(s<0&&cmp(z,a)>0)a=z;if(cmp(a,b)>0)return null}return[a,b]}
const repr=z=>z&&z.map(str);
function env(rows,B,c,x){let R=[origin,...rows],l=R.map(r=>add(F(r[1]),mul(F(r[2]),c))),best=null;for(let j=0;j<R.length;j++){let h=sub(l[j],F(B*Math.max(0,R[j][0]-x)));best=best===null?h:max(best,h)}
 for(let j=0;j<R.length;j++)if(R[j][0]<x)for(let k=j+1;k<R.length;k++)if(R[k][0]>x){let p=R[j][0],q=R[k][0],h=add(mul(l[j],F(q-x,q-p)),mul(l[k],F(x-p,q-p)));best=max(best,h)}
 return best}
function slopes(xs,ys,B){let p=F(B),last=F(0),xx=0;for(let i=0;i<xs.length;i++){let q=mul(sub(ys[i],last),F(1,xs[i]-xx));if(cmp(q,p)>0||cmp(q,F(0))<0)return false;p=q;last=ys[i];xx=xs[i]}return true}
function witness(rows,B,c){let x=rows.map(r=>r[0]),y=x.map(v=>env(rows,B,c,v));assert(cmp(env(rows,B,c,0),F(0))===0,"origin");assert(slopes(x,y,B),"slopes");for(let i=0;i<rows.length;i++)assert(cmp(y[i],add(F(rows[i][1]),mul(F(rows[i][2]),c)))>=0&&cmp(y[i],add(F(rows[i][3]),mul(F(rows[i][4]),c)))<=0,"witness");return y.map(str)}

let counts={vertexSystems:0,activeSets:0,nonsingularVertices:0,feasibleVertices:0,vertexMatches:0,completeMatches:0,subsetMatches:0,certificateBounds:0,endpointWitnesses:0,properWithdrawalChecks:0};
function poly(rows,B,lo,hi){let n=rows.length,N=n+1,P=[];function push(q,r){P.push([q.map(BigInt),BigInt(r)])}
 function vec(f){return A(N,f)}
 for(let i=0;i<n;i++){let [x,l,ls,u,us]=rows[i];push(vec(j=>j===i?-1:j===n?ls:0),-l);push(vec(j=>j===i?1:j===n?-us:0),u)}
 push(vec(j=>j===n?1:0),hi);push(vec(j=>j===n?-1:0),-lo);
 if(n){push(vec(j=>j===0?1:0),B*rows[0][0]);push(vec(j=>j===n-1?-1:j===n-2?1:0),0);
 for(let i=0;i<n-1;i++){let dx=rows[i][0]-(i?rows[i-1][0]:0),dy=rows[i+1][0]-rows[i][0];push(vec(j=>j===i+1?dx:j===i?-(dx+dy):j===i-1?dy:0),0)}}
 return P;
}
function solve(P,N){let M=P.map(([q,r])=>[...q,r]);for(let i=0;i<N;i++){let j=i;while(j<N&&!M[j][i])j++;if(j===N)return null;[M[i],M[j]]=[M[j],M[i]];
 for(let k=i+1;k<N;k++)if(M[k][i]){let a=M[i][i],b=M[k][i];for(let h=i;h<=N;h++)M[k][h]=a*M[k][h]-b*M[i][h];let g=M[k].reduce(gcd,0n);if(g>1n)for(let h=i;h<=N;h++)M[k][h]/=g}}
 let q=A(N,()=>0n),den=1n;for(let i=N-1;i>=0;i--){let a=M[i][i],b=M[i][N]*den;for(let j=i+1;j<N;j++)b-=M[i][j]*q[j];for(let j=i+1;j<N;j++)q[j]*=a;q[i]=b;den*=a;let g=q.reduce(gcd,den);if(g>1n){den/=g;q=q.map(x=>x/g)}if(den<0n){den=-den;q=q.map(x=>-x)}}return[q,den]}
function vertices(rows,B,lo,hi){let P=poly(rows,B,lo,hi),N=rows.length+1,l=null,h=null,S=[];counts.vertexSystems++;
 function choose(start){if(S.length===N){counts.activeSets++;let z=solve(S,N);if(!z)return;counts.nonsingularVertices++;let [q,den]=z;if(!P.every(([a,b])=>a.reduce((sum,w,i)=>sum+w*q[i],0n)<=b*den))return;counts.feasibleVertices++;let c=F(q[N-1],den);if(l===null||cmp(c,l)<0)l=c;if(h===null||cmp(c,h)>0)h=c;return}
 for(let i=start;i<=P.length-(N-S.length);i++){S.push(P[i]);choose(i+1);S.pop()}}choose(0);return l===null?null:[l,h]}

function structured(rows,B){
 let R=[origin,...rows],I=[];
 const push=(s,t,ids,type)=>I.push([s,t,ids,type]);
 for(let i=1;i<R.length;i++){
  let [x,l,h,u]=R[i];push(h,B*x-l,[i-1],"cap");
  for(let j=0;j<=i;j++){let [p,a,k]=R[j];push(k-h,u-a,[i-1,j-1].filter(v=>v>=0),"monotone")}
  for(let j=0;j<i;j++)for(let k=i+1;k<R.length;k++){
   let [p,a,hj]=R[j],[q,b,hk]=R[k],v=q-x,w=x-p,d=q-p;
   push(v*hj+w*hk-d*h,d*u-v*a-w*b,[i-1,j-1,k-1].filter(v=>v>=0),"concave");
  }
 }
 assert(I.every(r=>r[3]==="cap"?r[0]>=0:r[0]<=0),"structured signs");
 return I;
}
function compare(rows,B,lo,hi){
 let I=structured(rows,B),z=interval(I,lo,hi),q=interval(inequalities(rows,B),lo,hi);
 assert(JSON.stringify(repr(z))===JSON.stringify(repr(q)),"full envelope mismatch");counts.completeMatches++;
 if(z){for(let c of z){witness(rows,B,c);counts.endpointWitnesses++}}
 else{
  let L=F(lo),U=F(hi),li=[],ui=[],bad=null;
  for(let [s,t,ids] of I){if(s===0){if(t<0)bad=ids;continue}let r=F(t,s);if(s<0&&cmp(r,L)>0){L=r;li=ids}if(s>0&&cmp(r,U)<0){U=r;ui=ids}}
  let ids=[...new Set(bad||[...li,...ui])];assert(ids.length<=4,"certificate size");assert(interval(structured(rows.filter((_,i)=>ids.includes(i)),B),lo,hi)===null,"certificate replay");counts.certificateBounds++;
 }
 return repr(z)
}
function gen(n,kind,mode){
 let x=0,h=0,dh=1+rnd(8),B=2+rnd(20),m=0,s=B,c0=rnd(5)-2,rows=[];
 for(let i=0;i<n;i++){
  let dx=1+rnd(3);
  if(kind===0){x+=dx;h=1}
  else if(kind===1){x+=dx;dh=rnd(dh+1);h+=dh*dx;}
  else{x=(i+1)**3;dx=x-(i**3);h=i+1}
  s=rnd(s+1);m+=s*dx;let mid=m-c0*h+(mode?rnd(17)-8:0);
  rows.push([x,mid-rnd(4),h,mid+rnd(4),h]);
 }
 return {B,rows,lo:-2,hi:2,kind,mode}
}
let small=[],large=[];
for(let kind=0;kind<3;kind++)for(let n=1;n<=4;n++)for(let i=0;i<18;i++){
 let f=gen(n,kind,i%2),{rows,B,lo,hi}=f,z=compare(rows,B,lo,hi),v=repr(vertices(rows,B,lo,hi));
 assert(JSON.stringify(z)===JSON.stringify(v),"independent slope LP mismatch");counts.vertexMatches++;
 if(full)small.push({...f,range:z})
}
for(let kind=0;kind<3;kind++)for(let i=0;i<150;i++){
 let f=gen(5+rnd(3),kind,i%2),{rows,B,lo,hi}=f,z=compare(rows,B,lo,hi),all=true,min=null,limit=kind===0?3:4;
 for(let m=1;m<1<<rows.length;m++){
  let sub=rows.filter((_,j)=>m&(1<<j));if(sub.length>limit)continue;
  let q=interval(structured(sub,B),lo,hi),v=interval(inequalities(sub,B),lo,hi);assert(JSON.stringify(repr(q))===JSON.stringify(repr(v)),"subset full-envelope mismatch");counts.subsetMatches++;
  if(!q){all=false;min=min===null?sub.length:Math.min(min,sub.length)}
 }
 assert(all===(z!==null),"sharp bound subset contradiction");if(full)large.push({...f,range:z,min});
}
const examples=[
 {name:"uniform offset: three needed",B:15,rows:[[1,10,1,10,1],[2,14,1,14,1],[3,20,1,20,1]],lo:0,hi:1},
 {name:"squared-speed offset: four needed",B:30,rows:[[1,30,1,30,1],[8,46,2,46,2],[27,64,3,64,3],[64,100,4,100,4]],lo:0,hi:1}
];
for(let f of examples){
 let {B,rows,lo,hi}=f;assert(compare(rows,B,lo,hi)===null,"sharp impossible");
 assert(vertices(rows,B,lo,hi)===null,"sharp LP impossible");
 f.withdrawals=rows.map((_,i)=>{let sub=rows.filter((_,j)=>j!==i),z=interval(structured(sub,B),lo,hi),v=vertices(sub,B,lo,hi);
 assert(z&&JSON.stringify(repr(z))===JSON.stringify(repr(v)),"sharp proper subset");
 counts.properWithdrawalChecks++;return {removed:i+1,calibration:repr(z),masses:witness(sub,B,z[0])}})
}
console.log(JSON.stringify({counts,examples,...(full?{small,large}:{})},null,full?0:2));

