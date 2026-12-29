"use strict";
// Run 562: weak-field potential response, finite Abel inversion, sharp joint slip envelope.
// Deterministic synthetic inputs. Output rounded for portable numerical replay.
const rows=[],counts={assertions:0,abel:0,point:0,flat:0,joint:0,piecewise:0,falseBox:0,candidate:0,constantSlip:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
function near(a,b,tol=3e-8){ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)));}
let seed=562;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
function sim(f,a,b,N=1024){if(a===b)return 0;let h=(b-a)/N,s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return h*s/3;}
function rr(x){return Number(x.toFixed(11));}
function pack(x){if(typeof x==="number")return rr(x);if(Array.isArray(x))return x.map(pack);if(x&&typeof x==="object")return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,pack(v)]));return x;}
function lens(g,R,l,U){if(U<=l)return 0;let a=Math.acos(Math.min(1,R/l)),b=Math.acos(Math.min(1,R/U));return sim(t=>{let r=R/Math.cos(t);return 2*R*g(r)/Math.cos(t);},a,b);}
function point(R,U){return U<=R?0:2/R*Math.sqrt(Math.max(0,1-R*R/(U*U)));}
function fl(R,U){return U<=R?0:2*Math.acos(R/U);}
function beta(k){let b=2;for(let i=1;i<=k;i++)b*=2*i/(2*i+1);return b;}
for(let j=0;j<96;j++){let T=2+rnd(7),y=T*(1+rnd(8))/10,z=T*(1+rnd(8))/10,k=rnd(6),coef=1+rnd(5),f=x=>coef*(T-x)**k;
 let A=t=>coef*beta(k)*(T-t)**(k+0.5),first=2*sim(u=>f(y+u*u),0,Math.sqrt(T-y));
 let second=2*Math.sqrt(T-z)*sim(t=>A(z+(T-z)*Math.sin(t)**2)*Math.cos(t),0,Math.PI/2),expected=Math.PI*coef*(T-z)**(k+1)/(k+1);
 near(first,A(y));near(second,expected);counts.abel++;rows.push({kind:"abel",T,y,z,k,coef,first,analytic:A(y),second,expected});
}
for(let j=0;j<144;j++){let R=(1+rnd(12))/4,U=R*(1+(1+rnd(16))/4),eta=(rnd(9)-3)/4,base=point(R,U),flat=fl(R,U),a=lens(r=>1/r**2,R,R,U),b=lens(r=>1/r,R,R,U);
 near(a,base);near(b,flat);near(lens(r=>(1+eta)/r**2,R,R,U),(1+eta)*base);near(lens(r=>2/r,R,R,U),2*flat);
 counts.point++;counts.flat++;counts.constantSlip++;rows.push({kind:"pointFlat",R,U,eta,a,b,base,flat,slip:(1+eta)*base,noSlip:2*base,flatNoSlip:2*flat});
}
for(let j=0;j<240;j++){let R1=(2+rnd(10))/4,R2=R1+(1+rnd(12))/4,U=R2+(1+rnd(16))/4;
 const A1=point(R1,U),E=point(R1,R2),C=A1-E,A2=point(R2,U),m=A1*(1+rnd(19))/20;
 function inv1(v){let z=v*R1/2;return R1/Math.sqrt(1-z*z);}
 let tmax=m>=C?U:inv1(E+m),max=m>=C?A2:point(R2,tmax);
 let tmin=m<=E?U:inv1(A1-m+E),min=m<=E?0:A2-point(R2,tmin);
 // Correct inverse of tail mass: integral_t^U w1=m-E, so F1(t)=A1-m+E.
 near(m>=C?C+(m-C):point(R1,tmax)-E,m);
 near(m<=E?m:E+A1-point(R1,tmin),m);
 near(lens(r=>1/r**2,R2,R2,tmax),max);
 near(lens(r=>1/r**2,R2,tmin,U),min);
 ok(min<=max+1e-9);counts.joint++;
 let bounds=[R1,R2,...Array.from({length:5},(_,i)=>R2+(i+1)*(U-R2)/6),U],w=bounds.slice(1).map((q,i)=>[point(R1,q)-point(R1,bounds[i]),point(R2,q)-point(R2,bounds[i])]);
 // Independent piecewise-constant bounded slip fields.
 for(let k=0;k<6;k++){let x=w.map(()=>rnd(11)/10),M=w.reduce((s,v,i)=>s+v[0]*x[i],0),D=w.reduce((s,v,i)=>s+v[1]*x[i],0),tm=M>=C?U:inv1(E+M),tn=M<=E?U:inv1(A1-M+E),hi=M>=C?A2:point(R2,tm),lo=M<=E?0:A2-point(R2,tn);ok(D>=lo-1e-8&&D<=hi+1e-8);counts.piecewise++;rows.push({kind:"piecewise",R1,R2,U,x,M,D,lo,hi});}
 let falseBox=max<A2-1e-8||min>1e-8;if(falseBox)counts.falseBox++;
 rows.push({kind:"joint",R1,R2,U,m,A1,A2,E,C,tmax,tmin,min,max,falseBox});
}
function yval(s,b){let D=Math.sqrt((s-b)**2+4*s);return s>=b?(s-b+D)/2:2*s/(D+b-s);}
for(let j=0;j<96;j++){let b=(1+rnd(10))/10,R=(1+rnd(12))/4,U=R*(1+(1+rnd(12))/4),mass=(1+rnd(16))/4,a0=(1+rnd(8))/4,eta=rnd(9)/4;
 let g=r=>a0*yval(mass/(a0*r*r),b),q=lens(g,R,R,U),h=lens(r=>(1+eta)*g(r),R,R,U);
 for(let k=0;k<8;k++){let r=R+k*(U-R)/7,s=mass/(a0*r*r),y=g(r)/a0;near(y*(b+y)/(1+y),s,1e-11);ok(y>=s-1e-11&&y<=s/b+1e-11);}
 near(h,(1+eta)*q);ok(q>0);counts.candidate++;rows.push({kind:"candidate",b,R,U,mass,a0,eta,gR:g(R),gU:g(U),unitSlipIntegral:q,lens:h,noSlip:2*q});
}
const summary={run:562,counts,rows:rows.length,scope:"Numerical synthetic quadrature compared with analytic Abel and point-mass formulas; joint slip bounds proved analytically; no observational data or physical validation."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows:rows.map(pack)}:summary));
