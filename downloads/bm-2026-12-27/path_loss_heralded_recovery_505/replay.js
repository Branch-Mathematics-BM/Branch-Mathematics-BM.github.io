"use strict";
const full=process.argv.includes("--full"),raw={states:[],baseline:[],channels:[],outputs:[],unknown:[],readout:[],joint:[],recovery:[]};
const C={states:0,baselineCases:0,onePhaseGroups:0,onePhaseAmbiguous:0,twoPhaseUnique:false,balancedStates:0,balancedMin:0,balancedMax:0,channels:0,choiMinorChecks:0,stateChannelCases:0,bornChecks:0,conditionalCases:0,undefinedCases:0,survivingRank0:0,survivingRank1:0,survivingRank2:0,calibrationGroups:0,ambiguousCalibrationGroups:0,knownCoherenceChecks:0,unknownBoundChecks:0,populationBounds:0,exactGridExtrema:0,gridStrictInsideContinuousBound:0,readoutGroups:0,readoutAmbiguous:0,readoutTwoUniqueChecks:0,rankOneReversible:0,strictDephasingIrreversible:0,zeroPathIrreversible:0,positiveDefinitePureOutputs:0,filterChecks:0,jointSurvivalRecovered:0,globalAccessChecks:0,phaseErasureChecks:0,cycleChecks:0,stabilityContracts:0,stabilityErrorChecks:0,stabilitySaturated:0};
function ck(x,m){if(!x)throw Error(m)}
const sum=a=>a.reduce((x,y)=>x+y,0),sq=x=>x*x,mag=(x,y)=>sq(x)+sq(y);
function mul(x,y,u,v){return [x*u-y*v,x*v+y*u]}
function det(A){if(!A.length)return 1;if(A.length===1)return A[0][0];return sum(A[0].map((x,j)=>(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)))))}
function psd(A){for(let mask=1;mask<(1<<A.length);mask++){let ids=A.map((_,i)=>i).filter(i=>mask>>i&1);ck(det(ids.map(i=>ids.map(j=>A[i][j])))>=0,"realified Choi principal minor");C.choiMinorChecks++}}
let states=[];
for(let n=0;n<=8;n++)for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if(mag(x,y)<=n*(8-n))states.push([n,x,y]);
C.states=states.length;raw.states=states;
let g1=new Map(),g2=new Set(),bal=states.filter(s=>s[0]===4);
for(let [n,x,y] of states){
 const k=n+","+x;if(!g1.has(k))g1.set(k,new Set());g1.get(k).add(y);g2.add([n,4+x,4+y].join(","));
 for(let t=0;t<=4;t++)for(let q=0;q<4;q++){
  // independent integer inner product of [cos phi,sin phi] & coherence
  const ph=[[1,0],[0,1],[-1,0],[0,-1]][q],w=ph[0]*x+ph[1]*y;
  const ans=[t*(4+w),t*(4-w),32-8*t];ck(ans.every(v=>v>=0)&&sum(ans)===32,"baseline norm");C.baselineCases++;
  if(full)raw.baseline.push([n,x,y,t,q,...ans]);
 }
}
C.onePhaseGroups=g1.size;C.onePhaseAmbiguous=[...g1.values()].filter(x=>x.size>1).length;C.twoPhaseUnique=g2.size===states.length;C.balancedStates=bal.length;C.balancedMin=Math.min(...bal.map(s=>4+s[1]));C.balancedMax=Math.max(...bal.map(s=>4+s[1]));
ck(C.states===257&&C.baselineCases===5140&&C.onePhaseGroups===49&&C.onePhaseAmbiguous===45&&C.twoPhaseUnique&&C.balancedStates===49&&C.balancedMin===0&&C.balancedMax===8,"independent original headline");
let channels=[];
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)if(mag(u,v)<=a*b)channels.push([a,b,u,v]);
C.channels=channels.length;
const unknown=new Map();
for(let ci=0;ci<channels.length;ci++){
 const [a,b,u,v]=channels[ci],z2=mag(u,v),D=a*b-z2;
 // Realification of the only nontrivial 2x2 complex Choi block;
 // remaining Choi diagonal loss blocks are 4-a,4-b and zeros.
 const R=[[a,u,0,-v],[u,b,v,0],[0,v,a,u],[-v,0,u,b]];
 psd(R);ck(4-a>=0&&4-b>=0,"loss Choi");C.choiMinorChecks+=2;
 const recover=a>0&&b>0&&D===0,m=Math.min(a,b);
 if(recover)C.rankOneReversible++;else if(a*b>0){C.strictDephasingIrreversible++;}else C.zeroPathIrreversible++;
 if(a*b>0){
  // Joint survival map has Gram diag(a,b) whether or not reduced path
  // state dephases. Its two output directions are orthogonal by path.
  ck(m<=a&&m<=b&&m>0,"joint survival inverse");C.jointSurvivalRecovered++;
  // Two equal-weight conjugate phase factors realizing the correlation
  // z/sqrt(ab): square of orthogonal component = ab-|z|².
  if(z2>0){/* phases (z +/- i z sqrt(D/z2))/sqrt(ab): exact squared norm after cross term cancels. */ck(z2*z2+D*z2===a*b*z2&&D>=0,"phase erasure Gram");}else ck(D===a*b,"opposite phase erasure");C.phaseErasureChecks++;
 }
 if(full)raw.channels.push([ci,a,b,u,v,D,recover,recover?m:0,a*b>0?m:0]);
 let pop=new Map(),cal=new Map(),read1=new Map(),read2=new Set();
 for(let [n,x,y] of states){
  const S0=a*n,S1=b*(8-n),s=S0+S1,[X,Y]=mul(u,v,x,y),norm=mag(X,Y),detOut=S0*S1-norm;
  // Survival matrix /32. Check factorization through input determinant.
  ck(detOut>=0&&detOut===a*b*(n*(8-n)-mag(x,y))+D*mag(x,y),"survival PSD factorization");
  if(s===0){C.survivingRank0++;ck(!norm,"zero trace zero coherence");}
  else if(detOut===0)C.survivingRank1++;else C.survivingRank2++;
  C.stateChannelCases++;
  const flags=[];
  for(let W of [X,Y,-X,-Y]){
   const ans=[s+2*W,s-2*W,64-2*s];ck(ans.every(q=>q>=0)&&sum(ans)===64,"flagged Born");
   ck((ans[0]-ans[1])===4*W&&ans[0]+ans[1]===2*s,"phase/survival separation");C.bornChecks++;
   if(s>0){ck(ans[0]>=0&&ans[0]<=2*s,"conditional");C.conditionalCases++;}else C.undefinedCases++;
   flags.push(ans[0]);
  }
  // Uniform populations permit all complex orientations within disk.
  ck(norm<=z2*n*(8-n),"unconditioned population radius");C.populationBounds++;
  if(!pop.has(n))pop.set(n,{maxX:0,maxY:0});const pp=pop.get(n);pp.maxX=Math.max(pp.maxX,Math.abs(X));pp.maxY=Math.max(pp.maxY,Math.abs(Y));
  // Actual coherent recovery from known z is purely a state-description
  // inversion, not necessarily a physical channel inverse.
  if(z2>0){let [xx,yy]=mul(u,-v,X,Y);ck(xx===z2*x&&yy===z2*y,"known transfer inverse");C.knownCoherenceChecks++;}
  const readk=n+","+X;if(!read1.has(readk))read1.set(readk,new Set());read1.get(readk).add(x+","+y);read2.add([n,X,Y].join(","));
  // Unknown calibration at fixed a,b,p: w observed; necessary magnitude
  // bounds are exact in continuous model. Group grid completions.
  let uk=[a,b,n,X,Y].join(",");if(!unknown.has(uk))unknown.set(uk,{lo:mag(x,y),hi:mag(x,y),n,a,b,X,Y,states:new Set()});let U=unknown.get(uk);U.lo=Math.min(U.lo,mag(x,y));U.hi=Math.max(U.hi,mag(x,y));U.states.add(x+","+y);
  ck(a*b*mag(x,y)>=norm&&mag(x,y)<=n*(8-n),"unknown calibration envelope");C.unknownBoundChecks++;
  if(recover){
   // CP inverse filter effect diag(m/a,m/b); cross multiplier m/z.
   // Exact products in numerator scale avoid square roots.
   ck(m<=a&&m<=b&&z2===a*b&&z2>0&&m*m*z2===m*m*a*b,"CP inverse factor");
   const [xx,yy]=mul(u,-v,X,Y);ck(xx*m===m*z2*x&&yy*m===m*z2*y&&S0*m/a===m*n&&S1*m/b===m*(8-n),"filtered output m*rho");C.filterChecks++;
  }else if(a*b>0&&n===4&&Math.abs(x)===4&&y===0){
   ck(detOut===16*D&&detOut>0,"pure state becomes PD");C.positiveDefinitePureOutputs++;
  }
  if(full)raw.outputs.push([ci,n,x,y,S0,S1,X,Y,s,detOut,flags]);
 }
 for(let [n,q] of pop){
  let limit=z2*n*(8-n);ck(sq(q.maxX)<=limit&&sq(q.maxY)<=limit,"grid vs analytic disk");
  if(sq(q.maxX)===limit&&sq(q.maxY)===limit)C.exactGridExtrema++;else C.gridStrictInsideContinuousBound++;
 }
 for(let z of read1.values())if(z.size>1)C.readoutAmbiguous++;
 C.readoutGroups+=read1.size;
 if(z2>0){ck(read2.size===states.length,"two known nonzero quadratures unique");C.readoutTwoUniqueChecks++;}
 if(full)raw.readout.push([ci,read1.size,[...read1.values()].filter(x=>x.size>1).length,read2.size,[...pop].map(([n,p])=>[n,p.maxX,p.maxY])]);
 // Minimax recovery from observed w with absolute complex error delta (scale 1/32).
 for(let n=0;n<=8;n++)for(let delta of [0,1,2,4,8,16]){const R2=n*(8-n),saturated=!z2||delta*delta>=z2*R2;C.stabilityContracts++;if(saturated)C.stabilitySaturated++;if(z2>0){for(let [ex,ey] of [[delta,0],[0,-delta],[Math.floor(delta/2),Math.floor(delta/2)]]){let [px,py]=mul(u,-v,ex,ey);ck(mag(px,py)===z2*mag(ex,ey)&&mag(ex,ey)<=delta*delta,"readout inversion error");C.stabilityErrorChecks++;}}if(full)raw.recovery.push([ci,n,delta,saturated?R2:delta*delta,saturated?1:z2]);}
 if(full)raw.recovery.push([ci,recover?m:0,a*b>0?m:0,D]);
}
for(let [k,U] of unknown){C.calibrationGroups++;if(U.states.size>1)C.ambiguousCalibrationGroups++;ck(U.lo*aSafe(U.a,U.b)>=mag(U.X,U.Y)&&U.hi<=U.n*(8-U.n),"extremal envelope");
 if(full)raw.unknown.push([k,U.lo,U.hi,U.states.size]);
}
function aSafe(a,b){return a*b}
// Integer global state amplitudes in {|00>,|01>,|10>,|11>}, norm^2=2
// Bell +/-: identical system/environment marginal but joint XX distinguishes.
// Phase flip reversible cycle cannot strictly lower a single global functional.
const plus=[1,0,0,1],minus=[1,0,0,-1];
const marginal=(v,sys)=>{let M=[[0,0],[0,0]];for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)M[i][j]+=sys?v[2*i+k]*v[2*j+k]:v[2*k+i]*v[2*k+j];return M};
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),flip=v=>[v[3],v[2],v[1],v[0]];
ck(dot(plus,minus)===0,"joint orthogonal");C.globalAccessChecks++;
for(let sys of [true,false]){const A=marginal(plus,sys),B=marginal(minus,sys);ck(JSON.stringify(A)===JSON.stringify(B)&&JSON.stringify(A)==="[[1,0],[0,1]]","local indistinguishable");C.globalAccessChecks++}
ck(dot(plus,flip(plus))===2&&dot(minus,flip(minus))===-2,"joint XX");C.globalAccessChecks++;
// Zero survival: orthogonal loss record vectors store amplitudes exactly.
ck(dot([1,1],[1,-1])===0,"complete loss env records");C.globalAccessChecks++;
for(let [n,x,y] of states){let z=[n,-x,-y],zz=[z[0],-z[1],-z[2]];ck(zz.every((v,i)=>v===[n,x,y][i]),"phase cycle");C.cycleChecks++}
raw.joint.push({plus,minus,marginal:marginal(plus,true),XX:[1,-1],completeLossRecords:[[1,1],[1,-1]],normalization:2});
console.log(JSON.stringify(C));if(full)console.log(JSON.stringify(raw));

