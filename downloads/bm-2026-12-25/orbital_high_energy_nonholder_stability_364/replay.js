"use strict";
const L2=1/8,L=Math.sqrt(L2);
function bin(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function setup(m){
 const co=Array.from({length:m+1},(_,j)=>(j%2?-1n:1n)*bin(m,j));
 const max=bin(m,Math.floor(m/2)),a=co.map(x=>Number(x)/Number(max));
 const w=1/(m+2),delta=1e-6*w*w,centers=a.map((_,j)=>1+3*(j+1)*w);
 return {m,co,max,a,w,delta,centers};
}
function hval(f,y){
 let j=Math.round((y-1)/(3*f.w))-1;
 if(j<0||j>f.m)return [0,0,0];
 let z=(y-f.centers[j])/f.w;if(Math.abs(z)>=1)return [0,0,0];
 let u=1-z*z,A=f.a[j];
 return [A*u*u*u,A*(-6*z*u*u)/f.w,A*(-6*u*u+24*z*z*u)/(f.w*f.w)]
}
function profile(f,y,sign){
 let [h,hp,hpp]=hval(f,y),d=f.delta/2,b=d*y*h,bp=d*(h+y*hp),bpp=d*(2*hp+y*hpp);
 let s=Math.sqrt(y+b*b),sp=(1+2*b*bp)/(2*s),spp=(bp*bp+b*bpp)/s-(1+2*b*bp)**2/(4*s**3);
 let r=s+sign*b,rp=sp+sign*bp,rpp=spp+sign*bpp,Up=1/rp,Upp=-rpp/rp**3;
 let mass=r*r*Up+L2/r,lap=2*Up/r+Upp-L2/r**4;
 return {r,rp,rpp,Up,Upp,mass,lap,phi:y-L2/(2*r*r)}
}
function inv(f,r,sign){
 let a=1,b=4;for(let i=0;i<60;i++){let c=(a+b)/2;if(profile(f,c,sign).r<r)a=c;else b=c}return (a+b)/2
}
function tail(q,j){return q**j*((j+1)/(1-q)+q/(1-q)**2)}
function bounds(f,E){
 let z=E-2.5,q=1.5/z;
 return [f.delta*12/(2*Math.SQRT2*z**1.5)*tail(q,f.m-1),L*f.delta*3/(2*Math.SQRT2*z**1.5)*tail(q,f.m)];
}
function simpsonBumps(f,E,N){
 let T=0,A=0;
 // Integrate the exact signed differences after integration by parts, not a difference of two large quadratures.
 for(let j=0;j<=f.m;j++){
   let t=0,a=0;
   for(let k=0;k<=N;k++){
     let z=-1+2*k/N,y=f.centers[j]+f.w*z,b=(1-z*z)**3/(E-y)**1.5,weight=k===0||k===N?1:k%2?4:2;
     t+=weight*b*y;a+=weight*b
   }
   T+=f.a[j]*t;A+=f.a[j]*a
 }
 let fac=-f.delta*f.w*(2/N)/3/(2*Math.SQRT2);
 return [fac*T,L*fac*A]
}
let counts={families:0,exactMomentIdentities:0,profileChecks:0,boundaryChecks:0,inverseSeparationChecks:0,spectrumChecks:0,quadratureRefinements:0,aboveRoundoff:0},out=[],minLap=Infinity,maxLap=-Infinity,minRp=Infinity,maxRpp=-Infinity;
for(let m=1;m<=48;m++){
 const f=setup(m);counts.families++;
 // Common center denominator m+2; vanishing sums for monomials in center numerators suffice for every bump moment.
 for(let j=0;j<m;j++){
   let z=f.co.reduce((s,a,i)=>s+a*BigInt(m+2+3*(i+1))**BigInt(j),0n);
   if(z!==0n)throw Error("center moments");counts.exactMomentIdentities++
 }
 const g=[];
 for(let x=0;x<=2000;x++)g.push(1+3*x/2000);
 for(let c of f.centers)for(let j=0;j<=16;j++)g.push(c+f.w*(-1+j/8));
 for(let y of g)for(let sign of [-1,1]){
   let p=profile(f,y,sign);if(p.rp<=.248||p.rp>=.502||p.rpp>=0||p.lap<=0||p.lap>=30||!(p.mass>0))throw Error("physical bounds");
   counts.profileChecks++;minLap=Math.min(minLap,p.lap);maxLap=Math.max(maxLap,p.lap);minRp=Math.min(minRp,p.rp);maxRpp=Math.max(maxRpp,p.rpp)
 }
 for(let y of [1,4])for(let sign of [-1,1]){
   let p=profile(f,y,sign),r=Math.sqrt(y),M=2*r**3+L2/r;
   if(Math.abs(p.r-r)>1e-14||Math.abs(p.mass-M)>1e-13||Math.abs(p.phi-(y-L2/(2*y)))>1e-14)throw Error("boundary");
   counts.boundaryChecks++;
 }
 let y=f.centers[Math.floor(m/2)],r=profile(f,y,1).r,gap=Math.abs(y-inv(f,r,-1));
 if(gap<f.delta)throw Error("separation");counts.inverseSeparationChecks++;
 let Edata=[];
 for(let E of [8,10,12,16,32,64]){
   let B=bounds(f,E),v=simpsonBumps(f,E,128),v2=simpsonBumps(f,E,256);
   for(let j=0;j<2;j++){
     // Finite direct quadrature is only a floating check; cancellation below this guard cannot confirm the bound numerically.
     let tol=1e-13*f.delta;
     if(Math.abs(v2[j])>B[j]+tol||Math.abs(v[j]-v2[j])>Math.max(tol,B[j]*1e-6))throw Error("spectrum");
     if(B[j]>tol)counts.aboveRoundoff++;
     counts.spectrumChecks++;counts.quadratureRefinements++;
   }
   Edata.push({E,bounds:B,signedQuadrature:v2,refinementChange:v2.map((x,j)=>Math.abs(x-v[j]))})
 }
 out.push({m,delta:f.delta,potentialGapAtCommonRadius:gap,energy:Edata});
}
let result={counts,extrema:{minLap,maxLap,minRp,maxRpp},examples:out.filter(x=>[1,4,8,16,32,48].includes(x.m)),families:out.map(x=>({m:x.m,delta:x.delta,potentialGapAtCommonRadius:x.potentialGapAtCommonRadius,E8:x.energy[0]}))};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.fullEnergyTable=out;
console.log(JSON.stringify(result));
