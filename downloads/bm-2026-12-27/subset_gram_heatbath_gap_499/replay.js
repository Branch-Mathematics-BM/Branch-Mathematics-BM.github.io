// Run 496: exact vacuum pair Gibbs spectral certificate and global bounds.
const full=process.argv.includes('--full'),rows=[],out={exact_count_calls:0,couplings:0,character_intervals:0,strict_max_n1:0,uniform_zero:0,tail_checks:0,quadrature_checks:0,position_nodes:0,positive_pair_bound:0,positive_global_pair_bound:0,positive_global_density_bound:0,global_upper_checks:0,global_pair_beats_density:0,curvature_failed_pair_positive:0,finite_cycle_checks:0,finite_cycle_nodes:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const one=q(1),zero=q(0),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]),d=n=>q(4*n*(n+2)),D=1000000000000n;
function tail(N,L,E,t){let M=N+L,dm=sub(d(M),E),lo=div(one,dm),hi=div(one,sub(dm,t)),tt=sq(t);for(let n=M-1;n>=N;n--){let dn=sub(d(n),E),a=sub(dn,mul(tt,lo)),b=sub(dn,mul(tt,hi));ck(b[0]>0n,'positive tail denominator');lo=div(one,a);hi=div(one,b)}ck(cmp(lo,hi)<=0n,'tail order');return [lo,hi]}
function sturm(N,E,t,c=zero){out.exact_count_calls++;if(!t[0]){let k=0;for(let j=0;j<N;j++)if(sub(sub(d(j),E),j===N-1?c:zero)[0]<0n)k++;return k}let B=E[1]*t[1]/gcd(E[1],t[1]),off=t[0]*(B/t[1]),ee=E[0]*(B/E[1]),p0=0n,p1=1n,last=1,changes=0;for(let n=0;n<N;n++){let a=BigInt(4*n*(n+2))*B-ee,p;if(n===N-1)p=(a*c[1]-B*c[0])*p1-off*off*c[1]*p0;else p=a*p1-off*off*p0;if(p!==0n){let s=p>0n?1:-1;if(s!==last)changes++;last=s}p0=p1;p1=p}return changes}

function Nfor(b){let N=2;while(cmp(sub(d(N),b),q(33))<=0n)N++;return N}
function countAt(b,E){let N=Nfor(b),t=div(b,q(2)),tt=sq(t),[lo,hi]=tail(N,16,E,t);return [sturm(N,E,t,mul(tt,lo)),sturm(N,E,t,mul(tt,hi))]}
function bis(lo,hi,p){while(hi-lo>1n){let m=(lo+hi)>>1n;if(p(q(m,D)))lo=m;else hi=m}return[lo,hi]}
function bracket(b){let low=-(b[0]*D/b[1]+D*2n),high=1n;let a=bis(low,high,E=>countAt(b,E)[1]===0),z=bis(low,high,E=>countAt(b,E)[0]===0);return[q(a[0],D),q(z[1],D)]}
const enc=a=>a.map(F),Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[neg(a[1]),neg(a[0])],Imulpos=(a,b)=>[mul(a[0],b[0]),mul(a[1],b[1])];
function idiv(a,b){ck(b[0][0]>0n,'positive divisor');let v=[div(a[0],b[0]),div(a[0],b[1]),div(a[1],b[0]),div(a[1],b[1])];v.sort((x,y)=>cmp(x,y)<0n?-1:cmp(x,y)>0n?1:0);return[v[0],v[3]]}
function coeffs(b,E,M){let t=div(b,q(2)),tt=sq(t),J=M+12,arr=[];
 let a=div(one,sub(d(J),E[0])),z=div(one,sub(sub(d(J),E[1]),t));
 for(let n=J-1;n>=1;n--){let low=sub(sub(d(n),E[0]),mul(tt,a)),high=sub(sub(d(n),E[1]),mul(tt,z));if(high[0]<=0n)return null;a=div(one,low);z=div(one,high);if(n<=M)arr[n]=[mul(t,a),mul(t,z)]}
 let c=[[one,one]];for(let n=1;n<=M;n++)c[n]=Imulpos(c[n-1],arr[n]);let r=div(t,sub(sub(d(M+1),E[1]),t));if(cmp(mul(q(2),r),one)>=0n)return null;return{c,r}}

const P=10n**24n;
function floor(a){let v=a[0]*P/a[1];if(a[0]<0n&&a[0]*P%a[1])v--;return q(v,P)}
function ceil(a){return neg(floor(neg(a)))}
const round=a=>[floor(a[0]),ceil(a[1])],R=a=>round(a),mn=(a,b)=>cmp(a,b)<=0n?a:b,mx=(a,b)=>cmp(a,b)>=0n?a:b;
function intervalCoeffs(b,E,M){let t=div(b,q(2)),tt=sq(t),J=M+16,arr=[],a=div(one,sub(d(J),E[0])),z=div(one,sub(sub(d(J),E[1]),t));for(let n=J-1;n>=1;n--){let lo=sub(sub(d(n),E[0]),mul(tt,a)),hi=sub(sub(d(n),E[1]),mul(tt,z));ck(hi[0]>0n,'tail positivity');[a,z]=R([div(one,lo),div(one,hi)]);if(n<=M)arr[n]=R([mul(t,a),mul(t,z)])}
let c=[[one,one]];for(let n=1;n<=M;n++)c[n]=R(Imulpos(c[n-1],arr[n]));let r=div(t,sub(sub(d(M+1),E[1]),t));ck(cmp(r,one)<0n,'geometric tail');return{c,r}}
function finitePosition(b,E,M,N){let h=Math.PI/(N+1),off=-4/h**2,shift=(num(E[0])+num(E[1]))/2-.03,diag=Array.from({length:N},(_,i)=>-2*off-4-b*Math.cos((i+1)*h)-shift),u=Array.from({length:N},(_,i)=>Math.sin((i+1)*h)),D=diag.slice(),l=[];
for(let i=1;i<N;i++){l[i]=off/D[i-1];D[i]-=off*l[i];ck(D[i]>0,'numeric positive shifted') }
for(let k=0;k<6;k++){for(let i=1;i<N;i++)u[i]-=l[i]*u[i-1];u[N-1]/=D[N-1];for(let i=N-2;i>=0;i--)u[i]=(u[i]-off*u[i+1])/D[i];let s=Math.sqrt(u.reduce((a,v)=>a+v*v,0));u=u.map(v=>v/s)}
let s=Array(M+1).fill(0);for(let i=0;i<N;i++){let x=(i+1)*h;for(let j=0;j<=M;j++)s[j]+=u[i]*u[i]*Math.sin((j+1)*x)/Math.sin(x)/(j+1)}
out.position_nodes+=N;return s}

const tally={vacuum:0,rhoThreshold:0,gram14:0,gramPD:0,pairImproved:0,globalImproved:0,positiveSubset:0,weakQuadratic:0,abelian:0,orbits:0,orbitPSD:0,fullTraceChecks:0,directSteps:0,partitionChecks:0};
function vacuum(b){let E=bracket(b),M=22,{c,r}=intervalCoeffs(b,E,M),S=c.reduce((s,v)=>Iadd(s,v),[zero,zero]),Z=c.reduce((s,v)=>Iadd(s,Imulpos(v,v)),[zero,zero]),T=div(mul(c[M][1],r),sub(one,r)),T2=div(mul(sq(c[M][1]),sq(r)),sub(one,sq(r)));Z[1]=add(Z[1],T2);let miss=mul(T,add(mul(q(2),S[1]),T)),A=[zero,zero];for(let j=0;j<M;j++)A=Iadd(A,Imulpos([q(2),q(2)],Imulpos(c[j],c[j+1])));
let rho=R([div(A[0],mul(q(2),Z[1])),div(add(A[1],miss),mul(q(2),Z[0]))]);let Vp=[zero,zero],Vm=[zero,zero];for(let j=0;j<=M;j++){let a=Imulpos(c[j],[q(j+1),q(j+1)]);Vp=Iadd(Vp,a);Vm=Iadd(Vm,j%2?Ineg(a):a)}
let Vtail=mul(c[M][1],add(div(mul(q(M+1),r),sub(one,r)),div(r,sq(sub(one,r)))));Vp[1]=add(Vp[1],Vtail);Vm=Iadd(Vm,[neg(Vtail),Vtail]);ck(Vm[0][0]>0n,'positive antipode');let density=floor(sq(div(Vm[0],Vp[1])));tally.vacuum++;return{E,rho,density,c,r,T,T2,miss,Vp,Vm,Vtail}}
function pd3(x,r){let a=sub(x,q(3)),b=sub(x,add(q(2),mul(q(2),r))),c=sub(x,add(one,mul(q(3),r))),r2=sq(r);
return a[0]>0n&&b[0]>0n&&sub(sub(mul(mul(a,b),c),mul(q(3),mul(r2,b))),mul(q(12),mul(r2,a)))[0]>0n}
const pop=i=>i.toString(2).split('1').length-1, sizes=Array.from({length:14},(_,i)=>4-pop(i+1));
function pdExact(A){let B=A.map(a=>a.slice());for(let k=0;k<B.length;k++){if(B[k][k][0]<=0n)return false;let v=B[k][k];for(let i=k+1;i<B.length;i++)for(let j=i;j<B.length;j++){B[i][j]=sub(B[i][j],div(mul(B[k][i],B[k][j]),v));B[j][i]=B[i][j]}}return true}
function pd14(x,r){tally.gram14++;let A=sizes.map((a,i)=>sizes.map((b,j)=>i===j?mul(q(a),sub(x,q(a))):((i+1)|(j+1))===15?neg(mul(q(a*b),r)):zero));return pdExact(A)}
function gramBracket(r){if(!r[0])return[q(3),q(3)];let lo=3n*D,hi=8n*D;ck(pd3(q(hi,D),r),'upper bracket');while(hi-lo>1n){let m=(lo+hi)/2n;if(pd3(q(m,D),r))hi=m;else lo=m}return[q(lo,D),q(hi,D)]}
function th(r){return add(sub(sq(r),mul(q(3),r)),one)}
let betaSet=[q(0),q(1,1000),q(3,16),q(1),q(2),q(5,2),q(14,5),q(3),q(4),q(6),q(8),q(9),q(10),q(11),q(23,2),q(12),q(20),q(30),q(50),q(100)],head=[];
for(const b of betaSet){const v=vacuum(b),{rho,density}=v;let lo=gramBracket(rho[0]),hi=gramBracket(rho[1]);if(b[0]){ck(!pd14(lo[0],rho[0])&&pd14(lo[1],rho[0]),'14 low rho bracket');ck(!pd14(hi[0],rho[1])&&pd14(hi[1],rho[1]),'14 high rho bracket')}
let subset=sub(q(4),hi[1]),pair=sub(one,mul(q(3),rho[1])),old=mx(pair,density),best=mx(old,subset);
const actualUpper=2-Math.sqrt(1+3*num(rho[0])**2);ck(num(best)<=actualUpper+1e-12,'upper consistency');
if(cmp(subset,pair)>0n)tally.pairImproved++;if(cmp(best,old)>0n)tally.globalImproved++;if(subset[0]>0n)tally.positiveSubset++;
if(rho[1][0]){ck(pd3(q(4),rho[1])===(th(rho[1])[0]>0n),'threshold polynomial');tally.gramPD++}
let rec={beta:F(b),rho:enc(rho),energy:enc(v.E),density:F(density),oldLower:F(old),subsetLower:F(subset),newLower:F(best),topBracket:[F(lo[0]),F(hi[1])],upper:actualUpper,c:v.c.map(enc),tail: F(v.r),T:F(v.T),T2:F(v.T2),miss:F(v.miss),Vp:enc(v.Vp),Vm:enc(v.Vm),endpointTail:F(v.Vtail)};
rows.push(rec);head.push({beta:num(b),rho:rho.map(num),subset:num(subset),old:num(old),best:num(best),upper:actualUpper});
}
let blo=1000000000n,bhi=1200000000n,bd=100000000n;let threshold=[];
while(bhi-blo>1n){let m=(blo+bhi)/2n,b=q(m,bd),v=vacuum(b),rr=v.rho,ss=th(rr[1])[0]>0n?1:th(rr[0])[0]<0n?-1:0;ck(ss!==0,'threshold resolution');if(ss>0)blo=m;else bhi=m;
threshold.push({beta:F(b),rho:enc(rr),sign:ss,E:enc(v.E),c:v.c.map(enc),r:F(v.r),T:F(v.T),T2:F(v.T2),miss:F(v.miss)});tally.rhoThreshold++}
rows.push({threshold,bracket:[F(q(blo,bd)),F(q(bhi,bd))]});
// Universal scalar checks and small-rho behavior, independent 14x14 matrix.
for(let i=1;i<=90;i++){let r=q(i,100),[l,u]=gramBracket(r);ck(!pd14(l,r)&&pd14(u,r),'scalar exact matrix comparison');let x=add(q(3),mul(q(3),r));if(th(r)[0]>0n){ck(pd3(x,r),'positive range improvement');tally.gramPD++}}
for(let i of [1,2,3,4]){let r=q(1,10n**BigInt(i)),[l,u]=gramBracket(r);let c=[div(sub(l,q(3)),sq(r)),div(sub(u,q(3)),sq(r))];ck(num(c[0])>=1.499&&num(c[1])<2,'weak quadratic');tally.weakQuadratic++;rows.push({type:'small-rho',r:F(r),coefficient:enc(c)})}
// Independent partition comparison against exact radical upper bracket.
for(let i=1;i<=99;i++){let r=q(i,100),lo=3n*D,hi=4n*D+1n;while(hi-lo>1n){let m=(lo+hi)/2n; if(cmp(sq(sub(q(m,D),q(2))),add(one,mul(q(3),sq(r))))>=0n)hi=m;else lo=m}
let x=q(hi+1n,D);for(let part of [[3,1],[2,2],[2,1,1],[1,1,1,1]]){let A=part.map((a,i)=>part.map((b,j)=>i===j?mul(q(a),sub(x,q(a))):neg(mul(q(a*b),r))));ck(pdExact(A),'partition majorization check');tally.partitionChecks++}}
// Finite cyclic comparison. Prescribed symmetric Fourier b, real nonnegative density by construction.
const mod=(x,n)=>(x%n+n)%n;
function jacobi(A){A=A.map(r=>r.slice());let n=A.length;if(n===1)return [A[0][0]];for(let it=0;it<100*n*n;it++){let p=0,k=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>m){m=Math.abs(A[i][j]);p=i;k=j}if(m<1e-13)break;let t=.5*Math.atan2(2*A[p][k],A[k][k]-A[p][p]),c=Math.cos(t),s=Math.sin(t),a=A[p][p],d=A[k][k],b=A[p][k];for(let j=0;j<n;j++)if(j!==p&&j!==k){let u=A[p][j],v=A[k][j];A[p][j]=A[j][p]=c*u-s*v;A[k][j]=A[j][k]=s*u+c*v}A[p][p]=c*c*a-2*c*s*b+s*s*d;A[k][k]=s*s*a+2*c*s*b+c*c*d;A[p][k]=A[k][p]=0}return A.map((r,i)=>r[i]).sort((a,b)=>a-b)}
for(let N of [2,3,4,5,6,7,8])for(let model of [0,1,2,3,4]){
let b=Array.from({length:N},(_,j)=>j===0?one:model===0?zero:model===1?q(1,10):model===2?q(4,5):model===3?(j===1||j===N-1?q(2,5):zero):q((Math.min(j,N-j)%2?1:-1)*(1+Math.min(j,N-j)),10*N));
let bn=b.map(num),rho=b.slice(1).reduce((a,v)=>mx(a,q(abs(v[0]),v[1])),zero),r=num(rho),w=Array.from({length:N},(_,x)=>bn.reduce((s,v,k)=>s+v*Math.cos(2*Math.PI*x*k/N),0));ck(Math.min(...w)>0,'positive cyclic density');
// Direct scalar PSD against all orbit weighted absolute comparisons at rigorous x just above exact top.
let target=2+Math.sqrt(1+3*r*r),x=q(BigInt(Math.ceil((target+1e-10)*1e12)),D),tr=[0,0,0],largest=0,blocks=[];
ck(cmp(sq(sub(x,q(2))),add(one,mul(q(3),sq(rho))))>0n,'rigorous orbit bound x');
for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let k=0;k<N;k++){
let z=[0,i,j,k];if(i===0&&j===0&&k===0){tr[0]+=4;tr[1]+=16;tr[2]+=64;continue}
let vals=[...new Set(z)],d0=vals.map(v=>z.filter(a=>a===v).length),G=vals.map((v,i)=>vals.map((u,j)=>Math.sqrt(d0[i]*d0[j])*bn[mod(v-u,N)]));
let A=vals.map((v,i)=>vals.map((u,j)=>i===j?mul(q(d0[i]),sub(x,q(d0[i]))):neg(mul(q(d0[i]*d0[j]),b[mod(v-u,N)]))));
ck(pdExact(A),'orbit exact PSD');tally.orbitPSD++;let ev=jacobi(G);largest=Math.max(largest,ev[ev.length-1]);for(let s=0;s<3;s++)tr[s]+=ev.reduce((a,v)=>a+v**(s+1),0);tally.orbits++;
blocks.push({z,d:d0,ev})
}ck(Math.abs(largest-target)<1e-10,'exact abelian gap');
// Independent direct coordinate operator trace of Psum and its square, plus L2 power iteration.
let direct=null;if(N<=5){let V=N**4,xs=Array.from({length:V},(_,p)=>Array.from({length:4},(_,j)=>Math.floor(p/N**j)%N)),ws=xs.map(x=>w[mod(x.reduce((a,v)=>a+v,0),N)]),stride=[1,N,N*N,N**3],trace=0,trace2=0;
let adj=xs.map((x,p)=>{let map=new Map();for(let j=0;j<4;j++)for(let a=0;a<N;a++){let k=p+(a-x[j])*stride[j];map.set(k,(map.get(k)||0)+ws[k]/N)}return map});
for(let p=0;p<V;p++){trace+=adj[p].get(p);for(let [k,v] of adj[p])trace2+=v*(adj[k].get(p)||0)}
ck(Math.abs(trace-tr[0])<1e-8&&Math.abs(trace2-tr[1])<1e-8,'direct traces');tally.fullTraceChecks+=2;
let u=xs.map((x,p)=>Math.sin(13.123*(p+1))+Math.cos(1.17*(p+1)));const inner=(a,b)=>a.reduce((s,v,i)=>s+v*b[i]*ws[i],0)/V;
let mean=inner(u,Array(V).fill(1));u=u.map(v=>v-mean);let norm=Math.sqrt(inner(u,u));u=u.map(v=>v/norm);let eig=0;
for(let t=0;t<400;t++){let v=adj.map(m=>{let a=0;for(const [k,c] of m)a+=c*u[k];return a});let m=inner(v,Array(V).fill(1));v=v.map(a=>a-m);eig=inner(u,v);norm=Math.sqrt(inner(v,v));if(norm<1e-14)break;u=v.map(a=>a/norm);tally.directSteps++}
ck(eig<=target+1e-9,'direct Rayleigh upper');let k=bn.findIndex((z,j)=>j>0&&Math.abs(Math.abs(z)-r)<1e-12);let bmax=bn[k], top=target;let vv=xs.map(x=>Math.cos(2*Math.PI*k*x[0]/N)),hh=xs.map(x=>Math.cos(2*Math.PI*k*mod(x.slice(1).reduce((a,v)=>a+v,0),N)/N));let u0=bmax===0?vv:vv.map((v,i)=>v+(top-3)/(3*bmax)*hh[i]);let Lu=adj.map(m=>{let a=0;for(const [k,c] of m)a+=c*u0[k];return a});let err=Math.max(...Lu.map((x,i)=>Math.abs(x-top*u0[i])));ck(err<1e-11,'direct eigenfunction residual '+N+' '+model+' '+err);direct={trace,trace2,eig,V,err,powerDeficit:top-eig}
}
tally.abelian++;rows.push({N,model,b:b.map(F),w,rho:F(rho),target,largest,trace:tr,direct,blocks});
}
const payload=JSON.stringify(rows);const compact={result:'pass',counts:tally,exactInertiaCalls:out.exact_count_calls,threshold:[F(q(blo,bd)),F(q(bhi,bd))],headline:head,fullRecords:rows.length,fullBytes:payload.length};console.log(JSON.stringify(compact));if(full)console.log(payload);
