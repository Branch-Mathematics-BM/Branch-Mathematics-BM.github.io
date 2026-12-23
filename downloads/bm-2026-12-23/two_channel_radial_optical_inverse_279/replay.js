// Run 279: null + timelike metric reconstruction and exact relaxed interval bounds.
const assert=(v,m)=>{if(!v)throw Error(m)};
function state(s,x,q){
 let A=(q===1?1.5:1.875)*s,X=x*x,J=q===1?A*(1-X/3):A*(1-2*X/3+X*X/5);
 let C=X*J,N2=(1-s)**2/(1-C);return {C,N2,K:1/(N2*(1-C))}
}
function measures(s,x,q,E,lambda){
 let v=state(s,x,q),a=lambda*Math.sqrt(v.K),b=a/Math.sqrt(1-v.N2/(E*E));
 return {a,b,C:v.C,N2:v.N2}
}
function W(a,b){return a*a*(1-(a/b)**2)}
function bounds(a0,a1,b0,b1){
 assert(a0>0&&a0<=a1&&b0<=b1&&a1<b0,"separated box");
 let lo=Math.min(W(a0,b0),W(a1,b0)),x=Math.max(a0,Math.min(a1,b1/Math.sqrt(2))),hi=W(x,b1);
 let baseLo=a0*a0*(1-(a1/b0)**2),baseHi=a1*a1*(1-(a0/b1)**2);
 return {lo,hi,baseLo,baseHi,maxA:x}
}
function box(v,e){return [v.a*(1-e),v.a*(1+e),v.b*(1-e),v.b*(1+e)]}
let checks=0,paired=0,maxCompactnessError=0,maxLapseError=0,certified=0,notSeparated=0,strictGain=0,energies={},examples=[];
for(let s of [.06,.12,.18,.24,.3,1/3])for(let q of [1,2])for(let E of [1,2,5,20])for(let lambda of [.5,1,3]){
 let v1=measures(s,1,q,E,lambda),w1=W(v1.a,v1.b);
 for(let i=0;i<=16;i++){
  let x=i/16,v=measures(s,x,q,E,lambda),w=W(v.a,v.b),C=1-(1-s)*w1/w,N2=(1-s)*(1-(v.a/v.b)**2)/(1-(v1.a/v1.b)**2);
  let ce=Math.abs(C-v.C),ne=Math.abs(N2-v.N2);maxCompactnessError=Math.max(maxCompactnessError,ce);maxLapseError=Math.max(maxLapseError,ne);
  assert(ce<1e-11&&ne<1e-11,"noiseless inverse");checks++;
  for(let eta of [.0001,.001,.01]){
   let a=box(v,eta),b=box(v1,eta),r=energies[E]||(energies[E]={});
   let t=r[eta]||(r[eta]={certified:0,notSeparated:0,maxWidth:0});
   if(a[1]>=a[2]||b[1]>=b[2]){notSeparated++;t.notSeparated++;continue}
   let f=bounds(...a),g=bounds(...b);
   let lo=1-(1-s)*g.hi/f.lo,hi=1-(1-s)*g.lo/f.hi;
   let baseLo=1-(1-s)*g.baseHi/f.baseLo,baseHi=1-(1-s)*g.baseLo/f.baseHi;
   assert(lo<=v.C+1e-11&&hi>=v.C-1e-11,"true value excluded");
   assert(lo>=baseLo-1e-10&&hi<=baseHi+1e-10,"interval gain");
   if(hi-lo<baseHi-baseLo-1e-11)strictGain++;
   certified++;t.certified++;t.maxWidth=Math.max(t.maxWidth,hi-lo);
   if(s===.24&&q===1&&x===.5&&lambda===1&&eta===.001)examples.push({E,eta,C:v.C,lo,hi,baselineLo:baseLo,baselineHi:baseHi})
  }
 }
}
let grids=0,interiorMax=0,boxCount=0;
for(let a0 of [.2,.5,1,2])for(let w of [.1,.4,.9])for(let gap of [.05,.5,2])for(let h of [.1,.7,2]){
 let a1=a0+w,b0=a1+gap,b1=b0+h,f=bounds(a0,a1,b0,b1);boxCount++;
 if(f.maxA>a0&&f.maxA<a1)interiorMax++;
 assert(Math.abs(W(f.maxA,b1)-f.hi)<1e-12,"max witness");
 assert(Math.abs(Math.min(W(a0,b0),W(a1,b0))-f.lo)<1e-12,"min witness");
 for(let i=0;i<=16;i++)for(let j=0;j<=16;j++){
  let v=W(a0+(a1-a0)*i/16,b0+(b1-b0)*j/16);
  assert(v>=f.lo-1e-12&&v<=f.hi+1e-12,"grid bounds");grids++
 }
}
for(let s of [.06,.12,.18,.24,.3,1/3])for(let i=0;i<=16;i++){
 let x=i/16,a=measures(s,x,1,1,1),b=measures(s,x,2,1,1);
 assert(Math.abs(a.a-b.a)<1e-13,"null profile same");if(Math.abs(a.C-b.C)>1e-10)assert(Math.abs(a.b-b.b)>1e-12,"massive distinguished");paired++
}
console.log(JSON.stringify({checks,paired,maxCompactnessError,maxLapseError,certified,notSeparated,strictGain,energies,examples,boxCount,grids,interiorMax},null,2));
