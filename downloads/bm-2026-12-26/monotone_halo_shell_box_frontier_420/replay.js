"use strict";
const rho0=.0101,R0=8200,A=[2200,1400,1200],lo=.0006,hi=.0094,pi=Math.PI;
const V=8*A.reduce((a,b)=>a*b,1);
const round=x=>Number(x.toPrecision(8));
function gl(n){let a=[];for(let i=0;i<n;i++){let z=Math.cos(pi*(i+.75)/(n+.5)),d;for(let j=0;j<20;j++){let p=1,q=0;for(let k=1;k<=n;k++){let r=q;q=p;p=((2*k-1)*z*q-(k-1)*r)/k}d=n*(z*p-q)/(z*z-1);let h=p/d;z-=h;if(Math.abs(h)<2e-15)break}a.push([(z+1)/2,1/((1-z*z)*d*d)])}return a}
function rays(n){const q=gl(n),out=[];for(let k=0;k<3;k++)for(const [u,w] of q)for(const [v,z] of q){let a=A[k],b=A[(k+1)%3],c=A[(k+2)%3];out.push([Math.hypot(a,b*u,c*v),8*a*b*c*w*z])}return out}
const grids=[24,48,96,192].map(rays);
function integral(s,t,g){if(t<=s)return 0;return (t**(3-g)-s**(3-g))/(3-g)}
function radial(s,t,g,b=0,h=g){const c=rho0*R0**g;return c*(b>0?b**(h-g)*integral(s,Math.min(t,b),h)+integral(Math.max(s,b),t,g):integral(s,t,g))}
const shell=(g,b,h)=>4*pi*radial(lo,hi,g,b,h);
const box=(g,b,h,I)=>grids[I].reduce((s,[r,w])=>s+w*radial(0,r,g,b,h)/r**3,0);
function pureFace(g,I){return grids[I].reduce((s,[r,w])=>s+w*rho0*(R0/r)**g/(3-g),0)}
function root(f,target,l=0,r=R0){if(f(l)<=target)return l;if(f(r)>target)return null;for(let k=0;k<60;k++){let m=(l+r)/2;if(f(m)>target)l=m;else r=m}return r}
function chk(x,msg){if(!x)throw Error(msg)}
let rows=[];let maxQuadrature=0,maxFormula=0;
for(const [g,b,h] of [[2,0,2],[2,30,1.5],[1.75,0,1.75],[1.5,0,1.5],[1.3,0,1.3],[2,30,0],[2,1200,0],[2,2400,0]]){
 let bs=grids.map((_,i)=>box(g,b,h,i));
 let s=shell(g,b,h);
 if(b<=Math.min(...A)){let expected=pureFace(g,3)+4*pi*rho0*R0**g*b**(3-g)*(1/(3-h)-1/(3-g));let e=Math.abs(bs[3]-expected)/bs[3];maxFormula=Math.max(maxFormula,e);chk(e<1e-10,"sphere correction")}
 maxQuadrature=Math.max(maxQuadrature,Math.abs(bs[3]-bs[2])/bs[3]);
 rows.push({g,b,h,shellMsun:round(s),boxMsun:round(bs[3]),quadratureBox:bs.map(round)});
}
let thresholds=[];
for(const densityScale of [.9,1,1.1,.0132/rho0])for(const g of [1.3,1.5,1.75,2]){
 const cap=3.7e9/densityScale,sc=5000/densityScale;
 const bB=root(b=>box(g,b,0,2),cap),bB2=root(b=>box(g,b,0,3),cap),bS=root(b=>shell(g,b,0),sc),bS1200=root(b=>shell(g,b,0),1200/densityScale);
 chk(bB!==null&&bB2!==null&&bS!==null,"root");
 let b=Math.max(bB2,bS);
 chk(box(g,b,0,3)<=cap*(1+1e-12)&&shell(g,b,0)<=sc*(1+1e-12),"joint");
 thresholds.push({density:round(rho0*densityScale),g,boxBreakPc:round(bB2),shellBreakPc:round(bS),shell1200BreakPc:round(bS1200),jointPc:round(b),boxRoot96Pc:round(bB),shellAtJoint:round(densityScale*shell(g,b,0)),boxAtJoint:round(densityScale*box(g,b,0,3))});
}
// Independent layer cake enumeration for normalized spherical volumes. The box contains the outer shell, and the tests use a larger spherical receiver as a separate exact integration oracle.
let layers=0,mixtures=0,sharp=0,feasibility=0,example=null;
for(let a=1;a<=4;a++)for(let z=a+1;z<=8;z++)for(let b=1;b<=12;b++)for(let R=z;R<=12;R++){
 const tstar=Math.min(b,z),s=t=>Math.max(0,Math.min(t,z)**3-a**3),m=t=>Math.min(t,R)**3,sl=s(tstar),ml=m(tstar);
 for(let t=1;t<=b;t++){if(sl)chk(m(t)*sl>=s(t)*ml,"layer ratio");else chk(s(t)===0,"no shell");layers++}
 for(let t=1;t<=b;t++)for(let u=1;u<=b;u++)for(let k=0;k<=3;k++)for(let l=0;l<=3;l++){
   let S=k*s(t)+l*s(u),M=k*m(t)+l*m(u);
   if(sl){chk(M*sl>=S*ml,"mixture");let rem=M*sl-S*ml;chk(S*ml+rem===M*sl,"construct"); if(rem===0&&S>0)sharp++;}else chk(S===0,"zero");
   mixtures++;
 }
 for(let S=0;S<=20;S++)for(let M=0;M<=20;M++){let ok=sl?M*sl>=S*ml:S===0;
 // Independent exact criterion by scanning all single contributing layers, then filling with radius-one layer, which is invisible in shell.
 let oracle=S===0;for(let t=1;t<=b;t++)if(s(t)>0&&M*s(t)>=S*m(t))oracle=true;
 chk(ok===oracle,"feasible");feasibility++}
}
// Direct midpoint volume rule for smooth cored profiles, independent of ray formula.
let direct=[];
for(const [g,b,h] of [[0,0,0],[2,1200,0],[1.5,2400,0],[2,2400,0]]){
 let n=64,sum=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){let r=Math.hypot(A[0]*(i+.5)/n,A[1]*(j+.5)/n,A[2]*(k+.5)/n);sum+=rho0*(R0/Math.max(r,b||r))**g}
 let m=sum*V/n**3,ref=box(g,b,h,3),err=Math.abs(m-ref)/ref;chk(err<.0002,"volume oracle");direct.push({g,b,midpointN:n,mass:round(m),rayMass:round(ref),relativeError:round(err)});
}
console.log(JSON.stringify({run:420,contract:{rho0,R0,boxHalfSidesPc:A,shellPc:[lo,hi],illustrativeCaps:[5000,3.7e9]},rows,thresholds,checks:{layers,mixtures,sharp,feasibility,midpointCells:4*64**3,maxQuadratureRelative:round(maxQuadrature),maxAnalyticCorrectionRelative:round(maxFormula)},direct}));
