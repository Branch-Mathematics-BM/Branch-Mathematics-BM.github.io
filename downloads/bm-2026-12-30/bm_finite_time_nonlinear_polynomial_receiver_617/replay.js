// Run 617. Node.js; exact rational arithmetic; --full emits every fixture and result.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){d=-d;n=-n}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(b){b=q(b);return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 neg(){return new Q(-this.n,this.d)}
 sub(b){return this.add(q(b).neg())}
 mul(b){b=q(b);return new Q(this.n*b.n,this.d*b.d)}
 div(b){b=q(b);return new Q(this.n*b.d,this.d*b.n)}
 pow(n){return n<0?new Q(this.d**BigInt(-n),this.n**BigInt(-n)):new Q(this.n**BigInt(n),this.d**BigInt(n))}
 cmp(b){b=q(b);let z=this.n*b.d-b.n*this.d;return z<0n?-1:z>0n?1:0}
 toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}
}
const q=x=>x instanceof Q?x:new Q(x),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>sum(a.map((x,i)=>q(x).mul(b[i]))),eq=(a,b)=>q(a).cmp(b)===0;



let count={assertions:0,systems:0,classes:0,stages:0,reachable:0,matrixChecks:0,probeChecks:0,forwardChecks:0,backChecks:0,updateChecks:0,hankelChecks:0,rankSavings:0,rectangular:0,nonlinear:0,negativeDen:0,poles:0},records=[];
function ck(v,msg){count.assertions++;if(!v)throw Error(msg)}
const zero=x=>eq(x,0),add=(a,b)=>a.map((v,i)=>v+b[i]),le=(a,b)=>a.every((v,i)=>v<=b[i]),key=(j,b)=>j+":"+b.join(","),vecKey=v=>v.join(","),pow=(x,e)=>x.pow(e),same=(a,b)=>a.length===b.length&&a.every((x,i)=>eq(x,b[i])),matvec=(A,v)=>A.map(r=>dot(r,v)),pull=(r,A)=>A[0].map((_,j)=>dot(r,A.map(a=>a[j]))),comb=(w,rows)=>rows[0].map((_,j)=>dot(w,rows.map(r=>r[j])));
class Basis{
 constructor(){this.orig=[];this.ech=[];this.piv=[];this.trans=[]}
 reduce(v){v=v.slice();let z=Array(this.orig.length).fill(q(0));for(let i=0;i<this.ech.length;i++){let t=v[this.piv[i]];if(zero(t))continue;v=v.map((x,j)=>x.sub(t.mul(this.ech[i][j])));z=z.map((x,j)=>x.add(t.mul(this.trans[i][j])))}return {v,z}}
 add(v){let {v:r,z}=this.reduce(v),p=r.findIndex(x=>!zero(x));if(p<0)return false;let f=r[p];this.orig.push(v);this.ech.push(r.map(x=>x.div(f)));this.piv.push(p);this.trans=this.trans.map(a=>a.concat(q(0)));this.trans.push(z.map(x=>x.neg().div(f)).concat(q(1).div(f)));return true}
 has(v){return this.reduce(v).v.every(zero)}
 coords(v){let u=this.reduce(v);ck(u.v.every(zero),"basis membership");return u.z}
 get rank(){return this.orig.length}
}
function basis(rows){let b=new Basis;for(let r of rows)b.add(r);return b}
const exp=(n,D)=>{if(n===0)return [[]];let r=[];for(let k=0;k<=D;k++)for(let a of exp(n-1,D-k))r.push([k,...a]);return r.sort((a,b)=>a.reduce((s,x)=>s+x,0)-b.reduce((s,x)=>s+x,0)||vecKey(a).localeCompare(vecKey(b)))};
const ph=(x,E)=>E.map(e=>e.reduce((s,v,j)=>s.mul(x[j].pow(v)),q(1)));
const polyMul=(A,B)=>{let C=new Map;for(let [ka,a] of A)for(let [kb,b] of B){let k=vecKey(add(ka.split(",").map(Number),kb.split(",").map(Number)));C.set(k,(C.get(k)??q(0)).add(a.mul(b)))}return C};
function numer(t,u){return q(t[1]).add(q(t[2]).mul(u))}
function native(a,u,x){return a.maps.map(P=>sum(P.map(t=>numer(t,u).mul(ph(x,[t[0]])[0]))).div(u.pow(a.den)))}
function lift(a,u,Ep,En){let n=a.maps.length,z=vecKey(Array(n).fill(0)),polys=a.maps.map(P=>new Map(P.map(t=>[vecKey(t[0]),numer(t,u).div(u.pow(a.den))])));return En.map(v=>{let P=new Map([[z,q(1)]]);v.forEach((k,i)=>{for(let j=0;j<k;j++)P=polyMul(P,polys[i])});return Ep.map(e=>P.get(vecKey(e))??q(0))})}
const unique=xs=>[...new Map(xs.map(x=>[JSON.stringify(x),x])).values()];
function newSystem(rep){
 let n=rep%5===0?2:1,N=n===2?2:rep%3===0?3:2,d=rep%4===0?2:1;if(n===2)d=1;if(d===2)N=2;
 let B=rep%4===0?[0,0]:rep%4===1?[1,1]:rep%4===2?[2,1]:[2,2];
 let x0=Array.from({length:n},(_,j)=>q((rep+j)%3-1)),classes=[];
 for(let a=0;a<3;a++){
 let m=a===0?2:a===1?(rep%3===0?2:1):1,den=(rep+a)%3,e=1,c=a===0?[0,0]:a===1?[1,0]:[0,1];
 if(rep%6===0&&a===2)c=[0,0];
 let maps=[];for(let i=0;i<n;i++){
 let E=exp(n,m),terms=[];for(let [j,v] of E.entries()){
 let deg=v.reduce((s,x)=>s+x,0),aa=((rep*3+a*7+i*5+j*3)%5)-2,bb=((rep+a*3+i+j*2)%3)-1;
 if(deg===m&&v[i]===m){aa=1;bb=(rep+a)%2}
 if(deg>0&&n===2&&j%3===0)bb=0;
 if(aa||bb)terms.push([v,aa,bb]);
 }maps.push(terms)}
 // The domain is continuous real except excluded poles; finite grid for exact replay.
 let controls=Array.from({length:13},(_,j)=>q(j-6)).filter(u=>den===0||!zero(u));if(den)count.poles++;
 classes.push({m,den,e,c,maps,controls});
 }let terms=exp(n,d).map((v,j)=>[v,((rep+j*3)%5)-2]);if(terms.every(t=>!t[1]))terms[terms.length-1][1]=1;
 return {n,N,B,d,x0,classes,terms}
}
function run(rep,S){
 let {n,N,B,d,x0,classes,terms}=S,stages=new Map;
 for(let j=N;j>=0;j--)for(let i=0;i<=B[0];i++)for(let k=0;k<=B[1];k++){let b=[i,k],D=d;if(j<N)for(let a of classes)if(le(add(b,a.c),B))D=Math.max(D,a.m*stages.get(key(j+1,add(b,a.c))).D);stages.set(key(j,b),{j,b,D,E:exp(n,D),full:[],probe:[],links:[]})}
 const h=s=>s.E.map(e=>q(terms.find(t=>vecKey(t[0])===vecKey(e))?.[1]??0)),H=x=>sum(terms.map(t=>q(t[1]).mul(ph(x,[t[0]])[0])));
 for(let s of stages.values())if(s.j<N)for(let [aidx,a] of classes.entries())if(le(add(s.b,a.c),B)){
 let dst=stages.get(key(s.j+1,add(s.b,a.c))),powers=[...new Set(Array.from({length:dst.D+1},(_,k)=>Array.from({length:k*a.e+1},(_,i)=>i-k*a.den)).flat())].sort((a,b)=>a-b),
 feat=u=>powers.map(p=>u.pow(p)),pb=new Basis,probes=[],all=a.controls.map(u=>({u,M:lift(a,u,s.E,dst.E)}));
 for(let o of all)if(pb.add(feat(o.u)))probes.push(o);
 ck(pb.rank===powers.length,"Laurent feature grid spans continuum");ck(probes.length<=all.length,"probe count");if(probes.length<all.length)count.rankSavings++;
 for(let o of all){let w=pb.coords(feat(o.u));ck(eq(sum(w),1),"affine combination");for(let i=0;i<o.M.length;i++){ck(same(comb(w,probes.map(v=>v.M[i])),o.M[i]),"rectangular lift interpolation");count.probeChecks++}if(a.den&&o.u.cmp(0)<0)count.negativeDen++}
 if(s.E.length!==dst.E.length)count.rectangular++;if(a.m>1)count.nonlinear++;
 s.links.push({aidx,dst,all,probes,powers})
 }
 let start=stages.get(key(0,[0,0]));start.full=[x0];start.probe=[x0];
 for(let j=0;j<=N;j++)for(let s of stages.values())if(s.j===j){
 s.full=unique(s.full);s.probe=unique(s.probe);s.U=basis(s.full.map(x=>ph(x,s.E)));s.Up=basis(s.probe.map(x=>ph(x,s.E)));ck(s.U.rank===s.Up.rank&&s.U.orig.every(v=>s.Up.has(v)),"same reachable span");count.forwardChecks++;
 if(!s.full.length)continue;
 for(let link of s.links){let a=classes[link.aidx];for(let o of link.all){for(let x of s.full){let v=native(a,o.u,x);ck(same(matvec(o.M,ph(x,s.E)),ph(v,link.dst.E)),"native lift");count.matrixChecks++;link.dst.full.push(v)}}for(let o of link.probes)for(let x of s.probe)link.dst.probe.push(native(a,o.u,x))}
 }
 // Independently build forward reachable linear closures by matrix transport, not raw state evaluation.
 let forward=new Map([[key(0,[0,0]),basis([ph(x0,start.E)])]]);for(let j=0;j<=N;j++)for(let s of stages.values())if(s.j===j){let P=forward.get(key(j,s.b))??basis([]);ck(P.rank===s.U.rank&&s.U.orig.every(v=>P.has(v)),"matrix forward equality");count.forwardChecks++;for(let l of s.links){let k=key(l.dst.j,l.dst.b),R=forward.get(k)??basis([]);for(let o of l.probes)for(let v of P.orig)R.add(matvec(o.M,v));forward.set(k,R)}}
 function buildV(s,typ){let R=new Basis,rows=[];let addR=r=>{if(R.add(s.U.orig.map(v=>dot(r,v))))rows.push(r)};addR(s.E.map((_,i)=>q(i===0?1:0)));addR(h(s));for(let l of s.links)for(let o of l[typ])for(let r of l.dst[typ+"V"]??[])addR(pull(r,o.M));return {R,rows}}
 // Direct suffix evaluation on native prefix states. Build independent vector basis by recursive word enumeration on probe controls.
 function nativeHankel(s){let b=new Basis;let cur=s.full;function visit(t,xs){b.add(xs.map(H));if(t.j===N)return;for(let l of t.links)for(let o of l.probes)visit(l.dst,xs.map(x=>native(classes[l.aidx],o.u,x)))}b.add(cur.map(()=>q(1)));visit(s,cur);return b}
 let rowsOut=[];
 for(let j=N;j>=0;j--)for(let s of stages.values())if(s.j===j&&s.full.length){
 let all=buildV(s,"all"),pro=buildV(s,"probes");s.allV=all.rows;s.probesV=pro.rows;ck(all.R.rank===pro.R.rank&&all.R.orig.every(v=>pro.R.has(v)),"backward probe span");count.backChecks++;
 let direct=nativeHankel(s);ck(direct.rank===pro.R.rank,"direct native Hankel rank");for(let r of pro.rows)ck(direct.has(s.full.map(x=>dot(r,ph(x,s.E)))),"direct native Hankel membership");count.hankelChecks++;
 for(let l of s.links)for(let o of l.all)for(let r of l.dst.probesV??[]){let v=pull(r,o.M),c=pro.R.coords(s.U.orig.map(x=>dot(v,x)));for(let x of s.full){let raw=dot(r,ph(native(classes[l.aidx],o.u,x),l.dst.E));ck(eq(raw,dot(c,pro.rows.map(b=>dot(b,ph(x,s.E))))),"affine coordinate update");count.updateChecks++}}
 rowsOut.push({j,b:s.b,D:s.D,ambient:s.E.length,raw:s.full.length,probeRaw:s.probe.length,U:s.U.rank,r:pro.R.rank,k:pro.R.rank-1,direct:direct.rank,links:s.links.map(l=>({class:l.aidx,dst:[l.dst.j,l.dst.b],powers:l.powers,probes:l.probes.map(o=>o.u),full:l.all.length}))});
 count.reachable++;
 }
 count.stages+=stages.size;count.classes+=classes.length;count.systems++;records.push({rep,S,stages:rowsOut});
}
for(let rep=0;rep<24;rep++)run(rep,newSystem(rep));
// Sharp finite affine-vs-nonlinear example: free reset from control, then square twice, current output x.
let nodes=[-2,-1,0,1,2].map(q),M=[nodes.map(()=>q(1)),nodes,nodes.map(x=>x.pow(2)),nodes.map(x=>x.pow(4))];ck(basis(M).rank===4,"rank four finite suffix functions");
let example={nodes,rows:M,rank:4,affineMutable:3,ordinaryNonlinearMutable:1,
 deficient:{sample:[1,2],actual:3,output:"(u−1)(u−2)/u^4",sampleOutputs:["0","0"],actualOutput:"2/81"}};
ck(eq(q(3).sub(1).mul(q(3).sub(2)).div(q(3).pow(4)),new Q(2,81)),"deficient probe witness");
console.log(JSON.stringify({run:617,count,example,records:process.argv.includes("--full")?records:records.slice(0,2)}));

