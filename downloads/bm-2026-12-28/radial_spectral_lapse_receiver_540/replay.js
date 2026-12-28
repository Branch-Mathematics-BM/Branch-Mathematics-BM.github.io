// Run540: exact radial spectral receiver. BigInt rationals and quadratic surd sign gates.
const full=process.argv.includes("--full"),stats={contracts:0,generated:0,rank:[0,0,0,0],inconsistent:0,nonpositive:0,knownRadius:0,unknownRadius:0,feasible:0,rejected:0,rankThreeRecovery:0,rest:0,moving:0,rankOne:0,constantDistinctB:0,quadratics:0,linearPoly:0,noReal:0,rationalRoots:0,irrationalRoots:0,candidates:0,admitted:0,multiple:0,signRejected:0,signUnknown:0,truthChecks:0,scaleChecks:0,rankOnePolynomialChecks:0,physicalChecks:0,sourceAngleChecks:0,numericChecks:0,maxRel:0};
const ck=(p,m)=>{if(!p)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]},Z=Q(0),O=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),sg=a=>a[0]<0n?-1:a[0]>0n?1:0,cmp=(a,b)=>sg(sub(a,b)),eq=(a,b)=>cmp(a,b)===0,num=a=>Number(a[0])/Number(a[1]),str=a=>a[1]===1n?String(a[0]):a.join("/");
function rref(A,b){let R=A.map((a,i)=>[...a,b[i]]),p=[],r=0;for(let j=0;j<3;j++){let k=R.findIndex((a,i)=>i>=r&&sg(a[j]));if(k<0)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(t=>div(t,v));for(let i=0;i<R.length;i++)if(i!==r&&sg(R[i][j])){let c=R[i][j];R[i]=R[i].map((t,l)=>sub(t,mul(c,R[r][l])))}p.push(j);r++}let bad=R.slice(r).some(a=>sg(a[3])),x=[Z,Z,Z];p.forEach((j,i)=>x[j]=R[i][3]);let K=[0,1,2].filter(j=>!p.includes(j)).map(j=>{let v=[Z,Z,Z];v[j]=O;p.forEach((k,i)=>v[k]=neg(R[i][j]));return v});return {r,bad,x,K}}
function isqrt(n){ck(n>=0n,"sqrt negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtQ(a){if(sg(a)<0)return null;let x=isqrt(a[0]),y=isqrt(a[1]);return x*x===a[0]&&y*y===a[1]?Q(x,y):null}
function field(D){const val=a=>[a,Z],plus=(x,y)=>[add(x[0],y[0]),add(x[1],y[1])],minus=(x,y)=>[sub(x[0],y[0]),sub(x[1],y[1])],times=(x,y)=>[add(mul(x[0],y[0]),mul(D,mul(x[1],y[1]))),add(mul(x[0],y[1]),mul(x[1],y[0]))],sign=x=>{let a=sg(x[0]),b=sg(x[1]);if(!b||!sg(D))return a;if(!a||a===b)return b;let d=cmp(sq(x[0]),mul(D,sq(x[1])));return d===0?0:d>0?a:b},approx=x=>num(x[0])+num(x[1])*Math.sqrt(num(D)),repr=x=>[str(x[0]),str(x[1]),str(D)];return {val,plus,minus,times,sign,approx,repr}}
function linear(obs){return rref(obs.map(a=>[mul(Q(2),a.z),Q(-1),neg(a.x)]),obs.map(a=>sq(a.z)))}
function admit(V,D,obs,r2){let f=field(D),[A,H,C]=V,S=f.minus(f.times(A,A),H),F=f.sign,rest=F(S)===0&&F(C)===0;if(F(A)<=0||F(H)<=0||F(S)<0||F(C)<0||!rest&&(!F(S)||!F(C)))return {ok:false,why:"structural"};if(r2&&F(f.minus(S,f.times(f.val(r2),f.times(H,C)))))return {ok:false,why:"radius"};
 let signs=[-1,1];for(let {x,z,s} of obs){let az=f.minus(A,f.val(z)),rad=f.minus(S,f.times(C,f.val(x)));if(F(rad)<0||F(f.minus(f.times(az,az),rad)))return {ok:false,why:"squared"};if(rest){if(F(az)||r2&&F(f.minus(f.times(H,f.val(r2)),f.val(x)))<0)return {ok:false,why:"rest-angle"}}
 else if(F(az)&&s!==0)signs=signs.filter(b=>b*s===F(az));stats.physicalChecks++}
 if(!rest&&!signs.length){stats.signRejected++;return {ok:false,why:"sign"}}
 if(rest)signs=[0];else if(signs.length===2)stats.signUnknown++;
 let a=f.approx(A),h=f.approx(H),c=f.approx(C),b2=Math.max(0,a*a-h),R2=rest?(r2?num(r2):null):b2/(h*c),alpha=1/Math.sqrt(h),vel=rest?0:Math.sqrt(b2)/a;
 if(obs.length&&a>0&&h>0&&(!rest&&c>0||rest)){for(let ob of obs){let n=rest?0:Math.sqrt(Math.max(0,1-c*num(ob.x)/b2)),b=signs[0]*Math.sqrt(b2),s=ob.s||Math.sign((a-num(ob.z))*b)||1,zz=a-b*s*n,err=Math.abs(zz-num(ob.z))/Math.max(1,Math.abs(num(ob.z)));if(Number.isFinite(err)){ck(err<2e-6,"numerical forward residual");stats.numericChecks++;stats.maxRel=Math.max(stats.maxRel,err)}}}
 return {ok:true,rest,signs,alpha,vel,R2,V:V.map(f.repr)}
}
function run(obs,r2,tag,truth=null){
 stats.contracts++;if(truth)stats.generated++;if(r2)stats.knownRadius++;else stats.unknownRadius++;let R=linear(obs),rank=R.r;stats.rank[rank]++;let row={tag,obs:obs.map(a=>[str(a.x),str(a.z),a.s]),r2:r2?str(r2):null,rank};if(R.bad){stats.inconsistent++;stats.rejected++;row.result="inconsistent";ck(!truth,"generated inconsistency");if(full)console.log(JSON.stringify(row));return row}
 if(obs.some(a=>sg(a.z)<=0||sg(a.x)<0)){stats.nonpositive++;stats.rejected++;row.result="nonpositive";ck(!truth,"generated positivity");if(full)console.log(JSON.stringify(row));return row}
 if(r2&&obs.some(a=>cmp(mul(r2,sq(a.z)),a.x)<0)){stats.rejected++;row.result="transverse-bound";ck(!truth,"generated transverse");if(full)console.log(JSON.stringify(row));return row}
 const f=field(Z),out=[];let parameterCaseFeasible=false;
 function take(V,D){stats.candidates++;let a=admit(V,D,obs,r2);if(a.ok){stats.admitted++;if(a.rest)stats.rest++;else stats.moving++;out.push(a)}}
 if(rank===3){take(R.x.map(f.val),Z);if(truth){ck(out.length===1&&R.x.every((x,i)=>eq(x,truth.V[i])),"rank3 recovery");stats.rankThreeRecovery++}}
 else if(rank===1){stats.rankOne++;let z=obs[0].z,x=obs[0].x; // identical (x,z) pairs; rest need not pass at known r but tangent construction always works after transverse bound.
  if(r2&&cmp(mul(sq(z),r2),x)<0){}else{parameterCaseFeasible=true;row.single={minRadius2:str(div(x,sq(z))),note:"existence gate; not a uniqueness claim"}}
 }else if(obs.every(a=>eq(a.z,obs[0].z))){stats.constantDistinctB++;let z=obs[0].z;take([z,sq(z),Z].map(f.val),Z)}
 else if(r2){let [a,h,c]=R.x,[u,v,w]=R.K[0],p2=sub(sq(u),mul(r2,mul(v,w))),p1=sub(sub(mul(Q(2),mul(a,u)),v),mul(r2,add(mul(h,w),mul(v,c)))),p0=sub(sub(sq(a),h),mul(r2,mul(h,c)));row.poly=[p2,p1,p0].map(str);
  if(!sg(p2)){stats.linearPoly++;ck(sg(p1)||sg(p0),"identically zero distinct z polynomial");if(sg(p1)){let t=div(neg(p0),p1);take(R.x.map((x,i)=>f.val(add(x,mul(R.K[0][i],t)))),Z)}}
  else{stats.quadratics++;let D=sub(sq(p1),mul(Q(4),mul(p2,p0)));if(sg(D)<0)stats.noReal++;else{let root=sqrtQ(D),base=div(neg(p1),mul(Q(2),p2)),d=div(O,mul(Q(2),p2));for(let sign of sg(D)?[-1,1]:[1]){let coef=mul(Q(sign),d);if(root){stats.rationalRoots++;let t=add(base,mul(coef,root));take(R.x.map((x,i)=>f.val(add(x,mul(R.K[0][i],t)))),Z)}else{stats.irrationalRoots++;take(R.x.map((x,i)=>[add(x,mul(R.K[0][i],base)),mul(R.K[0][i],coef)]),D)}}}}
 }else{
  // Distinct z and rank2, unknown r: physical affine parameter domain derived in proof.
  // A−z sign constraints linear; D = (A−z)^2+C*x when squared holds.
  // exact breakpoints of A,H,C,A-z along line, then test open intervals/points.
  let [a,h,c]=R.x,[u,v,w]=R.K[0],cuts=[];for(let [m,k] of [[a,u],[h,v],[c,w],...obs.map(o=>[sub(a,o.z),u])])if(sg(k))cuts.push(div(neg(m),k));
  cuts=cuts.sort(cmp).filter((x,i,L)=>!i||!eq(x,L[i-1]));let test=cuts.slice();if(!cuts.length)test.push(Z);else{test.push(sub(cuts[0],O),add(cuts.at(-1),O));for(let i=1;i<cuts.length;i++)test.push(div(add(cuts[i-1],cuts[i]),Q(2)))}
  for(let t of test){let v=R.x.map((x,i)=>f.val(add(x,mul(R.K[0][i],t))));take(v,Z)}
  row.cuts=cuts.map(str);row.sampledParameterCells=true;parameterCaseFeasible=out.length>0;
 }
 let ok=parameterCaseFeasible||out.length>0;if(ok)stats.feasible++;else stats.rejected++;if(rank===2&&r2&&out.length>1)stats.multiple++;row.result=ok?"feasible":"rejected";row.candidates=out;row.parameterCaseFeasible=parameterCaseFeasible;
 if(truth){ck(ok,"generated receiver rejected");let tv=truth.V.map(f.val);ck(admit(tv,Z,obs,r2).ok,"truth forward physical gate");stats.truthChecks++;if(rank===1&&r2){let [A,H,C]=truth.V,k=div(obs[0].x,r2),z=obs[0].z;ck(eq(add(sub(mul(div(k,H),sq(A)),mul(Q(2),mul(A,z))),add(sq(z),sub(H,k))),Z),"rank-one polynomial");stats.rankOnePolynomialChecks++}if(rank===2&&r2&&!obs.every(a=>eq(a.z,obs[0].z)))ck(out.some(a=>a.V.every((x,i)=>x[0]===str(truth.V[i])&&x[1]==="0")),"known truth root absent");if(rank===3){for(let scale of [Q(2),Q(3,5)]){let z2=obs.map(a=>({...a,z:mul(a.z,scale)})),L=linear(z2),expect=[mul(truth.V[0],scale),mul(truth.V[1],sq(scale)),mul(truth.V[2],sq(scale))];ck(!L.bad&&L.x.every((x,i)=>eq(x,expect[i])),"calibration scaling");let [a,h,c]=truth.V,[aa,hh,cc]=L.x,rr=div(sub(sq(a),h),mul(h,c)),rr2=div(sub(sq(aa),hh),mul(hh,cc));ck(eq(rr2,div(rr,sq(scale)))&&eq(div(sub(sq(a),h),sq(a)),div(sub(sq(aa),hh),sq(aa))),"scale radius velocity");stats.scaleChecks++}}}
 if(full)console.log(JSON.stringify(row));return row;
}
const angles=[[O,Z,1],[Q(3,5),Q(4,5),1],[Q(4,5),Q(3,5),1],[Z,O,1],[Q(3,5),Q(4,5),-1],[Q(4,5),Q(3,5),-1],[O,Z,-1]];
function fixture(alpha,r,t,ix,signs=true){let gam=div(add(O,sq(t)),sub(O,sq(t))),gv=div(mul(Q(2),t),sub(O,sq(t))),A=div(gam,alpha),B=div(gv,alpha),H=div(O,sq(alpha)),C=div(sq(B),mul(H,sq(r)));let obs=ix.map(i=>{let [n,sn,s]=angles[i];ck(eq(add(sq(n),sq(sn)),O),"angle");let x=sq(div(mul(r,sn),alpha)),z=sub(A,mul(B,mul(Q(s),n)));ck(eq(sub(sq(sub(A,z)),sub(sq(B),mul(C,x))),Z),"source angle");stats.sourceAngleChecks++;return {x,z,s:signs?s:0}});return {obs,V:[A,H,C]}}
let ex=fixture(O,Q(5),Q(1,2),[1,4]);let rr=run(ex.obs,Q(25),"explicit-two-known-radius",ex);ck(rr.candidates.length===2,"two branches");run(ex.obs,null,"explicit-two-unknown-radius",ex);let sx=fixture(O,Q(5),Q(1,2),[0,1,2]);let bad=sx.obs.map(o=>({...o}));bad[1].s=-bad[1].s;ck(run(bad,Q(25),"explicit-wrong-sign").result==="rejected","square-only false accept");run([{x:Q(1),z:Z,s:1}],Q(25),"nonpositive-control");run([{x:Q(9),z:Q(1),s:1}],Q(4),"transverse-control");
for(let alpha of [Q(1,2),Q(3,4),O,Q(3,2)])for(let r of [Q(2),Q(5)])for(let t of [Z,Q(1,4),Q(1,2),Q(-1,3)])for(let ix of [[0],[0,6],[1,4],[1,2],[0,1,2],[0,1,4],[1,3,6],[1,1,4],[0,1,2,3,4,5,6]]){let f=fixture(alpha,r,t,ix);run(f.obs,sq(r),"generated-known",f);run(f.obs,null,"generated-unknown",f);if(ix.length>=3){let a=f.obs.map(o=>({...o,s:0}));run(a,null,"unknown-sign",f)}}
let seed=540;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
for(let i=0;i<1600;i++){let n=1+rnd(5),obs=Array.from({length:n},()=>({x:Q(rnd(17),4),z:Q(rnd(20)+1,5),s:rnd(3)-1}));run(obs,i%2?Q(1+rnd(20),4):null,"arbitrary");}
for(let i=0;i<400;i++){let r=Q(2+rnd(9),2),a=Q(1+rnd(7),4),t=Q(rnd(7)-3,5),f=fixture(a,r,t,[0,1,2,4]);let obs=f.obs.map(o=>({...o}));obs[rnd(obs.length)].z=add(obs[rnd(obs.length)].z,Q(1,7));run(obs,sq(r),"altered")}
console.log(JSON.stringify({run:540,stats}));

