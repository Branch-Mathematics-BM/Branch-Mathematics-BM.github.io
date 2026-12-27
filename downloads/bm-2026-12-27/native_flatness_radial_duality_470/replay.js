// Run 470: finite flatness, inversion symmetry and high-acceleration offset.
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const close=(a,b,e=1e-10)=>Math.abs(a-b)<=e*Math.max(1,Math.abs(a),Math.abs(b));
const s=(b,y)=>y*(b+y)/(1+y);
const r=(b,y)=>1/Math.sqrt(s(b,y));
const V=(b,y)=>Math.pow(y*(1+y)/(b+y),.25);
const alpha=(b,y)=>-(y*y+2*b*y+b)/(2*(y*y+2*y+b));
function inv(b,s){let z=s-b,h=Math.hypot(z,2*Math.sqrt(s));return z>=0?(z+h)/2:2*s/(h-z)}
function band(b,delta){
 if(delta>=.5)return {type:"all",lo:0,hi:null,rIn:0,rOut:null,width:null};
 if(delta<Math.sqrt(b)/2-1e-13)return {type:"empty"};
 if(delta<=0)return {type:"empty"};
 let k=(1-2*delta)/(1+2*delta),B=(1-b)/k-(1+b),disc=B*B-4*b;
 if(disc<0&&disc>-1e-12)disc=0;
 assert(disc>=0,"band root");
 let hi=(B+Math.sqrt(disc))/2,lo=b/hi;
 let rIn=r(b,hi),rOut=r(b,lo);
 return {type:Math.abs(disc)<1e-13?"point":"finite",lo,hi,rIn,rOut,width:rOut/rIn}
}
let counts={systems:0,exactCells:0,exactInside:0,exactNonemptyChecks:0,reciprocityChecks:0,numericCells:0,inverseChecks:0,derivativeChecks:0,offsetChecks:0,slopeMinChecks:0,bandCases:0,bandEndpointChecks:0,bandGridChecks:0,strictDeclines:0,monotonicWidthChecks:0};
let examples={},ledger=[];
const D=1000n,K=20n,E=100n;
// Exact rational independent tests: analytic slope via logarithmic derivative versus expanded quadratic.
const bs=[1,2,3,4,5,8,10,16,20,25,40,64,80,100,125,160,200,250,300,360,400,490,500,625,700,810,900,1000];
const ys=Array.from({length:200},(_,i)=>i+1).concat([400,1000,4000,20000]);
const ds=Array.from({length:50},(_,i)=>i);
for(let bi of bs){
 const B=BigInt(bi);let records=[];
 for(let yi of ys){
  const Y=BigInt(yi),den=(B*K+D*Y)*(K+Y),num=(D-B)*Y*K;
  const aN=D*Y*Y+2n*B*Y*K+B*K*K,aD=2n*(D*Y*Y+2n*D*Y*K+B*K*K);
  assert((den-num)*aD===aN*2n*(den+num),"exact derivative forms");
  // Reciprocity of dimensionless radius squared and normalized fourth power speed.
  const y2n=B*K,y2d=D*Y;
  function ratR2(n,d){return [D*d*(d+n),n*(B*d+D*n)]}
  function ratW(n,d){return [D*n*(d+n),d*(B*d+D*n)]}
  let [rn,rd]=ratR2(Y,K),[tn,td]=ratR2(y2n,y2d),[wn,wd]=ratW(Y,K),[vn,vd]=ratW(y2n,y2d);
  assert(rn*tn*B*B===rd*td*D*D,"exact r dual");
  assert(wn*vn===wd*vd,"exact speed dual");counts.reciprocityChecks+=2;
  let inside=[];
  for(let di of ds){
   const T=BigInt(di);let ok=(den-num)*E<=2n*T*(den+num);
   let poly=(E-2n*T)*(D*Y*Y+B*K*K)+((E-2n*T)*(D+B)-(E+2n*T)*(D-B))*Y*K;
   assert(ok===(poly<=0n),"exact quadratic");
   const exists=B*E*E<=4n*T*T*D;
   if(ok)assert(exists,"point implies band");
   if(ok){inside.push(di);counts.exactInside++}
   counts.exactCells++;counts.exactNonemptyChecks++;
  }
  records.push({yi,inside});
 }
 ledger.push({bi,records});
}
let numerical=[];
const bf=[0,1,1e-10,1e-8,1e-6,1e-4,.001,.01,.04,.09,.16,.25,.49,.81,.99];
for(let i=1;i<=90;i++)bf.push(Math.pow(10,-i/12));
for(let b of bf){
 counts.systems++;let cells=[],bands=[];
 for(let j=-110;j<=110;j++){
  let y=Math.pow(10,j/10),sv=s(b,y),rv=r(b,y),a=alpha(b,y),v=V(b,y),back=inv(b,sv);
  assert(Math.abs(back/y-1)<1e-11,"stable quadratic inverse");counts.inverseChecks++;
  // Difference of logs in radius as controlled central difference; large dynamic range.
  let h=1e-4,yp=inv(b,sv*Math.exp(-2*h)),ym=inv(b,sv*Math.exp(2*h));
  let diff=(Math.log(yp/ym)+2*h)/(4*h);
  assert(Math.abs(diff-a)<2e-8,"derivative numerical");counts.derivativeChecks++;
  let off=(1-b)*y/(1+y);
  assert(close(sv+off,y),"offset identity");counts.offsetChecks++;
  if(b>0){
   let y2=b/y;
   assert(close(rv*r(b,y2)*b,1)&&close(v*V(b,y2),1)&&close(a,alpha(b,y2)),"float dual");counts.reciprocityChecks+=3;
   assert(a<0,"strict decline");counts.strictDeclines++;
  }
  cells.push([j,y,sv,rv,v,a,back,diff,off]);counts.numericCells++;
 }
 if(b>0){let y=Math.sqrt(b);assert(close(alpha(b,y),-y/2)&&close(r(b,y),1/y)&&close(V(b,y),1),"pivot");counts.slopeMinChecks++;
  let previous=0;
  let tolerances=[.001,.005,.01,.02,.05,.1,.2,.3,.4,.49,Math.sqrt(b)/2].sort((a,b)=>a-b);
  for(let delta of tolerances){if(delta>=.5)continue;let z=band(b,delta);counts.bandCases++;
   let exists=b<=4*delta*delta+1e-14;
   assert((z.type!=="empty")===exists,"existence");
   if(z.type!=="empty"){
    assert(close(z.lo*z.hi,b)&&close(z.rIn*z.rOut*b,1),"root reciprocity");
    assert(Math.abs(alpha(b,z.lo)+delta)<1e-9&&Math.abs(alpha(b,z.hi)+delta)<1e-9,"band endpoints");counts.bandEndpointChecks+=2;
    assert(z.width>=previous-1e-8*Math.max(1,previous),"monotonic tolerance width");previous=z.width;counts.monotonicWidthChecks++;
   }
   for(let i=-80;i<=80;i++){let y=Math.sqrt(b)*Math.exp(i*.2),d=-alpha(b,y);
    if(Math.abs(d-delta)>1e-10){assert((d<=delta)===(z.type!=="empty"&&y>=z.lo&&y<=z.hi),"grid membership");counts.bandGridChecks++}
   }
   bands.push({delta,...z});
   if(b===.001&&delta===.05)examples.b001delta005={b,delta,...z,pivot:1/Math.sqrt(b),minSlopeAbs:Math.sqrt(b)/2};
  }
 }
 numerical.push({b,cells,bands});
}
examples.hardFlatness={tolerance:.01,maxB:4*.01*.01,epsilonFloorMustNotExceed:4*.01*.01};
console.log(JSON.stringify({run:470,counts,examples,dimensionless:"r/r_M; v/(GM a0)^1/4; g/a0",...(process.argv.includes("--full")?{exactLedger:ledger,numerical}:{} )}));
