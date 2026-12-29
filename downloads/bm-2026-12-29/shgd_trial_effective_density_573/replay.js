// Run 573: conditional spherical trial mass, slope, and local derivative gates.
// Node.js; --full returns every numerical group. No observational data.
const full=process.argv.includes("--full"), rows=[], counts={};
function ck(v,k){if(!v)throw Error(k);counts[k]=(counts[k]||0)+1}
const rd=x=>Number(x.toPrecision(12));
function close(a,b,t,k){ck(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t*Math.max(Math.abs(a),Math.abs(b),1e-12),k)}
function force(s,b){let d=Math.sqrt((b-s)**2+4*s);return s<b?2*s/(d+b-s):(s-b+d)/2}
function quantities(b,y){let D=b+2*y+y*y,E=(b+y)*(1+y)/D,r=Math.sqrt((1+y)/(y*(b+y))),m=(1-b)/(b+y),q=2*y*(1+y)/D,rho=m*q/(4*Math.PI*r**3),N=5*b*b+(12*b+4*b*b)*y+(8+10*b)*y*y+8*y**3+y**4,gamma=N/(D*D),dGamma=-(4*b*b*(2-b)+8*b*(1+b)*y+12*b*(1+b)*y*y+16*b*y**3+4*y**4)/(D**3);return {D,E,r,m,q,rho,gamma,dGamma,vc2:r*y,vh2:m/r,K:3-2*E}}
const pick=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,rd(v)]));
// Independent exact polynomial identities by substitution on rational integer grid, common denominator h.
// Gamma numerator N degree <=4; N'D-2ND' degree <=5.
for(let h of [2n,3n,5n,7n,11n,17n,31n])for(let B=1n;B<h;B++)for(let Y of [1n,2n,3n,7n,17n,33n,101n]){
 let D=B*h+2n*Y*h+Y*Y,A=B+Y,C=h+Y,H=B*h+2n*B*Y+Y*Y;
 let N=5n*B*B*h*h+(12n*B*h+4n*B*B)*Y*h+(8n*h+10n*B)*Y*Y*h+8n*Y**3n*h+Y**4n;
 ck(N===3n*D*D+2n*H*D-4n*Y*A*C*C,"gamma expansion exact");
 ck(N>D*D&&N<5n*D*D,"gamma bounds exact");
 let Np=(12n*B*h+4n*B*B)*h+2n*(8n*h+10n*B)*Y*h+24n*Y*Y*h+4n*Y**3n;
 let Dp=2n*h+2n*Y;
 let neg=4n*B*B*(2n*h-B)*h*h+8n*B*(h+B)*Y*h*h+12n*B*(h+B)*Y*Y*h+16n*B*Y**3n*h+4n*Y**4n*h;
 // Np is physical derivative times h^3; Dp is derivative times h.
 ck(Np*D-2n*N*Dp===-neg,"gamma derivative exact");
 let qnum=2n*Y*(h+Y);ck(qnum<2n*D&&qnum>0n,"q bounds exact");ck((qnum>D)===(Y*Y>B*h),"halo peak exact sign");
 rows.push({kind:"exact",h:String(h),B:String(B),Y:String(Y),D:String(D),N:String(N),derivativeNumerator:String(Np*D-2n*N*Dp),qnum:String(qnum)});
}
let bs=[.0001,.001,.01,.05,.1,.25,.5,.75,.9,.99,.999];
for(let b of bs)for(let y of [1e-5,1e-3,.01,.1,.3,1,3,10,100,1e3,1e5,b,Math.sqrt(b)]){
 let a=quantities(b,y),s=1/(a.r*a.r),z=force(s,b);close(z,y,1e-10,"inverse force");ck(a.q>0&&a.q<2,"q positive");
 ck(a.gamma>1&&a.gamma<5&&a.dGamma<0,"slope monotone");ck(a.K>=1&&a.K<2,"constant orbit");let dt=1e-4;
 let lo=quantities(b,force(s*Math.exp(2*dt),b)),hi=quantities(b,force(s*Math.exp(-2*dt),b));
 let qnum=(Math.log(hi.m)-Math.log(lo.m))/(2*dt),gnum=-(Math.log(hi.rho)-Math.log(lo.rho))/(2*dt);
 close(a.q,qnum,3e-4,"mass derivative");close(a.gamma,gnum,1e-7,"density derivative");
 let dil=1e-4,gdn=(quantities(b,y*Math.exp(dil)).gamma-quantities(b,y*Math.exp(-dil)).gamma)/(2*dil);
 close(y*a.dGamma,gdn,1e-5,"slope derivative");
 rows.push({kind:"radius",b,y,...pick(a),qnum:rd(qnum),gnum:rd(gnum),dGammaLogNumeric:rd(gdn)});
}
for(let b of bs){let y=Math.sqrt(b),a=quantities(b,y),h=quantities(b,b);close(a.q,1,1e-12,"peak q");close(a.r,1/Math.sqrt(b),1e-12,"peak radius");close(a.gamma,2+Math.sqrt(b),1e-12,"peak slope");close(a.dGamma,-1,1e-12,"peak slope derivative");close(a.vc2,1,1e-12,"peak total speed");close(a.vh2,1-Math.sqrt(b),1e-12,"peak excess speed");close(h.m,(1-b)/(2*b),1e-12,"half mass");close(h.r,Math.sqrt((1+b)/(2*b*b)),1e-12,"half radius");ck(h.gamma>a.gamma&&h.gamma<3,"half slope order");close(h.gamma,3-2*b*b*(1-b)**2/(h.D*h.D),1e-12,"half slope identity");
 for(let factor of [.01,.1,1,10,100]){let p=quantities(b,y*factor);ck(p.vh2<=a.vh2*(1+1e-12),"halo max");if(factor!==1)ck(p.vh2<a.vh2,"unique max")}
 let root=(g)=>{let l=Math.log(b)-20,u=20;for(let j=0;j<90;j++){let m=(l+u)/2;if(quantities(b,Math.exp(m)).gamma>g)l=m;else u=m}return Math.exp((l+u)/2)};
 let y2=root(2),y3=root(3);ck(y2>Math.sqrt(b)&&y3<b,"slope radius order");
 // Independent Simpson integrate from finite radii in log r, using density rather than cumulative difference.
 let lo=quantities(b,1e5),hi=quantities(b,b*1e-5),x0=Math.log(lo.r),x1=Math.log(hi.r),n=4096,dx=(x1-x0)/n,acc=0;
 for(let j=0;j<=n;j++){let r=Math.exp(x0+j*dx),p=quantities(b,force(1/(r*r),b));let f=4*Math.PI*r**3*p.rho;acc+=(j===0||j===n?1:j%2?4:2)*f}
 let integ=acc*dx/3,target=hi.m-lo.m;close(integ,target,1e-8,"mass quadrature");
 rows.push({kind:"landmarks",b,peak:pick(a),half:pick(h),y2:rd(y2),y3:rd(y3),r2:rd(quantities(b,y2).r),r3:rd(quantities(b,y3).r),integral:rd(integ),target:rd(target)});
 for(let scale of [1e-3,1e-6,1e-9]){let inner=quantities(b,1/scale),outer=quantities(b,b*scale);
 let Mi=inner.m/((1-b)*inner.r**2),Ri=inner.rho*2*Math.PI*inner.r/(1-b),Mo=outer.m/((1-b)/b),Ro=outer.rho*2*Math.PI*b**3*outer.r**5/(1-b); // use stable deficit from y, not subtraction of large masses
 let deficit=(1-b)*(b*scale)/(b*(b+b*scale));
 let Do=deficit*b**3*outer.r**2/(1-b);
 for(let x of [Mi,Ri,Mo,Ro,Do])close(x,1,0.01+10*scale,"asymptotic control");
 rows.push({kind:"asymptotic",b,scale,Mi:rd(Mi),Ri:rd(Ri),Mo:rd(Mo),Ro:rd(Ro),Do:rd(Do)});}
}
for(let b of [.01,.05,.25,.5,.8,.95])for(let y of [.03,.1,.5,1,3])for(let f of [-1,0,.5,1,1.5,3,6]){
 let a=quantities(b,y),s=y*(b+y)/(1+y),threshold=2*y*(1-b)/(1+y),beta=f*threshold,D=a.D,E=a.E,Q=2-2*E-beta*(1+y)/D,K=Q+1;
 let sign=f<1?1:f>1?-1:0;ck(Math.abs(Q)<1e-12?sign===0:Math.sign(Q)===sign,"density gate");
 let delta=Math.min(b,1-b)/5,bt=x=>b+delta*Math.tanh(beta*x/delta),step=1e-5*Math.min(1,delta/(Math.abs(beta)+1e-12));
 let mAt=x=>{let u=force(s*Math.exp(-2*x),bt(x));return u*Math.exp(2*x)/s};let qnum=(Math.log(mAt(step))-Math.log(mAt(-step)))/(2*step);
 ck(Math.abs(qnum-Q)<=1e-6*Math.max(1,Math.abs(Q)),"variable mass derivative");rows.push({kind:"variable",b,y,f,beta:rd(beta),threshold:rd(threshold),mass:rd(1+a.m),Q:rd(Q),K:rd(K),qnum:rd(qnum),rhoSign:sign,stable:K>0});
}
for(let y of [.00001,.001,.1,1,100,10000]){let a=quantities(1,y);ck(a.m===0&&a.rho===0&&Math.abs(a.K-1)<1e-12,"Newtonian control");let z=quantities(0,y);ck(z.gamma>1&&z.gamma<2&&z.m>0,"zero b shape");rows.push({kind:"endpoint",y,kepler:pick(a),singular:pick(z)})}
const summary={run:573,groups:rows.length,assertions:counts,total:Object.values(counts).reduce((a,b)=>a+b,0),byKind:Object.fromEntries([...new Set(rows.map(r=>r.kind))].map(k=>[k,rows.filter(r=>r.kind===k).length])),witnesses:rows.filter(r=>r.kind==="landmarks"&&[.01,.25,.75].includes(r.b)),variableWitness:rows.filter(r=>r.kind==="variable"&&r.b===.25&&r.y===.5)};
console.log(JSON.stringify(full?{...summary,rows}:summary));
