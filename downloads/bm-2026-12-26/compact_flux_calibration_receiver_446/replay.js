// Run 446: synthetic, exact integer/rational strip calibration. Node.js, no dependencies.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denom");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const str=q=>q[1]===1n?String(q[0]):q.join("/");
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const base=[[-1,0,-1],[1,0,5],[0,-1,0],[-3,1,0]];
function cons(rows){return [...base,...rows.flatMap(([x,l,u])=>[[-1,-x,-l],[1,x,u]])].map(c=>c.map(BigInt))}
function vertices(c){let v=[];for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){let [a,b,e]=c[i],[f,g,h]=c[j],d=a*g-b*f;if(!d)continue;let A=Q(e*g-b*h,d),B=Q(a*h-e*f,d);if(c.every(([p,q,r])=>p*A[0]*B[1]+q*B[0]*A[1]<=r*A[1]*B[1]))v.push([A,B])}return v}
function extrema(c,x){let v=vertices(c).map(([a,b])=>add(a,mul(Q(x),b))).sort(cmp);return v.length?[v[0],v.at(-1)]:null}
function fm(c,x){let d=c.map(([a,b,r])=>[a,b-a*BigInt(x),r]),out=d.filter(k=>k[1]===0n).map(([a,b,r])=>[a,r]);for(let [a,b,r] of d.filter(k=>k[1]>0n))for(let [p,q,s] of d.filter(k=>k[1]<0n))out.push([b*p-q*a,b*s-q*r]);let l=null,u=null;for(let [a,r] of out){if(!a){if(r<0n)return null;continue}let t=Q(r,a);if(a>0n){if(u===null||cmp(t,u)<0)u=t}else if(l===null||cmp(t,l)>0)l=t}if(l!==null&&u!==null&&cmp(l,u)>0)return null;if(l===null||u===null)throw Error("not bounded");return [l,u]}
const fmt=p=>p?p.map(str):null, same=(a,b)=>JSON.stringify(fmt(a))===JSON.stringify(fmt(b));
function subs(rows,k){let out=[];function go(i,a){if(a.length<=k)out.push(a);if(a.length===k)return;for(let j=i;j<rows.length;j++)go(j+1,[...a,j])}go(0,[]);return out}
const pick=(rows,ix)=>ix.map(i=>rows[i]);
let rng=446;function rand(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
let counts={systems:0,projectionMatches:0,feasible:0,infeasible:0,conflictCertificates:0,endpointCertificates:0,jointCertificates:0,supportComparisons:0,oneParameterComparisons:0,zeroFluxComparisons:0};
let full=[],maxConflict=0,maxJoint=0;
function evalRows(rows,x,record=true){let c=cons(rows),v=extrema(c,x),f=fm(c,x);if(!same(v,f))throw Error("projection mismatch");counts.projectionMatches++;counts.systems++;
 let cert={rows,x,range:fmt(v)};if(!v){counts.infeasible++;let witness=null;for(let ix of subs(rows,3).sort((a,b)=>a.length-b.length)){counts.supportComparisons++;if(!fm(cons(pick(rows,ix)),x)){witness=ix;break}}if(!witness)throw Error("missing 3-row conflict");maxConflict=Math.max(maxConflict,witness.length);counts.conflictCertificates++;cert.conflict=witness}
 else{counts.feasible++;let low=null,high=null,joint=null;for(let ix of subs(rows,4).sort((a,b)=>a.length-b.length)){let t=fm(cons(pick(rows,ix)),x);counts.supportComparisons++;if(ix.length<=2&&low===null&&cmp(t[0],v[0])===0)low=ix;if(ix.length<=2&&high===null&&cmp(t[1],v[1])===0)high=ix;if(joint===null&&same(t,v))joint=ix;if(low!==null&&high!==null&&joint!==null)break}if(low===null||high===null||joint===null)throw Error("missing endpoint certificate");counts.endpointCertificates+=2;counts.jointCertificates++;maxJoint=Math.max(maxJoint,joint.length);Object.assign(cert,{low,high,joint})}
 // B=0 and B=A special cases: direct interval of A vs general 2D elimination.
 for(let beta of [0,1]){let lo=Q(1),hi=Q(5);for(let [x,l,u] of rows){let den=1+beta*x;if(den<=0)throw Error("bad special fixture");let a=Q(l,den),b=Q(u,den);if(cmp(a,lo)>0)lo=a;if(cmp(b,hi)<0)hi=b}let expected=cmp(lo,hi)<=0?[lo,hi]:null;let actual=fm([...c,[-BigInt(beta),1n,0n],[BigInt(beta),-1n,0n]],0);if(!same(expected,actual))throw Error("fixed beta mismatch");if(beta===0)counts.zeroFluxComparisons++;else counts.oneParameterComparisons++}
 if(record)full.push(cert);return cert}
for(let i=0;i<1600;i++){let n=1+rand(7),rows=[],A=1+rand(5),B=rand(3*A+1);for(let j=0;j<n;j++){let x=rand(7),z=i%2===0?A+B*x:1+rand(32),l=Math.max(1,z-rand(5)),u=z+rand(5);rows.push([x,l,u])}evalRows(rows,rand(9))}
const conflict=[[0,2,2],[1,3,3],[2,5,5]],joint=[[0,2,5],[0,1,4],[2,6,12],[2,5,10]];
const sharpConflict=evalRows(conflict,1),sharpJoint=evalRows(joint,1),withdrawals=[];
for(let [rows,target,kind] of [[conflict,1,"conflict"],[joint,1,"joint"]])for(let i=0;i<rows.length;i++)withdrawals.push({kind,i,range:fmt(fm(cons(rows.filter((_,j)=>i!==j)),target))});
if(sharpConflict.conflict.length!==3||sharpJoint.joint.length!==4||JSON.stringify(sharpJoint.range)!=='["4","7"]'||withdrawals.some(o=>o.range===null||o.kind==="joint"&&JSON.stringify(o.range)==='["4","7"]'))throw Error("sharp examples failed");
let result={scope:"synthetic conditional affine flux proxy; not observational or physical validation",base:{A:[1,5],beta:[0,3]},counts,maxConflict,maxJoint,sharpConflict,sharpJoint,withdrawals};
if(typeof process!=="undefined"&&process.argv.includes("--full"))result.fixtures=full;
console.log(JSON.stringify(result));
