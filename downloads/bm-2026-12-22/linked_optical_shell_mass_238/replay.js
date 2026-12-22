function bounds(a,b,u0,u1,v0,v1,J0,J1,A0,A1){
 const p=u0-v1,q=u1-v0,d=b-a;
 return {
  lo:d+p*(p>=0?A0:A1)+u0*J0,
  hi:d+q*(q>=0?A1:A0)+u1*J1,
  independentLo:d+u0*(A0+J0)-v1*A1,
  independentHi:d+u1*(A1+J1)-v0*A0
 };
}
function test(a,b,u0,u1,v0,v1,J0,J1,A0,A1){
 const r=bounds(a,b,u0,u1,v0,v1,J0,J1,A0,A1);
 let min=Infinity,max=-Infinity;
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)for(let k=0;k<5;k++)for(let l=0;l<5;l++){
  const u=u0+(u1-u0)*i/4,v=v0+(v1-v0)*j/4,J=J0+(J1-J0)*k/4,A=A0+(A1-A0)*l/4;
  const z=b-a+(u-v)*A+u*J;
  min=Math.min(min,z);max=Math.max(max,z);checks++;
 }
 const tol=1e-10*(1+Math.abs(min)+Math.abs(max)+Math.abs(r.independentLo)+Math.abs(r.independentHi));
 if(Math.abs(min-r.lo)>tol||Math.abs(max-r.hi)>tol||r.independentLo>r.lo+tol||r.independentHi<r.hi-tol)throw Error("bound");
 const w=r.hi-r.lo,W=r.independentHi-r.independentLo;
 if(W>w+tol)tighter++;
 cases++;
 return r;
}
let checks=0,cases=0,tighter=0,truthChecks=0,examples=[],maxReduction=0;
for(const s of [.05,.12,.24,.36,.5,.6]){
 const B=(1-s)**(-1.5),K=x=>B/Math.sqrt(1-s*x*x);
 const F=x=>-B*Math.sqrt(1-s*x*x)/x;
 for(const a of [.05,.1,.2,.35,.5,.7,.85])for(const h of [.001,.01,.025,.05,.1]){
  const b=a+h;
  for(const e of [.00001,.0001,.001,.01,.05,.15,.3]){
   const J=F(b)-F(a),I=F(1)-F(b),anchor=1/(1-s);
   const u=a*a/K(a),v=b*b/K(b);
   for(const endpointKnown of [false,true]){
    const f=endpointKnown?0:e;
    const r=test(a,b,u/(1+f),u/(1-f),v/(1+f),v/(1-f),J*(1-e),J*(1+e),anchor+I*(1-e),anchor+I*(1+e));
    const mass=s*(b**3-a**3),V=(b**3-a**3)/3;
    if(mass<r.lo-1e-10||mass>r.hi+1e-10)throw Error("constant density truth");
    truthChecks++;
    const ratio=(r.hi-r.lo)/(r.independentHi-r.independentLo);
    maxReduction=Math.max(maxReduction,1-ratio);
    if(s===.24&&a===.5&&e===.01&&[.001,.01,.1].includes(h)){
     examples.push({s,a,b,relativeIntegralBand:e,endpointKnown,trueDensity:3*s,linkedDensityInterval:[r.lo/V,r.hi/V],independentDensityInterval:[r.independentLo/V,r.independentHi/V],widthRatio:ratio});
    }
   }
  }
 }
}
// Additional box-valued controls span both signs of u-v, including exact cancellation.
for(const u of [.1,.5,1,2,3])for(const v of [.1,.5,1,2,3])for(const f of [0,.1,.5])for(const J of [.01,.5,2])for(const A of [.1,1,3]){
 test(.2,.8,u*(1-f),u*(1+f),v*(1-f),v*(1+f),J*.8,J*1.2,A*.9,A*1.1);
}
console.log(JSON.stringify({cases,checks,truthChecks,tighter,maxReduction,examples},null,2));
