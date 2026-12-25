"use strict";
let seed=371,rand=n=>Math.floor((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n);
function assert(c,m){if(!c)throw Error(m)}
function ring(K){
 let pairs=[],idx=Array.from({length:K+1},()=>Array(K+1).fill(-1));
 for(let d=0;d<=K;d++)for(let a=0;a<=d;a++){idx[a][d-a]=pairs.length;pairs.push([a,d-a])}
 let m=pairs.length,zero=()=>Array(m).fill(0n),one=()=>{let v=zero();v[0]=1n;return v};
 let links=pairs.map(([a,b])=>pairs.map(([c,d],j)=>a+b+c+d<=K?[j,idx[a+c][b+d]]:null).filter(Boolean));
 let pred=[0,1].map(g=>pairs.map(([a,b])=>g?(a?idx[a-1][b]:-1):(b?idx[a][b-1]:-1)));
 let counts={mul:0,add:0};
 function mul(a,b){let z=zero();for(let i=0;i<m;i++)if(a[i]!==0n)for(const [j,k] of links[i])if(b[j]!==0n){z[k]+=a[i]*b[j];counts.mul++}return z}
 function add(a,b){counts.add+=m;return a.map((x,i)=>x+b[i])}
 function factor(g,w){let z=one();z[idx[g][1-g]]=w;return z}
 function inv(g,w){let z=one(),p=1n;for(let d=1;d<=K;d++){p*= -w;z[idx[g*d][(1-g)*d]]=p}return z}
 function insert(a,g,w){for(let i=m-1;i>0;i--){let p=pred[g][i];if(w!==0n&&p>=0&&a[p]!==0n){a[i]+=w*a[p];counts.mul++}}}
 function remove(a,g,w){for(let i=1;i<m;i++){let p=pred[g][i];if(w!==0n&&p>=0&&a[p]!==0n){a[i]-=w*a[p];counts.mul++}}}
 function accumulate(C,P,g,w){for(let i=1;i<m;i++){let p=pred[g][i];if(w!==0n&&p>=0&&P[p]!==0n){C[i]+=w*P[p];counts.mul++}}}
 const equal=(a,b)=>a.every((x,i)=>x===b[i]);
 return {K,pairs,idx,m,zero,one,counts,mul,add,factor,inv,insert,remove,accumulate,equal}
}

function engine(R){
 const unit={M:R.one(),C:R.zero(),T:R.one()},cmp=(a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2];
 let root=null,rotations=0,merges=0;
 function join(a,b){merges++;return {M:R.mul(a.M,b.M),C:R.add(a.C,R.mul(a.M,b.C)),T:R.mul(a.T,b.T)}}
 function event(k,r){let F=R.factor(r.g,r.w);if(!k[1])return {M:F,C:R.zero(),T:F};let M=R.inv(r.g,r.w);return {M,C:M.map((x,i)=>(i===0?1n:0n)-x),T:R.one()}}
 const h=t=>t?t.h:0,agg=t=>t?t.agg:unit;
 function fix(t){t.h=1+Math.max(h(t.l),h(t.r));t.agg=join(join(agg(t.l),t.e),agg(t.r));return t}
 function left(t){const v=t.r;t.r=v.l;v.l=fix(t);rotations++;return fix(v)}
 function right(t){const v=t.l;t.l=v.r;v.r=fix(t);rotations++;return fix(v)}
 function balance(t){fix(t);if(h(t.l)-h(t.r)>1){if(h(t.l.r)>h(t.l.l))t.l=left(t.l);return right(t)}if(h(t.r)-h(t.l)>1){if(h(t.r.l)>h(t.r.r))t.r=right(t.r);return left(t)}return t}
 function put(t,k,e){if(!t)return {k,e,l:null,r:null,h:1,agg:e};let c=cmp(k,t.k);assert(c!==0,"duplicate");if(c<0)t.l=put(t.l,k,e);else t.r=put(t.r,k,e);return balance(t)}
 function del(t,k){assert(t,"missing delete");let c=cmp(k,t.k);if(c<0)t.l=del(t.l,k);else if(c>0)t.r=del(t.r,k);else{if(!t.l)return t.r;if(!t.r)return t.l;let v=t.r;while(v.l)v=v.l;t.k=v.k;t.e=v.e;t.r=del(t.r,v.k)}return balance(t)}
 function prefix(t,k){if(!t)return unit;if(cmp(t.k,k)>=0)return prefix(t.l,k);return join(join(agg(t.l),t.e),prefix(t.r,k))}
 function add(r){assert(r.l<=r.u,"bad interval");for(let k of [[r.l,0,r.id],[r.u,1,r.id]])root=put(root,k,event(k,r));}
 function bulk(rows){assert(!root,"bulk on nonempty");const es=rows.flatMap(r=>[[r.l,0,r.id],[r.u,1,r.id]].map(k=>({k,e:event(k,r)}))).sort((a,b)=>cmp(a.k,b.k));function rec(l,u){if(l>=u)return null;const m=(l+u)>>1;return fix({k:es[m].k,e:es[m].e,l:rec(l,m),r:rec(m+1,u)});}root=rec(0,es.length);}
 function drop(r){for(let k of [[r.l,0,r.id],[r.u,1,r.id]])root=del(root,k);}
 function window(a,b){assert(a<=b,"bad window");const A=prefix(root,[a,0,-1]),B=prefix(root,[b,1,-1]);return B.C.map((x,i)=>x-A.C[i]+B.M[i]-(i===0?1n:0n));}
 function audit(rows){const list=[];function walk(t,lo,hi){if(!t)return 0;assert((!lo||cmp(lo,t.k)<0)&&(!hi||cmp(t.k,hi)<0),"order");let a=walk(t.l,lo,t.k);list.push(t.k.join(":"));let b=walk(t.r,t.k,hi);assert(Math.abs(a-b)<=1&&t.h===1+Math.max(a,b),"AVL");return t.h}walk(root,null,null);let expected=rows.flatMap(r=>[[r.l,0,r.id],[r.u,1,r.id]]).sort(cmp).map(k=>k.join(":"));assert(list.join("|")===expected.join("|"),"labels");return list.length;}
 return {add,bulk,drop,window,audit,root:()=>agg(root),stats:()=>({rotations,merges,height:h(root)})}
}

const fs=require("fs"),path=require("path"),crypto=require("crypto"),root=process.argv[2],full=process.argv.includes("--full");
const pins={"FL_Everglades_City_5_NE":"59e053142b329fca7cef3b0cedde298f5c7bd3369c3d414e917667cf2930dca2","GA_Brunswick_23_S":"08e2e78967a71adb13da87c893ed58124abf0a22384fbcbb1ae5cddd09b3e0bd","SC_McClellanville_7_NE":"17ce651192f13ea226c0500a3b304d824bc5c1d1d449892efa0dfa1dc6e09279"};
const eps=[1,3,5],ks=[3,5],xs=[[1,2],[1,1],[2,1]],widths=[0,2,5],N=366*8,base=Date.UTC(2024,0,1),step=3*3600000,fmtdate=j=>new Date(base+j*step).toISOString();
const sha=b=>crypto.createHash("sha256").update(b).digest("hex");
function parse(st){let file=path.join(root,st+".txt");if(!fs.existsSync(file))file=path.join(root,"CRNH0203-2024-"+st+".txt");const raw=fs.readFileSync(file);assert(sha(raw)===pins[st],"source hash");let vals=Array(N).fill(null),seen=new Set(),rows=0,negative=0;
for(const line of raw.toString("ascii").split(/\r?\n/)){if(!line.trim())continue;const r=line.trim().split(/\s+/),d=r[1],h=Number(r[2]);if(!d.startsWith("2024")||h%300)continue;assert(/^\d{8}$/.test(d)&&h>=0&&h<2400,"time");const j=(Date.UTC(+d.slice(0,4),+d.slice(4,6)-1,+d.slice(6,8),h/100)-base)/step;assert(Number.isInteger(j)&&j>=0&&j<N&&!seen.has(j),"timestamp");seen.add(j);rows++;const m=r[29].match(/^(-?)(\d+)(?:\.(\d+))?$/);assert(m,"decimal");const frac=m[3]||"";assert(frac.length<=3||/^[0]*$/.test(frac.slice(3)),"thousandths");const v=(m[1]?-1:1)*(1000*Number(m[2])+Number((frac+"000").slice(0,3)));assert(Number.isSafeInteger(v)&&v<=1000,"VWC");if(v<0)negative++;else vals[j]=v;}
return {vals,rows,negative,absent:N-rows};}
const C={windowContracts:0,maskChecks:0,coefficientChecks:0,probabilityContracts:0,treeInsertions:0,treeDeletions:0,completeWindows:0,excludedWindows:0};
let summaries={},fullLedger={},examples={};
const blank=()=>Array.from({length:eps.length*ks.length*xs.length*widths.length},()=>[0,0,0,0]);
const overall=blank();
function bfreq(R,rows,anchor){let arr=Array.from({length:5},()=>R.zero());arr[0][0]=1n;for(let m=1;m<256;m++){let a=0,b=0,L=-Infinity,U=Infinity;for(let j=0;j<8;j++)if(m>>j&1){let r=rows[j];if(r.g)a++;else b++;L=Math.max(L,r.l);U=Math.min(U,r.u);}if(a+b>R.K)continue;const k=R.idx[a][b];arr[0][k]++;C.maskChecks++;if(L<=U){arr[1][k]++;for(let w=0;w<widths.length;w++)if(Math.max(L,anchor-widths[w])<=Math.min(U,anchor+widths[w]))arr[w+2][k]++;}}return arr}
const evalScaled=(R,p,k,[a,b])=>{let v=0n;for(let j=0;j<=k;j++)v+=p[R.idx[j][k-j]]*BigInt(a)**BigInt(j)*BigInt(b)**BigInt(k-j);return v}
for(const st of Object.keys(pins)){const {vals,rows,negative,absent}=parse(st),R=ring(5),engines=eps.map(()=>engine(R)),good=[],excluded=[],totals=blank(),stats={rows,negative,absent,complete:0,excluded:0,totals},r=(j,e)=>({id:j,l:vals[j]-e,u:vals[j]+e,g:j%8<4?1:0,w:1n});
for(let j=0;j<N;j++){for(let i=0;i<eps.length;i++){let e=eps[i],E=engines[i];if(j>=8&&vals[j-8]!==null){E.drop(r(j-8,e));C.treeDeletions++}if(vals[j]!==null){E.add(r(j,e));C.treeInsertions++}}
if(j<8)continue;const seq=vals.slice(j-8,j+1);if(seq.includes(null)){stats.excluded++;C.excludedWindows++;excluded.push(j);continue;}
stats.complete++;C.completeWindows++;const anchor=seq[0],contracts=[];
for(let i=0;i<eps.length;i++){const e=eps[i],E=engines[i],A=E.root(),probs=[A.T,A.C,...widths.map(w=>E.window(anchor-w,anchor+w))],orig=bfreq(R,Array.from({length:8},(_,t)=>r(j-7+t,e)),anchor);
for(let k=0;k<5;k++){assert(R.equal(probs[k],orig[k]),"coefficient mismatch");C.coefficientChecks+=R.m;}
assert(R.equal(A.M,R.one()),"root identity");C.coefficientChecks+=R.m;C.windowContracts++;
let n=0;for(const k of ks)for(const x of xs){const D=evalScaled(R,A.T,k,x),nGlobal=evalScaled(R,A.C,k,x),ns=probs.slice(2).map(v=>evalScaled(R,v,k,x));assert(D>0n&&nGlobal<=D&&ns[0]<=ns[1]&&ns[1]<=ns[2]&&ns[2]<=nGlobal,"monotonic");
for(let wi=0;wi<widths.length;wi++){const index=((i*ks.length*xs.length)+n)*3+wi,local=ns[wi],g=2n*nGlobal>=D,l=2n*local>=D,vec=[g,l,g&&!l,nGlobal>0n&&local===0n].map(Number);
for(let q=0;q<4;q++){totals[index][q]+=vec[q];overall[index][q]+=vec[q];}C.probabilityContracts++;if(vec[2]&&!examples[st])examples[st]={timestamp:fmtdate(j),anchor,readings:seq.slice(1),e,k,x,width:widths[wi],global:nGlobal+"/"+D,local:local+"/"+D};}
n++;}
contracts.push(probs.map(a=>a.map(Number)));}
if(full)good.push([j,contracts]);}
summaries[st]=stats;if(full)fullLedger[st]={selectedReadings:vals,excludedEndSlots:excluded,completeEndSlots:good,trees:engines.map(E=>E.stats())};}
let out={sourceHashes:pins,parameters:{eps,ks,xs,widths,metrics:["global>=1/2","local>=1/2","global>=1/2/local<1/2","global>0/local=0"],order:"e,k,x,width"},...C,overall,summaries,examples};
if(full)out.ledger={startUTC:new Date(base).toISOString(),stepHours:3,coefficientOrder:"total degree d ascending, X power 0..d",polynomialOrder:["T","anywhere","anchor point","anchor +/-2","anchor +/-5"],stations:fullLedger};
console.log(JSON.stringify(out));

