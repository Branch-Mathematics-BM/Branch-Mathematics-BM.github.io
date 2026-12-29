// Run 577, independent exact polynomial and dimensionless kinetic receiver replay.
const full=process.argv.includes("--full"), out=[], summary={};let checks=0;
function ok(v,m){checks++;if(!v)throw Error(m)}
const p=a=>new Map(a.map(([b,y,c])=>[b+","+y,BigInt(c)]));
function add(...a){const r=new Map;for(const A of a)for(const [k,c] of A)r.set(k,(r.get(k)||0n)+c);return new Map([...r].filter(x=>x[1]))}
function scale(a,c){return new Map([...a].map(([k,v])=>[k,v*BigInt(c)]))}
function mul(a,b){const r=new Map;for(const [k,c] of a)for(const [l,d] of b){const [i,j]=k.split(",").map(Number),[u,v]=l.split(",").map(Number),key=(i+u)+","+(j+v);r.set(key,(r.get(key)||0n)+c*d)}return new Map([...r].filter(x=>x[1]))}
const D=p([[1,0,1],[0,1,2],[0,2,1]]),A=p([[1,0,1],[1,1,1],[0,1,1],[0,2,1]]),N=p([[2,0,5],[1,1,12],[2,1,4],[0,2,8],[1,2,10],[0,3,8],[0,4,1]]),P=p([[2,0,8],[3,0,-4],[1,1,8],[2,1,8],[1,2,12],[2,2,12],[1,3,16],[0,4,4]]),Y=p([[0,1,1]]);
const Q=add(mul(N,add(N,mul(D,D),scale(mul(A,D),-2))),scale(mul(mul(Y,A),P),-2));
const expected=p([[4,0,20],[3,1,82],[4,1,34],[2,2,160],[3,2,100],[4,2,16],[2,3,186],[3,3,-6],[1,3,160],[1,4,224],[2,4,-36],[3,4,-32],[0,4,64],[0,5,112],[1,5,22],[2,5,-74],[0,6,48],[1,6,-52],[0,7,-2],[1,7,-2]]);
ok(Q.size===expected.size,"Q terms");for(const [k,c] of expected)ok(Q.get(k)===c,"Q coefficient");
function ev(a,bn,bd,yn,yd){let s=0n;for(const [k,c] of a){const [i,j]=k.split(",").map(BigInt);s+=c*bn**i*bd**(4n-i)*yn**j*yd**(7n-j)}return s}
const rec=(type,o)=>out.push({type,...o});
function coeff(b){return [20*b**4,82*b**3+34*b**4,160*b*b+100*b**3+16*b**4,160*b+186*b*b-6*b**3,64+224*b-36*b*b-32*b**3,112+22*b-74*b*b,48-52*b,-2*(1+b)]}
function qval(b,y){return coeff(b).reduceRight((s,c)=>s*y+c,0)}
for(let h=2;h<=20;h++)for(let b=1;b<h;b++)for(const [y,z] of [[1,100],[1,4],[1,1],[2,1],[10,1],[30,1],[100,1]]){
 const a=ev(Q,BigInt(b),BigInt(h),BigInt(y),BigInt(z));const n=qval(b/h,y/z);
 ok((a>0n)===(n>0)||(a===0n&&Math.abs(n)<1e-8),"Q rational sign");
 rec("polynomial",{b:[b,h],y:[y,z],integerScaledQ:String(a),numeric:n});
}
const round=x=>Number(x.toPrecision(11));
function profile(b,t){const y=t*t,D=b+2*y+y*y,A=(b+y)*(1+y),E=A/D,r=Math.sqrt((1+y)/(b+y))/t,g=y;
 const N=5*b*b+(12*b+4*b*b)*y+(8+10*b)*y*y+8*y**3+y**4,P=4*b*b*(2-b)+8*b*(1+b)*y+12*b*(1+b)*y*y+16*b*y**3+4*y**4;
 const gamma=N/(D*D),rho=y*(1+y)/((b+y)*D*r**3),z=r*g;
 const rp=gamma*rho/z,S=qval(b,y)/(D*D*N),S2=gamma+1-2*E-2*y*A*P/(D*D*N),rpp=rp*S/z;
 return {y,r,g,E,gamma,rho,rp,rpp,S,S2,psit:Math.sqrt((1+y)/(b+y))/E,fhalf:(gamma-1)*rho/g/(2*Math.PI**2)}}
function psit(b,t){const y=t*t,E=(b+y)*(1+y)/(b+2*y+y*y);return Math.sqrt((1+y)/(b+y))/E}
function simpson(f,a,b,tol=1e-9,max=19){
 const m=(a+b)/2,fa=f(a),fm=f(m),fb=f(b),s=(b-a)*(fa+4*fm+fb)/6;
 function iterate(a,b,fa,fm,fb,s,tol,d){const m=(a+b)/2,l=(a+m)/2,r=(m+b)/2,fl=f(l),fr=f(r),L=(m-a)*(fa+4*fl+fm)/6,R=(b-m)*(fm+4*fr+fb)/6,e=L+R-s;if(d===0||Math.abs(e)<=15*tol)return L+R+e/15;return iterate(a,m,fa,fl,fm,L,tol/2,d-1)+iterate(m,b,fm,fr,fb,R,tol/2,d-1)}
 return iterate(a,b,fa,fm,fb,s,tol,max)
}
function root(b,s){if(!s)return 0;const d=Math.sqrt((b-s)**2+4*s);return s<=b?2*s/(d+b-s):(s-b+d)/2}
function near(a,b,tol){return Math.abs(a-b)<=tol*Math.max(1e-30,Math.abs(a),Math.abs(b))}
const bs=[.0001,.001,.01,.05,.1,.25,.5,.75,.95,.999];
let maxJeans=0,maxCurv=0,maxHalf=0,maxDF=0,neg=0,uncertain=0,minDF=Infinity;
for(const b of bs){
 let lo=0,hi=100;for(let i=0;i<70;i++){const m=(lo+hi)/2;if(qval(b,m)>0)lo=m;else hi=m}
 const yc=(lo+hi)/2;ok(qval(b,yc*.999)>0&&qval(b,yc*1.001)<0,"root bracket");
 const Ec=simpson(t=>psit(b,t),0,Math.sqrt(yc),1e-9);rec("curvature_root",{b,yc:round(yc),Ec:round(Ec)});
 for(const y of [1e-5,1e-3,.01,.1,Math.sqrt(b),1,3,10,30,100,1e4]){
 const t=Math.sqrt(y),u=profile(b,t),v=profile(b,t*Math.exp(1e-5)),w=profile(b,t*Math.exp(-1e-5));
 const d=(v.rp-w.rp)/(2e-5*t*u.psit);
 const er=Math.abs(d-u.rpp)/Math.max(1e-30,Math.abs(d),Math.abs(u.rpp));
 maxCurv=Math.max(maxCurv,er);ok(Math.abs(u.S-u.S2)<1e-10,"chain algebra");
 ok(er<.005,"finite difference curvature");
 ok(u.fhalf>0,"half-anisotropy positive");
 // reconstruct augmented density independently via positive energy derivative.
 const half=2*Math.PI**2*t*simpson(z=>{if(!z)return 0;const a=profile(b,t*z);return a.fhalf*a.psit/(u.r*u.rho)},0,1,2e-9);
 maxHalf=Math.max(maxHalf,Math.abs(half-1));ok(Math.abs(half-1)<1e-5,"augmented density reconstruction");
 rec("local",{b,y,gamma:round(u.gamma),curvature:round(u.rpp),finiteDiff:round(d),halfF:round(u.fhalf),halfReconstruction:round(half)});
 for(const beta of [0,.5]){
 const s=y*(b+y)/(1+y);
 const I=simpson(z=>{if(!z)return 0;let a=profile(b,Math.sqrt(root(b,s*z*z)));return (a.rho/u.rho)*(a.g/u.g)*z**(-2-2*beta)},0,1,2e-10);
 const J=t*simpson(z=>{if(!z)return 0;let a=profile(b,t*z);return a.rho*a.r**(2*beta+1)*(t*z)/a.E/(u.r**(2*beta+1)*u.rho*u.g)},0,1,2e-10);
 const e=Math.abs(I-J)/Math.max(1e-30,I,J);maxJeans=Math.max(maxJeans,e);ok(e<2e-6,"Jeans routes");
 const sigma=I*u.r*u.g;ok(sigma>0,"positive pressure");
 rec("Jeans",{b,y,beta,ratio:round(I),independent:round(J),sigma:round(sigma)});
 }
 }
 // Numerical isotropic Eddington integral with t=T(1-z^2) removing singular upper endpoint.
 // Average potential derivative across [t,T], computed in scaled interval.
 for(const y of [1e-4,.01,.1,1,yc*.9,yc,yc*1.1,10,30,100,1000]){
 const T=Math.sqrt(y),u=profile(b,T),scale=u.rp/Math.sqrt(T); // positive numeric scaling only
 function integrand(z,tolerance){
 const t=T*(1-z*z);
 if(t===0)return 0;
 const a=profile(b,t);
 const mean=simpson(v=>psit(b,t+(T-t)*v),0,1,tolerance*Math.max(1,psit(b,t)),18);
 return 2*Math.sqrt(T)*a.rpp*a.psit/Math.sqrt(mean)/scale;
 }
 const I=simpson(z=>integrand(z,1e-9),0,1,1e-7,19);
 const J=simpson(v=>2*v*integrand(v*v,2e-10),0,1,3e-8,20);
 const err=Math.abs(I-J)/Math.max(1e-20,Math.abs(I),Math.abs(J));maxDF=Math.max(maxDF,err);
 const f=I*scale/(Math.sqrt(8)*Math.PI**2),f2=J*scale/(Math.sqrt(8)*Math.PI**2);
 if(I<0&&J<0)neg++;if(err>1e-4||Math.sign(I)!==Math.sign(J))uncertain++;
 ok(Number.isFinite(f)&&Number.isFinite(f2),"finite DF");
 if(y<=yc*.9)ok(I>0&&J>0,"proved low energy sign");
 minDF=Math.min(minDF,f);
 rec("isotropic",{b,y:round(y),energy:round(simpson(t=>psit(b,t),0,T,1e-9)),f:round(f),f2:round(f2),relativeDiff:round(err)});
 }
}
let maxAsym=0;
for(const b of bs)for(const side of ["outer","inner"])for(const beta of [0,.5]){
 const y=side==="outer"?b*1e-7:1e7,t=Math.sqrt(y),u=profile(b,t),s=y*(b+y)/(1+y);
 const I=simpson(z=>{if(!z)return 0;const a=profile(b,Math.sqrt(root(b,s*z*z)));return (a.rho/u.rho)*(a.g/u.g)*z**(-2-2*beta)},0,1,2e-10);
 const target=1/((side==="outer"?6:2)-2*beta),error=Math.abs(I-target)/target;
 maxAsym=Math.max(maxAsym,error);ok(error<.001,"Jeans asymptotic");
 rec("asymptotic",{b,side,beta,y,ratio:round(I),target:round(target),relativeDiff:round(error)});
}
summary.asymptotic=40;summary.maxAsym=round(maxAsym);
summary.polynomial=out.filter(x=>x.type==="polynomial").length;summary.root=bs.length;summary.local=out.filter(x=>x.type==="local").length;summary.Jeans=out.filter(x=>x.type==="Jeans").length;summary.isotropic=out.filter(x=>x.type==="isotropic").length;summary.maxCurv=round(maxCurv);summary.maxHalf=round(maxHalf);summary.maxJeans=round(maxJeans);summary.maxDF=round(maxDF);summary.negativeBoth=neg;summary.uncertain=uncertain;summary.minDF=round(minDF);
summary.roots=out.filter(x=>x.type==="curvature_root");summary.negative=out.filter(x=>x.type==="isotropic"&&x.f<0&&x.f2<0);
console.log(JSON.stringify({run:577,checks,groups:out.length,summary,...(full?{data:out}:{})}));
