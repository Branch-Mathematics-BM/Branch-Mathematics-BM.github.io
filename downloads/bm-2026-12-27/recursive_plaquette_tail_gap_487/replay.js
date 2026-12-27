// Run 487: two-sided, recursively sharpened resolvent certificates for the true
// finite one-plaquette SU(2) Hamiltonian h=K-beta*(Tr U/2).
const full=process.argv.includes('--full'), rows=[],out={couplings:0,depth_contracts:0,exact_count_calls:0,levels_certified:0,positive_gap_contracts:0,strict_recursive_width_reductions:0,near_point_gap_contracts:0,finite_tail_count_comparisons:0,independent_ldl_counts:0,position_grid_comparisons:0,position_grid_nodes:0,prior_interval_checks:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const one=q(1),zero=q(0),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]),d=n=>q(4*n*(n+2)),D=10000000000n;
function tail(N,L,E,t){let M=N+L,dm=sub(d(M),E),lo=div(one,dm),hi=div(one,sub(dm,t)),tt=sq(t);for(let n=M-1;n>=N;n--){let dn=sub(d(n),E),a=sub(dn,mul(tt,lo)),b=sub(dn,mul(tt,hi));ck(b[0]>0n,'positive tail denominator');lo=div(one,a);hi=div(one,b)}ck(cmp(lo,hi)<=0n,'tail order');return [lo,hi]}
function sturm(N,E,t,c=zero){out.exact_count_calls++;if(!t[0]){let k=0;for(let j=0;j<N;j++)if(sub(sub(d(j),E),j===N-1?c:zero)[0]<0n)k++;return k}let B=E[1]*t[1]/gcd(E[1],t[1]),off=t[0]*(B/t[1]),ee=E[0]*(B/E[1]),p0=0n,p1=1n,last=1,changes=0;for(let n=0;n<N;n++){let a=BigInt(4*n*(n+2))*B-ee,p;if(n===N-1)p=(a*c[1]-B*c[0])*p1-off*off*c[1]*p0;else p=a*p1-off*off*p0;if(p!==0n){let s=p>0n?1:-1;if(s!==last)changes++;last=s}p0=p1;p1=p}return changes}
// Comparator counts using exact block LDL recurrence, including 2x2 pivots.
function ldl(N,E,t,c){let a=Array.from({length:N},(_,n)=>sub(sub(d(n),E),n===N-1?c:zero)),tt=sq(t),r=0;for(let i=0;i<N;i++){if(a[i][0]===0n){if(i+1<N&&tt[0]){r++;i++;/* inverse 2x2 bottom-right is zero; next diagonal unchanged */}continue}if(a[i][0]<0n)r++;if(i+1<N)a[i+1]=sub(a[i+1],div(tt,a[i]))}return r}
let sampleSeed=487;function rand(n){sampleSeed=(Math.imul(sampleSeed,1664525)+1013904223)>>>0;return Math.floor(sampleSeed/4294967296*n)}
for(let N=2;N<=14;N++)for(let j=0;j<50;j++){let t=q(rand(30),1+rand(7)),E=j%10===0?d(rand(N)):q(rand(1200)-200,1+rand(7)),c=q(rand(31),1+rand(9));let s=sturm(N,E,t,c),l=ldl(N,E,t,c);ck(s===l,'independent inertia');out.independent_ldl_counts++;if(full)rows.push({type:'inertia',N,E:F(E),t:F(t),correction:F(c),count:s})}
function bisect(low,high,pred){while(high-low>1n){let m=(low+high)>>1n;if(pred(q(m,D)))low=m;else high=m}return[low,high]}
function floorQ(a){return a[0]>=0n?a[0]/a[1]:(a[0]-a[1]+1n)/a[1]}
function bracket(beta,N,L,j){let t=div(beta,q(2)),tt=sq(t),low=floorQ(neg(mul(add(beta,one),q(D)))),high=33n*D;
let slow=E=>L===-2?sturm(N,E,t,div(tt,sub(d(N),add(beta,E)))):sturm(N,E,t,mul(tt,tail(N,L,E,t)[1]));
let shigh=E=>L===-2?sturm(N,E,t):sturm(N,E,t,mul(tt,tail(N,L,E,t)[0]));
let a=bisect(low,high,E=>slow(E)<=j),b=bisect(low,high,E=>shigh(E)<=j);
let lower=a[0],upper=b[1];ck(lower<=upper,'bracket');
for(let E of [q(lower,D),q(upper,D)]){let l=shigh(E),h=slow(E),ref=sturm(N+L+24,E,t);ck(l<=ref&&ref<=h,'larger finite tail');out.finite_tail_count_comparisons++}
return [lower,upper]}
function position(beta,M){let step=Math.PI/(M+1),off=-4/(step*step),diag=Array.from({length:M},(_,i)=>-2*off-4-beta*Math.cos(step*(i+1)));function count(E){let a=diag[0]-E,k=a<0?1:0;for(let i=1;i<M;i++){if(Math.abs(a)<1e-14)a=-1e-14;a=diag[i]-E-off*off/a;if(a<0)k++}return k}function eig(j){let lo=-beta-5,hi=40;for(let k=0;k<62;k++){let m=(lo+hi)/2;if(count(m)<=j)lo=m;else hi=m}return (lo+hi)/2}out.position_grid_nodes+=M;return [eig(0),eig(1)]}
let betas=[q(0),q(1,1000),q(333,100000),q(348,100000),q(3,64),q(1,10),q(3,16),q(1),q(3),q(10),q(30),q(100),q(300),q(1000),q(3000),q(10000)];
for(let beta of betas){let N=2;while(cmp(sub(d(N),beta),q(33))<=0n)N++;out.couplings++;let prev=null,last=null;
 for(let L of [-2,0,1,2,4,8,16]){let a=bracket(beta,N,L,0),b=bracket(beta,N,L,1),gap=[b[0]-a[1],b[1]-a[0]],width=gap[1]-gap[0];out.depth_contracts++;out.levels_certified+=2;ck(gap[0]<=gap[1],'gap ordering');if(gap[0]>0n)out.positive_gap_contracts++;if(width<=4n)out.near_point_gap_contracts++;if(prev){ck(gap[0]>=prev[0]&&gap[1]<=prev[1],'nested gap');if(width<prev[1]-prev[0])out.strict_recursive_width_reductions++}prev=gap;last={a,b,gap};if(full)rows.push({type:'gap',beta:F(beta),N,L,E0:a.map(x=>F(q(x,D))),E1:b.map(x=>F(q(x,D))),gap:gap.map(x=>F(q(x,D))),width:F(q(width,D))})}
 ck(last.gap[0]>0n,'positive actual gap');if(cmp(beta,q(3,16))<=0n)ck(cmp(q(last.gap[0],D),q(2))>0n,'source weaker bound');
 let bnum=num(beta);let coarse=position(bnum,512),fine=position(bnum,1024),finer=position(bnum,2048),target=last.gap.map(x=>num(q(x,D))),gaps=[coarse,fine,finer].map(a=>a[1]-a[0]);let err=Math.abs(gaps[2]-(target[0]+target[1])/2);ck(err<Math.max(.02,0.00015*Math.max(1,bnum)),'position discretization');out.position_grid_comparisons++;if(full)rows.push({type:'position',beta:F(beta),coarse,fine,finer,gaps,certified:target,error:err});
 let prior={'333/100000':[12.0000003234,12.0000003235],'87/25000':[12.0000003532,12.0000003533],'1/1':[12.0291212439,12.0291212440],'10/1':[14.5487594916,14.5487594917],'100/1':[51.1224666160,51.1224666161]}[F(beta)];if(prior){ck(target[0]<=prior[1]+1e-9&&target[1]>=prior[0]-1e-9,'prior range');out.prior_interval_checks++}
 if(full||[0,100,1000,10000].includes(bnum))rows.push({type:'final',beta:F(beta),N,gap:last.gap.map(x=>F(q(x,D))),approx:target});
}
console.log(JSON.stringify(full?{...out,rows}:{...out,examples:rows}));
