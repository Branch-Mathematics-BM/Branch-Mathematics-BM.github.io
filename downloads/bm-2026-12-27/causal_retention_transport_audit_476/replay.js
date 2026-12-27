"use strict";
const FULL=process.argv.includes("--full"), rows=[],counts={memory_contracts:0,observability_ranks:0,hidden_witnesses:0,repeated_rate_merges:0,energy_identities:0,cone_identities:0,graph_contracts:0,graph_pairs:0,positive_leading:0,disconnected:0,walk_contracts:0,walk_steps:0,walk_cells:0,walk_conservation:0,static_profiles:0,action_checks:0,drag_identities:0,drag_outward:0,drag_inward:0,radial_escape:0};
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=476;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}assert(b!==0n,"divzero");const g=gcd(a,b);return [a/g,b/g];};
const z=Q(0),one=Q(1),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sum=a=>a.reduce(add,z),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],str=a=>a[0]+"/"+a[1], le=(a,b)=>a[0]*b[1]<=b[0]*a[1], dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const matvec=(A,x)=>A.map(r=>dot(r,x)), rowmat=(x,A)=>A[0].map((_,i)=>sum(x.map((v,j)=>mul(v,A[j][i]))));
function rank(A){A=A.map(r=>r.slice());let r=0;for(let c=0;c<A[0].length&&r<A.length;c++){let i=A.findIndex((x,k)=>k>=r&&x[c][0]!==0n);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];for(let j=r+1;j<A.length;j++){let t=div(A[j][c],A[r][c]);A[j]=A[j].map((x,k)=>sub(x,mul(t,A[r][k])));}r++;}return r;}
function memory(rs,as,k,lam){ // rs=1/tau, as=D/tau, real Fourier mode W cos(kx), Q_j sin(kx)
 const n=rs.length+1, A=Array.from({length:n},()=>Array(n).fill(z));A[0][0]=neg(lam);
 rs.forEach((r,j)=>{A[0][j+1]=neg(k);A[j+1][0]=mul(as[j],k);A[j+1][j+1]=neg(r);});return A;
}
let examples={};
for(let n=1;n<=8;n++)for(let t=0;t<45;t++){
 const rs=Array.from({length:n},(_,j)=>Q(t%3===0?1+rnd(4):j+1)),as=Array.from({length:n},()=>Q(1+rnd(7),1+rnd(4))),k=Q(t%9===0?0:1+rnd(5)),lam=Q(rnd(4)),A=memory(rs,as,k,lam);
 const row0=[one,...rs.map(()=>z)],O=[row0];for(let j=1;j<=n;j++)O.push(rowmat(O[j-1],A));let r=rank(O),distinct=[...new Set(rs.map(str))].length;
 assert(r===(k[0]===0n?1:distinct+1),"observable rank");counts.memory_contracts++;counts.observability_ranks++;
 const W=Q(rnd(11)-5),q=rs.map(()=>Q(rnd(11)-5)),x=[W,...q],dx=matvec(A,x);
 let ed=add(mul(W,dx[0]),sum(q.map((v,j)=>div(mul(v,dx[j+1]),as[j]))));
 let target=neg(add(mul(lam,sq(W)),sum(q.map((v,j)=>div(mul(rs[j],sq(v)),as[j])))));
 assert(eq(ed,target),"Fourier energy");counts.energy_identities++;
 // Flux bound squared: (W*sum Q)^2 <= (sum a)*(energy density)^2; exact rational.
 const e=div(add(sq(W),sum(q.map((v,j)=>div(sq(v),as[j])))),Q(2)),flux=mul(W,sum(q)),speed2=sum(as);
 assert(le(sq(flux),mul(speed2,sq(e))),"cone flux bound");counts.cone_identities++;
 let hidden=null;
 if(k[0]!==0n&&distinct===n){
  // Lagrange barycentric vector: first n-1 moments vanish, degree n-1 moment is one.
  const b=rs.map((v,i)=>div(one,rs.reduce((p,u,j)=>i===j?p:mul(p,sub(v,u)),one)));
  let powers=rs.map(()=>one);for(let l=0;l<n;l++){assert(eq(dot(b,powers),l===n-1?one:z),"Vandermonde moments");powers=powers.map((v,j)=>mul(v,rs[j]));}
  const h=[z,...b];let derivatives=O.map(o=>dot(o,h));assert(derivatives.slice(0,n).every(x=>eq(x,z))&&!eq(derivatives[n],z),"sharp delayed derivative");
  counts.hidden_witnesses++;hidden={h:h.map(str),derivatives:derivatives.map(str)};if(n===5&&!examples.hidden)examples.hidden={rates:rs.map(str),a:as.map(str),k:str(k),lambda:str(lam),...hidden};
 }
 if(distinct<n){let i=rs.findIndex((v,i)=>rs.some((u,j)=>i!==j&&eq(u,v))),j=rs.findIndex((u,j)=>j!==i&&eq(u,rs[i]));let h=Array(n+1).fill(z);h[i+1]=one;h[j+1]=neg(one);assert(O.every(o=>eq(dot(o,h),z)),"merged invisible");counts.repeated_rate_merges++;}
 if(FULL)rows.push({type:"memory",rates:rs.map(str),a:as.map(str),k:str(k),lambda:str(lam),rank:r,speed2:str(speed2),x:x.map(str),energyDerivative:str(ed),hidden});
}
// Finite weighted graph second-order wave W''=-G W - H W', zero initial velocity.
// Earliest nonzero source->target derivative is order 2 d, weighted sum of shortest paths.
// Integer arithmetic, independent BFS distance and weighted dynamic shortest path.
const isum=a=>a.reduce((x,y)=>x+y,0n);
for(let n=2;n<=10;n++)for(let t=0;t<40;t++){
 const weights=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(5)<(t%3+1)){weights[i][j]=weights[j][i]=BigInt(1+rnd(4));}
 const mass=Array.from({length:n},()=>BigInt(rnd(5))),damp=Array.from({length:n},()=>BigInt(rnd(5)));
 const G=weights.map((r,i)=>r.map((v,j)=>i===j?isum(r)+mass[i]:-v));counts.graph_contracts++;
 let tests=[];
 for(let source=0;source<n;source++){
  const dist=Array(n).fill(-1),paths=Array(n).fill(0n),queue=[source];dist[source]=0;paths[source]=1n;
  for(let a=0;a<queue.length;a++){const i=queue[a];for(let j=0;j<n;j++)if(weights[i][j]){if(dist[j]<0){dist[j]=dist[i]+1;queue.push(j);}if(dist[j]===dist[i]+1)paths[j]+=weights[i][j]*paths[i];}}
  const derivative=[Array.from({length:n},(_,i)=>i===source?1n:0n),Array(n).fill(0n)];
  for(let k=0;k<2*n-1;k++)derivative.push(G.map((r,i)=>-isum(r.map((v,j)=>v*derivative[k][j]))-damp[i]*derivative[k+1][i]));
  for(let target=0;target<n;target++){
   counts.graph_pairs++;const d=dist[target];let first=derivative.findIndex(v=>v[target]!==0n);
   if(d<0){assert(first<0,"disconnected response");counts.disconnected++;}else{assert(first===2*d&&derivative[first][target]===paths[target],"graph leading derivative");counts.positive_leading++;}
   tests.push({source,target,d,first,coefficient:d<0?"0":paths[target].toString(),next:d<0?null:derivative[first+1][target].toString()});
  }
 }
 if(FULL)rows.push({type:"graph",n,weights:weights.map(r=>r.map(String)),mass:mass.map(String),damp:damp.map(String),tests});
 if(!examples.graph&&n===4&&tests.some(x=>x.d===3))examples.graph={weights:weights.map(r=>r.map(String)),mass:mass.map(String),damp:damp.map(String),example:tests.find(x=>x.d===3)};
}
// Independent path enumeration and integer update of the discrete persistent walk.
// p=a/b, retain numerator with denominator b^step. Start right or left. No infinite paths.
for(let b=2;b<=9;b++)for(let a=0;a<=b;a++)for(let init=0;init<2;init++){
 counts.walk_contracts++;let state=new Map([[init===0?"0,1":"0,-1",1n]]),den=1n;
 for(let step=1;step<=10;step++){
  let nxt=new Map();for(const [s,v] of state){let [x,d]=s.split(",").map(Number);for(const [e,w] of [[d,b-a],[-d,a]])if(w){let k=(x+e)+","+e;nxt.set(k,(nxt.get(k)||0n)+v*BigInt(w));}}
  state=nxt;den*=BigInt(b);counts.walk_steps++;assert(isum([...state.values()])===den,"walk conservation");counts.walk_conservation++;
  const direct=new Map();for(let mask=0;mask<(1<<step);mask++){let x=0,d=init===0?1:-1,w=1n;for(let j=0;j<step;j++){if(mask>>j&1){d=-d;w*=BigInt(a);}else w*=BigInt(b-a);x+=d;}if(w){let k=x+","+d;direct.set(k,(direct.get(k)||0n)+w);}}
  assert(direct.size===state.size,"size");for(const [s,v] of state){let [x]=s.split(",").map(Number);assert(Math.abs(x)<=step&&(step-x)%2===0&&direct.get(s)===v,"cone/path");counts.walk_cells++;}
  if(FULL)rows.push({type:"walk",a,b,init,step,den:den.toString(),state:[...state].map(([k,v])=>[k,v.toString()])});
 }
}
// Stationary cylindrical vector W(r)=K r^{-p}, compare direct derivatives with required source.
for(let p=0;p<=4;p++)for(let R=1;R<=12;R++)for(let l=0;l<=3;l++){
 let r=Q(R),K=Q(3),W=div(K,Q(BigInt(R)**BigInt(p))),D=Q(2),lambda=Q(l),alpha=Q(5),Wp=neg(div(mul(Q(p),W),r)),Wpp=div(mul(Q(p*(p+1)),W),sq(r));
 let lap=sub(add(Wpp,div(Wp,r)),div(W,sq(r)));
 let j=div(sub(mul(lambda,W),mul(D,lap)),alpha);
 let formula=div(mul(W,sub(lambda,div(mul(D,Q(p*p-1)),sq(r)))),alpha);assert(eq(j,formula),"source formula");counts.static_profiles++;
 if(FULL)rows.push({type:"profile",p,R,lambda:l,W:str(W),required_j:str(j)});
}
// Direct weak-field action energy balance, Cartesian local derivatives, independently form Euler-Lagrange.
for(let t=0;t<320;t++){
 const v=[Q(rnd(9)-4),Q(rnd(9)-4)],W=[Q(rnd(9)-4),Q(rnd(9)-4)],Wt=[Q(rnd(9)-4),Q(rnd(9)-4)],gradPhi=[Q(rnd(9)-4),Q(rnd(9)-4)],Phi_t=Q(rnd(9)-4),J=Array.from({length:2},()=>Array.from({length:2},()=>Q(rnd(9)-4)));
 // J[i][j] = partial_j W_i. E-L: a=Wt+J v-J^T(v-W)-gradPhi.
 const Jv=matvec(J,v),Jtv=rowmat(v,J),JtW=rowmat(W,J),a=v.map((_,i)=>sub(add(add(Wt[i],sub(Jv[i],Jtv[i])),JtW[i]),gradPhi[i]));
 const E_dot=add(dot(v,a),sub(add(Phi_t,dot(gradPhi,v)),dot(W,Wt.map((x,i)=>add(x,Jv[i])))));
 const rhs=add(Phi_t,dot(v.map((x,i)=>sub(x,W[i])),Wt));
 assert(eq(E_dot,rhs),"action energy identity");counts.action_checks++;
 if(FULL)rows.push({type:"action",v:v.map(str),W:W.map(str),Wt:Wt.map(str),gradPhi:gradPhi.map(str),Phi_t:str(Phi_t),J:J.map(x=>x.map(str)),a:a.map(str),E_dot:str(E_dot)});
}
// Separate dissipative toy (not derived from the temporal action).
for(let t=0;t<320;t++){
 const x=[Q(rnd(9)-4),Q(rnd(9)-4)],v=[Q(rnd(9)-4),Q(rnd(9)-4)],Omega=Q(rnd(9)-4,2),gamma=Q(1+rnd(7),4);
 const u=[neg(mul(Omega,x[1])),mul(Omega,x[0])],rel=v.map((a,i)=>sub(a,u[i])),f=rel.map(a=>neg(mul(gamma,a))),Ed=dot(v,f),Ld=sub(mul(x[0],f[1]),mul(x[1],f[0])),Jac=sub(Ed,mul(Omega,Ld));
 assert(eq(Jac,neg(mul(gamma,dot(rel,rel)))),"rotating drag identity");counts.drag_identities++;
 // Unit-radius circular prograde orbit with GM=v_phi^2: torque sign is migration sign in adiabatic circular approximation.
 const vc=Q(1+rnd(5)),om=Q(rnd(11),2),torque=neg(mul(gamma,sub(vc,om)));
 if(torque[0]>0n)counts.drag_outward++;if(torque[0]<0n)counts.drag_inward++;
 if(FULL)rows.push({type:"drag",x:x.map(str),v:v.map(str),Omega:str(Omega),gamma:str(gamma),Ed:str(Ed),Ld:str(Ld),Jac:str(Jac),vc:str(vc),om:str(om),torque:str(torque)});
}
for(let v0 of [2,3,4])for(let R of [2,3,4])for(let gamma of [.01,.05,.1,.25]){
 const E0=v0*v0/2-1,lower=E0-gamma*v0*(R-1);if(lower<=0)continue;
 // Integrate v(r) rather than time; outside R the analytic free radial escape criterion is E>0.
 let v=v0,dr=(R-1)/2048;function f(r,v){return -1/(r*r*v)-gamma;}
 for(let k=0;k<2048;k++){const r=1+k*dr,a=f(r,v),b=f(r+dr/2,v+a*dr/2),c=f(r+dr/2,v+b*dr/2),d=f(r+dr,v+c*dr);v+=dr*(a+2*b+2*c+d)/6;assert(v>0,"positive radial velocity");}
 const exit=v*v/2-1/R;assert(exit+1e-9>=lower&&exit<=E0+1e-9&&exit>0,"radial escape bound");counts.radial_escape++;
 const rec={type:"radial_escape",v0,R,gamma,E0,lower,exit};if(FULL)rows.push(rec);if(v0===2&&R===2&&gamma===.25)examples.radial_escape=rec;
}
console.log(JSON.stringify({counts,examples,...(FULL?{rows}:{})}));
