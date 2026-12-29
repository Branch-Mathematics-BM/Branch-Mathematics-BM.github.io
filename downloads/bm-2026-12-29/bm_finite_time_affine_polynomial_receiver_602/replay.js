"use strict";const groups=[];let assertions=0;function ok(x,m){assertions++;if(!x)throw Error(m);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
function norm(v){let g=v.reduce(gcd,0n);if(!g)return v;if(v.find(x=>x)!==undefined&&v.find(x=>x)<0n)g=-g;return v.map(x=>x/g);}
const zero=n=>Array(n).fill(0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function basis(){let rows=[],p=[];return {rows,add(v){v=norm(v);for(let i=0;i<rows.length;i++){let j=p[i],r=rows[i];if(v[j])v=norm(v.map((x,k)=>r[j]*x-v[j]*r[k]));}let j=v.findIndex(x=>x);if(j<0)return false;p.push(j);rows.push(v);return true;}}}
function span(vs){let b=basis();for(let v of vs)b.add(v);return b.rows;}
function rank(vs){return span(vs).length;}
function mon(n,d){let a=[];function rec(v,k){if(v.length===n){a.push(v);return;}for(let i=0;i<=k;i++)rec([...v,i],k-i);}rec([],d);return a;}
const key=a=>a.join(","),feat=(x,M)=>M.map(m=>m.reduce((s,k,i)=>s*x[i]**BigInt(k),1n));
function pmul(a,b){let c=new Map;for(let [i,v] of a)for(let [j,w] of b){let k=key(i.split(",").map((x,t)=>+x+ +j.split(",")[t]));c.set(k,(c.get(k)||0n)+v*w);}return c;}
function lift(A,M){let n=A.length,z=key(Array(n).fill(0)),P=A.map(l=>new Map([[z,l[0]],...Array.from({length:n},(_,j)=>[key(Array.from({length:n},(_,i)=>i===j?1:0)),l[j+1]])]));return M.map(m=>{let a=new Map([[z,1n]]);for(let j=0;j<n;j++)for(let t=0;t<m[j];t++)a=pmul(a,P[j]);return M.map(k=>a.get(key(k))||0n);});}
const mv=(A,x)=>A.map(r=>dot(r,x)),vm=(r,A)=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0n)),state=(A,x)=>A.map(r=>dot(r,[1n,...x]));
function coordinates(rows,v){let k=rows.length,R=[],C=[],p=[];function reducePair(a,c){let g=[...a,...c].reduce(gcd,0n);return g?[a.map(x=>x/g),c.map(x=>x/g)]:[a,c];}
for(let i=0;i<k;i++){let a=rows[i].slice(),c=zero(k);c[i]=1n;for(let j=0;j<R.length;j++){let l=p[j],w=a[l];if(w){let z=R[j][l];[a,c]=reducePair(a.map((x,t)=>z*x-w*R[j][t]),c.map((x,t)=>z*x-w*C[j][t]));}}let l=a.findIndex(x=>x);ok(l>=0,"basis independent");p.push(l);R.push(a);C.push(c);}
let a=v.slice(),num=zero(k),den=1n;for(let j=0;j<R.length;j++){let l=p[j],w=a[l];if(w){let z=R[j][l];a=a.map((x,t)=>z*x-w*R[j][t]);num=num.map((x,t)=>z*x+w*C[j][t]);den*=z;let g=[...a,...num,den].reduce(gcd,0n);if(g){a=a.map(x=>x/g);num=num.map(x=>x/g);den/=g;}}}
ok(a.every(x=>!x)&&den!==0n,"row representable");if(den<0n){den=-den;num=num.map(x=>-x);}for(let j=0;j<v.length;j++)ok(den*v[j]===num.reduce((s,x,i)=>s+x*rows[i][j],0n),"exact coordinate identity");return {num,den};}
function layers(K,M,H,x0,N){let U=[span([feat(x0,M)])];for(let j=0;j<N;j++)U.push(span(U[j].flatMap(v=>K.map(A=>mv(A,v)))));let V=Array(N+1);for(let j=N;j>=0;j--){let b=basis(),rows=[],project=r=>U[j].map(v=>dot(r,v));function add(r){if(b.add(project(r)))rows.push(r);}for(let r of H)add(r);if(j<N)for(let r of V[j+1])for(let A of K)add(vm(r,A));V[j]=rows;}return {U,V};}
let seed=602,systems=0,finite=0,continuous=0,hankelEntries=0,rectUpdates=0,layerSavings=0,nonNested=0,dimensionDrops=0,dimensionRises=0;
function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%m;}
function test(n,d,N,A,H0,x0,tag,extra=[]){let M=mon(n,d),D=M.length,H=[M.map((_,i)=>i===0?1n:0n),...H0],K=A.map(a=>lift(a,M)),KE=extra.map(a=>lift(a,M)),L=layers(K,M,H,x0,N),E=layers([...K,...KE],M,H,x0,N);
let rows=[],prefix=[[{x:x0,w:[]}]];for(let j=0;j<N;j++)prefix.push(prefix[j].flatMap(z=>A.map((a,i)=>({x:state(a,z.x),w:[...z.w,i]}))));
let suffix=[[[]]];for(let j=1;j<=N;j++)suffix.push(suffix[j-1].flatMap(w=>A.map((_,i)=>[...w,i])));
let allPrefix=span(prefix.flat().map(z=>feat(z.x,M)));
for(let j=0;j<=N;j++){let U=L.U[j],V=L.V[j],Ue=E.U[j],Ve=E.V[j],pr=r=>U.map(x=>dot(r,x)),P=prefix[j],suf=suffix.slice(0,N-j+1).flat();
ok(rank(P.map(z=>feat(z.x,M)))===U.length,"prefix direct rank");ok(rank([...U,...P.map(z=>feat(z.x,M))])===U.length,"prefix span");
ok(U.length===Ue.length&&rank([...U,...Ue])===U.length,"expanded control forward exact length");ok(V.length===Ve.length&&rank([...V,...Ve].map(pr))===V.length,"expanded backward");
let Hmat=[P.map(()=>1n)],directRows=[];for(let w of suf)for(let h of H.slice(1)){let r=P.map(({x})=>{let y=x;for(let a of w)y=state(A[a],y);return dot(h,feat(y,M));});Hmat.push(r);directRows.push({w,r});}hankelEntries+=Hmat.length*P.length;ok(rank(Hmat)===V.length,"direct Hankel");let rc=V.map(pr);let actual=V.map(r=>P.map(z=>dot(r,feat(z.x,M))));ok(rank([...actual,...Hmat])===V.length,"future function span");
let out=H.map(r=>coordinates(rc,pr(r))),updates=[];if(j<N)for(let a of [...K,...KE]){let u=L.V[j+1].map(r=>coordinates(rc,pr(vm(r,a))));rectUpdates+=u.length;updates.push(u);}
if(j>0){if(rank([...L.U[j-1],...U])>U.length)nonNested++;if(V.length<L.V[j-1].length)dimensionDrops++;if(V.length>L.V[j-1].length)dimensionRises++;}
let prefixClosure=span(prefix.slice(0,j+1).flat().map(z=>feat(z.x,M)));if(prefixClosure.length>U.length)layerSavings++;
for(let a of [...A,...extra])for(let z of P.slice(0,3)){let m=lift(a,M);ok(eq(mv(m,feat(z.x,M)),feat(state(a,z.x),M)),"direct lift");}
rows.push({j,U,V,featureRank:U.length,receiptDimension:V.length-1,prefixClosureRank:prefixClosure.length,prefix:P,suffix:suf,Hmat,outputs:out,updates});}
systems++;if(extra.length)continuous++;else finite++;groups.push({tag,n,d,N,M,A,extra,H,x0,rows,maxDimension:Math.max(...rows.map(r=>r.receiptDimension)),maxPrefixRank:allPrefix.length});}
for(let n of [1,2,3])for(let d of [1,2,3])for(let N of [0,1,2,3,4])for(let k of [1,2,3])if(n+d+N+k<=10){let M=mon(n,d),H=[M.map(()=>BigInt(rnd(5)-2))],A=Array.from({length:k},()=>Array.from({length:n},()=>Array.from({length:n+1},()=>BigInt(rnd(5)-2)))),x0=Array.from({length:n},()=>BigInt(rnd(5)-2));if(N%2===0)H[0]=M.map((_,i)=>i===M.length-1?1n:0n);test(n,d,N,A,H,x0,"finite-affine");}
for(let n of [1,2])for(let d of [1,2,3])for(let e of [1,2])for(let N of [1,2,3])if(e*d<=4){let M=mon(n,d),H=[M.map(()=>BigInt(rnd(5)-2))],C=Array.from({length:n},()=>Array.from({length:n+1},()=>Array.from({length:e+1},()=>BigInt(rnd(5)-2)))),ev=u=>C.map(r=>r.map(c=>c.reduceRight((s,x)=>s*u+x,0n))),P=Array.from({length:e*d+1},(_,i)=>ev(BigInt(i))),extra=[ev(-2n),ev(-1n),ev(9n)],x0=Array.from({length:n},()=>BigInt(rnd(5)-2));test(n,d,N,P,H,x0,"continuous-polynomial",extra);}
let b=q=>BigInt(q);test(1,2,2,[[[0n,1n]],[[1n,1n]],[[2n,1n]]],[[0n,0n,1n]],[0n],"translation-square",[[[-1n,1n]],[[5n,1n]]]);
test(1,1,4,[[[0n,-1n]]],[[0n,1n]],[1n],"reflection");
test(2,1,3,[[[0n,0n,0n],[0n,1n,0n]],[[0n,0n,0n],[0n,2n,0n]]],[[0n,1n,1n]],[1n,0n],"nilpotent-collapse");
let tr=groups.find(g=>g.tag==="translation-square");ok(eq(tr.rows.map(r=>r.receiptDimension),[0,2,1]),"translation temporal dimensions");let ni=groups.find(g=>g.tag==="nilpotent-collapse");ok(eq(ni.rows.map(r=>r.featureRank),[1,2,1,1]),"layer rank falls");ok(eq(ni.rows.map(r=>r.receiptDimension),[0,1,0,0]),"layer receipt falls");
const compact={run:602,assertions,groups:groups.length,systems,finite,continuous,hankelEntries,rectUpdates,layerSavings,nonNested,dimensionDrops,dimensionRises,translation:tr.rows.map(r=>r.receiptDimension),nilpotent:ni.rows.map(r=>r.featureRank),scope:"known start and time, finite horizon, exact affine polynomial execution dimensions; continuous polynomial control probes, no bit or physical claim"};
console.log(JSON.stringify(process.argv.includes("--full")?{...compact,raw:groups}:compact,(_,x)=>typeof x==="bigint"?String(x):x));
