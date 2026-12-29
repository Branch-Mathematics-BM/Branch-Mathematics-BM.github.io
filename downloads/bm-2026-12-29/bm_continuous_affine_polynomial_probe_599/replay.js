"use strict";
const full=process.argv.includes("--full"), groups=[];let checks=0;
function ok(b,msg){checks++;if(!b)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;}
function norm(a){let g=a.reduce(gcd,0n);if(!g)return a;let f=a.find(x=>x!==0n);if(f<0n)g=-g;return a.map(x=>x/g);}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function basis(){let rows=[],piv=[];return {rows,add(v){v=norm(v);for(let i=0;i<rows.length;i++){let p=piv[i],r=rows[i];if(v[p])v=norm(v.map((x,j)=>r[p]*x-v[p]*r[j]));}let p=v.findIndex(x=>x!==0n);if(p<0)return false;rows.push(v);piv.push(p);return true;}}}
function rank(vs){let b=basis();for(let v of vs)b.add(v);return b.rows.length;}
function mon(n,d){let a=[];function rec(v,left){if(v.length===n){a.push(v);return;}for(let i=0;i<=left;i++)rec([...v,i],left-i);}rec([],d);return a;}
const key=a=>a.join(","), zero=n=>Array(n).fill(0n);
const feat=(x,ms)=>ms.map(m=>m.reduce((v,k,i)=>v*x[i]**BigInt(k),1n));
const grid=(n,k)=>{let a=[[]];for(let i=0;i<n;i++)a=a.flatMap(v=>Array.from({length:2*k+1},(_,j)=>[...v,BigInt(j-k)]));return a;};
function pmul(a,b,n){let c=new Map;for(let [i,v] of a)for(let [j,w] of b){let k=key(i.split(",").map((x,t)=>+x+ +j.split(",")[t]));c.set(k,(c.get(k)||0n)+v*w);}return c;}
function lift(line,ms){let n=line.length,z=key(Array(n).fill(0)), polys=line.map(l=>new Map([[z,l[0]],...Array.from({length:n},(_,j)=>[key(Array.from({length:n},(_,i)=>i===j?1:0)),l[j+1]])]));return ms.map(m=>{let a=new Map([[z,1n]]);for(let j=0;j<n;j++)for(let t=0;t<m[j];t++)a=pmul(a,polys[j],n);return ms.map(k=>a.get(key(k))||0n);});}
const mv=(K,x)=>K.map(r=>dot(r,x)), vm=(x,K)=>K[0].map((_,j)=>x.reduce((s,v,i)=>s+v*K[i][j],0n));
const seqeq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function forward(K,x){let b=basis();b.add(x);let counts=[1];while(true){let old=b.rows.slice();for(let v of old)for(let M of K)b.add(mv(M,v));counts.push(b.rows.length);if(b.rows.length===old.length)return {U:b.rows,counts};}}
function backward(K,H,U){let b=basis(), rows=[],counts=[];let proj=r=>U.map(v=>dot(r,v));function add(r){if(b.add(proj(r)))rows.push(r);}for(let r of H)add(r);counts.push(rows.length);while(true){let old=rows.slice();for(let r of old)for(let M of K)add(vm(r,M));counts.push(rows.length);if(rows.length===old.length)return {rows,counts};}}
let seed=599;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
function test(n,d,p,e,domain,trial){let M=mon(n,d), C=mon(p,e),D=mon(p,e*d), N=M.length;
let P=domain==="parabola"?Array.from({length:2*e*d+1},(_,i)=>[BigInt(i),BigInt(i*i)]):mon(p,e*d).map(v=>v.map(BigInt));
let X=domain==="parabola"?Array.from({length:2*e*d+3},(_,i)=>{let t=BigInt(i-e*d-1);return[t,t*t]}):grid(p,2);
let all=[...P,...X], coeff=Array.from({length:n},()=>Array.from({length:n+1},()=>C.map(()=>BigInt(rnd(5)-2))));
if(trial===0)coeff=coeff.map((row,i)=>row.map((a,j)=>a.map((v,k)=>i===n-1&&j!==0?0n:(k===0&&j===i+1?1n:k===0||rnd(3)?0n:v))));
let evalF=u=>coeff.map(r=>r.map(a=>dot(a,feat(u,C))));
let KP=P.map(u=>lift(evalF(u),M)), KA=all.map(u=>lift(evalF(u),M));
let fr=rank(P.map(u=>feat(u,D))), ar=rank(all.map(u=>feat(u,D)));
ok(fr===ar&&fr===P.length,"control rank");
let kr=rank(KP.map(k=>k.flat())), kar=rank(KA.map(k=>k.flat()));ok(kr===kar,"matrix span");
let x0=Array.from({length:n},()=>BigInt(rnd(5)-2)), init=feat(x0,M);
for(let u of all){let A=evalF(u),K=lift(A,M);for(let i=0;i<3;i++){let x=Array.from({length:n},()=>BigInt(rnd(7)-3));let y=A.map(r=>dot(r,[1n,...x]));ok(seqeq(feat(y,M),mv(K,feat(x,M))),"direct lift");}}
let c=zero(N);c[0]=1n;let H=[c,M.map(()=>BigInt(rnd(5)-2))];if(trial%3===0)H[1]=M.map((_,i)=>i===N-1?1n:0n);
let Fp=forward(KP,init), Fa=forward(KA,init);
ok(seqeq(Fp.counts,Fa.counts)&&rank([...Fp.U,...Fa.U])===Fp.U.length,"forward");
let Bp=backward(KP,H,Fp.U),Ba=backward(KA,H,Fp.U);
const project=r=>Fp.U.map(v=>dot(r,v));ok(seqeq(Bp.counts,Ba.counts)&&rank([...Bp.rows,...Ba.rows].map(project))===Bp.rows.length,"backward");
let Bglobal=backward(KP,H,Array.from({length:N},(_,i)=>M.map((_,j)=>i===j?1n:0n)));
let BglobalAll=backward(KA,H,Array.from({length:N},(_,i)=>M.map((_,j)=>i===j?1n:0n)));
ok(seqeq(Bglobal.counts,BglobalAll.counts)&&rank([...Bglobal.rows,...BglobalAll.rows])===Bglobal.rows.length,"global");
let receiptUpdates=[];for(let i=0;i<all.length;i++)for(let r of Bp.rows){let next=project(vm(r,KA[i]));ok(rank([...Bp.rows.map(project),next])===Bp.rows.length,"update");receiptUpdates.push(next);}
let itineraries=[];for(let t=0;t<5;t++){let x=x0.slice(),v=init.slice(),word=[];for(let j=0;j<3;j++){let i=rnd(all.length),A=evalF(all[i]);x=A.map(r=>dot(r,[1n,...x]));v=mv(KA[i],v);word.push(i);ok(seqeq(feat(x,M),v),"word");ok(rank([...Fp.U,v])===Fp.U.length,"orbit span");}itineraries.push({word,x,v,outputs:H.map(r=>dot(r,v)),receipt:Bp.rows.map(r=>dot(r,v))});}
groups.push({type:"system",n,d,p,e,domain,trial,monomials:M,controlMonomials:C,degreeBound:e*d,coeff,x0,H,P,extra:X,featureRank:fr,matrixRank:kr,forward:Fp.counts,backward:Bp.counts,global:Bglobal.counts,U:Fp.U,receiptRows:Bp.rows,receiptUpdates,itineraries});
}
for(let n of [1,2,3])for(let d of [1,2,3])for(let p of [1,2])for(let e of [1,2])if(n+d+p+e<=9){for(let trial=0;trial<2;trial++)test(n,d,p,e,"open",trial);if(p===2)test(n,d,p,e,"parabola",1);}
// Sharp deficient simplex: omit the top-degree node alpha; falling-factorial polynomial vanishes on every other simplex node.
for(let p of [1,2,3])for(let e of [1,2])for(let d of [1,2,3]){let D=e*d, alpha=Array(p).fill(0);alpha[0]=D;let P=mon(p,D).filter(m=>key(m)!==key(alpha)).map(x=>x.map(BigInt)), u=alpha.map(BigInt);
let falling=x=>Array.from({length:D},(_,i)=>x-BigInt(i)).reduce((a,b)=>a*b,1n);
let coeff=[1n];for(let k=0;k<D;k++){let next=zero(coeff.length+1);coeff.forEach((c,i)=>{next[i]-=BigInt(k)*c;next[i+1]+=c;});coeff=next;}
let rep=coeff.map((c,k)=>({c,exponents:Array.from({length:d},(_,i)=>Math.min(e,Math.max(0,k-i*e)))}));
let reset=t=>Array.from({length:e+1},(_,i)=>t**BigInt(i));let H=t=>rep.reduce((s,v)=>s+v.c*v.exponents.reduce((a,i)=>a*reset(t)[i],1n),0n);
for(let v of P){ok(falling(v[0])===0n&&H(v[0])===0n,"deficient");}ok(H(u[0])===falling(u[0])&&H(u[0])!==0n,"missing control");
groups.push({type:"deficiency",p,e,d,P,omitted:u,coeff,rep,actualOutput:H(u[0]),sampledOutput:0n});}
const summary={run:599,checks,groups:groups.length,systems:groups.filter(g=>g.type==="system").length,deficiency:groups.filter(g=>g.type==="deficiency").length,reducedMatrix:groups.filter(g=>g.type==="system"&&g.matrixRank<g.featureRank).length,restrictedSavings:groups.filter(g=>g.type==="system"&&g.backward.at(-1)<g.global.at(-1)).length,maxControlRank:Math.max(...groups.filter(g=>g.type==="system").map(g=>g.featureRank)),maxFeatureRank:Math.max(...groups.filter(g=>g.type==="system").map(g=>g.forward.at(-1)))};
console.log(JSON.stringify(full?{summary,groups}:summary,(_,v)=>typeof v==="bigint"?String(v):v));
