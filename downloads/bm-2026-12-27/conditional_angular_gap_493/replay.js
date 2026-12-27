// Run 493: true single-link conditional spectrum, exact outward tail rounding.
const full=process.argv.includes("--full"),rows=[],stat={centers:0,levelBrackets:0,counts:0,finiteChecks:0,intervalNodes:0,certifiedIntervals:0,subdivisions:0,positionCases:0,positionNodes:0,weakSamples:0,angularLowerChecks:0,radialOverestimateChecks:0,independentLDL:0,coverageChecks:0};
const check=(v,m)=>{if(!v)throw Error(m)},D=10000000000n,H=2048n;
const ceil=(a,b)=>(a+b-1n)/b;
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a||1n};
const d=(l,j)=>BigInt((j+l)*(j+l+2))*D;
const num=x=>Number(x)/Number(D),str=x=>x.toString();
function model(A,l){let N=2;while(d(l,N)*H<=A*D+10n*D*H)N++;
 const c=[];for(let j=0;j<N+45;j++){let n=BigInt(j+l),u=A*A*((n+1n)*(n+2n)-BigInt(l*(l+1)))*D*D,v=4n*H*H*(n+1n)*(n+2n),g=gcd(u,v);c.push([u/g,v/g]);}
 return {A,l,N,c};
}
// c_j = scaled offdiagonal squared, correction s_N = scaled t_(N-1)^2 * resolvent.
function correction(M,E,x){let {N,c,A,l}=M,[u,v]=c[x-1];let diag=d(l,x)-E,den=diag-ceil(A*D,H);
 check(den>0n,"positive start tail");let lo=u/(v*diag),hi=ceil(u,v*den);
 for(let j=x-1;j>=N;j--){let [u,v]=c[j-1],a=d(l,j)-E-hi,b=d(l,j)-E-lo;check(a>0n,"round positive");lo=u/(v*b);hi=ceil(u,v*a)}
 return [lo,hi];
}
function inertia(M,E,N,corr=0n){stat.counts++;let {l,c,A}=M;
 if(A===0n){let z=0;for(let j=0;j<N;j++)if(d(l,j)-E-(j===N-1?corr:0n)<0n)z++;return z}
 let p0=1n,p1=d(l,0)-E-(N===1?corr:0n),last=1,count=0;
 if(p1<0n){last=-1;count++}
 for(let j=1;j<N;j++){let [u,v]=c[j-1],v0=j===1?1n:c[j-2][1],a=d(l,j)-E-(j===N-1?corr:0n),p=v*a*p1-u*v0*p0;
  if(p){let s=p>0n?1:-1;if(s!==last){last=s;count++}}p0=p1;p1=p;
 }
 return count;
}
function counts(M,E){let [lo,hi]=correction(M,E,M.N+12);return [inertia(M,E,M.N,lo),inertia(M,E,M.N,hi)]}
function bracket(M,j){let low=-ceil(M.A*D,H)-D,high=10n*D;
 let a=low,b=high;while(b-a>1n){let m=(a+b)>>1n;if(counts(M,m)[1]<=j)a=m;else b=m}let L=a;
 a=low;b=high;while(b-a>1n){let m=(a+b)>>1n;if(counts(M,m)[0]<=j)a=m;else b=m}let U=b;check(L<=U,"level interval");
 for(let E of [L,U]){let c=counts(M,E),ref=inertia(M,E,M.N+36);check(c[0]<=ref&&ref<=c[1],"finite comparison");stat.finiteChecks++}
 stat.levelBrackets++;return [L,U];
}
const cache=new Map;
function center(A){const key=str(A);if(cache.has(key))return cache.get(key);const m0=model(A,0),m1=model(A,1),g=bracket(m0,0),r=bracket(m0,1),v=bracket(m1,0);
 const gap=[v[0]-g[1],v[1]-g[0]],rad=[r[0]-g[1],r[1]-g[0]],margin=[r[0]-v[1],r[1]-v[0]];
 const result={A,g,r,v,gap,rad,margin,N:m0.N,N1:m1.N};cache.set(key,result);stat.centers++;
 if(gap[0]>3n*D)stat.angularLowerChecks++;if(margin[0]>0n)stat.radialOverestimateChecks++;
 if(full)rows.push({type:"center",A:key,H:str(H),N:m0.N,N1:m1.N,energies:[g,r,v].map(t=>t.map(str)),angularGap:gap.map(str),radialGap:rad.map(str),margin:margin.map(str),D:str(D)});
 return result;
}
// Endpoint coordinates in units 1/1024; center numerator over 2048 is L+R.
// Difference of two ordered sector eigenvalues is 2-Lipschitz in a.
let minCertified=null,segments=[];
function cover(L,R){stat.intervalNodes++;const C=center(BigInt(L+R)),penalty=ceil(BigInt(R-L)*D,1024n),cert=C.margin[0]-penalty;
 if(cert>0n){segments.push([L,R]);stat.certifiedIntervals++;if(minCertified===null||cert<minCertified)minCertified=cert;
  if(full)rows.push({type:"interval",left:L,right:R,den:1024,center:str(C.A),marginLower:str(C.margin[0]),lipschitzPenalty:str(penalty),certifiedLower:str(cert),D:str(D)});return}
 check(R-L>=2,"interval failed");stat.subdivisions++;const M=(L+R)>>1;cover(L,M);cover(M,R);
}
cover(2048,2500*1024);
let boundary=2048;for(const [L,R] of segments){check(L===boundary&&R>L,"cover contiguous");boundary=R;stat.coverageChecks++}check(boundary===2500*1024,"cover endpoint");
// Independent rational pivot recursion (including exact zero leading pivot).
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return[a/g,b/g]}
function ldl(M,E,N,corr){let p=rat(d(M.l,0)-E-(N===1?corr:0n)),count=0;
 for(let j=0;j<N;j++){
  if(p[0]===0n){if(j+1<N&&M.c[j][0]!==0n){count++;j++;if(j+1<N)p=rat(d(M.l,j+1)-E-(j+1===N-1?corr:0n));continue}
   if(j+1<N)p=rat(d(M.l,j+1)-E-(j+1===N-1?corr:0n));continue}
  if(p[0]<0n)count++;
  if(j+1<N){const [u,v]=M.c[j],z=d(M.l,j+1)-E-(j+1===N-1?corr:0n);p=rat(z*v*p[0]-u*p[1],v*p[0])}
 }
 return count;
}
let seed=493;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n}
for(let j=0;j<600;j++){const l=j%4,A=BigInt(rng(100000)),N=2+rng(15),M=model(A,l),E=j%8===0?d(l,0):BigInt(rng(5000)-2000)*D/10n,corr=BigInt(rng(100))*D/10n;while(M.c.length<N)throw Error("fixture cutoff");let a=inertia(M,E,N,corr),b=ldl(M,E,N,corr);check(a===b,"LDL comparator");stat.independentLDL++;if(full)rows.push({type:"inertia",l,A:str(A),H:str(H),N,E:str(E),corr:str(corr),D:str(D),count:a})}

// Independent finite-difference radial coordinate operator.
function position(a,l,M,j){const h=Math.PI/(M+1),off=-1/(h*h),diag=Array.from({length:M},(_,i)=>{const th=(i+1)*h;return -2*off-1+l*(l+1)/Math.sin(th)**2-a*Math.cos(th)});
 stat.positionNodes+=M;function count(E){let p=diag[0]-E,k=p<0?1:0;for(let i=1;i<M;i++){if(Math.abs(p)<1e-14)p=-1e-14;p=diag[i]-E-off*off/p;if(p<0)k++}return k}
 let lo=-a-1,hi=10;for(let q=0;q<60;q++){const m=(lo+hi)/2;if(count(m)<=j)lo=m;else hi=m}return (lo+hi)/2;
}
const examples=[];
for(const A of [0,1,8,32,128,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,512000,1024000,2048000,5120000]){
 const c=center(BigInt(A)),a=A/Number(H);
 if(a>0&&a<=2){check(c.margin[0]>0n,"weak margin");check(c.r[0]>=3n*D&&c.v[1]<=3n*D,"weak comparison");stat.weakSamples++}
 const exact=[c.g,c.r,c.v].map(t=>(num(t[0])+num(t[1]))/2),grids=[512,1024,2048].map(M=>[position(a,0,M,0),position(a,0,M,1),position(a,1,M,0)]);
 const err=grids[2].map((v,i)=>Math.abs(v-exact[i]));check(err.every(v=>v<Math.max(.003,.00015*a)),"position comparator");stat.positionCases++;
 if(full)rows.push({type:"position",a,A,grids,exact,errors:err});
 if([0,2048,8192,65536,512000,5120000].includes(A))examples.push({beta:4*a,angular:c.gap.map(num),radial:c.rad.map(num),margin:c.margin.map(num)});
}
console.log(JSON.stringify(full?{...stat,minCertified:num(minCertified),examples,rows}:{...stat,minCertified:num(minCertified),examples}));
