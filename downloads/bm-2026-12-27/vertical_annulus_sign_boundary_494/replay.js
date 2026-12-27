// Run 494: exact elevated-ring force sign certificates, plus independent quadrature.
const full=process.argv.includes("--full"),rows=[],stat={radii:0,signCalls:0,termSteps:0,maxTerms:0,bisectionChecks:0,analyticBounds:0,quadratureCases:0,quadratureNodes:0,oppositeProjectedWorlds:0,centralChecks:0,smallRadiusChecks:0,sphericalSignChecks:0,sphereRoots:0,sphereSignCalls:0,sphereTerms:0,sphereRootQuadratures:0};
const D=10n**26n,X=1000n,W=100000000n,check=(v,m)=>{if(!v)throw Error(m)};
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
function sign(x,w){stat.signCalls++;const yn=2n*x*X*W,yd=(X*X+x*x)*W+w*X*X,u=yn*yn,v=yd*yd;check(u<v&&w>=0n,"convergence");
 let tl=D,th=D,lo=0n,hi=0n;
 for(let j=0;j<150000;j++){
  const J=BigInt(j),cn=x*yd*(4n*J+4n)-X*yn*(4n*J+3n),cd=X*yd*(4n*J+4n);
  if(cn>=0n){lo+=floor(cn*tl,cd);hi+=ceil(cn*th,cd)}else{lo+=floor(cn*th,cd);hi+=ceil(cn*tl,cd)}
  const pn=u*(4n*J+3n)*(4n*J+5n),pd=v*16n*(J+1n)*(J+1n);
  tl=floor(tl*pn,pd);th=ceil(th*pn,pd);
  const tail=ceil(2n*th*v,v-u),lower=lo-tail,upper=hi+tail;stat.termSteps++;
  if(lower>0n||upper<0n){const s=lower>0n?1:-1;stat.maxTerms=Math.max(stat.maxTerms,j+1);
   if(full)rows.push({type:"sign",x:x.toString(),w:w.toString(),xDen:String(X),wDen:String(W),terms:j+1,lower:String(lower),upper:String(upper),scale:String(D),s});
   return s}
 }
 throw Error("unresolved exact sign x="+x+" w="+w);
}
function quad(x,w,N=16384){let sum=0,den=0,mom=0;
 for(let j=0;j<N;j++){const c=Math.cos(2*Math.PI*(j+.5)/N),d=1+x*x+w-2*x*c,wt=d**(-1.5);sum+=(x-c)*wt;den+=wt;mom+=c*wt}
 stat.quadratureCases++;stat.quadratureNodes+=N;return {g:sum/N,mean:mom/den};
}
const ex=[];
const xs=[1,2,5,10,20,30,50,75,100,125,150,200,250,300,350,400,450,500,550,600,650,700,750,800,825,850,875,900,925,950,960,970,980,990];
for(const I of xs){const x=BigInt(I),an= (X*X-2n*x*x)*W,ad=2n*X*X;
 let L=an>0n?floor(an,ad):0n,R=ceil((X*X-x*x)*W,X*X);
 check(L>=0n&&R>L,"analytic bracket"); // lower from weighted coefficient <=0, or thin ring sign.
 if(L>0n){check(sign(x,L)===-1,"lower");stat.analyticBounds++}
 check(sign(x,R)===1,"upper");stat.analyticBounds++;
 while(R-L>1n){let M=(L+R)>>1n,s=sign(x,M);if(s<0)L=M;else R=M;stat.bisectionChecks++}
 const xn=I/1000,l=Number(L)/Number(W),r=Number(R)/Number(W),q0=quad(xn,0),q1=quad(xn,(1-xn*xn)),ql=quad(xn,l),qr=quad(xn,r);
 check(q0.g<0&&q1.g>0,"opposite projected worlds");check(ql.g<0&&qr.g>0,"endpoint quadrature");stat.oppositeProjectedWorlds++;
 let prev=1;const weighted=[];
 for(const w of [0,l/2,l,r,(r+1)/2,1,4,16]){const q=quad(xn,w);check(q.mean<prev,"weighted mean strictly declines");prev=q.mean;weighted.push({w,...q})}
 if(I<=50){let pred=.5-7/12*xn*xn,err=Math.max(Math.abs(l-pred),Math.abs(r-pred));check(err<2*xn**4+1e-8,"small-radius expansion");stat.smallRadiusChecks++}
 if(full)rows.push({type:"threshold",x:xn,wInterval:[l,r],zOverA:[Math.sqrt(l),Math.sqrt(r)],quadratureLow:ql,quadratureHigh:qr,thin:q0,elevated:q1,weightedMeanSeries:weighted});
 if([1,100,500,800,900,990].includes(I))ex.push({x:xn,w:[l,r],height:[Math.sqrt(l),Math.sqrt(r)]});stat.radii++;
}
// independent central derivative limit against elementary expression
for(const w of [0,.1,.25,.49,.5,.51,.75,1,2,5]){const x=1e-4,q=quad(x,w),c=(2*w-1)/(2*(1+w)**2.5);check(Math.abs(q.g/x-c)<2e-8,"center limit");stat.centralChecks++;if(full)rows.push({type:"central",w,x,computed:q.g/x,exact:c})}
// Fixed spherical shell radius: compare positive/negative angular configurations at the same s.
for(const t of [.05,.1,.25,.5,.75,.9,.97])for(const h of [0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1]){
 const a=Math.sqrt(1-h*h),z=h;let g=0;const N=16384;
 for(let j=0;j<N;j++){let c=Math.cos(2*Math.PI*(j+.5)/N),d=1+t*t-2*t*a*c;g+=(t-a*c)*d**(-1.5)}
 g/=N;stat.quadratureNodes+=N;stat.sphericalSignChecks++;
 if(h===0)check(g<0,"planar sphere-radius ring");if(h===1)check(g>0,"polar world");
 if(full)rows.push({type:"sphere",t,h,g});
}
// Fixed spherical radius s, h^2=q; use differentiated potential expansion.
function ss(t,q){stat.sphereSignCalls++;let u=4n*t*t*X*X*(W-q),v=(X*X+t*t)**2n*W;
 check(u<v,"sphere converge");let tl=D,th=D,lo=0n,hi=0n;
 for(let j=0;j<150000;j++){let J=BigInt(j),cn=(2n*J+1n)*t*t-2n*J*X*X,cd=X*X;
 if(cn>=0n){lo+=floor(cn*tl,cd);hi+=ceil(cn*th,cd)}else{lo+=floor(cn*th,cd);hi+=ceil(cn*tl,cd)}
 let pn=u*(4n*J+1n)*(4n*J+3n),pd=v*16n*(J+1n)**2n;tl=floor(tl*pn,pd);th=ceil(th*pn,pd);
 let tail=ceil(th*((2n*J+3n)*v*(v-u)+2n*u*v),(v-u)**2n),lower=lo-tail,upper=hi+tail;stat.sphereTerms++;
 if(lower>0n||upper<0n){let s=lower>0n?1:-1;if(full)rows.push({type:"sphereSign",t:String(t),q:String(q),tDen:String(X),qDen:String(W),terms:j+1,scale:String(D),lower:String(lower),upper:String(upper),s});return s}
 }throw Error("sphere sign unresolved")
}
const sphereExamples=[];
for(const I of [10,50,100,200,300,400,500,600,700,800,900,950,980,990]){
 let t=BigInt(I),L=0n,R=W;
 while(R-L>1n){let M=(L+R)>>1n;if(ss(t,M)<0)L=M;else R=M}
 const tn=I/1000,l=Number(L)/Number(W),r=Number(R)/Number(W),evaluate=q=>{let a=Math.sqrt(1-q),g=0,N=16384;for(let j=0;j<N;j++){let c=Math.cos(2*Math.PI*(j+.5)/N);g+=(tn-a*c)/(1+tn*tn-2*tn*a*c)**1.5}stat.quadratureNodes+=N;stat.sphereRootQuadratures++;return g/N};
 let gl=evaluate(l),gr=evaluate(r);check(gl<0&&gr>0,"sphere root quadrature");stat.sphereRoots++;
 if(I<=100){let approx=1/3-7/18*tn*tn;check(Math.max(Math.abs(l-approx),Math.abs(r-approx))<2*tn**4+1e-8,"sphere expansion")}
 if(full)rows.push({type:"sphereRoot",t:tn,q:[l,r],g:[gl,gr]});
 if([10,500,900,990].includes(I))sphereExamples.push({t:tn,q:[l,r]});
}
console.log(JSON.stringify(full?{...stat,examples:ex,sphereExamples,rows}:{...stat,examples:ex,sphereExamples}));
