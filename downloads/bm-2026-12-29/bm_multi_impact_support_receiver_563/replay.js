"use strict";
// Run 563: exact finite zonotope supports, continuous point-kernel support controls,
// prescribed roots, Wronskian checks, analytic three-impact separation.
const rows=[],counts={assertions:0,finite:0,vertices:0,finiteObjectives:0,wronskians:0,rootContracts:0,rootChecks:0,quadratures:0,mesh:0,triple:0};
function ok(x){counts.assertions++;if(!x)throw Error("assert "+counts.assertions);}
function near(a,b,t=3e-8){ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)));}
let seed=563;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
function dot(a,b){return a.reduce((s,v,i)=>s+v*b[i],0);}
function sumVec(v,X,n){return Array.from({length:n},(_,i)=>v.reduce((s,w,j)=>s+w[i]*X[j],0));}
function support(v,l){return v.reduce((s,q)=>s+Math.max(0,dot(q,l)),0);}
function pack(x){if(typeof x==="number")return Number(x.toFixed(11));if(Array.isArray(x))return x.map(pack);if(x&&typeof x==="object")return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,pack(v)]));return x;}
for(let n=2;n<=5;n++)for(let k=2;k<=8;k++)for(let j=0;j<12;j++){
 let v=Array.from({length:k},()=>Array.from({length:n},()=>rnd(9)-4)),vs=Array.from({length:1<<k},(_,m)=>sumVec(v,Array.from({length:k},(_,i)=>(m>>i)&1),n));counts.vertices+=vs.length;
 let rec=[];for(let z=0;z<8;z++){let l=Array.from({length:n},()=>rnd(9)-4),h=support(v,l),oracle=Math.max(...vs.map(a=>dot(l,a))),x=v.map(a=>+(dot(a,l)>0)),y=sumVec(v,x,n);ok(h===oracle&&dot(y,l)===h);let q=v.map(()=>rnd(5)),m=sumVec(v,q,n);ok(dot(l,m)<=4*h);counts.finiteObjectives++;rec.push({l,h,x,y,q,scaledM:m});}
 counts.finite++;rows.push({kind:"finite",n,k,v,rec});
}
function det(A){let m=A.map(r=>r.slice()),r=1;for(let j=0;j<m.length;j++){let k=j;for(let i=j+1;i<m.length;i++)if(Math.abs(m[i][j])>Math.abs(m[k][j]))k=i;if(m[k][j]===0)return 0;if(k!==j){[m[k],m[j]]=[m[j],m[k]];r=-r;}let p=m[j][j];r*=p;for(let i=j+1;i<m.length;i++){let q=m[i][j]/p;for(let l=j+1;l<m.length;l++)m[i][l]-=q*m[j][l];}}return r;}
function rising(j){let p=1;for(let i=0;i<j;i++)p*=i+0.5;return p;}
for(let k=1;k<=5;k++)for(let j=0;j<80;j++){let a=Array.from({length:k},(_,i)=>i+1+rnd(3)/10),s=a[k-1]+0.5+rnd(12)/8,v=a.map(x=>1/(s-x)),M=Array.from({length:k},(_,i)=>v.map(x=>(-1)**i*rising(i)*Math.sqrt(x)*x**i)),d=det(M),formula=v.reduce((p,x)=>p*Math.sqrt(x),1);
 for(let i=0;i<k;i++){formula*=(-1)**i*rising(i);for(let z=i+1;z<k;z++)formula*=v[z]-v[i];}
 near(d/formula,1,2e-6);ok(d!==0&&Math.sign(d)===Math.sign(formula));counts.wronskians++;rows.push({kind:"wronskian",k,a,s,d,formula,relative:d/formula});
}
function sim(f,a,b,N=1024){if(a===b)return 0;let h=(b-a)/N,s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return h*s/3;}
function primitive(R,t){return t<=R?0:2/R*Math.sqrt(Math.max(0,1-(R/t)**2));}
function window(R,a,b){return primitive(R,b)-primitive(R,a);}
function solve(A,b){let M=A.map((r,i)=>r.concat([b[i]])),n=A.length;for(let j=0;j<n;j++){let k=j;for(let i=j+1;i<n;i++)if(Math.abs(M[i][j])>Math.abs(M[k][j]))k=i;[M[j],M[k]]=[M[k],M[j]];let p=M[j][j];ok(Math.abs(p)>1e-13);for(let i=j;i<=n;i++)M[j][i]/=p;for(let i=0;i<n;i++)if(i!==j){let q=M[i][j];for(let l=j;l<=n;l++)M[i][l]-=q*M[j][l];}}return M.map(r=>r[n]);}
function fsum(R,l,r){return R.reduce((s,v,i)=>s+(r>v?l[i]*v/Math.sqrt(r*r-v*v):0),0);}
function integralSegment(R,l,a,b){return R.reduce((s,v,i)=>s+l[i]*window(v,a,b),0);}
function localQuad(R,l,a,b,lower){let u=Math.sqrt(Math.max(0,a*a-lower*lower)),v=Math.sqrt(Math.max(0,b*b-lower*lower));return sim(t=>{let r=Math.sqrt(lower*lower+t*t);return R.reduce((s,Ri,i)=>s+l[i]*(Ri===lower?2*Ri/r**3:2*Ri*t/(r**3*Math.sqrt(r*r-Ri*Ri))),0);},u,v);}
for(let k=2;k<=4;k++)for(let j=0;j<36;j++){
 let R=Array.from({length:k},(_,i)=>1+i+(rnd(3))/10),lower=R[k-1],U=lower+1.8+rnd(5)/10,roots=Array.from({length:k-1},(_,i)=>lower+(i+1)*(U-lower)/k),M=roots.map(r=>R.slice(0,k-1).map(v=>v/Math.sqrt(r*r-v*v))),b=roots.map(r=>-lower/Math.sqrt(r*r-lower*lower)),l=solve(M,b).concat([1]);
 for(let r of roots){near(fsum(R,l,r),0,1e-8);counts.rootChecks++;}
 let knots=[lower,...roots,U],h=0,quad=0,signs=[];for(let i=1;i<knots.length;i++){let a=knots[i-1],b=knots[i],sg=Math.sign(fsum(R,l,(a+b)/2));ok(sg!==0);if(signs.length)ok(sg!==signs[signs.length-1]);signs.push(sg);let z=integralSegment(R,l,a,b),q=localQuad(R,l,a,b,lower);near(z,q,2e-7);counts.quadratures++;if(sg>0){h+=z;quad+=q;}}
 near(h,quad,2e-7);counts.rootContracts++;rows.push({kind:"localSupport",R,l,lower,U,roots,signs,h,quad});
}
function pair(R,S,U,m){let J=primitive(R,U),E=primitive(R,S),C=J-E,K=primitive(S,U),inv=v=>R/Math.sqrt(1-(v*R/2)**2);return {lo:m<=E?0:K-primitive(S,inv(J-m+E)),hi:m>=C?K:primitive(S,inv(E+m)),E,C,J,K};}
const R=[1,2,3],U=4,t=2.5,d=3.01,m=[window(1,2,t),primitive(2,t),primitive(3,U)/2],rho=(A,B,r)=>B/A*Math.sqrt((r*r-A*A)/(r*r-B*B)),lambda=[-rho(1,2,t),1,0.01];
let pairs=[[0,1],[0,2],[1,2]].map(([i,j])=>{let p=pair(R[i],R[j],U,m[i]);ok(m[j]>=p.lo-1e-10&&m[j]<=p.hi+1e-10);return {i,j,...p};});
ok(lambda[0]<-3&&rho(1,2,3)<2.6&&rho(1,3,d)<36);ok(-lambda[0]-rho(1,2,3)>lambda[2]*rho(1,3,d));ok(primitive(3,d)<0.056&&m[2]>0.216);
let h0=lambda[0]*m[0]+m[1],upper=h0+lambda[2]*primitive(3,d),value=dot(lambda,m);ok(value-upper>0.0016);counts.triple++;rows.push({kind:"triple",R,U,t,d,m,pairs,lambda,h0,upper,value,certifiedGap:value-upper});
for(let j=0;j<96;j++){let n=3+rnd(2),R=Array.from({length:n},(_,i)=>1+i/2),U=R[n-1]+1,l=R.map(()=>rnd(9)-4);
 function bin(N){let all=[...new Set([...R,U,...Array.from({length:N+1},(_,i)=>R[0]+i*(U-R[0])/N)])].sort((a,b)=>a-b);return support(all.slice(1).map((q,i)=>R.map(v=>window(v,all[i],q))),l);}
 let hs=[8,16,32,64,128].map(bin);for(let i=1;i<hs.length;i++)ok(hs[i]>=hs[i-1]-1e-9);counts.mesh++;rows.push({kind:"mesh",R,U,l,hs});
}
const summary={run:563,counts,rows:rows.length,scope:"Exact finite support comparisons; numerical Wronskians and quadrature controls; universal support and three-ray rejection derived analytically."};console.log(JSON.stringify(process.argv.includes("--full")?{summary,rows:rows.map(pack)}:summary));
