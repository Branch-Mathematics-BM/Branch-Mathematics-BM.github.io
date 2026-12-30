// Run 633: exact scalar minimax with finite fixed batch modes. Node.js [--full].
let seed=6332026,checks=0,primitiveCount=0,crossings=0,cellChecks=0,assignmentCount=0,pairBounds=0,nativeChecks=0,intervalChecks=0,lowerStrict=0,coupledStrict=0,disconnected=0,plateaus=0,boundary=0,zero=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(v,m){checks++;if(!v)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const Z=R(0),O=R(1),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,lt=(a,b)=>cmp(a,b)<0,le=(a,b)=>cmp(a,b)<=0,eq=(a,b)=>cmp(a,b)===0,abs=a=>R(a[0]<0n?-a[0]:a[0],a[1]),max=(a,b)=>lt(a,b)?b:a,min=(a,b)=>lt(a,b)?a:b,key=a=>a.join('/'),mid=(a,b)=>div(add(a,b),R(2)),at=(l,t)=>add(mul(l.a,t),l.b);
function merge(A){let s=A.filter(x=>x&&le(x[0],x[1])).map(x=>x.slice()).sort((x,y)=>cmp(x[0],y[0])||cmp(x[1],y[1])),out=[];for(let [a,b] of s){if(!out.length||lt(out[out.length-1][1],a))out.push([a,b]);else out[out.length-1][1]=max(out[out.length-1][1],b)}return out}
function meet(A,B){let out=[];for(let x of A)for(let y of B){let a=max(x[0],y[0]),b=min(x[1],y[1]);if(le(a,b))out.push([a,b])}return merge(out)}
function sameSet(A,B){return A.length===B.length&&A.every((x,i)=>eq(x[0],B[i][0])&&eq(x[1],B[i][1]))}
function native(g,w,t){return g.a.reduce((v,a,i)=>max(v,div(abs(add(mul(R(a),t),R(g.b[i]))),R(w[i]))),Z)}
function fNative(G,t){nativeChecks++;return G.reduce((v,g)=>max(v,g.m.map(w=>native(g,w,t)).reduce(min)),Z)}
function lines(g,w){let out=[];for(let i=0;i<g.a.length;i++)for(let s of [-1,1])out.push({a:R(s*g.a[i],w[i]),b:R(s*g.b[i],w[i])});return out}
function Lval(L,t){return L.reduce((v,l)=>max(v,at(l,t)),Z)}
function graph(G){return G.map(g=>g.m.map(w=>lines(g,w)))}
function fLine(L,t){return L.reduce((v,g)=>max(v,g.map(l=>Lval(l,t)).reduce(min)),Z)}
function arrangement(G,l,h){let L=graph(G),P=L.flat(2),X=new Map([[key(l),l],[key(h),h]]);
primitiveCount+=P.length;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=sub(P[i].a,P[j].a);if(eq(a,Z))continue;let t=div(sub(P[j].b,P[i].b),a);if(le(l,t)&&le(t,h)){crossings++;X.set(key(t),t)}}
let cuts=[...X.values()].sort(cmp),V=cuts.map(t=>{let v=fLine(L,t);ok(eq(v,fNative(G,t)),'native value at crossing');return v}),lambda=V.reduce(min),sol=[];
for(let i=0;i<cuts.length;i++){if(eq(V[i],lambda))sol.push([cuts[i],cuts[i]]);if(i+1<cuts.length){let t=mid(cuts[i],cuts[i+1]),v=fNative(G,t);ok(eq(v,mid(V[i],V[i+1])),'piecewise affine cell');cellChecks++;if(eq(V[i],lambda)&&eq(V[i+1],lambda))sol.push([cuts[i],cuts[i+1]])}}
return {lambda,sol:merge(sol),cuts,V}
}
// Independent fixed-assignment minimax using lower bounds from all slopes and opposite slope pairs.
function fixed(L,l,h){let lambda=Z,up=[],down=[];for(let p of L){if(lt(Z,p.a)){lambda=max(lambda,at(p,l));up.push(p)}else if(lt(p.a,Z)){lambda=max(lambda,at(p,h));down.push(p)}else lambda=max(lambda,p.b)}
for(let a of up)for(let b of down){let v=div(sub(mul(a.a,b.b),mul(b.a,a.b)),sub(a.a,b.a));lambda=max(lambda,v);pairBounds++}
let lo=l,hi=h;for(let p of L){if(lt(Z,p.a))hi=min(hi,div(sub(lambda,p.b),p.a));else if(lt(p.a,Z))lo=max(lo,div(sub(lambda,p.b),p.a));else ok(le(p.b,lambda),'constant bound')}
ok(le(lo,hi),'fixed assignment bound attained');for(let t of [lo,hi])ok(eq(Lval(L,t),lambda),'fixed optimum attained');return {lambda,sol:[[lo,hi]]}
}
function assignments(G,l,h){let L=graph(G),rows=[];function visit(i,w,P){if(i===G.length){assignmentCount++;let x=fixed(P,l,h);rows.push({w,...x});return}for(let j=0;j<L[i].length;j++)visit(i+1,[...w,j],[...P,...L[i][j]])}visit(0,[],[]);let lambda=rows.map(r=>r.lambda).reduce(min),sol=merge(rows.filter(r=>eq(r.lambda,lambda)).flatMap(r=>r.sol));let coupled=rows.filter(r=>r.w.every(j=>j===r.w[0])),common=coupled.map(r=>r.lambda).reduce(min);
return {lambda,sol,common,rows}
}
// Native inequalities for lambda: |a_i t+b_i| <= lambda*w_i.
function nativeInterval(g,w,lambda,l,h){let lo=l,hi=h;for(let i=0;i<g.a.length;i++){let a=R(g.a[i]),b=R(g.b[i]),c=mul(lambda,R(w[i]));if(eq(a,Z)){if(lt(c,abs(b)))return null;continue}let v=div(sub(sub(Z,c),b),a),u=div(sub(c,b),a);lo=max(lo,min(v,u));hi=min(hi,max(v,u));if(lt(hi,lo))return null}return [lo,hi]}
function admission(G,lambda,l,h){let S=[[l,h]];for(let g of G){S=meet(S,merge(g.m.map(w=>nativeInterval(g,w,lambda,l,h))));intervalChecks++}return S}
let fixtures=[
{name:'shared law strict local bound',l:0,h:1,G:[{a:[1],b:[0],m:[[1]]},{a:[1],b:[-1],m:[[1]]}]},
{name:'disconnected optimal modes',l:0,h:1,G:[{a:[1,-1],b:[0,1],m:[[2,1],[1,2]]}]},
{name:'coupled mode penalty',l:0,h:1,G:[{a:[1,-1],b:[0,1],m:[[2,1],[1,2]]},{a:[1,-1],b:[0,1],m:[[1,2],[2,1]]}]},
{name:'flat optimum',l:0,h:1,G:[{a:[0,1],b:[1,0],m:[[1,1]]}]},
{name:'boundary optimum',l:0,h:1,G:[{a:[1],b:[2],m:[[1]]}]},
{name:'exact fit',l:-1,h:1,G:[{a:[2,-3],b:[0,0],m:[[1,2]]}]},
{name:'point carrier',l:1,h:1,G:[{a:[1,-1],b:[0,1],m:[[1,1],[2,2]]}]}
];
for(let i=0;i<126;i++){let G=[],n=1+rnd(4);for(let g=0;g<n;g++){let d=1+rnd(2),m=1+rnd(3),a=Array.from({length:d},()=>rnd(9)-4),b=Array.from({length:d},()=>rnd(9)-4);if(i%5===0){a=[1,-1];b=[0,1];d=2}G.push({a,b,m:Array.from({length:m},()=>Array.from({length:d},()=>1+rnd(6)))})}fixtures.push({name:'seed '+i,l:i%4===0?-2:0,h:i%4===0?2:1,G})}
let full=[];
for(let f of fixtures){let l=R(f.l),h=R(f.h),A=arrangement(f.G,l,h),B=assignments(f.G,l,h),S=admission(f.G,A.lambda,l,h);ok(eq(A.lambda,B.lambda)&&sameSet(A.sol,B.sol)&&sameSet(A.sol,S),'three optimal solvers');
let local=f.G.map(g=>g.m.map(w=>fixed(lines(g,w),l,h).lambda).reduce(min)).reduce(max);ok(le(local,A.lambda)&&le(A.lambda,B.common),'bound ordering');if(lt(local,A.lambda))lowerStrict++;if(lt(A.lambda,B.common))coupledStrict++;if(A.sol.length>1)disconnected++;if(A.sol.some(([v,w])=>lt(v,w)))plateaus++;if(A.sol.some(([v,w])=>eq(v,l)||eq(w,h)))boundary++;if(eq(A.lambda,Z))zero++;
for(let [a,b] of A.sol)for(let t of [a,mid(a,b),b])ok(eq(fNative(f.G,t),A.lambda),'native minimizer');
if(lt(Z,A.lambda)){let below=div(A.lambda,R(2));ok(!admission(f.G,below,l,h).length,'strict lower-scale reject')}
full.push({...f,A,B,S,local})
}
ok(eq(full[0].A.lambda,R(1,2))&&eq(full[0].local,Z),'shared law');
ok(eq(full[1].A.lambda,R(1,3))&&sameSet(full[1].A.sol,[[R(1,3),R(1,3)],[R(2,3),R(2,3)]]),'separated optimizers');
ok(eq(full[2].A.lambda,R(1,3))&&eq(full[2].B.common,R(1,2)),'coupling gap');
ok(sameSet(full[3].A.sol,[[Z,O]])&&eq(full[3].A.lambda,O),'flat');
const compact={run:633,seed:6332026,fixtures:fixtures.length,checks,primitiveCount,crossings,cellChecks,assignmentCount,pairBounds,nativeChecks,intervalChecks,lowerStrict,coupledStrict,disconnected,plateaus,boundary,zero,controls:full.slice(0,7).map(f=>({name:f.name,lambda:key(f.A.lambda),sol:f.A.sol.map(x=>x.map(key)),local:key(f.local),common:key(f.B.common)}))};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

