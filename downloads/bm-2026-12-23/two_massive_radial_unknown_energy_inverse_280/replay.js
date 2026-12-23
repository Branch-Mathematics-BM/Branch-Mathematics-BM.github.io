// Run 280: recover static metric from two distinct unknown-energy massive profiles.
const assert=(v,m)=>{if(!v)throw Error(m)};
function state(s,x,q){
 let A=(q===1?1.5:1.875)*s,X=x*x,J=q===1?A*(1-X/3):A*(1-2*X/3+X*X/5);
 let C=X*J,N2=(1-s)**2/(1-C);return {C,N2,K:1/(N2*(1-C))}
}
function signals(s,x,q,E1,E2,lambda){
 let st=state(s,x,q),b1=lambda*Math.sqrt(st.K/(1-st.N2/(E1*E1))),b2=lambda*Math.sqrt(st.K/(1-st.N2/(E2*E2)));
 return {...st,b1,b2,z1:1/(b1*b1),z2:1/(b2*b2)}
}
function anchor(Csurf,center,surf){
 let n=1-Csurf,dd=surf.z1-surf.z2;
 let R=(center.z1-center.z2)/dd,Y=center.z1/R-surf.z1,N0=n*Math.sqrt(n*R);
 let B=Y/(1/N0-1/n);
 assert(B>0&&dd!==0,"invalid anchor");
 return {n,B,dd,lambda2:n**3/B,h1:1/n-surf.z1/B,h2:1/n-surf.z2/B,zs:surf.z1}
}
function recover(a,v){
 let R=(v.z1-v.z2)/a.dd,Y=v.z1/R-a.zs,N2=1/(1/a.n+Y/a.B),C=1-a.n*R*(a.n/N2)**2;
 return {C,N2}
}
let total=0,maxC=0,maxN=0,maxScaleRel=0,maxEnergyRel=0,groups={},uncertainOrder={},examples=[],derivative=[];
for(let s of [.005,.02,.06,.24,1/3])for(let q of [1,2])for(let [E1,E2] of [[2,1],[1.1,1],[2,1.999],[20,19.99]])for(let lambda of [.5,1,3]){
 let u=signals(s,0,q,E1,E2,lambda),v=signals(s,1,q,E1,E2,lambda),a=anchor(s,u,v);
 let name=E1+"/"+E2,g=groups[name]||(groups[name]={checks:0,maxC:0,maxRelativeScale:0,maxRelativeEnergy:0});
 let lerr=Math.abs(a.lambda2/(lambda*lambda)-1);
 let eerr=Math.max(Math.abs(1/(a.h1*E1*E1)-1),Math.abs(1/(a.h2*E2*E2)-1));
 maxScaleRel=Math.max(maxScaleRel,lerr);maxEnergyRel=Math.max(maxEnergyRel,eerr);g.maxRelativeScale=Math.max(g.maxRelativeScale,lerr);g.maxRelativeEnergy=Math.max(g.maxRelativeEnergy,eerr);
 for(let i=0;i<=32;i++){
  let x=i/32,w=signals(s,x,q,E1,E2,lambda),r=recover(a,w),ce=Math.abs(r.C-w.C),ne=Math.abs(r.N2-w.N2);
  assert(ce<1e-6&&ne<1e-6,"inverse failure");maxC=Math.max(maxC,ce);maxN=Math.max(maxN,ne);g.checks++;g.maxC=Math.max(g.maxC,ce);total++;
 }
 for(let eta of [.000001,.0001,.001]){
  let r=uncertainOrder[name]||(uncertainOrder[name]={}),t=r[eta]||(r[eta]={cases:0,uncertain:0});
  for(let w of [u,v]){
   t.cases++;
   // Exact sign range for z1-z2 under independent positive multiplicative b boxes.
   let lo=1/(w.b1*(1+eta))**2-1/(w.b2*(1-eta))**2,hi=1/(w.b1*(1-eta))**2-1/(w.b2*(1+eta))**2;
   assert(lo<=w.z1-w.z2&&hi>=w.z1-w.z2,"difference range");if(lo<=0)t.uncertain++
  }
 }
 if(s===.24&&q===1&&lambda===1){
  let w=signals(s,.5,q,E1,E2,lambda),r=recover(a,w);examples.push({E1,E2,actualC:w.C,recoveredC:r.C,recoveredN2:r.N2,lambda2:a.lambda2,h1:a.h1,h2:a.h2})
  for(let eps of [1e-2,1e-3,1e-4]){
   let w0=signals(s,1-eps,q,E1,E2,lambda),R=(w0.z1-w0.z2)/a.dd,Y=w0.z1/R-a.zs;
   let B=Y*(1-s)**2/(s*eps);
   derivative.push({E1,E2,eps,relativeSurfaceDerivativeAnchorError:Math.abs(B/a.B-1)})
  }
 }
}
console.log(JSON.stringify({total,maxC,maxN,maxScaleRel,maxEnergyRel,groups,uncertainOrder,examples,derivative},null,2));
