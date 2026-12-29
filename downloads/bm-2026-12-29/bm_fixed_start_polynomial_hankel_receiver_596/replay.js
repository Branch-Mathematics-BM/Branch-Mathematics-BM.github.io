"use strict";
const full=process.argv.includes("--full"),raw=[],hist={};let checks=0,systems=0,reductions=0,zero=0,wordRows=0,wordCols=0,relationChecks=0,pairChecks=0;
const A=(x,m)=>{checks++;if(!x)throw Error(m)};
const z=n=>Array(n).fill(0n),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),mul=(M,v)=>M.map(r=>dot(r,v)),rowmul=(r,M)=>M[0].map((_,i)=>r.reduce((s,v,j)=>s+v*M[j][i],0n));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function prim(v){let g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v;}
class Basis{constructor(){this.e=[];} add(v){v=prim(v.slice());for(const {p,b} of this.e)if(v[p]){let q=v[p],r=b[p];v=prim(v.map((x,i)=>r*x-q*b[i]));}let p=v.findIndex(x=>x!==0n);if(p<0)return false;this.e.push({p,b:v});return true;}}
function rank(rows){let b=new Basis();for(let v of rows)b.add(v);return b.e.length;}
function mono(n,d){let a=[];function rec(t,j,k){if(j===n){if(k===0)a.push(t);return;}for(let i=0;i<=k;i++)rec([...t,i],j+1,k-i);}for(let k=0;k<=d;k++)rec([],0,k);return a;}
const feature=(x,m)=>m.map(e=>e.reduce((a,k,j)=>a*x[j]**BigInt(k),1n));
function lift(f,m){let ix=new Map(m.map((e,i)=>[e.join(","),i])),n=f.b.length,D=m.length;return m.map(e=>{let v=z(D);v[0]=1n;for(let j=0;j<n;j++)for(let k=0;k<e[j];k++){let w=z(D);for(let i=0;i<D;i++)if(v[i]){w[i]+=v[i]*f.b[j];for(let s=0;s<n;s++)if(f.A[j][s]){let t=m[i].slice();t[s]++;let a=ix.get(t.join(","));if(a!==undefined)w[a]+=v[i]*f.A[j][s];}}v=w;}return v;});}
const apply=(f,x)=>mul(f.A,x).map((v,i)=>v+f.b[i]);
function act(x,w,F){for(let a of w)x=apply(F[a],x);return x;}
function words(a,k){let all=[[]],last=[[]];for(let i=0;i<k;i++){last=last.flatMap(w=>Array.from({length:a},(_,j)=>[...w,j]));all.push(...last);}return all;}
function combinations(rows,target){
 let k=rows.length,n=target.length,bb=[];
 for(let i=0;i<k;i++){let v=[...rows[i],...z(k)];v[n+i]=1n;for(const {p,b} of bb)if(v[p]){let q=v[p],r=b[p];v=prim(v.map((x,j)=>r*x-q*b[j]));}let p=v.slice(0,n).findIndex(x=>x!==0n);A(p>=0,"independent rows");bb.push({p,b:v});}
 let v=[...target,...z(k),1n];for(const {p,b} of bb)if(v[p]){let q=v[p],r=b[p];v=prim(v.map((x,j)=>r*x-q*(b[j]||0n)));}
 A(v.slice(0,n).every(x=>x===0n),"target span");let den=v[n+k],num=v.slice(n,n+k).map(x=>-x);A(den!==0n,"den");
 for(let j=0;j<n;j++){A(den*target[j]===num.reduce((s,c,i)=>s+c*rows[i][j],0n),"combination");relationChecks++;}
 return {den,num};
}
function run(label,n,d,F0,x00,H0){
 let F=F0.map(f=>({A:f.A.map(r=>r.map(BigInt)),b:f.b.map(BigInt)})),x0=x00.map(BigInt),m=mono(n,d),D=m.length,H=H0.map(r=>r.map(BigInt)),one=z(D);one[0]=1n;
 const K=F.map(f=>lift(f,m));let X=feature(x0,m);
 // Forward reachable feature basis by symbolic closure, storing actual words.
 let U=[],ub=new Basis();function addU(v,w){if(ub.add(v)){U.push({v,w});return true;}return false;}
 addU(X,[]);let j=0;for(;;){let size=U.length;for(const p of U.slice())for(let a=0;a<F.length;a++)addU(mul(K[a],p.v),[...p.w,a]);if(U.length===size)break;j++;}let u=U.length;
 A(j<=u-1,"forward horizon");
 for(const p of U){A(feature(act(x0,p.w,F),m).every((x,i)=>x===p.v[i]),"lift direct");for(let a=0;a<F.length;a++){let y=feature(apply(F[a],act(x0,p.w,F)),m);A(mul(K[a],p.v).every((x,i)=>x===y[i]),"lift action");A(rank([...U.map(z=>z.v),y])===u,"forward closure");}}
 const restrict=r=>U.map(p=>dot(r,p.v));
 function observable(restrictFn){let V=[],vb=new Basis();function add(r,w,h){let v=restrictFn(r);if(vb.add(v))V.push({r,v,w,h});}
 add(one,[],-1);H.forEach((r,i)=>add(r,[],i));let r0=V.length,k=0;
 for(;;){let size=V.length;for(const p of V.slice())for(let a=0;a<F.length;a++)add(rowmul(p.r,K[a]),[a,...p.w],p.h);if(V.length===size)break;k++;}
 A(k<=V.length-r0,"back horizon");return {V,r0,k};
 }
 let {V,r0,k}=observable(restrict),global=observable(x=>x),r=V.length;A(r<=u&&r<=global.V.length,"rank bounds");
 if(r<global.V.length)reductions++;if(r===1)zero++;
 // Independent direct prefix enumeration, with no symbolic lift matrices.
 let wp=words(F.length,j),directP=wp.map(w=>({w,x:act(x0,w,F)})),pb=new Basis(),P=[];
 for(let p of directP)if(pb.add(feature(p.x,m)))P.push(p);
 A(P.length===u,"independent forward rank");wordCols+=wp.length;
 if(j>0)A(rank(words(F.length,j-1).map(w=>feature(act(x0,w,F),m)))<u,"forward first plateau");
 let suff=words(F.length,k);
 function directRead(x,w,h){return h<0?1n:dot(H[h],feature(act(x,w,F),m));}
 let Hankel=[P.map(()=>1n)];for(let w of suff)for(let h=0;h<H.length;h++)Hankel.push(P.map(p=>directRead(p.x,w,h)));
 A(rank(Hankel)===r,"independent Hankel rank");wordRows+=Hankel.length;
 if(k>0){let M0=[P.map(()=>1n)];for(let w of words(F.length,k-1))for(let h=0;h<H.length;h++)M0.push(P.map(p=>directRead(p.x,w,h)));A(rank(M0)<r,"back first plateau");}
 let RB=V.map(p=>p.v),read=H.map(h=>combinations(RB,restrict(h))),trans=K.map(Ka=>V.map(p=>combinations(RB,restrict(rowmul(p.r,Ka)))));
 let test=words(F.length,Math.min(j+2,5)).map(w=>({w,x:act(x0,w,F)})),ys=test.map(p=>V.map(q=>directRead(p.x,q.w,q.h)));
 function evalRel(c,y){return dot(c.num,y);}
 for(let i=0;i<test.length;i++){let p=test[i],y=ys[i],phi=feature(p.x,m);A(y.every((v,h)=>v===dot(V[h].r,phi)),"direct receipt");A(y[0]===1n,"constant");
 for(let h=0;h<H.length;h++){A(evalRel(read[h],y)===read[h].den*directRead(p.x,[],h),"readout");relationChecks++;}
 for(let a=0;a<F.length;a++)for(let h=0;h<V.length;h++){let v=directRead(apply(F[a],p.x),V[h].w,V[h].h);A(evalRel(trans[a][h],y)===trans[a][h].den*v,"affine execution");relationChecks++;}
 }
 for(let i=0;i<test.length;i++)for(let b=0;b<i;b++){let eq=ys[i].every((v,h)=>v===ys[b][h]);let obs=suff.every(w=>H.every((_,h)=>directRead(test[i].x,w,h)===directRead(test[b].x,w,h)));A(eq===obs,"pair future");pairChecks++;}
 systems++;let hk=(global.V.length-1)+"/"+(r-1);hist[hk]=(hist[hk]||0)+1;
 if(full)raw.push({label,n,d,F:F0,x0:x00,H:H0,m,K,U,j,V,k,r0,globalRank:global.V.length,globalDepth:global.k,P,Hankel,read,trans,test,ys});
 return {u,r,j,k,global:global.V.length};
}
const f=(A,b)=>({A,b});
let examples={};
function ex(label,n,d,F,x,H){let m=mono(n,d);let rows=H.map(terms=>m.map(e=>terms.filter(t=>t[0].join(",")===e.join(",")).reduce((s,t)=>s+t[1],0)));return examples[label]=run(label,n,d,F,x,rows);}
let e=ex("diagonal-known-zero",2,1,[f([[2,0],[0,3]],[0,0])],[1,0],[[[[1,0],1],[[0,1],1]]]);A(e.r===2&&e.global===3,"strict rank");
e=ex("diagonal-on-line",2,2,[f([[1,0],[0,1]],[1,1])],[0,0],[[[[2,0],1],[[1,1],-2],[[0,2],1]]]);A(e.r===1&&e.global===2,"zero readout");
e=ex("fixed-point",2,2,[f([[2,0],[0,3]],[-1,-2])],[1,1],[[[[2,0],1],[[0,2],1]]]);A(e.u===1&&e.r===1,"fixed");
e=ex("quadratic-translation",1,2,[f([[1]],[1])],[0],[[[[2],1]]]);A(e.r===3&&e.k===1,"quadratic");
e=ex("reflection-orbit",1,4,[f([[-1]],[0])],[2],[[[[4],1],[[1],1]]]);A(e.u===2&&e.r===2&&e.global===3,"reflection");
e=ex("two-noncommuting",2,2,[f([[1,1],[0,1]],[1,0]),f([[1,0],[1,1]],[0,1])],[0,0],[[[[2,0],1],[[0,2],1]]]);A(e.r<=e.u,"noncommute");
for(let d=3;d<=6;d++){let e=ex("sharp-translation-"+d,1,d,[f([[1]],[1])],[0],[[[[d],1]]]);A(e.u===d+1&&e.j===d&&e.r===d+1&&e.k===d-1,"sharp horizons");}
e=ex("no-actions",2,2,[],[3,-2],[[[[2,0],1],[[0,2],1]]]);A(e.u===1&&e.r===1&&e.j===0&&e.k===0,"known singleton");
let seed=596;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>8;}function val(){return rng()%5-2;}
for(let n=1;n<=3;n++)for(let d=1;d<=(n===3?2:3);d++)for(let it=0;it<10;it++){
 let F=Array.from({length:it%2+1},()=>f(Array.from({length:n},()=>Array.from({length:n},val)),Array.from({length:n},val))),x=Array.from({length:n},val),D=mono(n,d).length,H=Array.from({length:it%3+1},()=>Array.from({length:D},val));
 if(it===0){F=F.map(g=>f(g.A.map((row,i)=>row.map((v,j)=>i===n-1?0:j===n-1?0:v)),g.b.map((v,i)=>i===n-1?0:v)));x[n-1]=0;}
 run("seed:"+n+":"+d+":"+it,n,d,F,x,H);
}
const summary={run:596,checks,systems,reductions,zero,wordCols,wordRows,relationChecks,pairChecks,examples,hist};
console.log(JSON.stringify(full?{summary,groups:raw}:summary,(_,v)=>typeof v==="bigint"?v.toString():v));
