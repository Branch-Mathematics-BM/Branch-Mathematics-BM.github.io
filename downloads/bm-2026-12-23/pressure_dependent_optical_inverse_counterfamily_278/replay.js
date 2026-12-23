// Run 278: constant-optical static anisotropic pressure counterfamily.
const assert=(v,msg)=>{if(!v)throw Error(msg)};
function state(s,x,q){
 let A=(q===1?1.5:1.875)*s, X=x*x;
 let P=q===1?A*(1-X):A*(1-X)**2;
 let Pd=q===1?-2*A*x:-4*A*x*(1-X);
 let J=q===1?A*(1-X/3):A*(1-2*X/3+X*X/5); // integral_0^x P / x
 let C=X*J,Cp=x*(J+P),Cpp=2*P+x*Pd,D=2*J+P;
 let N2=(1-s)**2/(1-C),K=1/(N2*(1-C)),PhiP=Cp/(2*(1-C)),PhiPP=Cpp/(2*(1-C))+Cp*Cp/(2*(1-C)**2);
 let T=P+x/2*(Pd+(D+P)*PhiP);
 let PhiOver=x===0?A:PhiP/x,COver=x===0?2*A:Cp/x;
 let angular=(1-C)*(PhiPP+PhiP**2+PhiOver)-Cp*PhiP/2-COver/2;
 let radial=2*(1-C)*PhiOver-(x===0?A:C/X);
 return {A,P,D,T,C,Cp,N2,K,PhiP,angular,radial}
}
let checks=0,paired=0,maxOpticalError=0,maxAngularResidual=0,maxRadialResidual=0,maxCompactness=0,maxRadialPressureRatio=0,maxTangentialPressureRatio=0,minDensity=Infinity,examples=[];
for(let j=1;j<=40;j++){
 let s=j/120;
 for(let i=0;i<=256;i++){
  let x=i/256,a=state(s,x,1),b=state(s,x,2);paired++;
  for(let v of [a,b]){
   assert(v.C>=0&&v.C<1&&v.D>0&&v.P>=0,"regularity/positivity");
   assert(Math.abs(v.P)<=v.D+1e-12&&Math.abs(v.T)<=v.D+1e-12,"dominant energy");
   let kerr=Math.abs(v.K-(1-s)**-2);maxOpticalError=Math.max(maxOpticalError,kerr);
   let rerr=Math.abs(v.radial-v.P),terr=Math.abs(v.angular-v.T);maxRadialResidual=Math.max(maxRadialResidual,rerr);maxAngularResidual=Math.max(maxAngularResidual,terr);
   assert(kerr<1e-13&&rerr<1e-12&&terr<1e-12,"Einstein residual");
   maxCompactness=Math.max(maxCompactness,v.C);minDensity=Math.min(minDensity,v.D);maxRadialPressureRatio=Math.max(maxRadialPressureRatio,Math.abs(v.P/v.D));maxTangentialPressureRatio=Math.max(maxTangentialPressureRatio,Math.abs(v.T/v.D));checks++;
  }
  assert(Math.abs(a.K-b.K)<1e-13,"optical mismatch");
  if(i===0){assert(Math.abs(b.D/a.D-1.25)<1e-13&&a.T===a.P&&b.T===b.P,"center")}
  if(i===256)for(let v of [a,b])assert(Math.abs(v.C-s)<1e-13&&Math.abs(v.N2-(1-s))<1e-13&&v.P===0&&Math.abs(v.PhiP-s/(2*(1-s)))<1e-13,"boundary matching");
 }
}
for(let x of [0,0.25,0.5,0.75,1]){
 let s=0.24,a=state(s,x,1),b=state(s,x,2);
 examples.push({x,C1:a.C,C2:b.C,scaledDensity1:a.D,scaledDensity2:b.D,radialPressure1:a.P,radialPressure2:b.P,tangentialPressure1:a.T,tangentialPressure2:b.T,opticalFactor:a.K})
}
console.log(JSON.stringify({checks,paired,maxOpticalError,maxAngularResidual,maxRadialResidual,maxCompactness,minDensity,maxRadialPressureRatio,maxTangentialPressureRatio,centralDensityRatio:1.25,examples},null,2));
