// Run 477: orthogonal connection and pinned cycle audit. Node.js, no dependencies.
const full=process.argv.includes("--full"), rows=[];let seed=477, checks={graphs:0,rank:0,gauge:0,cycles:0,exactEnergy:0,stationary:0,ringSpectra:0,sharedCycle:0,vortex:0,windingAlias:0,windingRecovery:0}, hist={},maxerr=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const I=d=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j)));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mat=(A,B)=>A.map(r=>tr(B).map(c=>r.reduce((s,x,i)=>s+x*c[i],0)));
const mv=(A,x)=>A.map(r=>r.reduce((s,a,i)=>s+a*x[i],0));
const sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=x=>dot(x,x);
const minus=(A,B)=>A.map((r,i)=>sub(r,B[i]));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function rank(A,n){let B=A.map(r=>r.map(BigInt)),p=0;for(let j=0;j<n&&p<B.length;j++){let q=B.findIndex((r,i)=>i>=p&&r[j]!==0n);if(q<0)continue;[B[p],B[q]]=[B[q],B[p]];for(let i=p+1;i<B.length;i++)if(B[i][j]){let a=B[p][j],b=B[i][j];B[i]=B[i].map((x,k)=>a*x-b*B[p][k]);let g=B[i].reduce(gcd,0n);if(g>1n)B[i]=B[i].map(x=>x/g)}p++}return p}
function assert(ok,msg){if(!ok)throw Error(msg)}
function near(a,b,tol=1e-8){maxerr=Math.max(maxerr,Math.abs(a-b));assert(Math.abs(a-b)<tol*(1+Math.abs(a)+Math.abs(b)),a+" != "+b)}
function rot(d){let A=I(d),i=rnd(d),j=(i+1+rnd(d-1))%d,k=rnd(4);for(let l=0;l<k;l++){let B=I(d);B[i][i]=B[j][j]=0;B[i][j]=-1;B[j][i]=1;A=mat(B,A)}return A}
function incidence(n,d,edges){let B=[];for(let [i,j,R] of edges)for(let a=0;a<d;a++){let row=Array(n*d).fill(0);row[i*d+a]=1;for(let b=0;b<d;b++)row[j*d+b]-=R[a][b];B.push(row)}return B}
function energy(n,d,edges,w){return edges.reduce((s,[i,j,R,k])=>s+k*norm(sub(w[i],mv(R,w[j])))/2,0)}
function solve(A,b){A=A.map((r,i)=>[...r,b[i]]);let n=b.length;for(let j=0;j<n;j++){let p=j;for(let i=j+1;i<n;i++)if(Math.abs(A[i][j])>Math.abs(A[p][j]))p=i;assert(Math.abs(A[p][j])>1e-11,"singular");[A[j],A[p]]=[A[p],A[j]];let c=A[j][j];A[j]=A[j].map(x=>x/c);for(let i=0;i<n;i++)if(i!==j){c=A[i][j];A[i]=A[i].map((x,k)=>x-c*A[j][k])}}return A.map(r=>r[n])}
function pinned(n,d,e,x){let B=incidence(n,d,e),N=(n-1)*d,A=Array.from({length:N},()=>Array(N).fill(0)),b=Array(N).fill(0);B.forEach((r,i)=>{let k=e[Math.floor(i/d)][3],v=dot(r.slice(0,d),x);for(let a=0;a<N;a++){b[a]-=k*r[d+a]*v;for(let z=0;z<N;z++)A[a][z]+=k*r[d+a]*r[d+z]}});let y=solve(A,b);for(let i=0;i<N;i++){near(dot(A[i],y),b[i]);checks.stationary++}return [x,...Array.from({length:n-1},(_,i)=>y.slice(i*d,(i+1)*d))]}
for(let t=0;t<360;t++){let d=2+t%3,n=3+rnd(7),e=[],T=[I(d)];for(let j=1;j<n;j++){let i=rnd(j),R=rot(d);e.push([i,j,R,1+rnd(9)]);T.push(mat(tr(R),T[i]))}
let extra=t%5;for(let j=0;j<extra;j++){let a=rnd(n),b=(a+1+rnd(n-1))%n;let H=t%7===0?I(d):rot(d);e.push([a,b,mat(mat(T[a],H),tr(T[b])),1+rnd(9)])}
let Hrows=e.slice(n-1).flatMap(([i,j,R])=>minus(I(d),mat(mat(tr(T[i]),R),T[j])));let h=d-rank(Hrows,d),direct=n*d-rank(incidence(n,d,e),n*d);assert(h===direct,"holonomy nullity");checks.rank++;hist[d+":"+h]=(hist[d+":"+h]||0)+1;
let G=Array.from({length:n},()=>rot(d)),e2=e.map(([i,j,R,k])=>[i,j,mat(mat(G[i],R),tr(G[j])),k]),w=Array.from({length:n},()=>Array.from({length:d},()=>rnd(11)-5));near(energy(n,d,e,w),energy(n,d,e2,w.map((v,i)=>mv(G[i],v))));assert(n*d-rank(incidence(n,d,e2),n*d)===h,"gauge nullity");checks.gauge++;checks.graphs++;if(full)rows.push({type:"graph",n,d,e,tree:T,holonomyNullity:h,w,gauge:G})}
for(let t=0;t<320;t++){let d=2+t%3,n=3+rnd(8),H=rot(d),k=Array.from({length:n},()=>1+rnd(7)),x=Array.from({length:d},()=>rnd(15)-7),T=[I(d),...Array.from({length:n-1},()=>rot(d))];let e=Array.from({length:n-1},(_,i)=>[i,i+1,mat(T[i],tr(T[i+1])),k[i]]);e.push([n-1,0,mat(T[n-1],H),k[n-1]]);
// In root coordinates residuals telescope to x-Hx. Integer scaled equality witness.
let P=k.reduce((a,b)=>a*b,1),s=k.reduce((a,b)=>a+P/b,0),delta=sub(x,mv(H,x)),u=x.map(v=>v*s),w=[u.slice()];for(let i=0;i<n-1;i++){u=sub(u,delta.map(v=>v*P/k[i]));w.push(mv(T[i+1],u))}
let end=sub(u,mv(H,x).map(v=>v*s));assert(end.every((v,j)=>v===delta[j]*P/k[n-1]),"closing equality");
let scaled2E=e.reduce((a,[i,j,R,k])=>a+BigInt(k)*sub(w[i],mv(R,w[j])).reduce((s,v)=>s+BigInt(v)**2n,0n),0n);
assert(scaled2E===BigInt(norm(delta))*BigInt(P)*BigInt(s),"exact energy equality");
checks.exactEnergy++;let predicted=norm(delta)*P/(2*s);let opt=pinned(n,d,e,x);near(energy(n,d,e,opt),predicted);checks.cycles++;
if(full)rows.push({type:"cycle",d,n,e,x,H,k,scaledWitness:w,denominator:s,minimum:[norm(delta)*P,2*s],direct:energy(n,d,e,opt)})}
// Classical twisted ring spectrum via complex eigenmodes; unweighted, angle theta.
for(let n=3;n<=19;n++)for(let q=0;q<13;q++){let theta=2*Math.PI*q/13;for(let j=0;j<n;j++){let a=(theta+2*Math.PI*j)/n,lambda=2-2*Math.cos(a);for(let i=0;i<n;i++){let v=[Math.cos(a*i),Math.sin(a*i)],left=[Math.cos(a*(i-1)),Math.sin(a*(i-1))],right=[Math.cos(a*(i+1)),Math.sin(a*(i+1))];let Lv=v.map((x,k)=>2*x-left[k]-right[k]);near(Lv[0],lambda*v[0]);near(Lv[1],lambda*v[1]);checks.ringSpectra++}
near(Math.cos(a*n),Math.cos(theta));near(Math.sin(a*n),Math.sin(theta));}if(full)rows.push({type:"ring",n,q,theta,eigenvalues:Array.from({length:n},(_,j)=>2-2*Math.cos((theta+2*Math.PI*j)/n))})}
// Two cycles with shared tree edge, scalar sign transport: cycle sum can over- OR under-estimate global cost.
let shared=[],mixed=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){// root 0 -> joint 1, two routes 1-2-0 and 1-3-0, both negative closure
let e=[[0,1,[[1]],a],[1,2,[[1]],b],[2,0,[[-1]],b],[1,3,[[1]],c],[3,0,[[-1]],c]];
let opt=pinned(4,1,e,[1]),actual=energy(4,1,e,opt),parallel=(b+c)/2;let predicted=2/(1/a+1/parallel),separate=2/(1/a+2/b)+2/(1/a+2/c);near(actual,predicted);assert(separate>actual,"double counts shared edge");checks.sharedCycle++;if(full)rows.push({type:"sharedCycle",a,b,c,actual,predicted,separate,opt});if(a===1&&b===2&&c===2)shared.push({a,b,c,actual,separate});
e[2][2]=[[1]];let opt2=pinned(4,1,e,[1]),actual2=energy(4,1,e,opt2),pred2=2/(1/(a+b/2)+2/c),single=2/(1/a+2/c);near(actual2,pred2);assert(actual2>single,"positive cycle stiffens shared edge");checks.sharedCycle++;if(full)rows.push({type:"mixedCycle",a,b,c,actual:actual2,predicted:pred2,separate:single,opt:opt2});if(a===1&&b===2&&c===2)mixed.push({a,b,c,actual:actual2,separate:single})}
// W(r)=W0*r/sqrt(r^2+xi^2), trial profile (not exact solution). Angular term analytic.
for(let W0 of [1,2,3])for(let xi of [0.5,1,2,4])for(let n of [1,2,3])for(let R of [4,8,16,32,64,128]){let lo=xi,hi=R*xi,k=2,angular=Math.PI*k*n*n*W0*W0/2*Math.log((hi*hi+xi*xi)/(lo*lo+xi*xi)),bound=Math.PI*k*n*n*W0*W0/2*Math.log(hi/lo);assert(angular>=bound,"annular log bound"); // Simpson log-radius independent integration
let N=200,h=Math.log(hi/lo)/N,integral=0;for(let i=0;i<=N;i++){let r=lo*Math.exp(i*h);integral+=(i===0||i===N?1:i%2?4:2)*W0*W0*r*r/(r*r+xi*xi)}integral*=Math.PI*k*n*n*h/3;near(integral,angular,2e-8);checks.vortex++;if(full)rows.push({type:"annulus",W0,xi,n,lo,hi,angular,bound,integral})}
// Integer winding alias: all N samples of e^{i n theta} depend on n modulo N.
// Principal increments recover n only under a strict no-wrap prior.
for(let N=3;N<=30;N++)for(let n=-2*N;n<=2*N;n++){let residues=Array.from({length:N},(_,i)=>((n*i%N)+N)%N);
let alias=Array.from({length:N},(_,i)=>(((n+N)*i%N)+N)%N);assert(residues.every((v,i)=>v===alias[i]),"alias");checks.windingAlias++;
if(2*Math.abs(n)<N){let S=0;for(let i=0;i<N;i++){let d=residues[(i+1)%N]-residues[i];while(2*d>N)d-=N;while(2*d<-N)d+=N;S+=d}assert(S===n*N,"unwrap");checks.windingRecovery++}
if(full)rows.push({type:"winding",N,n,alias:n+N,residues,strictNoWrap:2*Math.abs(n)<N})}
console.log(JSON.stringify({checks,hist,shared,mixed,maxerr, ...(full?{rows}: {})}));
