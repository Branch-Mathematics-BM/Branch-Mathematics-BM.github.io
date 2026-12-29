// Run 574: signed homogeneous quadratic Branches for quartic Trees.
// Node.js, no dependencies; --full prints every replay group.
"use strict";
let state=574,checks=0;const groups=[],max={coeffError:0,rootResidual:0},counts={};
function chk(ok,msg){checks++;if(!ok)throw Error(msg)}
function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function add(a,b,s=1){return a.map((v,i)=>v+s*b[i])}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function gram(p,t){let [a,b,c,d,e]=p;return [[a,b/2,t],[b/2,c-2*t,d/2],[t,d/2,e]]}
function coeff(A){return [A[0][0],2*A[0][1],2*A[0][2]+A[1][1],2*A[1][2],A[2][2]]}
function det(A){return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])}
function root(p){let f=t=>det(gram(p,t)),l=-1,r=1;while(f(l)>0)l*=2;while(f(r)<0)r*=2;for(let i=0;i<100;i++){let m=(l+r)/2;if(f(m)===0)return m;if(f(m)<0)l=m;else r=m;}return (l+r)/2;}
function normalizedSquare(p){let k=p.findIndex(x=>x!==0);if(k<0)return 0;if(k%2)return -1;
 // Q first nonzero coefficient at k/2, normalized to one. Integer-scaled reconstruction.
 let a=p[k],q=Array(3).fill(0);q[k/2]=8*a*a;
 if(k===0){q[1]=4*a*p[1];q[2]=4*a*p[2]-p[1]*p[1];}
 if(k===2)q[2]=4*a*p[3];
 let m=mul(q,q),den=q[k/2]**2;
 return m.every((v,i)=>a*v===p[i]*den)?Math.sign(a):-1;
}
// Square status needs separate negative-square flag from nonsquare.
function squareClass(p){if(p.every(x=>x===0))return 0;let k=p.findIndex(x=>x!==0);let s=Math.sign(p[k]);return normalizedSquare(p.map(x=>s*x))===1?1:2;}
function jacobi(A){A=A.map(r=>r.slice());let V=[[1,0,0],[0,1,0],[0,0,1]];
 for(let k=0;k<60;k++){let p=0,q=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j}
 if(Math.abs(A[p][q])<1e-13)break;
 let theta=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(theta),s=Math.sin(theta);
 let J=[[1,0,0],[0,1,0],[0,0,1]];J[p][p]=J[q][q]=c;J[p][q]=s;J[q][p]=-s;
 let M=(X,Y)=>X.map((r,i)=>Y[0].map((_,j)=>r.reduce((v,a,k)=>v+a*Y[k][j],0)));
 A=M(J.map((r,i)=>r.map((_,j)=>J[j][i])),M(A,J));V=M(V,J);
 }
 return [0,1,2].map(i=>({lambda:A[i][i],v:V.map(r=>r[i])})).sort((a,b)=>Math.abs(b.lambda)-Math.abs(a.lambda));
}
function binary(p,kind){let t=root(p),A=gram(p,t),d=det(A),e=jacobi(A),terms=e.slice(0,2).map(o=>({sign:Math.sign(o.lambda),q:o.v.map(x=>x*Math.sqrt(Math.abs(o.lambda)))})),rec=terms.reduce((c,o)=>add(c,mul(o.q,o.q),o.sign),[0,0,0,0,0]);
 let err=Math.max(...p.map((x,i)=>Math.abs(x-rec[i]))),scale=1+Math.max(...p.map(Math.abs));
 chk(coeff(A).every((x,i)=>Math.abs(x-p[i])<1e-10*scale),"coefficient");
 chk(Math.abs(e[2].lambda)<1e-9*scale,"zero eigenvalue");
 chk(err<1e-9*scale,"reconstruction");max.coeffError=Math.max(max.coeffError,err);max.rootResidual=Math.max(max.rootResidual,Math.abs(d));
 let cls=squareClass(p);counts[cls]=(counts[cls]||0)+1;groups.push({kind,p,t,det:d,eigen:e.map(o=>o.lambda),terms,rec,err,minBranches:cls});}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)for(let e=-2;e<=2;e++){let p=[a,b,c,d,e],f=t=>8*det(gram(p,t));chk(f(3)-3*f(2)+3*f(1)-f(0)===96,"leading cubic");binary(p,"binary-grid")}
for(let i=0;i<120;i++){let q=Array.from({length:3},()=>rnd(13)-6),r=Array.from({length:3},()=>rnd(13)-6);
 let p=mul(q,q);for(let sign of [-1,1]){let pp=p.map(x=>sign*x);chk(squareClass(pp)===(p.every(x=>!x)?0:1),"signed square");binary(pp,"signed-square")}
 let qr=mul(q,r),u=add(q,r),v=add(q,r,-1),four=add(mul(u,u),mul(v,v),-1);chk(four.every((x,i)=>x===4*qr[i]),"factor difference");
 let sos=add(mul(q,q),mul(r,r));groups.push({kind:"factor-and-sos",q,r,product:qr,four,sos});binary(qr,"real-factor");binary(sos,"positive-squares");}
function mons(n,d){if(n===1)return [[d]];return Array.from({length:d+1},(_,i)=>mons(n-1,d-i).map(m=>[i,...m])).flat()}
for(let n=1;n<=8;n++){let v=mons(n,2),w=mons(n,4),m=new Map();for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){let k=add(v[i],v[j]).join(",");m.set(k,(m.get(k)||0)+1)}chk(m.size===w.length&&w.every(x=>m.has(x.join(","))),"surjective");let N=v.length;chk([...m.values()].reduce((a,b)=>a+b,0)===N*(N+1)/2,"domain dimension");let genericLower=0;while(genericLower*N-genericLower*(genericLower-1)/2<w.length)genericLower++;chk(genericLower<=N,"rank dimension");groups.push({kind:"monomial-map",n,N,codomain:w.length,freedom:N*(N+1)/2-w.length,genericLower,multiplicities:[...m]})}
let ternary=mons(3,2),terms=ternary.filter(v=>v.includes(2));chk(terms.length===3,"ternary upper");
groups.push({kind:"ternary-witness",P:"x^4+y^4+z^4",quadratics:terms,lower:"Eisenstein proof in report, not numerical inference"});
// Nonnegative quaternary example: missing x_i^4 forces every x_i^2 coefficient zero for i<3;
// missing x_i^2 w^2 then forces every x_i*w coefficient zero. Cannot create xyzw.
let allowed=["xy","xz","yz","ww"];let possible=new Set();for(let a of allowed)for(let b of allowed)possible.add((a+b).split("").sort().join(""));chk(!possible.has("wxyz"),"SOS impossible");
groups.push({kind:"nonnegative-not-sos",P:"x^2y^2+y^2z^2+z^2x^2+w^4-4xyzw",allowed,possible:[...possible]});
const summary={run:574,groups:groups.length,checks,counts,max,fixtureCounts:groups.reduce((a,b)=>(a[b.kind]=(a[b.kind]||0)+1,a),{})};
console.log(JSON.stringify(process.argv.includes("--full")?{...summary,groups}:summary));
