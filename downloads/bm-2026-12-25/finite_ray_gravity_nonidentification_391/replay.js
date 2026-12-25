// Run 391: exact harmonic perturbations hidden from finite exterior ray measurements.
let seed=39120261225>>>0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function assert(b,m){if(!b)throw Error(m);}
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
let fact=[1n];for(let i=1;i<=40;i++)fact[i]=fact[i-1]*BigInt(i);
function normalize(a){let g=a.reduce((g,v)=>gcd(g,v),0n);if(g>1n)for(let j=0;j<a.length;j++)a[j]/=g;return a;}
function key(a,b,c){return a+','+b+','+c;}
function plus(P,a,b,c,v){let k=key(a,b,c),w=(P.get(k)||0n)+v;if(w)P.set(k,w);else P.delete(k);}
function terms(P){return [...P].map(([k,v])=>[...k.split(',').map(Number),v]);}
function derivative(P,j){let Q=new Map;for(let [a,b,c,v] of terms(P)){let e=[a,b,c];if(e[j]){let w=v*BigInt(e[j]--);plus(Q,...e,w);}}return Q;}
function lap(P){let Q=new Map;for(let j=0;j<3;j++)for(let [a,b,c,v] of terms(derivative(derivative(P,j),j)))plus(Q,a,b,c,v);return Q;}
function evalP(P,x){let y=x.map(BigInt);return terms(P).reduce((s,[a,b,c,v])=>s+v*y[0]**BigInt(a)*y[1]**BigInt(b)*y[2]**BigInt(c),0n);}
function basis(l){let B=[];for(let c=0;c<=1;c++)for(let a=0;a<=l-c;a++){let b=l-c-a,P=new Map;for(let i=0;i<=Math.floor(a/2);i++)for(let j=0;j<=Math.floor(b/2);j++){let k=i+j,z=2*k+c,v=(k%2?-1n:1n)*(fact[l]/fact[z])*(fact[k]/(fact[i]*fact[j]))*(fact[a]/fact[a-2*i])*(fact[b]/fact[b-2*j]);plus(P,a-2*i,b-2*j,z,v);}assert(lap(P).size===0,'basis not harmonic');B.push(P);}return B;}
function echelon(A,n){let a=A.map(r=>normalize(r.slice())),p=[],i=0;for(let j=0;j<n&&i<a.length;j++){let k=a.findIndex((r,k)=>k>=i&&r[j]!==0n);if(k<0)continue;[a[i],a[k]]=[a[k],a[i]];for(let t=i+1;t<a.length;t++)if(a[t][j]){let x=a[i][j],y=a[t][j];a[t]=normalize(a[t].map((v,u)=>x*v-y*a[i][u]));}p.push(j);i++;}return {a,p};}
function kernel(A,n){let {a,p}=echelon(A,n),free=Array.from({length:n},(_,j)=>j).find(j=>!p.includes(j));assert(free!==undefined,'no kernel');let v=Array(n).fill(0n);v[free]=1n;for(let i=p.length-1;i>=0;i--){let j=p[i],s=a[i].reduce((s,w,k)=>s+w*v[k],0n),q=a[i][j];v=v.map(w=>q*w);v[j]=-s;normalize(v);}for(let row of A)assert(row.reduce((s,w,j)=>s+w*v[j],0n)===0n,'kernel');return {v,rank:p.length};}
function polynomial(B,v){let P=new Map;for(let j=0;j<B.length;j++)for(let [a,b,c,w] of terms(B[j]))plus(P,a,b,c,w*v[j]);let a=terms(P),g=a.reduce((g,r)=>gcd(g,r[3]),0n);assert(g>0n,'zero polynomial');for(let [x,y,z,w] of a)P.set(key(x,y,z),w/g);return P;}
function sampleDensity(P,l,A,u,v,k){ // t=k/10, r=(10+k)/10, unit stereographic direction.
let den=BigInt(1+u*u+v*v),xyz=[2*u,2*v,1-u*u-v*v],H=evalP(P,xyz),K=BigInt(k),Q=10n,R=Q+K;
// chi'=30 t^2(1-t)^2; chi''=60 t(1-t)(1-2t).
// chi''-2l chi'/r = [60 K(Q-K)(Q-2K) R - 60l K^2(Q-K)^2]/(Q^3 R).
let n=60n*K*(Q-K)*(Q-2n*K)*R-60n*BigInt(l)*K*K*(Q-K)*(Q-K);
let num=n*H*Q**BigInt(l+1),d=Q**3n*R*den**BigInt(l)*R**BigInt(l+1);
assert(abs(num)<=A*BigInt(15+4*l)*d,'density bound');return abs(num)>0n;}
let cache=new Map;
function fixture(dirs,l,id){if(!cache.has(l)){let B=basis(l);cache.set(l,{B,G:B.map(P=>[0,1,2].map(j=>derivative(P,j)))});}
let {B,G}=cache.get(l),mat=[],valueRows=[];for(let x of dirs){valueRows.push(B.map(P=>evalP(P,x)));for(let j=0;j<3;j++)mat.push(G.map(g=>evalP(g[j],x)));}
let {v,rank}=kernel(mat,B.length),vr=echelon(valueRows,B.length).p.length,P=polynomial(B,v),g=[0,1,2].map(j=>derivative(P,j)),A=terms(P).reduce((s,r)=>s+abs(r[3]),0n);assert(lap(P).size===0,'nonharmonic result');
let rayChecks=0;for(let d of dirs)for(let factor of [1,2,-3]){let x=d.map(z=>z*factor),h=evalP(P,x),grad=g.map(Q=>evalP(Q,x));assert(h===0n&&grad.every(z=>z===0n),'visible ray');rayChecks+=4;}
let unseen=null;outer:for(let x=0;x<=l;x++)for(let y=0;y<=l;y++)for(let z=0;z<=l;z++){if(!x&&!y&&!z)continue;let w=evalP(P,[x,y,z]);if(w){unseen={direction:[x,y,z],value:String(w)};break outer;}}
assert(unseen!==null,'no nonzero direction');let densityChecks=0,nonzeroDensity=0;for(let i=0;i<40;i++){let u=rnd(9)-4,v=rnd(9)-4,k=1+rnd(9);if(sampleDensity(P,l,A,u,v,k))nonzeroDensity++;densityChecks++;}
return {id,dirs,l,dimension:B.length,rank,valueRank:vr,kernelLower:B.length-rank,rayChecks,densityChecks,nonzeroDensity,A:String(A),epsilonDenominator:String(2n*A*BigInt(15+4*l)),coefficients:terms(P).map(([a,b,c,w])=>[a,b,c,String(w)]),unseen};}
let rows=[];
for(let z=0;z<180;z++){let n=1+rnd(6),l=Math.ceil(3*n/2)+rnd(2),dirs=[];for(let j=0;j<n;j++){let x;do{x=Array.from({length:3},()=>rnd(7)-3);}while(x.every(v=>!v));dirs.push(x);}rows.push(fixture(dirs,l,z));}
rows.push(fixture([[1,0,0],[0,1,0],[0,0,1]],5,'axes'));
rows.push(fixture([[1,1,1],[1,-1,1],[1,1,-1],[1,-1,-1]],6,'four_rays'));
let sum={};for(let k of ['dimension','rank','valueRank','kernelLower','rayChecks','densityChecks','nonzeroDensity'])sum[k]=rows.reduce((s,r)=>s+r[k],0);
let full=typeof process!=='undefined'&&process.argv.includes('--full');
console.log(JSON.stringify({run:391,fixtures:rows.length,summary:sum,maxDegree:Math.max(...rows.map(r=>r.l)),basisPolynomials:[...cache.values()].reduce((s,r)=>s+r.B.length,0),examples:rows.slice(-2),...(full?{rows}:{})},null,2));
