// Run 497: exact annular force peak and bounded shared-height force envelopes.
const full=process.argv.includes('--full'),rows=[],stats={radii:0,derivativeSigns:0,derivativeTerms:0,bisections:0,amplitudeCertificates:0,amplitudeTerms:0,peakBrackets:0,peakAmplitudeChecks:0,quadratureCalls:0,quadratureNodes:0,nearCenterChecks:0,interiorMonotoneChecks:0,envelopeContracts:0,envelopeSamples:0,jointContracts:0,jointMixtures:0,jointIndependentOveradmissions:0};
const X=1000n,W=100000000n,D=10n**26n,check=(v,m)=>{if(!v)throw Error(m)},floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,num=a=>Number(a)/Number(D);
function sqrtFloor(n){if(n<0n)throw Error('sqrt');if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)>>1n;if(b>=a)return a;a=b}}
function series(x,w,p,signOnly){
 const yn=2n*x*X*W,yd=(X*X+x*x)*W+w*X*X,u=yn*yn,v=yd*yd;check(u<v&&w>=0n,'convergence');
 let tl=D,th=D,lo=0n,hi=0n;for(let j=0;j<2000000;j++){let J=BigInt(j),cn=x*yd*(4n*J+4n)-X*yn*(4n*J+BigInt(p)),cd=X*yd*(4n*J+4n);if(cn>=0n){lo+=floor(cn*tl,cd);hi+=ceil(cn*th,cd)}else{lo+=floor(cn*th,cd);hi+=ceil(cn*tl,cd)}
 let pn=u*(4n*J+BigInt(p))*(4n*J+BigInt(p+2)),pd=v*16n*(J+1n)**2n;tl=floor(tl*pn,pd);th=ceil(th*pn,pd);
 // p=3 recurrence ratio <u; p=5 positive factor decreases to 1.
 let rn=p===3?u:u*(4n*J+9n)*(4n*J+11n),rd=p===3?v:v*16n*(J+2n)**2n;
 if(p===5)stats.derivativeTerms++;else stats.amplitudeTerms++;
 if(rn>=rd)continue;
 let tail=ceil(3n*th*rd,rd-rn),L=lo-tail,H=hi+tail;
 if(signOnly?(L>0n||H<0n):(H-L<=D/10n**15n)){
  if(full)rows.push({type:signOnly?'derivative_series_sign':'force_series',x:String(x),w:String(w),xDen:String(X),wDen:String(W),p,terms:j+1,lower:String(L),upper:String(H),scale:String(D)});
  return[L,H]
 }
 }throw Error('unresolved series '+x+' '+w+' '+p)
}
function sign(x,w){stats.derivativeSigns++;return series(x,w,5,true)[0]>0n?1:-1}
function force(x,w){stats.amplitudeCertificates++;let [L,H]=series(x,w,3,false),a=(X*X+x*x)*W+w*X*X,b=X*X*W;
 // denominator sqrt(a^3/b^3), scaled D, bounded by exact integer sqrt
 let sl=sqrtFloor(floor(a**3n*D*D,b**3n)),sh=sl+1n;check(sl>0n,'denom');let vals=[floor(L*D,sl),floor(L*D,sh),floor(H*D,sl),floor(H*D,sh)],ups=[ceil(L*D,sl),ceil(L*D,sh),ceil(H*D,sl),ceil(H*D,sh)];let out=[vals.reduce(min),ups.reduce(max)];return out}
function quad(x,w,N=8192){let f=0,e=0;for(let j=0;j<N;j++){let c=Math.cos(2*Math.PI*(j+.5)/N),d=1+x*x+w-2*x*c;f+=(x-c)*d**(-1.5);e-=1.5*(x-c)*d**(-2.5)}stats.quadratureCalls++;stats.quadratureNodes+=N;return[f/N,e/N]}
function widenPeak(x,L,R){let f=force(x,L),dm=(X-x)*(X-x)*W+L*X*X,dd=X*X*W;dm=min(dm,dd); // Taylor around the stationary peak: |g''| <= (15/4)(1+x) min(d,1)^-4.
 let err=ceil(15n*(X+x)*(R-L)**2n*dd**4n*D,8n*X*W**2n*dm**4n);return[f[0],f[1]+err]}
const xs=[1,2,5,10,20,30,50,75,100,125,150,200,250,300,350,400,450,500,550,600,650,700,750,800,825,850,875,900,925,950,960,970,980,990],peaks=new Map(),head=[];
for(const i of xs){let x=BigInt(i),L=floor((X*X-x*x)*W,X*X),R=ceil((3n*X*X-2n*x*x)*W,2n*X*X);
 check(sign(x,L)===-1&&sign(x,R)===1,'analytic bounds');while(R-L>1n){let m=(L+R)>>1n;if(sign(x,m)<0)L=m;else R=m;stats.bisections++}
 let F=widenPeak(x,L,R),ql=quad(i/1000,Number(L)/Number(W)),qr=quad(i/1000,Number(R)/Number(W));let qfarL=quad(i/1000,Number(L-100n)/Number(W)),qfarR=quad(i/1000,Number(R+100n)/Number(W));check(qfarL[1]>0&&qfarR[1]<0,'independent wider derivative bracket');check(ql[1]>-1e-13&&qr[1]<1e-13,'near root numeric tolerance');check(ql[0]>=num(F[0])-1e-12&&ql[0]<=num(F[1])+1e-12,'peak amplitude');stats.peakAmplitudeChecks++;stats.peakBrackets++;stats.radii++;if(i<=50){let approx=1.5-27/20*(i/1000)**2;check(Math.abs(Number(L)/Number(W)-approx)<2*(i/1000)**4+1e-8,'small x');stats.nearCenterChecks++}
 peaks.set(i,{L,R,F});let rec={x:i/1000,peakW:[Number(L)/Number(W),Number(R)/Number(W)],peakForce:F.map(num),forceInterval:F.map(String),scale:String(D),independent:[ql,qr],independentWider:[qfarL,qfarR]};if(full)rows.push({type:'peak',...rec});if([1,100,500,800,900,990].includes(i))head.push(rec);
}
for(let i of [1001,1050,1300,1500,2000,3000])for(let w of [.01,.1,.5,1,2,5,20]){let q=quad(i/1000,w);check(q[0]>0&&q[1]<0,'interior ring monotone');stats.interiorMonotoneChecks++;if(full)rows.push({type:'interior',x:i/1000,w,q})}
const contracts=[];
for(let i of [100,250,500,750,900,990]){let x=BigInt(i),{L,R,F}=peaks.get(i);
 for(let [a,b] of [[.02,.1],[.02,.5],[.1,1],[.25,2],[.5,3],[1,3],[2,5]]){let l=BigInt(Math.round(a*Number(W))),r=BigInt(Math.round(b*Number(W))),fl=force(x,l),fr=force(x,r),low=min(fl[0],fr[0]),hi;if(r<=L)hi=fr[1];else if(l>=R)hi=fl[1];else {check(l<L&&r>R,'interval straddles whole bracket');hi=F[1]}let rec={type:'envelope',x:i/1000,w:[a,b],range:[num(low),num(hi)],endpointIntervals:[fl,fr].map(v=>v.map(String)),upperScaled:String(hi),lowerScaled:String(low)};
 for(let j=0;j<=32;j++){let t=a+(b-a)*j/32,q=quad(i/1000,t,4096);check(q[0]>=num(low)-1e-11&&q[0]<=num(hi)+1e-11,'amplitude envelope');stats.envelopeSamples++}stats.envelopeContracts++;if(full)rows.push(rec)
 }
}
// Shared distributions: rigorous separation of independent upper corners.
for(let i of [100,250,500])for(let j of [750,900,990]){const p=peaks.get(i),q=peaks.get(j);check(q.R<p.L,'disjoint peaks');let tau=(q.R+p.L)>>1n,A=force(BigInt(i),tau),B=force(BigInt(j),tau),d1=p.F[0]-A[1],d2=q.F[0]-B[1];check(d1>0n&&d2>0n,'strict shared gap');
 // For all shared profiles, (U1-G1)/d1+(U2-G2)/d2 >= 1, using upper U for actual peaks.
 // The true individual maxima are attained separately by pure rings at their peaks.
 // The independent exact maxima violate the inequality: certified U-L differences < positive gap.
 let e1=p.F[1]-p.F[0],e2=q.F[1]-q.F[0];check(e1*d2+e2*d1<d1*d2,'independent max corner excluded');stats.jointIndependentOveradmissions++;
 let u1=num(p.F[1]),u2=num(q.F[1]),delta1=num(d1),delta2=num(d2),grid=Array.from({length:33},(_,k)=>{let w=.02+3*k/32;return[quad(i/1000,w,4096)[0],quad(j/1000,w,4096)[0]]});
 let minSep=Infinity;for(let a=0;a<grid.length;a++)for(let b=a;b<grid.length;b++)for(let z of [0,.25,.5,.75,1]){let g1=z*grid[a][0]+(1-z)*grid[b][0],g2=z*grid[a][1]+(1-z)*grid[b][1],sep=(u1-g1)/delta1+(u2-g2)/delta2;check(sep>=1-1e-8,'shared distribution separator');minSep=Math.min(minSep,sep);stats.jointMixtures++}
 let rec={type:'shared_profile_separator',x:[i/1000,j/1000],tau:Number(tau)/Number(W),delta:[delta1,delta2],upper:[u1,u2],deltaScaled:[String(d1),String(d2)],upperScaled:[String(p.F[1]),String(q.F[1])],cornerSlackNumerator:String(d1*d2-e1*d2-e2*d1),minGridSeparator:minSep};contracts.push(rec);stats.jointContracts++;if(full)rows.push(rec);
}
console.log(JSON.stringify(full?{...stats,examples:head,joint:contracts,rows}:{...stats,examples:head,joint:contracts}));
