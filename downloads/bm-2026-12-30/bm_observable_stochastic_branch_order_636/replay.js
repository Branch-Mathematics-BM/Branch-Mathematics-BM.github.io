// Run 636: exact finite stochastic word order on reachable-observable quotients.
// Matrix numerators have a common denominator 2 and every action sums over two symbols.
let seed=636;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n), mv=(M,x)=>M.map(r=>dot(r,x)), vm=(x,M)=>M[0].map((_,j)=>dot(x,M.map(r=>r[j]))), sub=(x,y)=>x.map((z,i)=>z-y[i]), zero=x=>x.every(z=>z===0n), same=(x,y)=>zero(sub(x,y));
function rank(rows){let piv=[];for(let row of rows){let v=row.slice();for(let [j,u] of piv){let x=v[j];if(x!==0n){v=v.map((z,k)=>z*u[j]-u[k]*x);let g=v.reduce(gcd,0n);if(g>1n)v=v.map(z=>z/g)}}let j=v.findIndex(x=>x!==0n);if(j>=0)piv.push([j,v])}return piv.length}
let C={assertions:0,fixtures:0,letters:0,basisPrefix:0,basisSuffix:0,pairs:0,nativeNoncommuting:0,invisibleNoncommuting:0,visibleNoncommuting:0,stageChecks:0,quotientChecks:0,bruteContexts:0,closureChecks:0,delayedControls:0,firstBeyond2:0};function ck(x,m){C.assertions++;if(!x)throw Error(m)}
function basis(init,M,side){let B=[{v:init,w:[]}];for(let i=0;i<B.length;i++)for(let a=0;a<M.length;a++){let v=side==="p"?mv(M[a],B[i].v):vm(B[i].v,M[a]),w=side==="p"?[...B[i].w,a]:[a,...B[i].w];if(rank([...B.map(z=>z.v),v])>B.length)B.push({v,w})}return B}
function words(init,M,side,T){let out=[{v:init,w:[]}],front=out.slice();for(let t=1;t<=T;t++){front=front.flatMap(z=>M.map((m,a)=>({v:side==="p"?mv(m,z.v):vm(z.v,m),w:side==="p"?[...z.w,a]:[a,...z.w]})));out.push(...front)}return out}
function evalWord(M,p,w){let x=p;for(let a of w)x=mv(M[a],x);return x.reduce((s,v)=>s+v,0n)}
function commute(M,a,b,x){return sub(mv(M[b],mv(M[a],x)),mv(M[a],mv(M[b],x)))}
function pairRank(U,V){return rank(V.map(s=>U.map(p=>dot(s.v,p.v))))}
const raw=[], summaries=[];
function fixture(id,mat,pp){let M=mat.map(m=>m.map(r=>r.map(BigInt))),p=pp.map(BigInt),n=p.length,one=p.map(()=>1n),alpha=M.length;C.fixtures++;C.letters+=alpha;
for(let a=0;a<alpha;a+=2)for(let j=0;j<n;j++)ck(M[a].reduce((s,r)=>s+r[j],0n)+M[a+1].reduce((s,r)=>s+r[j],0n)===2n,"column stochastic");
let U=basis(p,M,"p"),V=basis(one,M,"s"),r=pairRank(U,V);C.basisPrefix+=U.length;C.basisSuffix+=V.length;ck(U.every(x=>x.w.length<=U.length-1)&&V.every(x=>x.w.length<=V.length-1),"basis length");
for(let x of U)for(let m of M){ck(rank([...U.map(z=>z.v),mv(m,x.v)])===U.length,"U closed");C.closureChecks++}
for(let x of V)for(let m of M){ck(rank([...V.map(z=>z.v),vm(x.v,m)])===V.length,"V closed");C.closureChecks++}
let uq=U.filter(x=>x.w.length<r),vq=V.filter(x=>x.w.length<r);ck(pairRank(uq,V)===r&&pairRank(U,vq)===r&&pairRank(uq,vq)===r,"quotient short spans");C.quotientChecks++;
let PW=words(p,M,"p",r-1),SW=words(one,M,"s",r-1);
let info=[],first=null;for(let a=0;a<alpha;a++)for(let b=a+1;b<alpha;b++){C.pairs++;let native=Array.from({length:n},(_,i)=>p.map((_,j)=>i===j?1n:0n)).some(e=>!zero(commute(M,a,b,e)));if(native)C.nativeNoncommuting++;
let witness=null,checks=[];for(let x of U)for(let y of V){let d=dot(y.v,commute(M,a,b,x.v));checks.push([x.w,y.w,String(d)]);if(d!==0n){let len=x.w.length+y.w.length+2;if(witness===null||len<witness.len)witness={u:x.w,v:y.w,len,d:String(d)}}}
let short=null;for(let x of uq)for(let y of vq){let d=dot(y.v,commute(M,a,b,x.v));if(d!==0n){let len=x.w.length+y.w.length+2;if(short===null||len<short.len)short={u:x.w,v:y.w,len,d:String(d)}}}ck((witness===null)===(short===null),"quotient equivalence");if(witness){ck(short.len<=2*r&&short.len===witness.len,"witness bound");C.visibleNoncommuting++;if(first===null||short.len<first)first=short.len}else if(native)C.invisibleNoncommuting++;
// Independent full word context enumeration, direct native word masses.
let brute=null;for(let x of PW)for(let y of SW){let len=x.w.length+y.w.length+2;if(brute!==null&&len>brute)continue;let x1=evalWord(M,p,[...x.w,a,b,...y.w]),x2=evalWord(M,p,[...x.w,b,a,...y.w]);C.bruteContexts++;if(x1!==x2)brute=brute===null?len:Math.min(brute,len)}
ck(brute===(short&&short.len),"direct word comparison");if(short){let x=evalWord(M,p,[...short.u,a,b,...short.v]),y=evalWord(M,p,[...short.u,b,a,...short.v]);ck(String(x-y)===short.d,"witness mass")}
let staged=[];for(let t=2;t<=2*r;t++){let ok=true;for(let x of uq)for(let y of vq)if(x.w.length+y.w.length+2<=t&&!zero([dot(y.v,commute(M,a,b,x.v))]))ok=false;ck(ok===(brute===null||t<brute),"stage");C.stageChecks++;staged.push(ok)}
info.push({a,b,native,observable:short!==null,short,brute,checks,staged})}
if(first!==null&&first>2)C.firstBeyond2++;let result={id,n,rU:U.length,rV:V.length,r,first,pairs:info.map(({checks,staged,...x})=>x)};summaries.push(result);raw.push({id,mat,pp,U:U.map(x=>({w:x.w,v:x.v.map(String)})),V:V.map(x=>({w:x.w,v:x.v.map(String)})),result,details:info});return result}
function detInst(n,functions){let M=Array.from({length:4},()=>Array.from({length:n},()=>Array(n).fill(0)));for(let a=0;a<2;a++)for(let j=0;j<n;j++){let [k,y]=functions[a](j);M[2*a+y][k][j]=2}return M}
let invis=fixture("invisible-reset-permutation",detInst(3,[j=>[0,0],j=>[(j+1)%3,0]]),[1,0,0]);ck(invis.r===1&&invis.first===null&&invis.pairs.some(x=>x.native&&!x.observable),"invisible");
let vis=fixture("visible-set-read",detInst(2,[j=>[1,0],j=>[j,j]]),[1,0]);ck(vis.first===2,"visible");
let diagonal=[[[2,0],[0,0]],[[0,0],[0,2]],[[1,0],[0,2]],[[1,0],[0,0]]];let d=fixture("persistent-diagonal",diagonal,[1,1]);ck(d.first===null&&d.r===2&&d.pairs.every(x=>!x.native),"diagonal"); // p sum 2; normalize in probability interpretation
for(let n=2;n<=5;n++){let p=Array(n).fill(0);p[0]=1;let hit=fixture("advance-read-"+n,detInst(n,[j=>[Math.min(j+1,n-1),0],j=>[j,j===n-1?1:0]]),p);ck(hit.first===n,"delayed chain");C.delayedControls++}
for(let i=0;i<42;i++){let n=2+rnd(3),M=Array.from({length:4},()=>Array.from({length:n},()=>Array(n).fill(0)));for(let a=0;a<2;a++)for(let j=0;j<n;j++)for(let k=0;k<2;k++){M[2*a+rnd(2)][rnd(n)][j]++}let p=Array.from({length:n},()=>rnd(3));if(p.every(x=>!x))p[0]=1;fixture(i,M,p)}
let result={run:636,denominator:2,count:C,fixtures:summaries};if(process.argv.includes("--full"))result.raw=raw;console.log(JSON.stringify(result));
