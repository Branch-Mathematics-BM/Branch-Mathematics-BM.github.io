// Run 519. Synthetic static spherical GR contract, G=c=R=1.
// node replay.js [--full]; no external data or dependencies.
const full=process.argv.includes('--full'), rec=[];
function assert(c,m){if(!c)throw Error(m)}
let jet=0,dec=0,radial=0,active=0,unitFail=0,checks=0,match=0,maxCurv=0,maxOde=0,maxQuad=0;
function stress(be,b,s){return [1-b-s,(1+2*be)*b-1,be*be*b+(1+be)*s/2]}
function bound(be,b){return Math.min(2*be*b,2*(1-(1+be*be)*b)/(3+be))}
function allBound(be,b){return Math.min(bound(be,b),2-2*(1+be)*b,2*(1-(1-be*be)*b)/(1-be))}
function frontier(be,r){
 const br=1/(1+2*be),bs=br/(1+be),k=2*(1+be*be)/(3+be),
 gap=be*(2-be)/((1+be*be)*(1+2*be)),rc=Math.exp(Math.log((2-be)*(1+be)/(3+be))/k);
 let b,s;
 if(r>=rc){b=br-gap*Math.expm1(-k*Math.log(r));s=k*gap*Math.exp(-k*Math.log(r))}
 else{b=bs*Math.exp(2*be*Math.log(r/rc));s=2*be*b}
 return {b,s,rc,br,bs,k,gap}
}
// Exact integer DEC gate: stress in common denominator 2*q*q*n*l.
// Independent comparison to the cleared four derivative inequalities.
for(let q=2;q<=15;q++)for(let p=1;p<q;p++)for(let m=1;m<=30;m++){
 let n=30,l=15, row={p,q,m,n,accepted:[],active:null};
 const rho0=2*q*q*l*(n-m),pr=2*q*l*((q+2*p)*m-q*n),
 pt0=2*p*p*m*l,ptk=q*(q+p)*n;
 const inside=(q+2*p)*m<=q*n;
 if(inside){
  // compare two candidate fractions s <= 2*p*m/(q*n), etc.
  const x=2*p*m*(3*q+p),y=2*(q*q*n-(q*q+p*p)*m);
  row.active=x<y?'radial':x>y?'tangent':'both';
  active++;
  assert(2*p*m<=2*q*n-2*(q+p)*m,'radial redundant');
  assert((q*q*n-(q*q-p*p)*m)*(3*q+p)>=(q*q*n-(q*q+p*p)*m)*(q-p),'tangent redundant');
 }
 for(let k=-30;k<=30;k++){
  const rho=rho0-2*q*q*n*k,pt=pt0+ptk*k;
  const a=rho>=Math.abs(pr)&&rho>=Math.abs(pt);
  const f1=q*n*k<=2*p*m*l,
    f2=q*n*k<=2*(q*n-(q+p)*m)*l,
    f3=q*(q-p)*n*k<=2*(q*q*n-(q*q-p*p)*m)*l,
    f4=q*(3*q+p)*n*k<=2*(q*q*n-(q*q+p*p)*m)*l;
  assert(a===(f1&&f2&&f3&&f4),'exact DEC four signs');dec++;
  assert((rho+pr>=0)===f1,'NEC sign');radial++;
  if(inside)assert(a===(f1&&f4),'active reduction');
  if(a)row.accepted.push(k);
 }
 if(full)rec.push({type:'exact_gate',...row});
}
// Independent local curvature from metric jet, direct derivative of Christoffels
// at r=1, theta=pi/2; scalar g diagonal, general B'' varied.
const z4=()=>Array.from({length:4},()=>Array(4).fill(0));
function curvature(be,b,s,t,A){
 const g=[-A,1/b,1,1], dg=[z4(),z4(),z4(),z4()], dd=Array.from({length:4},()=>[z4(),z4(),z4(),z4()]);
 dg[1][0][0]=-2*be*A; dg[1][1][1]=-s/(b*b);dg[1][2][2]=dg[1][3][3]=2;
 dd[1][1][0][0]=-2*be*(2*be-1)*A;dd[1][1][1][1]=2*s*s/(b*b*b)-t/(b*b);
 dd[1][1][2][2]=dd[1][1][3][3]=2;dd[2][2][3][3]=-2;
 const G=Array.from({length:4},z4),D=Array.from({length:4},()=>Array.from({length:4},z4));
 for(let a=0;a<4;a++)for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const v=dg[i][a][j]+dg[j][a][i]-dg[a][i][j];G[a][i][j]=v/(2*g[a]);
  for(let k=0;k<4;k++)D[k][a][i][j]=(dd[k][i][a][j]+dd[k][j][a][i]-dd[k][a][i][j])/(2*g[a])-dg[k][a][a]*v/(2*g[a]*g[a]);
 }
 const Ric=z4();
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   Ric[i][j]+=D[k][k][i][j]-D[j][k][i][k];
   for(let h=0;h<4;h++)Ric[i][j]+=G[k][k][h]*G[h][i][j]-G[k][j][h]*G[h][i][k];
 }
 const scalar=Ric.reduce((a,row,i)=>a+row[i]/g[i],0),E=Ric.map((row,i)=>row[i]/g[i]-scalar/2);
 return {stress:[-E[0],E[1],E[2]],angular:E[3],off:Math.max(...Ric.flatMap((row,i)=>row.map((v,j)=>i===j?0:Math.abs(v))))};
}
for(let p=1;p<10;p++)for(let m=1;m<=10;m++)for(let k=-5;k<=5;k++)for(const t of [-.5,0,.7])for(const A of [.5,1.3]){
 const be=p/10,b=m/10,s=k/5,a=curvature(be,b,s,t,A),ex=stress(be,b,s);
 let e=Math.max(a.off,Math.abs(a.angular-ex[2]),...a.stress.map((v,i)=>Math.abs(v-ex[i])));
 assert(e<1e-10,'direct curvature');jet++;maxCurv=Math.max(maxCurv,e);
 if(full)rec.push({type:'curvature_jet',be,b,s,t,A,observed:a,expected:ex,max_error:e});
}
// Independent RK4 integration of maximum permitted slope in log radius.
function ode(be,r,steps){let b=1/(1+2*be),h=Math.log(r)/steps;
 for(let i=0;i<steps;i++){let k1=allBound(be,b),k2=allBound(be,b+h*k1/2),k3=allBound(be,b+h*k2/2),k4=allBound(be,b+h*k3);b+=h*(k1+2*k2+2*k3+k4)/6}
 return b;
}
// Independent composite Simpson integration; flatten turning point using z=1-u^2.
// Split at outer and internal transition; stabilized subtract-flat integrand.
function angle(be,r0,branch,N){
 let br=1/(1+2*be),lnA0=2*be*Math.log(r0)-Math.log1p(2*be),m=be*br,rc=frontier(be,1).rc;
 const f=u=>{
  let z=1-u*u,inside=z>=r0,logA=inside?lnA0-2*be*Math.log1p(-u*u):Math.log1p(-2*m*z/r0);
  const L=inside?-2*be*Math.log1p(-u*u):logA-lnA0;
  const d=u===0?-2*be:-z*z*Math.expm1(L)/(u*u),shape=1+z;
  let lB=0;
  if(branch==='unit')lB=-logA;
  else if(branch==='cluster')lB=inside?Math.log1p(2*be):-logA;
  else if(branch==='DEC')lB=inside?-Math.log(frontier(be,r0/z).b):-logA;
  let x=Math.expm1(L+lB),y=d/shape;
  return 2/Math.sqrt(shape)*(x-y)/(Math.sqrt(1+y)*(Math.sqrt(1+x)+Math.sqrt(1+y)));
 };
 const points=[0,Math.sqrt(1-r0),1];
 if(r0<rc)points.push(Math.sqrt(1-r0/rc));points.sort((a,b)=>a-b);
 let val=0;
 for(let i=1;i<points.length;i++){let a=points[i-1],b=points[i],h=(b-a)/N,S=f(a)+f(b);for(let j=1;j<N;j++)S+=(j%2?4:2)*f(a+h*j);val+=h*S/3}
 return 2*val;
}
const rows=[],summary=[];
const betas=[(200000/299792458)**2,.0001,.001,.01,.05,.1,.25,.5,.75,.9,.99];
for(const be of betas){
 const o=frontier(be,1),{rc,br,bs}=o,ej=frontier(be,rc);
 assert(Math.abs(ej.b-bs)<1e-13&&Math.abs(ej.s-2*be*bs)<1e-13,'crossing');
 assert(Math.abs(o.b-br)<1e-13,'boundary b');match+=3;
 const rset=[.001,.005,.01,.025,.05,.1,.2,.3,.4,.5,.6,.75,.9,.99,rc,rc*.99,rc*1.01,1].filter(r=>r<=1);
 for(const r of rset){
 let {b,s}=frontier(be,r),a=br*r**(2*be),st=stress(be,b,s),u=stress(be,a,2*be*a),ref=ode(be,r,4096),err=Math.abs(ref-b);
 assert(b>0&&b<=br+1e-14&&b>=a-1e-14,'ordering');
 assert(st[0]+1e-13>=Math.max(Math.abs(st[1]),Math.abs(st[2])),'frontier DEC');
 assert(Math.abs(s-allBound(be,b))<1e-13,'active slope');
 assert(err<2e-7,'RK4 independent');maxOde=Math.max(maxOde,err);
 const uf=u[0]+1e-13<Math.max(Math.abs(u[1]),Math.abs(u[2]));
 if(uf)unitFail++;
 assert(uf===(r>Math.exp(-Math.log1p(be)/(2*be))), 'unit threshold');
 checks++;
 if(full)rec.push({type:'frontier',be,r,b,s,A:a,stress:st,unit_stress:u,unit_fail:uf,rk4:ref,rk4_error:err});
 }
 summary.push({beta:be,crossover:rc,unit_dec_threshold:Math.exp(-Math.log1p(be)/(2*be))});
 for(const r of [.05,.1,.25,.5,.75,.9,.99]){
  const branches=['clock','cluster','DEC','unit'];
  const coarse=branches.map(br=>angle(be,r,br,2048)),fine=branches.map(br=>angle(be,r,br,8192)),err=Math.max(...fine.map((v,i)=>Math.abs(v-coarse[i])));
  assert(fine.every((x,i)=>i===0?x>0:x>fine[i-1]),'lensing strict order');
  assert(err<2e-5,'refinement');maxQuad=Math.max(maxQuad,err);
  rows.push({beta:be,r0:r,clock:fine[0],cluster:fine[1],DEC:fine[2],unit:fine[3],refinement:err});
  if(full)rec.push({type:'lensing',beta:be,r0:r,coarse,fine,refinement:err});
 }
}
const result={exact_DEC_checks:dec,radial_NEC_checks:radial,active_gate_contracts:active,curvature_jets:jet,max_curvature_error:maxCurv,frontier_checks:checks,unit_DEC_failures:unitFail,matching_checks:match,max_rk4_error:maxOde,lensing_rows:rows.length,max_quadrature_refinement:maxQuad,crossovers:summary,worked:rows.find(r=>r.beta===betas[0]&&r.r0===.1)};
if(full)console.log(JSON.stringify({result,records:rec}));else console.log(JSON.stringify(result));
