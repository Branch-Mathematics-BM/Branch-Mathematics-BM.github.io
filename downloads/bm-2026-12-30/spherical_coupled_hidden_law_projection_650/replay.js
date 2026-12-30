"use strict";
const full=process.argv.includes("--full");
let checks=0,systems=0,feasible=0,clips=0,intervals=0,nativeSystems=0,strict=0,seed=6502026;
const records=[];
function ck(t,msg){checks++;if(!t)throw Error(msg)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error("unsafe rational");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function safe(x){if(!Number.isSafeInteger(x))throw Error("unsafe integer");return x}const times=(a,b)=>safe(a*b);
const add=(a,b)=>rat(safe(times(a[0],b[1])+times(b[0],a[1])),times(a[1],b[1])),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(times(a[0],b[0]),times(a[1],b[1])),div=(a,b)=>rat(times(a[0],b[1]),times(a[1],b[0])),cmp=(a,b)=>Math.sign(safe(times(a[0],b[1])-times(b[0],a[1]))),Z=[0,1],O=[1,1];
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function combos(n,k,fn,a=[],i=0){if(a.length===k){fn(a);return}for(let j=i;j<=n-(k-a.length);j++)combos(n,k,fn,[...a,j],j+1)}
function det(a){let n=a.length;if(n===1)return a[0][0];if(n===2)return a[0][0]*a[1][1]-a[0][1]*a[1][0];let s=0;for(let i=0;i<n;i++)s+=(i%2?-1:1)*a[0][i]*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i)));if(!Number.isSafeInteger(s))throw Error("unsafe determinant");return s}
function normalize(rows){let m=new Map();for(let r of rows){let g=r.reduce((a,b)=>a?gcd(a,b):Math.abs(b),0)||1;let q=r.map(x=>x/g);m.set(q.join(","),q)}return [...m.values()]}
function vertex(rows, ix, n){let a=ix.map(i=>rows[i].slice(0,n)),b=ix.map(i=>rows[i][n]);let d=det(a);if(!d)return null;let p=Array.from({length:n},(_,j)=>det(a.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));if(d<0){d=-d;p=p.map(x=>-x)}for(let r of rows){let v=p.reduce((s,x,i)=>s+x*r[i],0),u=d*r[n];if(!Number.isSafeInteger(v)||!Number.isSafeInteger(u))throw Error("unsafe comparison");if(v>u)return null}return {p,d}}
function lp(rows,n,stop=false){rows=normalize(rows);let best=null;combos(rows.length,n,ix=>{if(stop&&best)return;systems++;if(stop)nativeSystems++;let v=vertex(rows,ix,n);if(!v)return;feasible++;if(!best||v.p[n-1]*best.d<best.p[n-1]*v.d)best=v});return best}
function carrier(t){return [[-1,0,0,0,0],[1,0,0,0,1],[0,-1,0,0,0],[0,1,0,0,1],[0,0,-1,0,0],[0,0,1,0,1],...(t?[[1,1,1,0,1]]:[])]}
function rowsFor(t,g){return [...carrier(t),...g.map(([a,b,c,d])=>[a,b,c,-1,-d])]}
function project(rows){let pos=rows.filter(r=>r[2]>0),neg=rows.filter(r=>r[2]<0),zero=rows.filter(r=>!r[2]);let out=zero.map(r=>[r[0],r[1],r[3],r[4]]);for(let p of pos)for(let n of neg)out.push([0,1,3,4].map(k=>-n[2]*p[k]+p[2]*n[k]));return normalize(out)}
function fix(rows,l,n){return rows.map(r=>[...r.slice(0,n).map(x=>x*l[1]),r[n+1]*l[1]-r[n]*l[0]])}
function interval(rows,x,y,l){intervals++;let lo=Z,hi=O;for(let [a,b,c,d,e] of rows){let rhs=sub(sub(sub(rat(e),mul(rat(a),x)),mul(rat(b),y)),mul(rat(d),l));if(!c){if(cmp(rhs,Z)<0)return null}else{let q=div(rhs,rat(c));if(c>0&&cmp(q,hi)<0)hi=q;if(c<0&&cmp(q,lo)>0)lo=q}}return cmp(lo,hi)<=0?[lo,hi]:null}
function clip(poly,row){clips++;if(!poly.length)return poly;let [a,b,e]=row;function f(p){return sub(add(mul(rat(a),p[0]),mul(rat(b),p[1])),rat(e))}let out=[];for(let i=0;i<poly.length;i++){let p=poly[i],q=poly[(i+1)%poly.length],fp=f(p),fq=f(q),ip=cmp(fp,Z)<=0,iq=cmp(fq,Z)<=0;if(ip)out.push(p);if(ip!==iq){let u=div(fp,sub(fp,fq));out.push(p.map((v,j)=>add(v,mul(u,sub(q[j],v)))))}}return out.filter((p,i)=>!i||p.some((v,j)=>cmp(v,out[i-1][j])))}
function targetAt(pr,l){let p=[[Z,Z],[O,Z],[O,O],[Z,O]];for(let r of fix(pr,l,2))p=clip(p,r);return p}
function count(k){let n=0;while(k){n+=k&1;k>>=1}return n}
function fixture(name,t,gs){let m=gs.length,U=Math.max(0,...gs.flat().map(([a,b,c,d])=>Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+d));
 let natives=gs.map(g=>rowsFor(t,g)),projs=natives.map(project),all=(1<<m)-1,results=[];
 for(let mask=1;mask<=all;mask++){
  let ix=gs.map((_,i)=>i).filter(i=>mask>>i&1),nr=normalize(ix.flatMap(i=>natives[i])),pr=normalize(ix.flatMap(i=>projs[i]));
  let N=lp([...nr,[0,0,0,-1,0],[0,0,0,1,U]],4),P=lp([...pr,[0,0,-1,0],[0,0,1,U]],3);
  ck(N&&P,"bounded feasible LP");let lN=rat(N.p[3],N.d),lP=rat(P.p[2],P.d);ck(cmp(lP,lN)<=0,"projection order");if(cmp(lP,lN)<0)strict++;
  let xy=P.p.slice(0,2).map(x=>rat(x,P.d)),w=ix.map(i=>interval(natives[i],...xy,lP));ck(w.every(Boolean),"projected witness");
  let xyz=N.p.slice(0,3).map(x=>rat(x,N.d)),common=interval(nr,xyz[0],xyz[1],lN);ck(common&&cmp(xyz[2],common[0])>=0&&cmp(xyz[2],common[1])<=0,"native witness");
  for(let l of [Z,lP,lN,div(lP,[2,1]),div(lN,[2,1]),rat(U)]){
   let p=targetAt(pr,l);ck(Boolean(p.length)===(cmp(l,lP)>=0),"fixed threshold target clip");if(p.length)ck(ix.every(i=>interval(natives[i],...p[0],l)),"clipped witness interval");
   let v=lp(fix(nr,l,3),3,true);ck(Boolean(v)===(cmp(l,lN)>=0),"fixed threshold native");
  }
  results.push({mask,lP,lN,xy,w,xyz});
 }
 for(let r of results){let inside=results.filter(s=>(s.mask&r.mask)===s.mask),max=(a,k)=>a.reduce((v,s)=>cmp(v,s[k])<0?s[k]:v,Z);
 ck(cmp(max(inside.filter(s=>count(s.mask)<=3),"lP"),r.lP)===0,"target Helly");ck(cmp(max(inside.filter(s=>count(s.mask)<=4),"lN"),r.lN)===0,"native Helly")}
 records.push({name,t,gs,m,U,whole:results.at(-1),...(full?{results}:{})});
}
fixture("sharp tetrahedron",true,[[[1,0,0,0]],[[0,1,0,0]],[[0,0,1,0]],[[-1,-1,-1,1]]]);
ck(cmp(records[0].whole.lN,[1,4])===0&&cmp(records[0].whole.lP,Z)===0,"tetra sharp");
fixture("target triple",false,[[[1,0,0,0]],[[0,1,0,0]],[[-1,-1,0,1]]]);
ck(cmp(records[1].whole.lP,[1,3])===0,"target sharp");
fixture("coupling defeats independent z",true,[[[-1,0,0,1]],[[0,0,-1,1]]]);
ck(cmp(records[2].whole.lP,[1,2])===0,"coupled carrier");
fixture("hidden law split",false,[[[0,0,1,0]],[[0,0,-1,1]]]);
ck(cmp(records[3].whole.lP,Z)===0&&cmp(records[3].whole.lN,[1,2])===0,"hidden split");
fixture("zero upper",true,[[[0,0,0,0]],[[-1,-1,-1,-1]]]);
for(let j=0;j<21;j++){let m=3+rnd(2);fixture("rational "+j,j%2===0,Array.from({length:m},()=>Array.from({length:1+rnd(2)},()=>Array.from({length:4},()=>rnd(5)-2))))}
console.log(JSON.stringify({summary:{run:650,checks,fixtures:records.length,regimes:records.reduce((s,r)=>s+r.m,0),subsets:records.reduce((s,r)=>s+(1<<r.m)-1,0),systems,feasible,clips,intervals,nativeSystems,strict},records:full?records:records.slice(0,5)}));
