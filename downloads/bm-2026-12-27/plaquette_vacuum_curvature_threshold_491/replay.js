// Run 491: actual ground-state central-holonomy curvature, exact intervals.
const full=process.argv.includes('--full'),rows=[],out={exact_count_calls:0,coupling_cases:0,thresholds:0,threshold_count_checks:0,character_endpoints:0,character_inconclusive:0,positive_f_endpoints:0,curvature_overlap:0,full_endpoint_failures:0,single_endpoint_failures:0,full_only_endpoint_failures:0,position_checks:0,position_nodes:0,quaternion_configurations:0,quaternion_block_checks:0,quaternion_collective_checks:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const one=q(1),zero=q(0),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]),d=n=>q(4*n*(n+2)),D=1000000000000n;
function tail(N,L,E,t){let M=N+L,dm=sub(d(M),E),lo=div(one,dm),hi=div(one,sub(dm,t)),tt=sq(t);for(let n=M-1;n>=N;n--){let dn=sub(d(n),E),a=sub(dn,mul(tt,lo)),b=sub(dn,mul(tt,hi));ck(b[0]>0n,'positive tail denominator');lo=div(one,a);hi=div(one,b)}ck(cmp(lo,hi)<=0n,'tail order');return [lo,hi]}
function sturm(N,E,t,c=zero){out.exact_count_calls++;if(!t[0]){let k=0;for(let j=0;j<N;j++)if(sub(sub(d(j),E),j===N-1?c:zero)[0]<0n)k++;return k}let B=E[1]*t[1]/gcd(E[1],t[1]),off=t[0]*(B/t[1]),ee=E[0]*(B/E[1]),p0=0n,p1=1n,last=1,changes=0;for(let n=0;n<N;n++){let a=BigInt(4*n*(n+2))*B-ee,p;if(n===N-1)p=(a*c[1]-B*c[0])*p1-off*off*c[1]*p0;else p=a*p1-off*off*p0;if(p!==0n){let s=p>0n?1:-1;if(s!==last)changes++;last=s}p0=p1;p1=p}return changes}

function Nfor(b){let N=2;while(cmp(sub(d(N),b),q(33))<=0n)N++;return N}
function countAt(b,E){let N=Nfor(b),t=div(b,q(2)),tt=sq(t),[lo,hi]=tail(N,16,E,t);return [sturm(N,E,t,mul(tt,lo)),sturm(N,E,t,mul(tt,hi))]}
function bis(lo,hi,p){while(hi-lo>1n){let m=(lo+hi)>>1n;if(p(q(m,D)))lo=m;else hi=m}return[lo,hi]}
function bracket(b){let low=-(b[0]*D/b[1]+D*2n),high=1n;let a=bis(low,high,E=>countAt(b,E)[1]===0),z=bis(low,high,E=>countAt(b,E)[0]===0);return[q(a[0],D),q(z[1],D)]}
function position(b,M){let h=Math.PI/(M+1),off=-4/h**2,a=Array.from({length:M},(_,i)=>-2*off-4-b*Math.cos((i+1)*h));function count(E){let z=a[0]-E,k=z<0?1:0;for(let i=1;i<M;i++){if(Math.abs(z)<1e-14)z=-1e-14;z=a[i]-E-off*off/z;if(z<0)k++}return k}let lo=-b-2,hi=1;for(let k=0;k<60;k++){let m=(lo+hi)/2;if(count(m)===0)lo=m;else hi=m}out.position_nodes+=M;return(lo+hi)/2}
function signAt(b,K){let E=sub(b,q(K)),c=countAt(b,E);out.threshold_count_checks++;if(c[0]>0)return 1;if(c[1]===0)return -1;return 0}
let thresholds=[];
for(let K of [3,12]){let lo=BigInt(K)*D/2n,hi=BigInt(K)*D;ck(signAt(q(lo,D),K)===-1&&signAt(q(hi,D),K)===1,'threshold domain');
 while(hi-lo>1n){let m=(lo+hi)>>1n,s=signAt(q(m,D),K);ck(s!==0,'ambiguous threshold count');if(s<0)lo=m;else hi=m}
 let entry={K,betaBracket:[F(q(lo,D)),F(q(hi,D))],approx:[num(q(lo,D)),num(q(hi,D))],counts:[countAt(q(lo,D),sub(q(lo,D),q(K))),countAt(q(hi,D),sub(q(hi,D),q(K)))]};thresholds.push(entry);out.thresholds++;if(full)rows.push({type:'threshold',...entry})}
// Character coefficient bounds independently recover both central logarithmic derivatives.
const enc=a=>a.map(F),Iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],Ineg=a=>[neg(a[1]),neg(a[0])],Imulpos=(a,b)=>[mul(a[0],b[0]),mul(a[1],b[1])];
function idiv(a,b){ck(b[0][0]>0n,'positive divisor');let v=[div(a[0],b[0]),div(a[0],b[1]),div(a[1],b[0]),div(a[1],b[1])];v.sort((x,y)=>cmp(x,y)<0n?-1:cmp(x,y)>0n?1:0);return[v[0],v[3]]}
function coeffs(b,E,M){let t=div(b,q(2)),tt=sq(t),J=M+12,arr=[];
 let a=div(one,sub(d(J),E[0])),z=div(one,sub(sub(d(J),E[1]),t));
 for(let n=J-1;n>=1;n--){let low=sub(sub(d(n),E[0]),mul(tt,a)),high=sub(sub(d(n),E[1]),mul(tt,z));if(high[0]<=0n)return null;a=div(one,low);z=div(one,high);if(n<=M)arr[n]=[mul(t,a),mul(t,z)]}
 let c=[[one,one]];for(let n=1;n<=M;n++)c[n]=Imulpos(c[n-1],arr[n]);let r=div(t,sub(sub(d(M+1),E[1]),t));if(cmp(mul(q(2),r),one)>=0n)return null;return{c,r}}
function endpoint(b,E,M,side){let C=coeffs(b,E,M);if(!C)return null;let {c,r}=C,V=[zero,zero],V2=[zero,zero];for(let n=0;n<=M;n++){let f=Imulpos(c[n],[q(n+1),q(n+1)]),v2=Imulpos(f,[q(n*(n+2),3),q(n*(n+2),3)]);let s=side===1||n%2===0;V=Iadd(V,s?f:Ineg(f));V2=Iadd(V2,s?Ineg(v2):v2)}
 let base=div(mul(c[M][1],r),sub(one,mul(q(2),r))),vTail=mul(base,q(M+2)),v2Tail=mul(vTail,q((M+1)*(M+3),3));V=Iadd(V,[neg(vTail),vTail]);V2=Iadd(V2,[neg(v2Tail),v2Tail]);if(V[0][0]<=0n)return null;let W=idiv(Ineg([mul(q(2),V2[0]),mul(q(2),V2[1])]),V);return {V,V2,W,vTail,v2Tail}}
let betas=[q(0),q(1,1000),q(3,16),q(1),q(2),q(5,2),q(14,5),q(3),q(4),q(6),q(8),q(9),q(10),q(12),q(20),q(30),q(50),q(100)];
for(let b of betas){let E=bracket(b),B=sub(b,E[1]),A=sub(b,E[0]),cplus=[div(add(E[0],b),q(6)),div(add(E[1],b),q(6))],cminus=[div(sub(E[0],b),q(6)),div(sub(E[1],b),q(6))],R=c=>[add(q(2),mul(q(4),c[0])),add(q(2),mul(q(4),c[1]))],single=c=>[add(q(2),c[0]),add(q(2),c[1])];
 let rf=R(cminus),rs=single(cminus);out.coupling_cases++;if(rf[1][0]<0n)out.full_endpoint_failures++;if(rs[1][0]<0n)out.single_endpoint_failures++;if(rf[1][0]<0n&&rs[0][0]>0n)out.full_only_endpoint_failures++;
 let p=[position(num(b),512),position(num(b),1024),position(num(b),2048)];ck(Math.abs(p[2]-(num(E[0])+num(E[1]))/2)<.002,'position ground energy');out.position_checks++;
 let rec={type:'coupling',beta:F(b),E:enc(E),plus:enc(cplus),minus:enc(cminus),productAntipode:enc(rf),singleAntipode:enc(rs),position:p,endpoints:[]};
 for(let sign of [1,-1]){let C=endpoint(b,E,22,sign);if(!C){out.character_inconclusive++;continue}out.positive_f_endpoints++;let c=sign===1?cplus:cminus;ck(cmp(C.W[0],c[1])<=0n&&cmp(C.W[1],c[0])>=0n,'character vs differential endpoint');out.character_endpoints++;out.curvature_overlap++;rec.endpoints.push({sign,V:enc(C.V),V2:enc(C.V2),W:enc(C.W),tail:F(C.vTail),tail2:F(C.v2Tail)})}
 if(full)rows.push(rec);
}
// Quaternion product differentiation on exact rational noncommuting link fixtures.
function qa(a,b){return a.map((x,i)=>add(x,b[i]))}function qm(a,b){let w=sub(sub(sub(mul(a[0],b[0]),mul(a[1],b[1])),mul(a[2],b[2])),mul(a[3],b[3]));let y=[w];for(let j=1;j<=3;j++){let k=j%3+1,l=k%3+1;y.push(add(add(mul(a[0],b[j]),mul(a[j],b[0])),sub(mul(a[k],b[l]),mul(a[l],b[k]))))}return y}
const qi=a=>[a[0],...a.slice(1).map(neg)],Q1=[one,zero,zero,zero],Q0=[zero,zero,zero,zero],axis=j=>Q0.map((x,i)=>i===j?one:zero),dot=(a,b)=>a.reduce((v,x,i)=>add(v,mul(x,b[i])),zero);
let seed=491;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function unit(){let u=Array.from({length:3},()=>q(rand(9)-4,1+rand(5))),a=u.reduce((v,x)=>add(v,sq(x)),zero),den=add(one,a);return[div(sub(one,a),den),...u.map(x=>div(mul(q(2),x),den))]}
function hol(U){return qm(qm(qm(U[0],qi(U[1])),U[2]),qi(U[3]))}
for(let k=0;k<80;k++){let side=k%2?1:-1,U=[unit(),unit(),unit()];let P=qm(qm(U[0],qi(U[1])),U[2]);U.push(P.map(x=>mul(q(side),x)));let h=hol(U);ck(h.every((x,i)=>cmp(x,mul(q(side),Q1[i]))===0n),'central holonomy');let cols=[];
 for(let j=0;j<4;j++)for(let a=1;a<=3;a++){let pieces=U.map((x,i)=>i%2?qi(x):x),dx=qm(axis(a),U[j]);pieces[j]=j%2?qi(dx):dx;let D=pieces.reduce(qm,Q1);ck(D[0][0]===0n,'tangent central');cols.push(D.slice(1))}
 for(let j=0;j<4;j++)for(let a=0;a<3;a++)for(let b=0;b<3;b++){ck(cmp(dot(cols[j*3+a],cols[j*3+b]),q(a===b?1:0))===0n,'link isometry');out.quaternion_block_checks++}
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){let v=cols.reduce((s,c)=>add(s,mul(c[a],c[b])),zero);ck(cmp(v,q(a===b?4:0))===0n,'collective Gram');out.quaternion_collective_checks++}
 out.quaternion_configurations++;if(full)rows.push({type:'quaternion',side,U:U.map(enc),columns:cols.map(enc)})
}
console.log(JSON.stringify(full?{...out,thresholds,rows}:{...out,thresholds}));
