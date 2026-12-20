"use strict";
const R=(a,b=1n)=>[a,b];
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const divide=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b;
const N=10000n,S=10n**16n,round=x=>Number(x.toFixed(9));
function checked(a,b,quad){
 const C=i=>quad?R(a*(5n*i*N-3n*i*i),2n*b*N*N):R(a*i,b*N);
 const num=i=>quad?R(a*(5n*N-3n*i),4n*b*N):R(a,2n*b);
 let lo=0n,hi=0n;
 for(let i=0n;i<N;i++){
   const j=i+1n,c0=C(i),c1=C(j),L=min(c0,c1);
   const U=quad&&6n*i<=5n*N&&5n*N<=6n*j?R(a*25n,b*24n):max(c0,c1);
   const l=divide(num(j),sub(R(1n),L)),u=divide(num(i),sub(R(1n),U));
   lo+=S*l[0]/(l[1]*N);hi+=(S*u[0]+u[1]*N-1n)/(u[1]*N);
 }
 const jlo=Number(lo)/Number(S),jhi=Number(hi)/Number(S),c=Number(a)/Number(b);
 let mid=0;
 for(let i=0;i<Number(N);i++){
  const t=(i+.5)/Number(N);
  const A=quad?(5*t-3*t*t)/2:t, B=quad?(5-3*t)/4:.5;
  mid+=c*B/(1-c*A)/Number(N);
 }
 if(mid<jlo||mid>jhi)throw Error("quadrature");
 const K=Math.sqrt(1-c),lower=K*Math.exp(-jhi/2),upper=K*Math.exp(-jlo/2);
 if(!quad){
    const closed=(1-c)**.75;
    if(closed<lower||closed>upper)throw Error("uniform solution");
 }
 return {jLoExact:[lo.toString(),S.toString()],jHiExact:[hi.toString(),S.toString()],rateApprox:round(K*Math.exp(-mid/2)),rateDisplayBracket:[Math.floor(lower*1e8)/1e8,Math.ceil(upper*1e8)/1e8]};
}
const cases=[[1n,5n],[2n,5n],[3n,5n],[16n,25n]].map(([a,b])=>{
 const uniform=checked(a,b,false),quadratic=checked(a,b,true);
 if(quadratic.rateDisplayBracket[1]>=uniform.rateDisplayBracket[0])throw Error("indistinguishable in bound");
 return {C:[a.toString(),b.toString()],uniform,quadratic};
});
console.log(JSON.stringify({models:cases.length*2,panels:80000,cases}));
