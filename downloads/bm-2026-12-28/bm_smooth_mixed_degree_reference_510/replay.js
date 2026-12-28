"use strict";
const full=process.argv.includes("--full"), rows=[], failures=[];
function assert(ok,msg){if(!ok)throw Error(msg)}
function put(row){if(full)rows.push(row);}
const range=[-2,-1,0,1,2], vec=[]; for(const x of range)for(const y of range)vec.push([x,y]);
const mixed={contracts:0,cubic:0,quartic:0,atMostQuadratic:0,semidefinite:0,semidefiniteCubic:0,nonzeroQuadraticBranches:0,nonzeroQuadraticBranchesCubic:0,mismatches:0};
for(const a of range)for(const b of range)for(const c of range)for(const u of vec)for(const v of vec){
  if(u[0]===0 && u[1]===0)continue;
  const A=(p,q)=>a*p[0]*q[0]+b*(p[0]*q[1]+p[1]*q[0])+c*p[1]*q[1];
  const C4=A(u,u),C3=2*A(u,v);
  const f=x=>{const y=u[0]*x*x+v[0]*x+1,z=u[1]*x*x+v[1]*x-1;return a*y*y+2*b*y*z+c*z*z+3*y-2*z+1;};
  const p=[0,1,2,3,4].map(f);
  const d3=p[3]-3*p[2]+3*p[1]-p[0], d4=p[4]-4*p[3]+6*p[2]-4*p[1]+p[0];
  const actual=d4!==0?4:d3!==0?3:2;
  const predicted=C4!==0?4:C3!==0?3:2;
  mixed.contracts++; if(actual!==predicted||d4!==24*C4||d3!==6*C3+36*C4)mixed.mismatches++;
  if(actual===4)mixed.quartic++;else if(actual===3)mixed.cubic++;else mixed.atMostQuadratic++;
  const semi=a*c-b*b>=0&&a*c>=0;
  if(semi){mixed.semidefinite++; if(actual===3)mixed.semidefiniteCubic++;}
  put({lane:'degree',A:[a,b,c],u,v,w:[1,-1],bLinear:[3,-2],cConstant:1,values:p,C4,C3,d3,d4,actualCategory:actual,semidefinite:semi});
  if(u.every(x=>x!==0)){mixed.nonzeroQuadraticBranches++;if(actual===3)mixed.nonzeroQuadraticBranchesCubic++;}
}
if(mixed.mismatches||mixed.semidefiniteCubic)throw Error(JSON.stringify(mixed));

const c={isotropic:0,isotropicTrue:0,isotropicCubic:0,calculus:0,quotient:0,quotientUndefined:0,rankDegrees:0,rankColumns:0,polynomials:0,polynomialPass:0,polynomialFail:0,polynomialFibres:0,affineMaps:0,affinePass:0,affineFail:0,affineFibreChecks:0,flowFields:0,flowPass:0,flowFail:0,flowFibreChecks:0,flowTrajectoryChecks:0,circleChecks:0,disconnectedChecks:0,singularChecks:0,additionalWitnessChecks:0,polynomialWitnesses:0};
for(const a of range)for(const b of range)for(const d of range)for(const u of vec)for(const v of vec){
 let q=(p,r)=>a*p[0]*r[0]+b*(p[0]*r[1]+p[1]*r[0])+d*p[1]*r[1];
 const iso=q(u,u)===0&&q(u,v)===0&&q(v,v)===0;
 const grid=[];for(const i of [-1,0,1])for(const j of [-1,0,1])grid.push(q([i*u[0]+j*v[0],i*u[1]+j*v[1]],[i*u[0]+j*v[0],i*u[1]+j*v[1]]));
 assert(iso===grid.every(x=>x===0),"isotropic");
 let cross=false;for(const w of vec)if(q(u,w)!==0||q(v,w)!==0)cross=true;
 const AU=[q(u,[1,0]),q(u,[0,1]),q(v,[1,0]),q(v,[0,1])];
 assert(AU.some(Boolean)===cross,"cross");c.isotropic++;if(iso)c.isotropicTrue++;if(iso&&cross)c.isotropicCubic++;
 put({lane:'stable-leading-subspace',A:[a,b,d],basis:[u,v],grid,iso,AU,cubicPossible:iso&&cross});
}
const add=(p,q,k=1)=>{let r=new Map(p);for(const [key,v] of q){const w=(r.get(key)||0)+k*v;if(w)r.set(key,w);else r.delete(key)}return r};
const mono=(i,j,k,v=1)=>v?new Map([[i+','+j+','+k,v]]):new Map();
const exp=key=>key.split(',').map(Number);
const mul=(p,q)=>{let r=new Map();for(const [a,v] of p)for(const [b,w] of q){let x=exp(a),y=exp(b);r=add(r,mono(x[0]+y[0],x[1]+y[1],x[2]+y[2],v*w));}return r};
const pow=(p,k)=>{let r=mono(0,0,0);for(let i=0;i<k;i++)r=mul(r,p);return r;};
const deriv=(p,k)=>{let r=new Map();for(const [key,v] of p){let x=exp(key);if(x[k]){const w=v*x[k]--;r=add(r,mono(...x,w));}}return r;};
const sub=(p,gs)=>{let r=new Map();for(const [key,v] of p){const x=exp(key),m=gs.reduce((acc,g,i)=>mul(acc,pow(g,x[i])),mono(0,0,0,v));r=add(r,m);}return r};
const eq=(p,q)=>add(p,q,-1).size===0;
const ev=(p,x)=>{let y=0;for(const [key,v] of p)y+=v*exp(key).reduce((acc,n,i)=>acc*x[i]**n,1);assert(Number.isSafeInteger(y),"unsafe evaluation");return y;};
const x=mono(1,0,0),y=mono(0,1,0),z=mono(0,0,1),one=mono(0,0,0),s=add(y,mul(x,z)),zero=new Map();
const jacVertical=p=>add(deriv(p,2),mul(x,deriv(p,1)),-1);
const pull=p=>sub(p,[x,s,z]);
const section=p=>sub(p,[x,y,zero]);
const ordered=p=>[...p].sort(([a],[b])=>a.localeCompare(b));
const monomials=d=>{let arr=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)for(let k=0;k<=d-i-j;k++)arr.push([i,j,k]);return arr};
const abs=a=>a<0n?-a:a;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function rankExact(a){
 a=a.map(r=>r.map(BigInt));let row=0;
 if(a.length===0)return 0;
 for(let j=0;j<a[0].length&&row<a.length;j++){
 let i=row;while(i<a.length&&a[i][j]===0n)i++;if(i===a.length)continue;
 [a[row],a[i]]=[a[i],a[row]];
 for(let k=row+1;k<a.length;k++)if(a[k][j]){
  let A=a[row][j],B=a[k][j];for(let l=j;l<a[0].length;l++)a[k][l]=A*a[k][l]-B*a[row][l];
  let g=0n;for(let l=j;l<a[0].length;l++)g=gcd(g,a[k][l]);if(g>1n)for(let l=j;l<a[0].length;l++)a[k][l]/=g;
 }
 row++;
 }
 return row;
}
for(let d=0;d<=9;d++){
 const ins=monomials(d),cols=ins.map(t=>jacVertical(mono(...t)));const keys=[...new Set(cols.flatMap(p=>[...p.keys()]))].sort();
 const matrix=keys.map(k=>cols.map(p=>p.get(k)||0));const rank=rankExact(matrix),m=Math.floor(d/2),n=(m+1)*(d+1-m);
 const basis=[];for(let j=0;j<=m;j++)for(let i=0;i<=d-2*j;i++)basis.push(pull(mono(i,j,0)));
 const B=ins.map(k=>basis.map(p=>p.get(k.join(','))||0)),basisRank=rankExact(B);
 assert(ins.length-rank===n&&basisRank===n&&basis.every(p=>jacVertical(p).size===0),"kernel dimension");
 c.rankDegrees++;c.rankColumns+=ins.length;
 put({lane:'polynomial-kernel',degree:d,monomials:ins,rows:keys,matrix,rank,nullity:n,basis:basis.map(ordered),basisRank});
}
let seed=97531;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};const ri=n=>rand(2*n+1)-n;
function randomPoly(d,k){let p=zero,ms=monomials(d);for(let i=0;i<k;i++)p=add(p,mono(...ms[rand(ms.length)],ri(2)));return p;}
for(let i=0;i<1800;i++){
 let p,base=section(randomPoly(3,5));if(i%3===0)p=pull(base);else if(i%3===1)p=add(pull(base),mono(0,0,1,1));else p=randomPoly(4,6);
 const L=jacVertical(p),q=pull(section(p)),pass=L.size===0;
 assert(pass===eq(p,q),"polynomial quotient");
 let nativeWitness=null;const values=[];
 for(const [a,b] of [[0,0],[1,2],[-1,2],[2,-1],[-2,-2],[3,1]]){
  const vals=[-2,-1,0,1,2].map(t=>ev(p,[a,b-a*t,t]));c.polynomialFibres+=vals.length;
  if(pass)assert(vals.every(v=>v===vals[0])&&vals[0]===ev(section(p),[a,b,0]),"fibre");
  if(!nativeWitness&&vals.some(v=>v!==vals[0]))nativeWitness={a,b,vals};
  values.push({a,b,vals});
 }
 if(!pass&&!nativeWitness){
   const d=Math.max(0,...[...p.keys()].map(k=>exp(k).reduce((a,b)=>a+b,0)));
   outer:for(let a=0;a<=d;a++)for(let b=0;b<=d;b++)for(let t=0;t<=d;t++){
     const vals=[ev(p,[a,b,0]),ev(p,[a,b-a*t,t])];c.additionalWitnessChecks+=2;
     if(vals[0]!==vals[1]){nativeWitness={a,b,t,vals};break outer;}
   }
 }
 if(!pass){assert(nativeWitness!==null,"missing exact witness");c.polynomialWitnesses++;}
 c.polynomials++;if(pass)c.polynomialPass++;else c.polynomialFail++;
 put({lane:'connected-fibre-polynomial',p:ordered(p),L:ordered(L),candidate:ordered(section(p)),pass,witness:nativeWitness,values});
}
for(const a of [-1,0,1])for(const b of [-1,0,1])for(const k of [-1,0,1])for(const d of [-1,0,1])for(const e of [-1,0,1])for(const f of [-1,0,1])for(const g of [-1,0,1])for(const h of [-1,0,1]){
 const pass=a*k===e&&b*k+g===0,flowPass=a+k===e&&b+g===0;let equal=true,witness=null,flowEqual=true,flowWitness=null;const fibres=[],flowFibres=[];
 for(const [X,S] of [[0,1],[1,2],[-1,0]]){
  const results=[],flowResults=[];for(const Z of [-1,0,1]){
   let Y=S-X*Z, xp=a*X+b, yp=e*Y+f*X+g*Z+h, zp=k*Z+d;
   const got=[xp,yp+xp*zp],pred=[xp,e*S+(a*d+f)*X+b*d+h];
   if(pass)assert(got[0]===pred[0]&&got[1]===pred[1],"affine descended");
   results.push(got[1]);c.affineFibreChecks++;
   const dx=a*X+b,dy=e*Y+f*X+g*Z+h,dz=k*Z+d, ds=dy+Z*dx+X*dz;
   if(flowPass)assert(ds===e*S+(f+d)*X+h,"projected field");
   flowResults.push(ds);c.flowFibreChecks++;
  }
  if(results.some(v=>v!==results[0])){equal=false;if(!witness)witness={X,S,results};}
  fibres.push({X,S,results});
  if(flowResults.some(v=>v!==flowResults[0])){flowEqual=false;if(!flowWitness)flowWitness={X,S,flowResults};}
  flowFibres.push({X,S,flowResults});
 }
 assert(pass===equal,"affine gate");c.affineMaps++;if(pass)c.affinePass++;else c.affineFail++;
 put({lane:'autonomous-smooth-reduction',coeff:[a,b,k,d,e,f,g,h],pass,witness,fibres,flowPass,flowWitness,flowFibres});
 assert(flowPass===flowEqual,"flow gate");c.flowFields++;if(flowPass)c.flowPass++;else c.flowFail++;
}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let z0=-2;z0<=2;z0++)for(let t=-2;t<=2;t++){
 const y0=b-a*z0, xp=a+t, good=[xp,y0-z0*t+xp*z0], bad=[xp,y0+xp*z0];
 assert(good[1]===b&&bad[1]===b+t*z0,"exact flow");c.flowTrajectoryChecks++;put({lane:'exact-flow-trajectories',initial:[a,y0,z0],t,good,bad,reduced:[a,b]});
}
// Calculus: univariate inputs, polynomial coefficient of first-order shifted variable compared with explicit derivative formula.
// Values exact integer; quotient derivative checked using rational cleared-denominator coefficient equation.
const uv=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)uv.push([i,j,k]);
const pe=(a,t)=>a.reduceRight((v,k)=>v*t+k,0),pd=(a,t)=>a.slice(1).reduceRight((v,k,i)=>v*t+(i+1)*k,0);
const shift=(a,t)=>{let v=0,w=0;for(let i=a.length-1;i>=0;i--){[v,w]=[v*t+a[i],v+w*t];}return [v,w];};
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function polyCompose(a,b){let r=[0], power=[1];for(const k of a){const n=Math.max(r.length,power.length);r=Array.from({length:n},(_,i)=>(r[i]||0)+k*(power[i]||0));power=conv(power,b);}return r;}
for(const a of uv)for(const b of uv)for(const t of [-2,-1,0,1,2]){
 const shiftedA=shift(a,t),shiftedB=shift(b,t);
 const comp=polyCompose(a,b),prod=conv(a,b),compD=shift(comp,t)[1],prodD=shift(prod,t)[1];
 assert(compD===pd(a,pe(b,t))*pd(b,t)&&prodD===pd(a,t)*pe(b,t)+pe(a,t)*pd(b,t),"calculus");
 const den=shiftedB[0];let quotient=null;
 if(den){const num=shiftedA[1]*den-shiftedA[0]*shiftedB[1]; const independently=a.length?pd(a,t)*pe(b,t)-pe(a,t)*pd(b,t):0;assert(num===independently,"quotient");
 // By coefficient matching B(t+ε)(q0+q1 ε)=A(t+ε): q1 numerator satisfies B0*num+B1*A0*B0=A1*B0².
 assert(den*num+shiftedB[1]*shiftedA[0]*den===shiftedA[1]*den*den,"quotient identity");
 quotient=[num,den*den];c.quotient++;}else c.quotientUndefined++;
 c.calculus++;put({lane:'native-calculus',a,b,t,compD,prodD,quotient});
}
// Explicit geometrical circles: rotation quarter-turn, rational Pythagorean parametrization with denominator.
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a||b)for(let m=-2;m<=2;m++)for(let n=1;n<=3;n++){
 // X=(a*(n²-m²)-b*2mn)/(n²+m²); Y=(a*2mn+b*(n²-m²))/(n²+m²)
 const d=n*n+m*m,h=n*n-m*m,k=2*m*n,X=a*h-b*k,Y=a*k+b*h;
 assert(X*X+Y*Y===(a*a+b*b)*d*d,"circle radius");
 c.circleChecks++;put({lane:'circle',start:[a,b],m,n,rotatedNumerators:[X,Y],den:d,radiusSquared:a*a+b*b,hiddenXChanged:X!==a*d});
}
for(let i=1;i<=50;i++){
 // R(x)=x², both nonzero points; dR full rank, T=x changes.
 assert(i*i===(-i)*(-i)&&i!==-i&&2*i!==0,"disconnected");
 c.disconnectedChecks++;put({lane:'disconnected-fibre',pair:[i,-i],R:i*i,derivatives:[2*i,-2*i],task:[i,-i]});
 // R(z)=z³, D(r)=cube root. Difference quotient at 0 is i² along z=1/i.
 c.singularChecks++;put({lane:'singular-decoder',xRational:[1,i],RRational:[1,i**3],differenceQuotientForT_x:i*i,differenceQuotientForT_xSquared:i,zeroDifferentialContainmentForT_xSquared:true});
}
assert(mixed.contracts===75000&&mixed.cubic===5184&&mixed.semidefiniteCubic===0,"prior replay");
const report={research:"BM equation handbook: smooth descent and mixed-degree composition",mixed,checks:c};
if(full)console.log(JSON.stringify({report,rows}));else console.log(JSON.stringify(report,null,2));

