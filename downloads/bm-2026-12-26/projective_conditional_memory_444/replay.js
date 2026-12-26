// Exact projective conditional execution receipt.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4442026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("denominator");let g=gcd(a,b);return[a/g,b/g]}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,F(-b[0],b[1])),str=a=>a[1]===1n?String(a[0]):a.join("/"),max=(a,b)=>cmp(a,b)>=0?a:b;
function assert(x,s){if(!x)throw Error(s)}
const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),min=(a,b)=>cmp(a,b)<=0?a:b,abs=a=>a[0]<0n?F(-a[0],a[1]):a;
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n);
const row=(v,M)=>A(M[0].length,j=>v.reduce((s,x,i)=>s+x*M[i][j],0n));
const prod=(M,N)=>M.map(v=>row(v,N));
const cv=M=>M.map(x=>x.map(BigInt)),show=M=>M.map(x=>x.map(String));
const one=F(1),zero=F(0);
function spread(u,v){
 let rr=u.map((x,i)=>F(x,v[i])),l=rr.reduce(min),h=rr.reduce(max);
 return {R:div(h,l),lo:rr.findIndex(x=>cmp(x,l)===0),hi:rr.findIndex(x=>cmp(x,h)===0)}
}
function diam(M){
 let best=one,w=[0,0,0,0];
 for(let i=0;i<M.length;i++)for(let j=0;j<i;j++){
  let {R,lo,hi}=spread(M[i],M[j]);if(cmp(R,best)>0){best=R;w=[i,j,hi,lo]}
 }
 return {K:best,w}
}
// Exact no-radical test of tau(T)<=tau(R)*tau(K), tau(r)=(sqrt(r)-1)/(sqrt(r)+1).
function contraction(T,R,K){
 let lhs=sub(add(mul(R,K),one),mul(T,add(R,K))),rhs=mul(F(4),mul(sq(sub(T,one)),mul(R,K)));
 return cmp(lhs,zero)>=0&&cmp(sq(lhs),rhs)>=0;
}
function gapOK(d,K){if(cmp(d,one)>=0)return false;return cmp(sq(add(one,d)),mul(K,sq(sub(one,d))))<=0}
function answer(u,f,g){return F(dot(u,f),dot(u,g))}
function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const SCALE=10n**18n;
function rootFloor(z){return isqrt(z[0]*SCALE*SCALE/z[1])}
function approximateTau(z){let r=rootFloor(z);return F(r-SCALE,r+SCALE)}
let counts={words:0,productFactors:0,incomingPairs:0,terminalPairs:0,posteriorIntervals:0,midpointChecks:0,extremalWitnesses:0,strictComposition:0,sharpSchedules:0,sharpSteps:0,undefinedExamples:0};
let fixtures=[],sharp=[];
for(let n=2;n<=5;n++)for(let j=0;j<80;j++){
 let len=1+rnd(6),M=A(len,()=>cv(A(n,()=>A(n,()=>1+rnd(9))))),P=M[0],prev=diam(P).K,steps=[str(prev)];
 let U=A(n,()=>BigInt(1+rnd(12))),V=A(n,()=>BigInt(1+rnd(12)));
 for(let A0 of M){
  let K=diam(A0).K,R=spread(U,V).R;U=row(U,A0);V=row(V,A0);let T=spread(U,V).R;
  assert(contraction(T,R,K),"incoming contraction");counts.incomingPairs++;
 }
 for(let i=1;i<len;i++){
  let K=diam(M[i]).K;P=prod(P,M[i]);let T=diam(P).K;assert(contraction(T,prev,K),"matrix composition");counts.productFactors++;
  let L=sub(add(mul(prev,K),one),mul(T,add(prev,K))),W=mul(F(4),mul(sq(sub(T,one)),mul(prev,K)));
  if(cmp(sq(L),W)>0)counts.strictComposition++;
  prev=T;steps.push(str(T))
 }
 let {K,w}=diam(P),[i,j0,high,low]=w;
 let r=rootFloor(K),g=A(n,k=>k===high?P[j0][low]*SCALE:k===low?P[j0][high]*r:0n);
 if(high!==low){let f=A(n,k=>k===high?g[k]:0n),d=abs(sub(answer(P[i],f,g),answer(P[j0],f,g)));
  assert(gapOK(d,K),"extreme gap");let tau=approximateTau(K);assert(cmp(abs(sub(tau,d)),F(1,10n**15n))<=0,"extreme approx");counts.extremalWitnesses++}
 let receipts=[];
 for(let a=0;a<12;a++){
  let g=A(n,()=>BigInt(rnd(7)));if(g.every(x=>!x))g[0]=1n;let f=g.map(x=>BigInt(rnd(Number(x)+1))),vals=P.map(v=>answer(v,f,g)),l=vals.reduce(min),h=vals.reduce(max),mid=mul(add(l,h),F(1,2)),gap=sub(h,l);
  assert(gapOK(gap,K),"answer interval bound");counts.posteriorIntervals++;
  for(let i=0;i<n;i++)for(let k=0;k<i;k++){
   let d=abs(sub(vals[i],vals[k]));assert(gapOK(d,spread(P[i],P[k]).R),"terminal per-pair bound");counts.terminalPairs++}
  for(let z=0;z<4;z++){let u=A(n,()=>BigInt(rnd(8)));if(u.every(x=>!x))u[0]=1n;let q=answer(row(u,P),f,g);assert(cmp(q,l)>=0&&cmp(q,h)<=0&&cmp(abs(sub(q,mid)),mul(gap,F(1,2)))<=0,"midpoint");counts.midpointChecks++}
  if(full)receipts.push({f:f.map(String),g:g.map(String),range:[str(l),str(h)]});
 }
 counts.words++;if(full)fixtures.push({matrices:M.map(show),steps,product:show(P),K:str(K),extrema:w,receipts})
}
for(let i=0;i<256;i++){
 let ss=A(1+rnd(12),()=>BigInt(1+rnd(20))),P=cv([[1,0],[0,1]]),t=one,rows=[];
 for(let s of ss){let Q=[[s,1n],[1n,s]];P=prod(P,Q);t=mul(t,F(s-1n,s+1n));let d=abs(sub(answer(P[0],[1n,0n],[1n,1n]),answer(P[1],[1n,0n],[1n,1n])));
  assert(cmp(t,d)===0,"sharp schedule gap");let K=diam(P).K;
  assert(cmp(sq(add(one,d)),mul(K,sq(sub(one,d))))===0,"sharp diameter");counts.sharpSteps++;rows.push({s:String(s),gap:str(d),K:str(K)})
 }
 counts.sharpSchedules++;if(full||i<3)sharp.push(rows)
}
let A0=cv([[4,2,3],[2,4,3],[3,3,3]]),B0=cv([[4,4,1],[4,4,1],[1,1,7]]),P0=prod(A0,B0);
assert(cmp(diam(A0).K,one)>0&&cmp(diam(B0).K,one)>0&&cmp(diam(P0).K,one)===0,"exact cancellation");
let rare=cv([[3,1],[1,3]]),f=[1n,0n],g=[1n,1n],d=abs(sub(answer(rare[0],f,g),answer(rare[1],f,g)));assert(str(d)==="1/2","rare scaling");
let identity=cv([[1,0],[0,1]]);assert(dot(identity[0],[0n,1n])===0n&&dot(identity[1],[0n,1n])>0n,"undefined support test");counts.undefinedExamples++;
let supportChecks=0,nonnegativeSteps=0,vanishedPairs=0,undefinedParity=0,blockChecks=0,nonnegative=[];
for(let n=2;n<=5;n++)for(let j=0;j<65;j++){
 let P=cv(A(n,()=>A(n,()=>1+rnd(7)))),U=P[0],V=P[n-1],R=spread(U,V).R,steps=[];
 for(let t=0;t<7;t++){
  let M=cv(A(n,()=>A(n,()=>rnd(4)?0:1+rnd(3))));U=row(U,M);V=row(V,M);
  assert(U.every((x,i)=>(x===0n)===(V[i]===0n)),"common support");supportChecks+=n;
  let g=A(n,()=>BigInt(rnd(3))),a=dot(U,g),b=dot(V,g);assert((a===0n)===(b===0n),"definedness parity");undefinedParity++;
  if(U.every(x=>!x)){vanishedPairs++;if(full)steps.push({M:show(M),vanished:true});break}
  let next=spread(U.filter(x=>x>0n),V.filter(x=>x>0n)).R;assert(cmp(next,R)<=0,"nonnegative nonexpansion");
  nonnegativeSteps++;if(full)steps.push({M:show(M),R:str(next),g:g.map(String),defined:a!==0n});R=next
 }
 if(full)nonnegative.push({P:show(P),steps})
}
let C0=cv([[1,1,0],[0,1,1],[1,0,1]]),Q0=prod(C0,C0),D0=diam(Q0).K;
assert(str(D0)==="4","positive block diameter");
let Z=Q0,T0=D0;
for(let t=2;t<=12;t++){Z=prod(Z,Q0);let T=diam(Z).K;assert(contraction(T,T0,D0),"positive block contraction");T0=T;blockChecks++}
counts.supportChecks=supportChecks;counts.nonnegativeSteps=nonnegativeSteps;counts.vanishedPairs=vanishedPairs;counts.undefinedParity=undefinedParity;counts.blockChecks=blockChecks;
console.log(JSON.stringify({counts,positiveBlock:{matrix:show(C0),square:show(Q0),K:str(D0)},cancellation:{A:show(A0),B:show(B0),product:show(P0),K:[str(diam(A0).K),str(diam(B0).K),str(diam(P0).K)]},rareEvidence:{gap:str(d),commonScale:"1/1000000000",note:"scaling both terminal vectors does not change the answer"},sharp,...(full?{fixtures,nonnegative}:{})},null,full?0:2));

