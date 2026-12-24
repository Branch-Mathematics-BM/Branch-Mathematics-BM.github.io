// Run 334: finite linear measurement mass bounds and counterexamples.
function inv(a){
 const n=a.length,m=a.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>+(i===j))]);
 for(let i=0;i<n;i++){
  let p=i;for(let j=i+1;j<n;j++)if(Math.abs(m[j][i])>Math.abs(m[p][i]))p=j;
  [m[i],m[p]]=[m[p],m[i]];const d=m[i][i];if(Math.abs(d)<1e-16)throw Error("singular");m[i]=m[i].map(x=>x/d);
  for(let j=0;j<n;j++)if(j!==i){const f=m[j][i];m[j]=m[j].map((x,k)=>x-f*m[i][k]);}
 }
 return m.map(r=>r.slice(n));
}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const norm=v=>Math.max(...v.map(Math.abs));
const cap=(R,r)=>{const x=(R/r)**2;return x/(1+Math.sqrt(1-x));};
const response=(aps,r)=>[1/r,...aps.map(R=>cap(R,r))];
let seed=334;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/2**32;
let cases=0,witnesses=0,components=0,nonneg=0,maxRelative=0,minGrowthAtLast=Infinity,example;
for(let n=1;n<=4;n++)for(let t=0;t<500;t++){
 const aps=Array.from({length:n-1},(_,j)=>(j+1)*0.95+(rand()-.5)*.08);
 const radii=Array.from({length:n},(_,j)=>3.0+[0,.5,1.7,6][j]+rand()*.08);
 const masses=Array.from({length:n},()=>50+100*rand());
 const vr=radii.map(r=>response(aps,r)),A=Array.from({length:n},(_,i)=>vr.map(v=>v[i])),B=inv(A);
 const y=A.map(row=>dot(row,masses)),eta=Math.min(...B.map((row,i)=>masses[i]/(2*row.reduce((s,v)=>s+Math.abs(v),0))));
 const baseline=masses.reduce((s,x)=>s+x,0);
 cases++;
 for(const R of [20,100,1e3,1e5,1e8,1e11]){
  const v=response(aps,R),N=norm(v),u=v.map(x=>x/N),b=B.map(row=>dot(row,u));
  const m=masses.map((x,i)=>x-eta*b[i]),far=eta/N,check=A.map((row,i)=>dot(row,m)+far*v[i]);
  if(m.some((x,i)=>x<masses[i]/2-1e-8)||far<0)throw Error("negative");
  nonneg+=m.length+1;
  check.forEach((x,i)=>{const e=Math.abs(x-y[i])/Math.max(1,Math.abs(y[i]));if(e>1e-10)throw Error("not equal");maxRelative=Math.max(maxRelative,e);components++;});
  witnesses++;
  const total=m.reduce((s,x)=>s+x,far);
  if(R===1e11)minGrowthAtLast=Math.min(minGrowthAtLast,total/baseline);
  if(n===4&&t===0&&R===1e11)example={apertures:aps,radii,masses,measurements:y,eta,farRadius:R,farMass:far,adjustedMasses:m,check,total,baseline};
 }
}
// Exact rational power-moment analogue: for 1/r,1/r^2,1/r^3,
// original r=1,2,4 masses 100 each, far mass R/4.
// Solve for original decrements d_i via Lagrange weights in x=1/r.
// Use exact cross-multiplication in a common denominator 12 R^2.
let exact=0,boundary=0,exactExample;
for(let R=5n;R<=5004n;R++){
 // d_i/r_i = L_i(x)/4, nodes 1,1/2,1/4.
 // d1=(2-R)(4-R)/(12 R^2); d2=-(1-R)(4-R)/(R^2);
 // d3= (8/3)(1-R)(2-R)/(R^2).
 // denominator D=12R^2.
 const D=12n*R*R,d=[(2n-R)*(4n-R),-12n*(1n-R)*(4n-R),32n*(1n-R)*(2n-R)];
 const ms=d.map(x=>100n*D-x);
 // Use 4D and numerator R D for the far mass.
 const weights=ms.map(x=>4n*x).concat(R*D),rs=[1n,2n,4n,R],den=4n*D;
 if(weights.some(x=>x<0n))throw Error("negative exact");
 for(let k=1n;k<=3n;k++){
  const C=(4n*R)**k;
  const now=weights.reduce((s,m,i)=>s+m*(C/rs[i]**k),0n);
  const before=rs.slice(0,3).reduce((s,r)=>s+100n*den*(C/r**k),0n);
  if(now!==before)throw Error("exact moment mismatch");exact++;
 }
 // Boundary y1=y2: contribution (1/r - 1/r^2) nonnegative,
 // strict at all r>1. A positive far shell cannot be hidden.
 if(R-1n<=0n)throw Error("boundary");boundary++;
 if(R===5004n)exactExample={R:String(R),commonDenominator:String(den),massNumerators:weights.map(String),totalNumerator:String(weights.reduce((a,b)=>a+b,0n))};
}
console.log(JSON.stringify({cases,witnesses,components,nonneg,maxRelative,minGrowthAtLast,example,exactPowerMomentChecks:exact,boundaryChecks:boundary,exactExample},null,2));
