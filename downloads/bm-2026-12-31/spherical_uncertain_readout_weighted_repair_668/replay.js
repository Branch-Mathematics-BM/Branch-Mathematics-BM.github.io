"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6682026;
const records=[];
function ck(t,msg){checks++;if(!t)throw Error(msg)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error("unsafe rational");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function safe(x){if(!Number.isSafeInteger(x))throw Error("unsafe integer");return x}const times=(a,b)=>safe(a*b);
const add=(a,b)=>rat(safe(times(a[0],b[1])+times(b[0],a[1])),times(a[1],b[1])),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(times(a[0],b[0]),times(a[1],b[1])),div=(a,b)=>rat(times(a[0],b[1]),times(a[1],b[0])),cmp=(a,b)=>Math.sign(safe(times(a[0],b[1])-times(b[0],a[1]))),Z=[0,1],O=[1,1];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function combos(n,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++)combos(n,k,fn,[...a,j],j+1)}
function det(a){a=a.map(r=>r.slice());let n=a.length,sign=1,prev=1;for(let k=0;k<n-1;k++){if(!a[k][k]){let j=k+1;while(j<n&&!a[j][k])j++;if(j===n)return 0;[a[k],a[j]]=[a[j],a[k]];sign=-sign}let d=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=safe(times(a[i][j],d)-times(a[i][k],a[k][j]));a[i][j]=safe(v/prev)}for(let i=k+1;i<n;i++)a[i][k]=0;prev=d}return sign*a[n-1][n-1]}
function normalize(rows){let m=new Map();for(let r of rows){let g=r.reduce((a,b)=>a?gcd(a,b):Math.abs(b),0)||1;let q=r.map(x=>x/g);m.set(q.join(","),q)}return [...m.values()]}
function vertex(rows, ix, n){let a=ix.map(i=>rows[i].slice(0,n)),b=ix.map(i=>rows[i][n]);let d=det(a);if(!d)return null;let p=Array.from({length:n},(_,j)=>det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}for(let r of rows){let v=p.reduce((s,x,i)=>s+x*r[i],0),u=d*r[n];if(!Number.isSafeInteger(v)||!Number.isSafeInteger(u))throw Error("unsafe comparison");if(v>u)return null}return {p,d}}
function lp(rows,n,stop=false){rows=normalize(rows);let best=null;combos(rows.length,n,ix=>{if(stop&&best)return;systems++;if(stop)nativeSystems++;let v=vertex(rows,ix,n);if(!v)return;feasible++;if(!best||v.p[n-1]*best.d<best.p[n-1]*v.d)best=v});return best}



let regimes=0,subsets=0,projected=0,scales=0,arrangements=0,points=0,memberships=0,conflicts=0,budgets=0,strictQ=0,strictN=0,impossible=0;
const eq=(a,b)=>a===null||b===null?a===b:cmp(a,b)===0,le=(a,b)=>b===null||a!==null&&cmp(a,b)<=0;
const plus=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,s)=>a.map(x=>x*s);
const signs=n=>Array.from({length:2**n},(_,m)=>Array.from({length:n},(_,j)=>m>>j&1?1:-1));
const width=(b,s)=>b.reduce((a,v,i)=>plus(a,scale(v,s[i])),[0,0,0]);
const row=(f,t=0,l=0,bound=0)=>[f[0],f[1],t,l,bound-f[2]];
const val=(v,j)=>rat(v.p[j],v.d),at=(v,f)=>rat(v.p[0]*f[0]+v.p[1]*f[1]+v.d*f[2],v.d);
const abs=v=>v[0]<0?neg(v):v;
function elim(rows,j){let p=rows.filter(r=>r[j]>0),n=rows.filter(r=>r[j]<0),drop=r=>r.filter((_,k)=>k!==j);return normalize([...rows.filter(r=>!r[j]).map(drop),...p.flatMap(a=>n.map(b=>drop(a.map((v,k)=>safe(-b[j]*v+a[j]*b[k])))))])}
function fix(rows,l){return normalize(rows.map(([x,y,t,g,b])=>[x*l[1],y*l[1],t*l[1],b*l[1]-g*l[0]]))}
function cross(list,fn,i=0,a=[]){if(i===list.length){fn(a);return}for(let r of list[i])cross(list,fn,i+1,[...a,r])}
function best(list,bounds,n){let v=null;cross(list,a=>{let u=lp([...bounds,...a.flat()],n);if(u&&(!v||cmp(val(u,n-1),val(v,n-1))<0))v=u});return v}
function interval(rows,l,B){let lo=rat(-B),hi=rat(B);for(let [t,g,b] of rows){let rhs=sub(rat(b),mul(rat(g),l));if(!t){if(cmp(rhs,Z)<0)return null;continue}let q=div(rhs,rat(t));if(t>0&&cmp(q,hi)<0)hi=q;if(t<0&&cmp(q,lo)>0)lo=q}return cmp(lo,hi)<=0?[lo,hi]:null}
function merge(Is){let out=[];for(let I of Is.filter(Boolean).sort((a,b)=>cmp(a[0],b[0]))){let J=out.at(-1);if(!J||cmp(I[0],J[1])>0)out.push(I.slice());else if(cmp(I[1],J[1])>0)J[1]=I[1]}ck(out.length<=1,"projection interval");return out[0]||null}
const bits=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
function admit(v,r,l,robust){let t=val(v,2),center=at(v,r.r),w=r.b.reduce((z,f)=>add(z,abs(at(v,f))),Z),d=abs(sub(t,center)),ok=r.g.every(f=>cmp(at(v,f),l)<=0)&&(robust?cmp(add(d,w),rat(r.tau))<=0:cmp(d,add(w,rat(r.tau)))<=0);let vals=signs(r.b.length).map(s=>at(v,plus(r.r,width(r.b,s)))),lo=vals.reduce((a,b)=>cmp(a,b)<0?a:b),hi=vals.reduce((a,b)=>cmp(a,b)>0?a:b);ck(eq(lo,sub(center,w))&&eq(hi,add(center,w)),"corners");return ok}
function graphs(r,robust){let base=r.g.map(f=>row(f,0,-1)),ss=signs(r.b.length);
if(robust)return [normalize([...base,...ss.flatMap(s=>{let w=width(r.b,s);return [row(plus(scale(r.r,-1),w),1,0,r.tau),row(plus(r.r,w),-1,0,r.tau)]})])];
return ss.map(s=>{let w=width(r.b,s);return normalize([...base,...r.b.map((f,i)=>row(scale(f,-s[i]))),row(plus(scale(r.r,-1),scale(w,-1)),1,0,r.tau),row(plus(r.r,scale(w,-1)),-1,0,r.tau)])})}
function fixture(name,triangle,regs){let n=regs.length,N=1<<n,W=regs.reduce((s,r)=>s+r.w,0),weight=m=>bits(m,n).reduce((s,i)=>s+regs[i].w,0);regimes+=n;
let K=[[-1,0,0,0,0],[1,0,0,0,1],[0,-1,0,0,0],[0,1,0,0,1],...(triangle?[[1,1,0,0,1]]:[])],U=Math.max(0,...regs.flatMap(r=>r.g.map(f=>Math.max(0,f[0])+Math.max(0,f[1])+f[2]))),B=Math.max(1,...regs.map(r=>r.r.reduce((s,x)=>s+Math.abs(x),0)+r.b.flat().reduce((s,x)=>s+Math.abs(x),0)+r.tau));
let bd=[...K,[0,0,-1,0,B],[0,0,1,0,B],[0,0,0,-1,0],[0,0,0,1,U]],bdT=[[-1,0,B],[1,0,B],[0,-1,0],[0,1,U]],modes=[];
for(let robust of [false,true]){let G=regs.map(r=>graphs(r,robust)),P=G.map(gs=>gs.map(g=>elim(elim([...K,...g],0),0))),Q=G.map(gs=>gs.map(g=>elim(elim([...K,...g],1),0)));projected+=P.flat(2).length+Q.flat(2).length;
let T=[Z],L=[Z],witness=[null];for(let mask=1;mask<N;mask++){subsets++;let ix=bits(mask,n),a=best(ix.map(i=>P[i]),bdT,2),b=best(ix.map(i=>Q[i]),bdT,2),c=best(ix.map(i=>G[i]),bd,4);let t=a?val(a,1):null,l=c?val(c,3):null;ck(eq(t,b?val(b,1):null)&&le(t,l),"projection and inclusion");if(c)for(let i of ix)ck(admit(c,regs[i],l,robust),"native threshold witness");T.push(t);L.push(l);witness.push({a,c});}
modes.push({robust,G,P,T,L,witness})}
let [E,R]=modes;for(let m=0;m<N;m++){ck(le(E.T[m],R.T[m])&&le(E.L[m],R.L[m]),"quantifier thresholds");}
let critical=[Z,rat(U),...modes.flatMap(m=>[...m.T,...m.L])].filter(Boolean).sort(cmp).filter((x,i,a)=>i===0||cmp(x,a[i-1])!==0),tests=[...critical,...critical.slice(1).map((x,i)=>div(add(x,critical[i]),[2,1]))].sort(cmp),raw=[];
for(let l of tests){scales++;let pair=[];
for(let mode of modes){let {robust,G,P,T,L}=mode,Is=P.map(gs=>merge(gs.map(g=>interval(g,l,B)))),ends=[Z,...Is.filter(Boolean).flat()],depth=0,dt=Z;
for(let t of ends){let w=regs.reduce((s,r,i)=>s+(Is[i]&&cmp(t,Is[i][0])>=0&&cmp(t,Is[i][1])<=0?r.w:0),0);if(w>depth){depth=w;dt=t}}
let box=fix(bd,l),rows=normalize([...box,...G.flat(2).flatMap(g=>fix([g],l))]),native=0,nv=null,seen=new Set(),masks=new Set([0]);
combos(rows.length,3,ix=>{arrangements++;let v=vertex(box.concat(ix.map(j=>rows[j]).map(r=>r.map(x=>-x)),ix.map(j=>rows[j])),Array.from({length:3},(_,i)=>box.length+3+i),3);if(!v)return;
let k=v.p.map(x=>rat(x,v.d).join("/")).join(",");if(seen.has(k))return;seen.add(k);points++;let mask=0;for(let i=0;i<n;i++){memberships++;if(admit(v,regs[i],l,robust))mask|=1<<i}masks.add(mask);let w=weight(mask);if(w>native){native=w;nv=v}});
let feasibleAt=a=>a.map(x=>x!==null&&cmp(x,l)<=0),ft=feasibleAt(T),fl=feasibleAt(L),bt=0,bn=0;
for(let m=0;m<N;m++){let I=bits(m,n).map(i=>Is[i]),overlap=I.every(Boolean)&&(!I.length||I.every(a=>I.every(b=>cmp(a[0],b[1])<=0)));ck(overlap===ft[m],"separate subset endpoint");ck([...masks].some(k=>(m&k)===m)===fl[m],"native arrangement subset");if(ft[m])bt=Math.max(bt,weight(m));if(fl[m])bn=Math.max(bn,weight(m))}
ck(bt===depth&&bn===native&&depth>=native,"weighted depth exact");
let deletion=[W-depth,W-native],cuts=[ft,fl].map((F,j)=>{let C=[];for(let m=1;m<N;m++)if(!F[m]&&bits(m,n).every(i=>F[m&~(1<<i)])){C.push(m);conflicts++;if(j===0||robust)ck(bits(m,n).length<=(j===0?2:4),"Helly bound")}let best=W;for(let m=0;m<N;m++)if(C.every(c=>c&m))best=Math.min(best,weight(m));ck(best===deletion[j],"hitting conflicts");return C});
if(deletion[0]<deletion[1])strictN++;pair.push({deletion,Is,dt,nv,cuts,masks:[...masks],candidatePoints:seen.size})}
for(let j=0;j<2;j++){ck(pair[0].deletion[j]<=pair[1].deletion[j],"possible deletion <= robust");if(pair[0].deletion[j]<pair[1].deletion[j])strictQ++}raw.push({l,pair})}
let budget=[];for(let b=0;b<=W;b++){let v=modes.map((m,k)=>[m.T,m.L].map((a,j)=>{let x=null;for(let i=0;i<N;i++)if(W-weight(i)<=b&&a[i]!==null&&(x===null||cmp(a[i],x)<0))x=a[i];let y=raw.find(z=>z.pair[k].deletion[j]<=b)?.l||null;ck(eq(x,y),"budget critical threshold");budgets++;if(x===null)impossible++;return x}));budget.push({b,v})}
records.push({name,triangle,regs,U,B,modes,critical,raw,budget});return records.at(-1)}
const Rg=(w,r,b=[],tau=0,g=[])=>({w,r,b,tau,g});
let a=fixture("incompatible robust widths",false,[Rg(5,[0,0,0],[[1,0,0]]),Rg(2,[0,0,0],[[-1,0,1]])]);ck(JSON.stringify(a.raw[0].pair.map(x=>x.deletion))==="[[0,0],[0,2]]","weighted robust obstruction");
let b=fixture("sign-changing possible readout",false,[Rg(4,[0,0,0],[[2,0,-1]]),Rg(3,[0,0,1])]);ck(admit({p:[0,0,1],d:1},b.regs[0],Z,false)&&admit({p:[1,0,1],d:1},b.regs[0],Z,false)&&!admit({p:[1,0,2],d:2},b.regs[0],Z,false),"nonconvex");
let c=fixture("opposite gauge finite",false,[Rg(3,[0,0,0],[[0,0,1]],1,[[1,0,0]]),Rg(4,[0,0,0],[[0,0,1]],1,[[-1,0,1]])]);ck(eq(c.modes[1].L[3],[1,2]),"finite threshold");
fixture("two amplitudes triangle",true,[Rg(2,[1,0,0],[[1,0,0],[0,1,-1]],1,[[0,1,0]]),Rg(5,[0,0,0],[[0,0,1]],1),Rg(3,[0,1,0],[],0)]);
fixture("four weighted regimes",false,[Rg(1,[0,0,0],[[1,0,0]],0),Rg(4,[0,0,0],[[-1,0,1]],0),Rg(7,[1,0,0],[],0),Rg(2,[0,0,1],[],0)]);
for(let i=0;i<7;i++){let aff=()=>[rnd(3)-1,rnd(3)-1,rnd(3)-1];fixture("integer-"+i,Boolean(i%2),Array.from({length:i<4?2:3},()=>Rg(1+rnd(7),aff(),[aff()],rnd(3),[aff()])))}
let summary={run:668,checks,fixtures:records.length,regimes,subsets,systems,feasible,projected,scales,arrangements,points,memberships,conflicts,budgets,strictQ,strictN,impossible,controls:records.slice(0,5).map(r=>({name:r.name,s:r.raw.map(z=>({l:z.l,d:z.pair.map(p=>p.deletion)})),budget0:r.budget[0]}))};
console.log(JSON.stringify(full?{summary,records}:summary));
