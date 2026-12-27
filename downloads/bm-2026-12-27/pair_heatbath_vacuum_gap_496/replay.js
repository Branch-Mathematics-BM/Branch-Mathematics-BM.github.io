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
let betas=[q(0),q(1,1000),q(3,16),q(1),q(2),q(5,2),q(14,5),q(3),q(4),q(6),q(8),q(9),q(10),q(12),q(20),q(30),q(50),q(100)];
let headline=[];
for(let b of betas){let E=bracket(b),M=22,{c,r}=intervalCoeffs(b,E,M),S=c.reduce((s,v)=>Iadd(s,v),[zero,zero]),Z=c.reduce((s,v)=>Iadd(s,Imulpos(v,v)),[zero,zero]),T=div(mul(c[M][1],r),sub(one,r)),T2=div(mul(sq(c[M][1]),sq(r)),sub(one,sq(r)));Z[1]=add(Z[1],T2);let miss=mul(T,add(mul(q(2),S[1]),T)),A=Array.from({length:2*M+1},()=>[zero,zero]);for(let j=0;j<=M;j++)for(let k=0;k<=M;k++){let v=Imulpos(c[j],c[k]);for(let n=Math.abs(j-k);n<=j+k;n+=2)A[n]=Iadd(A[n],v)}
let B=A.map((a,n)=>R([div(a[0],mul(q(n+1),Z[1])),div(add(a[1],miss),mul(q(n+1),Z[0]))]));ck(cmp(B[0][0],one)<=0n&&cmp(one,B[0][1])<=0n,'normalization');
let tail=ceil(div(miss,mul(q(2*M+2),Z[0]))),other=B.slice(2).reduce((a,v)=>mx(a,v[1]),tail),rho=[B.slice(1).reduce((a,v)=>mx(a,v[0]),zero),mx(other,B[1][1])];out.character_intervals+=B.length;out.tail_checks++;if(!b[0]){ck(rho[1][0]===0n,'uniform');out.uniform_zero++}else if(cmp(B[1][0],other)>0n)out.strict_max_n1++;
let Vp=[zero,zero],Vm=[zero,zero];for(let j=0;j<=M;j++){let a=Imulpos(c[j],[q(j+1),q(j+1)]);Vp=Iadd(Vp,a);Vm=Iadd(Vm,j%2?Ineg(a):a)}
let Vtail=mul(c[M][1],add(div(mul(q(M+1),r),sub(one,r)),div(r,sq(sub(one,r)))));Vp[1]=add(Vp[1],Vtail);Vm=Iadd(Vm,[neg(Vtail),Vtail]);ck(Vm[0][0]>0n,'positive antipode certificate');let density=floor(sq(div(Vm[0],Vp[1]))),m=ceil(sq(div(Vm[1],Vp[0]))),pair=[sub(one,rho[1]),sub(one,rho[0])],globalPair=sub(one,mul(q(3),rho[1])),globalLow=mx(density,globalPair);
let globalUpper=2-Math.sqrt(1+3*num(rho[0])**2);ck(pair[0][0]>0n,'pair gap');ck(density[0]>0n,'density gap');ck(num(globalLow)<=globalUpper+1e-12,'global lower <= upper');out.positive_pair_bound++;out.positive_global_density_bound++;out.global_upper_checks++;if(globalPair[0]>0n)out.positive_global_pair_bound++;if(cmp(globalPair,density)>0n)out.global_pair_beats_density++;if(cmp(sub(b,E[1]),q(3))>0n&&globalPair[0]>0n)out.curvature_failed_pair_positive++;
let pos=finitePosition(num(b),E,12,2048);for(let n=0;n<pos.length;n++){ck(pos[n]>=num(B[n][0])-2e-5&&pos[n]<=num(B[n][1])+2e-5,'independent position coefficient');out.quadrature_checks++}
let rec={beta:F(b),E:enc(E),rho:enc(rho),max_n1_certified:cmp(B[1][0],other)>0n,other_upper:F(other),tail:F(tail),pair_gap:enc(pair),density_lower:F(density),density_upper:F(m),global_pair_lower:F(globalPair),global_lower:F(globalLow),global_upper_expression:'2 - sqrt(1+3*rho_lower^2)',global_upper_numeric:globalUpper,coefficient_intervals:B.map(enc),position:pos,ground_coefficients:c.map(enc),r:F(r),T:F(T),T2:F(T2),endpoint_tail:F(Vtail),Vp:enc(R(Vp)),Vm:enc(R(Vm))};out.couplings++;headline.push({beta:num(b),rho:rho.map(num),pair:pair.map(num),global_lower:num(globalLow),global_upper:globalUpper});if(full)rows.push(rec)
}
// Independent finite cyclic-group conditional-update identity, not a replacement for SU(2).
for(let N of [3,4,5,7,9])for(let eta of [0,.2,.7,.95])for(let k=1;k<N;k++){
let w=Array.from({length:N},(_,x)=>1+eta*Math.cos(2*Math.PI*x/N)),b=w.reduce((s,v,x)=>s+v*Math.cos(2*Math.PI*k*x/N)/N,0),F=x=>Math.cos(2*Math.PI*k*x/N),g=x=>-x.slice(1).reduce((s,v)=>s+v,0),max=0;for(let p=0;p<N**4;p++){let x=Array.from({length:4},(_,j)=>Math.floor(p/N**j)%N),v=F(x[0]),h=F(g(x));for(let i=0;i<4;i++){let ef=0,eh=0;for(let a=0;a<N;a++){let y=x.slice();y[i]=a;let t=y.reduce((s,v)=>s+v,0)%N;ef+=w[t]*F(y[0])/N;eh+=w[t]*F(g(y))/N}let e=Math.max(Math.abs(ef-(i===0?b*h:v)),Math.abs(eh-(i===0?h:b*v)));max=Math.max(e,max);ck(e<1e-12,'finite cyclic invariant block');out.finite_cycle_nodes++}}
out.finite_cycle_checks++;if(full)rows.push({type:'finite_cyclic_fixture',N,eta,k,b,max})}
console.log(JSON.stringify(full?{...out,headline,rows}:{...out,headline}));
