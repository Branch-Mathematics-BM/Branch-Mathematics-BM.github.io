// Exact bounded-law conditional execution. Node or ECMAScript; --full includes fixture ledger.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=4392026;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),zero=n=>A(n,()=>0n),dot=(u,v)=>u.reduce((s,q,i)=>s+q*v[i],0n),mat=(m,v)=>m.map(r=>dot(r,v));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function norm(v){let g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v}
function basis(n){let piv=[],raw=[];return {raw,add(v){let w=v.slice();for(const [i,q] of piv){if(w[i])w=norm(w.map((x,j)=>x*q[i]-q[j]*w[i]))}let i=w.findIndex(x=>x!==0n);if(i<0)return false;piv.push([i,norm(w)]);piv.sort((a,b)=>a[0]-b[0]);raw.push(v);return true}}}
function pairs(n){let p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p}
function wedge(u,v,p){return p.map(([i,j])=>u[i]*v[j]-u[j]*v[i])}
function exterior(m,p){return p.map(([i,j])=>p.map(([k,l])=>m[i][k]*m[j][l]-m[i][l]*m[j][k]))}
function grid(sys,g,shift=0){ // Positive rescaling; second grid uses only interior points.
 return A(g+1,k=>sys.map(([u,v])=>u.map((r,i)=>r.map((x,j)=>BigInt(g+shift*2-k-shift)*x+BigInt(k+shift)*v[i][j]))))}
function closure(init,ops){let B=basis(init[0].length);init.forEach(v=>B.add(v));for(let q=0;q<B.raw.length;q++)for(const m of ops)B.add(mat(m,B.raw[q]));return B.raw}
function stretch(init,groups){let B=basis(init[0].length);init.forEach(v=>B.add(v));for(const ops of groups)closure(init,ops).forEach(v=>B.add(v));return B.raw}
function masks(m){return m.map(r=>r.reduce((s,v,j)=>v?s|(1<<j):s,0))}
function pre(m,s){return m.reduce((a,row,i)=>row&s?a|(1<<i):a,0)}
function supportStretch(init,groups){const out=new Set(init);for(const ops of groups){let seen=new Set(init),q=[...seen];for(let i=0;i<q.length;i++)for(const m of ops){const t=pre(m,q[i]);if(!seen.has(t)){seen.add(t);q.push(t);out.add(t)}}}return [...out].sort((a,b)=>a-b)}
const mask=v=>v.reduce((a,x,i)=>x?a|(1<<i):a,0);
function directSupport(s,groups,b){let seen=new Set([s+":-1:0"]),q=[[s,-1,0]],out=new Set([s]);for(let i=0;i<q.length;i++){let [v,last,c]=q[i];for(let k=0;k<groups.length;k++){let d=c+(last!==k?1:0);if(d>b)continue;for(const m of groups[k]){let w=pre(m,v),key=[w,k,d].join(":");if(!seen.has(key)){seen.add(key);q.push([w,k,d]);out.add(w)}}}}return [...out].sort((a,b)=>a-b)}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
let counts={systems:0,frontierRankChecks:0,interiorGridChecks:0,rawColumnWords:0,supportSetChecks:0,ratioPairChecks:0,definedPairChecks:0,frontierGrowth:0,ratioStrictStages:0,supportStrictStages:0,paritySchedules:0,parityMatrixComparisons:0};
let led=[];
for(let n=2;n<=4;n++)for(let trial=0;trial<(n===4?32:108);trial++){
 let p=pairs(n),D=p.length,g=Math.max(1,2*(D-1));
 let sys=A(2,()=>A(2,()=>A(n,()=>A(n,()=>BigInt(rnd(5)===0?rnd(3):rnd(2))))));
 let b=A(n,()=>BigInt(rnd(3))),a=b.map(x=>BigInt(rnd(Number(x)+1)));if(!b.some(x=>x))b[0]=1n;
 let raw=grid(sys,g),interior=grid(sys,g,1),support=grid(sys,2).map(group=>group.map(masks)),ext=raw.map(group=>group.map(m=>exterior(m,p))),ext2=interior.map(group=>group.map(m=>exterior(m,p)));
 let R=[wedge(a,b,p)],T=R,S=[mask(b)];if(!R[0].some(x=>x))R=T=[zero(D)];
 let prev=R[0].some(x=>x)?1:0,ps=1,front=[];
 let hist=A(2*n+4,i=>i<n?A(n,j=>BigInt(i===j)):A(n,()=>BigInt(rnd(3))));
 // Include empty history, exact zero likelihood and pure supports.
 hist.push(zero(n));
 for(let k=1;k<=Math.max(3,D);k++){
   R=stretch(R,ext);T=stretch(T,ext2);
   // For zero exterior output, avoid using empty span as a seed.
   if(!R.length)R=[zero(D)];if(!T.length)T=[zero(D)];
   let rank=R[0].some(x=>x)?R.length:0,rank2=T[0].some(x=>x)?T.length:0;
   const U=basis(D);R.forEach(v=>U.add(v));T.forEach(v=>U.add(v));
   if(rank!==rank2||U.raw.length!==rank)throw Error("grid span");
   counts.interiorGridChecks++;
   S=supportStretch(S,support);let S2=directSupport(mask(b),support,k);if(!same(S,S2))throw Error("support");counts.supportSetChecks++;
   if(k>1&&rank>prev)counts.ratioStrictStages++;if(k>1&&S.length>ps)counts.supportStrictStages++;if(rank>prev||S.length>ps)counts.frontierGrowth++;prev=rank;ps=S.length;
   // Independent direct a,b column traversal on short words; no exterior matrices used.
   if(n<=3||(trial<8&&k<=2)){
    let E=basis(D);function visit(aa,bb,last,blocks,depth){E.add(wedge(aa,bb,p));counts.rawColumnWords++;if(depth===D-1)return;for(let q=0;q<raw.length;q++){let c=blocks+(last!==q?1:0);if(c>k)continue;for(const m of raw[q])visit(mat(m,aa),mat(m,bb),q,c,depth+1)}}
    visit(a,b,-1,0,0);let F=E;if(F.raw.length!==rank)throw Error("short span");
    let union=basis(D);F.raw.forEach(v=>union.add(v));R.forEach(v=>union.add(v));if(union.raw.length!==rank)throw Error("rank");counts.frontierRankChecks++;
    for(let i=0;i<hist.length;i++)for(let j=0;j<i;j++){let w=wedge(hist[i],hist[j],p);if(R.every(v=>dot(w,v)===0n)!==F.raw.every(v=>dot(w,v)===0n))throw Error("ratio equivalence");counts.ratioPairChecks++;if(S.every(s=>!!(mask(hist[i])&s)===!!(mask(hist[j])&s))!==S2.every(s=>!!(mask(hist[i])&s)===!!(mask(hist[j])&s)))throw Error("definedness");counts.definedPairChecks++}
   }
   front.push([rank,S.length]);
 }
 counts.systems++;led.push({n,trial,front});
}
// Explicit positive Markov strict hierarchy. Scaled matrices at theta=t/2: rows sum 4.
// 2 start states per stage, 4 intermediate states per pair, 2 final states, one dead.
let hierarchy=[];
for(let s=1;s<=7;s++){
 let n=6*s+3,dead=n-1,start=(j,e)=>6*j+e,mid=(j,e,r)=>6*j+2+2*e+r;
 function M(t){let m=A(n,()=>zero(n)),put=(i,j,v)=>m[i][j]+=BigInt(v);
 for(let j=0;j<s;j++)for(let e=0;e<2;e++){put(start(j,e),mid(j,e,0),t);put(start(j,e),mid(j,e,1),2);put(start(j,e),dead,2-t);put(mid(j,e,0),start(j+1,e),4);put(mid(j,e,1),start(j+1,1-e),2*t);put(mid(j,e,1),dead,4-2*t)}
 put(start(s,0),start(s,0),4);put(start(s,1),start(s,1),4);put(dead,dead,4);if(m.some(r=>r.reduce((a,x)=>a+x,0n)!==4n))throw Error("not Markov");return m}
 let mats=[M(0),M(1),M(2)];let min=2*s,max=0,cnt=0;const walk=(j,last,c,prod)=>{if(j===s){counts.paritySchedules++;if(prod){min=Math.min(min,c);max=Math.max(max,c);cnt++}return}for(let x=0;x<3;x++)for(let y=0;y<3;y++)walk(j+1,y,c+(last>=0&&x!==last?1:0)+(x!==y?1:0),prod*(x-y))};walk(0,-1,0,1);
 if(min!==s)throw Error("switch threshold");
 // Matrix check for all 3^(2s) schedules when s<=3, and 1000 reproducible trials otherwise.
 let check=ts=>{let u=A(n,i=>i===start(s,0)?1n:0n);for(let j=ts.length-1;j>=0;j--)u=mat(mats[ts[j]],u);let prod=1n;for(let j=0;j<2*s;j+=2)prod*=BigInt(4*(ts[j]-ts[j+1]));if(u[0]-u[1]!==prod)throw Error("positive hierarchy product");counts.parityMatrixComparisons++};
 if(s<=3){for(let z=0;z<3**(2*s);z++){let u=z;check(A(2*s,()=>{let x=u%3;u=Math.floor(u/3);return x}))}}else for(let j=0;j<1000;j++)check(A(2*s,()=>rnd(3)));
 let witness=A(2*s,i=>2*((Math.floor((i+1)/2))%2));check(witness);hierarchy.push({pairs:s,states:n,minimumChanges:min,maximumChanges:max,nonzeroSchedules:cnt,witness});
}
console.log(JSON.stringify({counts,hierarchy,...(full?{fixtures:led}:{})},null,2));
