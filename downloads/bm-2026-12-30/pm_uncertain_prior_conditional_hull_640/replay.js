const full=process.argv.includes("--full");let seed=6402026,checks=0;const records=[];function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(v,msg){checks++;if(!v)throw Error(msg)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{let v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},zero=q(0),one=q(1),sum=a=>a.reduce(add,zero),eq=(a,b)=>cmp(a,b)===0,vecEq=(a,b)=>a.length===b.length&&a.every((v,i)=>eq(v,b[i])),normalize=a=>{let s=sum(a);return s[0]?a.map(v=>div(v,s)):null},dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),mix=(p,w)=>p[0].map((_,j)=>dot(p.map(v=>v[j]),w)),mat=(M,p,D)=>M.map(row=>div(dot(row.map(x=>q(x)),p),q(D))),orient=(a,b,c)=>sub(mul(sub(b[0],a[0]),sub(c[1],a[1])),mul(sub(b[1],a[1]),sub(c[0],a[0]))),sign=x=>cmp(x,zero),key=a=>a.map(x=>x.join("/")).join(","),inBox=(x,a,b)=>x.every((v,j)=>cmp(v,a[j])>=0&&cmp(v,b[j])<=0);
function hull(p){let v=[...new Map(p.map(x=>[key(x),x])).values()].sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));if(v.length<2)return v;function half(a){let r=[];for(let x of a){while(r.length>1&&sign(orient(r.at(-2),r.at(-1),x))<=0)r.pop();r.push(x)}return r}return half(v).slice(0,-1).concat(half([...v].reverse()).slice(0,-1))}
function segment(x,a,b){let lo=a.map((v,j)=>cmp(v,b[j])<0?v:b[j]),hi=a.map((v,j)=>cmp(v,b[j])>0?v:b[j]);return !sign(orient(a,b,x))&&inBox(x,lo,hi)}
function inside(x,h){if(!h.length)return false;if(h.length===1)return vecEq(x,h[0]);if(h.length===2)return segment(x,...h);return h.every((v,i)=>sign(orient(v,h[(i+1)%h.length],x))>=0)}
function brute(x,p){for(let i=0;i<p.length;i++){if(vecEq(x,p[i]))return true;for(let j=i+1;j<p.length;j++){if(segment(x,p[i],p[j]))return true;for(let k=j+1;k<p.length;k++){let s=sign(orient(p[i],p[j],p[k]));if(s&&[orient(p[i],p[j],x),orient(p[j],p[k],x),orient(p[k],p[i],x)].every(v=>s*sign(v)>=0))return true}}}return false}
function min(a){return a.reduce((x,y)=>cmp(x,y)<=0?x:y)}function max(a){return a.reduce((x,y)=>cmp(x,y)>=0?x:y)}
function fixture(name,D,priors,M,N,G){let p=priors.map(v=>normalize(v.map(x=>q(x)))),V=p.length,d=p[0].length;
for(let B of [M,N])for(let j=0;j<d;j++)ok(B.every(row=>row[j]>=0)&&B.reduce((s,row)=>s+row[j],0)<=D,"substochastic");
for(let v of G)ok(v.every(x=>x>=0&&x<=D),"feature bounded");
let stage1=p.map(v=>mat(M,v,D)),E1=stage1.map(sum),stage2=stage1.map(v=>mat(N,v,D)),E2=stage2.map(sum),J1=E1.flatMap((v,i)=>v[0]?[i]:[]),J2=E2.flatMap((v,i)=>v[0]?[i]:[]),Z1=J1.map(i=>normalize(stage1[i])),Z2=J2.map(i=>normalize(stage2[i])),features=z=>G.map(row=>div(dot(row.map(x=>q(x)),z),q(D))),F=Z2.map(features),H=hull(F);
let Jseq=Z1.map(z=>mat(N,z,D)).filter(z=>sum(z)[0]).map(normalize),seqF=Jseq.map(features);ok(Jseq.length===Z2.length&&Jseq.every((v,i)=>vecEq(v,Z2[i])),"sequential vertices");
let forward=0,reverse=0,zero=0,stage=0,grid=0,boxFalse=0,boxInside=0,samples=[],failures=[],zeroVertex=0,nearZero=0;
for(let i=0;i<V;i++)if(!E2[i][0]){ok(normalize(stage2[i])===null,"zero vertex undefined");zeroVertex++;if(J2.length){let j=J2[0];for(let k of [1,2,5,10,20]){let alpha=q(1,2n**BigInt(k)),z=mat(N,mat(M,mix([p[i],p[j]],[sub(one,alpha),alpha]),D),D);ok(eq(sum(z),mul(alpha,E2[j]))&&vecEq(normalize(z),normalize(stage2[j])),"approaching zero evidence");nearZero++}}}

for(let i=0;i<Z2.length;i++)ok(inside(F[i],H),"vertex contained");
for(let j=0;j<35;j++){let weights=normalize(Array.from({length:V},()=>q(1+rnd(9)))),prior=mix(p,weights),u=mat(M,prior,D),v=mat(N,u,D),e=sum(v),z=normalize(v);ok(vecEq(v,mix(stage2,weights)),"linearity");
if(!e[0]){ok(z===null&&J2.length===0,"zero evidence");zero++;continue}
let lambda=J2.map(i=>div(mul(weights[i],E2[i]),e));ok(eq(sum(lambda),one)&&vecEq(z,mix(Z2,lambda)),"forward exact mixture");forward++;ok(vecEq(features(z),mix(F,lambda))&&inside(features(z),H),"feature convex image");
let e1=sum(u),z1=normalize(u),l1=J1.map(i=>div(mul(weights[i],E1[i]),e1));ok(eq(sum(l1),one)&&vecEq(z1,mix(Z1,l1)),"first stage mixture");ok(vecEq(z,normalize(mat(N,z1,D))),"stage native equivalence");stage++;
if(j<3&&full)samples.push({weights,lambda,prior,z,feature:features(z)});
}
for(let j=0;j<35&&J2.length;j++){let w=normalize(J2.map((_,i)=>q(j===0?+(i===0):rnd(10))));if(!w)w=J2.map((_,i)=>q(+(i===0)));let raw=w.map((v,i)=>div(v,E2[J2[i]])),a=normalize(raw),prior=mix(J2.map(i=>p[i]),a),v=mat(N,mat(M,prior,D),D);ok(sum(v)[0]>0n&&vecEq(normalize(v),mix(Z2,w)),"reverse exact mixture");ok(vecEq(features(normalize(v)),mix(F,w)),"reverse feature");reverse++;if(j<3&&full)samples.push({targetWeights:w,priorWeights:a,prior,posterior:normalize(v)})}
if(!J2.length)ok(stage2.every(v=>v.every(x=>!x[0])),"all zero vertices");
if(J2.length){let lo=[0,1].map(j=>min(F.map(v=>v[j]))),hi=[0,1].map(j=>max(F.map(v=>v[j])));for(let a=0;a<=12;a++)for(let b=0;b<=12;b++){let x=[q(a,12),q(b,12)],s=inside(x,H),t=brute(x,F);ok(s===t,"hull vs independent simplex");grid++;if(inBox(x,lo,hi)){boxInside++;if(!s){boxFalse++;if(full)failures.push(x)}}if(s)ok(inBox(x,lo,hi),"box contains hull")}
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){let f=v=>dot(v,[q(a),q(b)]);ok(eq(min(H.map(f)),min(F.map(f)))&&eq(max(H.map(f)),max(F.map(f))),"linear extrema")}}
records.push({name,D,priors,M,N,G,V,firstPositive:J1.length,positive:J2.length,hullSize:H.length,forward,reverse,zero,stage,grid,boxInside,boxFalse,zeroVertex,nearZero,...(full?{E1,E2,Z1,Z2,F,H,samples,failures}:{})});
}
let I=[[4,0,0],[0,4,0],[0,0,4]],basis=[[1,0,0],[0,1,0],[0,0,1]];
fixture("diagonal features",4,basis,I,I,[[4,0,0],[4,0,0]]);
fixture("zero evidence vertex",4,basis,I,[[4,0,0],[0,0,0],[0,0,4]],[[4,0,0],[0,0,4]]);
fixture("all evidence zero",4,basis,I,[[0,0,0],[0,0,0],[0,0,0]],[[4,0,0],[0,4,0]]);
fixture("arbitrarily small positive evidence",1024,basis,[[1,0,0],[0,1,0],[0,0,0]],[[1,0,0],[0,1024,0],[0,0,0]],[[1024,0,0],[0,1024,0]]);
fixture("second observation selects mode",4,basis,I,[[4,0,0],[0,0,0],[0,0,0]],[[4,0,0],[0,4,0]]);
for(let trial=0;trial<160;trial++){let d=2+rnd(4),D=2+rnd(9),V=2+rnd(6),p=Array.from({length:V},(_,i)=>{let a=Array.from({length:d},()=>rnd(8));a[rnd(d)]++;return a});
if(trial%4===0)p.push(Array.from({length:d},(_,i)=>+(i===0)));
function matrix(){let M=Array.from({length:d},()=>Array(d).fill(0));for(let j=0;j<d;j++){let left=D;for(let i=0;i<d;i++){let v=rnd(left+1);M[(i+j)%d][j]=v;left-=v}}return M}
let M=matrix(),N=matrix();if(trial%17===0)for(let i=0;i<d;i++)N[i].fill(0);
fixture("random "+trial,D,p,M,N,Array.from({length:2},()=>Array.from({length:d},()=>rnd(D+1))))}
let earlyControl={priorA:[one,zero,zero],priorB:[zero,one,zero],feature:[zero,zero,one],future:[one,zero,zero]};ok(eq(dot(earlyControl.priorA,earlyControl.feature),dot(earlyControl.priorB,earlyControl.feature))&&!eq(dot(earlyControl.priorA,earlyControl.future),dot(earlyControl.priorB,earlyControl.future)),"early projection loses future distinction");let tot=k=>records.reduce((s,r)=>s+r[k],0),summary={run:640,checks,zeroVertex:tot("zeroVertex"),nearZero:tot("nearZero"),fixtures:records.length,vertices:tot("V"),firstPositive:tot("firstPositive"),positive:tot("positive"),zeroFixtures:records.filter(r=>!r.positive).length,partialZero:records.filter(r=>r.positive&&r.positive<r.V).length,forward:tot("forward"),reverse:tot("reverse"),zero:tot("zero"),stage:tot("stage"),grid:tot("grid"),boxInside:tot("boxInside"),boxFalse:tot("boxFalse"),boxFalseFixtures:records.filter(r=>r.boxFalse).length,hullPoints:records.filter(r=>r.hullSize===1).length,hullSegments:records.filter(r=>r.hullSize===2).length,hullPolygons:records.filter(r=>r.hullSize>=3).length};
console.log(JSON.stringify({summary,earlyControl,records:full?records:records.slice(0,5)},(_,v)=>typeof v==="bigint"?String(v):v));
