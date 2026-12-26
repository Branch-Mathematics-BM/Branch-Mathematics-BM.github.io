// Exact capped monotone spherical mass and affine calibration certificates.
// Standalone Node/ECMAScript. --full includes every synthetic contract and witness.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4412026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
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
let counts={contracts:0,linearInequalities:0,vertexSystems:0,activeSets:0,nonsingularVertices:0,feasibleVertices:0,intervalComparisons:0,envelopeWitnesses:0,meshSlopeChecks:0,pointRangeComparisons:0,pairwiseCertificationChecks:0,sharpFamilies:0,sharpWithdrawalChecks:0,sharpLocalInequalities:0};
// Independent LP on one mass variable per observed volume and the shared c.
// Uses slopes, not lower-envelope inequalities.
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
function check(rows,B,lo,hi,point=false){let I=inequalities(rows,B),z=interval(I,lo,hi),v=vertices(rows,B,lo,hi);counts.linearInequalities+=I.length;counts.intervalComparisons++;assert(JSON.stringify(repr(z))===JSON.stringify(repr(v)),"vertex interval mismatch");if(point)counts.pointRangeComparisons++;
 if(z){for(let c of [z[0],z[1],mul(add(z[0],z[1]),F(1,2))]){witness(rows,B,c);counts.envelopeWitnesses++;let x=A(rows[rows.length-1][0]+3,i=>i+1),y=x.map(v=>env(rows,B,c,v));assert(slopes(x,y,B),"mesh slopes");counts.meshSlopeChecks+=x.length}}
 return repr(z);
}
let fixtures=[],pointRows=[];
for(let n=1;n<=4;n++)for(let k=0;k<32;k++){
 let B=1+rnd(8),x=0,m=0,prior=B,rows=[];
 for(let i=0;i<n;i++){let dx=1+rnd(4);x+=dx;prior=rnd(prior+1);m+=prior*dx;let a=rnd(5)-2,b=rnd(5)-2,noise=k%2?0:rnd(9)-4;rows.push([x,m+noise-rnd(3),a,m+noise+rnd(3),b])}
 let z=check(rows,B,-2,2);counts.contracts++;if(full)fixtures.push({B,rows,range:z});
 // Fixed c=0, ask for an additional target point (a new exact reading whose value is z).
 if(n<=3&&k<24){let fixed=rows.map(r=>[r[0],r[1],0,r[3],0]),xx=1+rnd(x+2);while(fixed.some(r=>r[0]===xx))xx++;let R=[...fixed,[xx,0,1,0,1]].sort((a,b)=>a[0]-b[0]),p=check(R,B,0,B*xx,true);if(p){assert(str(env(fixed,B,F(0),xx))===p[0],"lower envelope target")}
 if(full)pointRows.push({B,rows:fixed,x:xx,range:p});
 }
}
// Exact fixed calibration upper/lower certificate: compare all <=3 subsets with full
// feasibility on six random rows; affine coefficients zero.
for(let k=0;k<300;k++){let B=3+rnd(8),rows=A(6,i=>{let l=rnd(36);return[i+1,l,0,l+rnd(9),0]});let feasible=interval(inequalities(rows,B),0,0)!==null,all=true;
 for(let m=1;m<(1<<6);m++){let sub=rows.filter((_,i)=>m&(1<<i));if(sub.length>3)continue;let ok=interval(inequalities(sub,B),0,0)!==null;counts.pairwiseCertificationChecks++;all=all&&ok}
 assert(all===feasible,"three reading certificate");
}
// Sharp k-dimensional family. First k middle offsets c_j-1, final middle
// offset k-1-sum(c_j). Baseline slope falls by ten per group, by five at transitions.
const sharp=[];
for(let k=0;k<=8;k++){
 let groups=k+1,B=10*groups+5,rows=[],base=0;
 for(let j=0;j<groups;j++){let S=10*(groups-j);base+=S+5;let mid=base+S,last=base+2*S;rows.push({x:3*j+1,v:base,g:-1},{x:3*j+2,v:mid,g:j},{x:3*j+3,v:last,g:-1});base=last}
 const val=(r,c)=>r.v+(r.g<0?0:r.g<k?c[r.g]-1:k-1-c.reduce((a,b)=>a+b,0));
 // Necessary inequalities on each full triple; their left sides sum to -1.
 for(let j=0;j<=k;j++){let c=A(k,()=>rnd(2));let diff=2*val(rows[3*j+1],c)-val(rows[3*j],c)-val(rows[3*j+2],c);let want=2*(j<k?c[j]-1:k-1-c.reduce((a,b)=>a+b,0));assert(diff===want,"sharp local");counts.sharpLocalInequalities++}
 let allC=A(k,()=>1),sum=A(k+1,j=>j<k?allC[j]-1:k-1-allC.reduce((a,b)=>a+b,0)).reduce((a,b)=>a+b,0);assert(sum===-1,"sum contradiction");
 let deletion=[];for(let i=0;i<rows.length;i++){let j=Math.floor(i/3),c=A(k,h=>h===j?0:1),R=rows.filter((_,h)=>h!==i),ys=R.map(r=>F(val(r,c)));assert(slopes(R.map(r=>r.x),ys,B),"sharp withdrawal");deletion.push({removed:i+1,c,masses:ys.map(str)});counts.sharpWithdrawalChecks++}
 if(k===1){let scalar=rows.map(r=>{let a=r.g===0?1:r.g===1?-1:0,b=val(r,[0]);return[r.x,b,a,b,a]});assert(interval(inequalities(scalar,B),0,1)===null,"sharp scalar");for(let i=0;i<scalar.length;i++)assert(interval(inequalities(scalar.filter((_,h)=>h!==i),B),0,1)!==null,"sharp scalar withdrawal")}
 sharp.push({k,B,count:rows.length,baseline:rows.map(r=>r.v),deletion:full||k<=1?deletion:undefined});counts.sharpFamilies++;
}
console.log(JSON.stringify({counts,sharp,...(full?{fixtures,pointRows}: {})},null,2));
