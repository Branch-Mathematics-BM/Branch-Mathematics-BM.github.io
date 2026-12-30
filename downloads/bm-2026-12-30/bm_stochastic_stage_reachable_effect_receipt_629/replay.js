// Run 629: integer-scaled finite stochastic instrument; Node.js [--full].
let seed=6292026,checks=0,rankChecks=0,updateChecks=0,zero=0,policyChecks=0,prefixCount=0,suffixCount=0,stages=0,restricted=0,empty=0,mixes=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function ok(c,m){checks++;if(!c)throw Error(m)}
const D=4n, one=n=>Array(n).fill(1n),sum=v=>v.reduce((a,b)=>a+b,0n),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])), mv=(M,x)=>M.map(r=>dot(r,x)),rm=(v,M)=>M[0].map((_,j)=>sum(v.map((x,i)=>x*M[i][j]))),tr=A=>A.length?A[0].map((_,i)=>A.map(r=>r[i])):[];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function canon(v){let g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v}
function rank(A){if(!A.length)return 0;let C=A.map(r=>r.slice()),i=0;for(let j=0;j<C[0].length&&i<C.length;j++){let p=C.findIndex((r,k)=>k>=i&&r[j]!==0n);if(p<0)continue;[C[p],C[i]]=[C[i],C[p]];for(let k=i+1;k<C.length;k++)if(C[k][j]){let a=C[i][j],b=C[k][j];C[k]=canon(C[k].map((v,l)=>a*v-b*C[i][l]))}i++}return i}
function basis(rows){let b=[];for(let r of rows)if(rank([...b,r])>b.length)b.push(r);return b}
function det(A){if(A.length===0)return 1n;if(A.length===1)return A[0][0];return sum(A[0].map((a,j)=> (j%2?-a:a)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)))))}
// Independent minor-based rank: extend a nonzero minor by one row and column.
function minorRank(A){if(!A.length||!A[0].length)return 0;let R=[],C=[];while(true){let found=false;for(let i=0;i<A.length&&!found;i++)if(!R.includes(i))for(let j=0;j<A[0].length&&!found;j++)if(!C.includes(j)){let r=[...R,i],c=[...C,j];if(det(r.map(ii=>c.map(jj=>A[ii][jj])))!==0n){R=r;C=c;found=true}}if(!found)return R.length}}
function unit(n,i){return Array.from({length:n},(_,j)=>i===j?D:0n)}
function randomLaw(n){let x=Array(n).fill(0n);for(let z=0;z<4;z++)x[rnd(n)]++;return x}
function make(i){let n=Array.from({length:7},()=>2+rnd(3)),actions=Array.from({length:7},()=>[]);if(i===0)n=Array(7).fill(3);
for(let s=0;s<5;s++){let depth=s===0?0:s<3?1:2;let next=depth===0?1:depth===1?3:5;
for(let a=0;a<2;a++){let t=i===1&&s===0?[1,2]:[next+(a%2),next+((a+1)%2)],M=t.map(v=>Array.from({length:n[v]},()=>Array(n[s]).fill(0n)));
for(let j=0;j<n[s];j++)for(let b=0;b<4;b++){let y=rnd(2),k=rnd(n[t[y]]);if(i===0&&s===0){y=0;k=0}if(i===0&&s===1){y=(a===0?+!!j:+(j===2));k=0}if(i%9===1&&s===0){y=0;k=0}if(i%13===2&&s===0){y=0}k=k%n[t[y]];M[y][k][j]++}
actions[s].push(t.map((z,y)=>({t:z,M:M[y]})));}}
let P=i===0?Array.from({length:n[0]},(_,j)=>unit(n[0],j)):Array.from({length:1+rnd(4)},()=>randomLaw(n[0]));if(i%5===0)P=Array.from({length:n[0]},(_,j)=>unit(n[0],j));return {n,actions,P}}
let full=[];
for(let i=0;i<96;i++){let {n,actions,P}=make(i);let native=Array.from({length:7},()=>[]),prefix=Array.from({length:7},()=>[]),U=Array.from({length:7},()=>[]),V=Array.from({length:7},()=>[]),W=Array.from({length:7},()=>[]),words=Array.from({length:7},()=>[]),edges=Array.from({length:7},()=>[]);P.forEach((x,j)=>native[0].push({x,w:'p'+j}));
// Independent native path listing and compressed forward recursion.
for(let s=0;s<7;s++){prefix[s]=native[s].filter(o=>sum(o.x)>0n);prefixCount+=prefix[s].length;for(let a=0;a<actions[s].length;a++){for(let j=0;j<n[s];j++)ok(sum(actions[s][a].flatMap(e=>e.M.map(r=>r[j])))===D,'instrument');for(let y=0;y<2;y++){let e=actions[s][a][y];for(let o of prefix[s])native[e.t].push({x:mv(e.M,o.x),w:o.w+'/'+a+y})}}}
U[0]=basis(P);for(let s=0;s<7;s++){U[s]=basis(U[s]);for(let a of actions[s])for(let e of a)U[e.t].push(...U[s].map(x=>mv(e.M,x)))}
function directWords(s){let out=[[]];for(let a=0;a<actions[s].length;a++)for(let y=0;y<2;y++)for(let w of directWords(actions[s][a][y].t))out.push([[a,y],...w]);return out}
function actual(s,x,w){for(let [a,y] of w){let e=actions[s][a][y];x=mv(e.M,x);s=e.t}return sum(x)}
for(let s=6;s>=0;s--){let v=[one(n[s])];for(let a of actions[s])for(let e of a)for(let w of V[e.t])v.push(rm(w,e.M));V[s]=basis(v);words[s]=directWords(s);suffixCount+=words[s].length;
let nativeEffects=words[s].map(w=>Array.from({length:n[s]},(_,j)=>actual(s,unit(n[s],j).map(z=>z/D),w)));
ok(rank(nativeEffects)===V[s].length&&rank([...nativeEffects,...V[s]])===V[s].length,'backward');
let p=prefix[s].map(o=>o.x);ok(rank(p)===U[s].length&&rank([...p,...U[s]])===U[s].length,'forward');if(!p.length){empty++;ok(U[s].length===0,'empty support');continue}stages++;
let evalr=r=>U[s].map(x=>dot(r,x));let wr=[];for(let v0 of V[s])if(rank([...wr.map(evalr),evalr(v0)])>wr.length)wr.push(v0);W[s]=wr;
let H=words[s].map(w=>p.map(x=>actual(s,x,w)));let hRank=minorRank(H);rankChecks++;ok(hRank===wr.length&&rank(H)===wr.length,'native Hankel');if(hRank<V[s].length)restricted++;
ok(wr[0].every(v=>v===1n),'constant first');for(let j=0;j<wr.length;j++)ok(rank(wr.slice(0,j).map(evalr))===j,'prefix rank');
}
if(i===0)ok(V[1].length===3&&W[1].length===1,'reset example');if(i===1)ok(U[2].length===0&&W[2].length===0,'unreachable stage');
// Reduced matrices on reachable subspace using exact Cramer coefficients.
for(let s=0;s<7;s++){if(!W[s].length)continue;let E=W[s].map(w=>U[s].map(x=>dot(w,x))),cols=basis(tr(E));let selected=[];for(let j=0;j<E[0].length;j++)if(rank([...selected.map(k=>tr(E)[k]),tr(E)[j]])>selected.length)selected.push(j);
let B=E.map(r=>selected.map(j=>r[j])),dd=det(B);ok(dd!==0n&&B.length===W[s].length,'basis minor');
for(let a=0;a<actions[s].length;a++){edges[s][a]=[];for(let y=0;y<2;y++){let e=actions[s][a][y],target=W[e.t];let C=target.map(w=>{let z=rm(w,e.M),evalZ=selected.map(j=>dot(z,U[s][j]));return B.map((_,k)=>det(B.map((r,j)=>j===k?evalZ:r)))});
edges[s][a][y]={t:e.t,C,dd};let tests=prefix[s].map(o=>o.x);if(tests.length>1){tests.push(tests[0].map((v,j)=>v+tests[tests.length-1][j]));mixes++}
for(let x of tests){let v=mv(W[s],x),xn=mv(e.M,x),mass=sum(xn);if(!mass)zero++;if(!target.length){ok(mass===0n,'empty successor');continue;}let nativeV=mv(target,xn),rx=mv(C,v);for(let j=0;j<rx.length;j++){ok(rx[j]===dd*nativeV[j],'reduced numerator');updateChecks++;if(mass)ok(rx[j]*mass===rx[0]*nativeV[j],'normalized ratio')}ok(rx[0]===dd*mass,'evidence');}
}}}
// Independently walk adaptive policy selected by history code. Track common rational scale for reduced coordinates.
let pol=[];
for(let z=0;z<P.length;z++)for(let k=0;k<4;k++){let leaves=[];function walk(s,x,v,den,history){let mass=sum(x);if(!mass){ok(v.length===0||v.every(q=>q===0n),'zero trace');return}
ok(v.every((q,j)=>q===den*dot(W[s][j],x)),'adaptive reduced trace');policyChecks++;
if(!actions[s].length){leaves.push([history,mass.toString()]);return}let a=(k+history.split('1').length+s)%2;for(let y=0;y<2;y++){let e=actions[s][a][y],r=edges[s][a][y];walk(e.t,mv(e.M,x),mv(r.C,v),den*r.dd,history+y)}}
walk(0,P[z],mv(W[0],P[z]),1n,'');ok(sum(leaves.map(l=>BigInt(l[1])))===D**4n,'policy total');pol.push({z,k,leaves});}
full.push({i,n,P,actions,counts:prefix.map(p=>p.length),ranks:W.map(w=>w.length),forward:U.map(b=>b.length),backward:V.map(b=>b.length),W,edges,pol});
}
let compact={run:629,seed:6292026,fixtures:96,checks,stages,empty,prefixCount,suffixCount,rankChecks,restricted,updateChecks,zero,policyChecks,mixes,reset:full[0].ranks,resetBackward:full[0].backward};
console.log(JSON.stringify(process.argv.includes('--full')?{compact,full}:compact,(_,v)=>typeof v==='bigint'?v.toString():v));

