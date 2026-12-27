"use strict";
const full=process.argv.includes("--full"), records=[];
let seed=459, R=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
function norm(v,d){if(d<0){v=v.map(x=>-x);d=-d}let g=v.reduce((g,x)=>gcd(g,x),d);return [v.map(x=>x/g),d/g]}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function det(a){if(a.length===1)return a[0][0];let s=0;for(let i=0;i<a.length;i++)s+=(i%2?-1:1)*a[0][i]*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i)));return s}
function vertices(rows,k){let out=new Map(),a=[];function go(j){if(a.length===k){let mat=a.map(i=>rows[i].slice(0,k)),rhs=a.map(i=>rows[i][k]),d=det(mat);if(!d)return;let v=Array.from({length:k},(_,c)=>det(mat.map((r,i)=>r.map((x,j)=>j===c?rhs[i]:x))));let p=norm(v,d);if(rows.every(r=>dot(r.slice(0,k),p[0])<=r[k]*p[1]))out.set(JSON.stringify(p),p);return}for(let i=j;i<=rows.length-k+a.length;i++){a.push(i);go(i+1);a.pop()}}go(0);return [...out.values()].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))}
const base=[[-1,0,-1],[1,0,3],[0,-1,0],[0,1,3]];
// row = [mLow,mHigh,hLow,hHigh,wLow,wHigh], all nonnegative.
function local(rows,sl,su){let q=[[-su,0,1,0],[sl,0,-1,0]];for(let [ml,mu,hl,hu,wl,wu] of rows){q.push([0,hl,ml,wu],[0,-hu,-mu,-wl])}return q}
function project(q){let pos=q.filter(r=>r[2]>0),neg=q.filter(r=>r[2]<0),z=q.filter(r=>r[2]===0).map(r=>[r[0],r[1],r[3]]);for(let p of pos)for(let n of neg)z.push([p[0]*(-n[2])+n[0]*p[2],p[1]*(-n[2])+n[1]*p[2],p[3]*(-n[2])+n[3]*p[2]]);return z}
function system(rows,k,sc){let l=local(rows.slice(0,k),...sc[0]),r=local(rows.slice(k),...sc[1]);let p=[...base,...project(l),...project(r)],raw=[...base.map(([a,b,c])=>[a,b,0,0,c]),...l.map(([a,b,c,d])=>[a,b,c,0,d]),...r.map(([a,b,c,d])=>[a,b,0,c,d])];return [p,raw,l,r]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function frac(n,d){let g=gcd(n,d);if(d<0)g=-g;return [n/g,d/g]}
function bounds(v,c){if(!v.length)return null;let s=v.map(([x,d])=>frac(dot(c,x),d)).sort(cmp);return [s[0],s[s.length-1]]}
function lift(q,p){let [x,d]=p,lo=null,hi=null;for(let [a,b,c,e] of q){let n=e*d-a*x[0]-b*x[1];if(c===0){if(n<0)return null;continue}let f=frac(n,c*d);if(c>0){if(hi===null||cmp(f,hi)<0)hi=f}else if(lo===null||cmp(f,lo)>0)lo=f}return lo!==null&&hi!==null&&cmp(lo,hi)<=0?[lo,hi]:null}
function merge(a){let s=a.filter(Boolean).sort((x,y)=>cmp(x[0],y[0])),out=[];for(let i of s){let l=out.at(-1);if(!l||cmp(l[1],i[0])<0)out.push(i.slice());else if(cmp(l[1],i[1])<0)l[1]=i[1]}return out}
let stat={systems:0,cuts:0,feasibleCuts:0,projectedVertices:0,directVertices:0,forecastChecks:0,gridChecks:0,cutHoles:0,forecastHoles:0,gatedForecasts:0,unresolvedGates:0};
function assert(x,why){if(!x)throw Error(why)}
const exact=(m,h,w)=>[m,m,h,h,w,w];
const fixtures=[
{rows:[exact(1,0,2),exact(1,1,3),exact(1,1,3),exact(1,2,3)],sc:[[1,3],[1,3]],forecast:[1,3],gate:[1,1,1]},
{rows:[exact(1,0,2),exact(1,1,3),exact(1,2,3)],sc:[[1,3],[1,3]],forecast:[1,1],gate:[1,0,1]},
{rows:[exact(0,1,0),exact(0,1,1)],sc:[[1,2],[1,2]],forecast:[1,0],gate:[1,1,1]},
{rows:[exact(1,0,2),exact(1,0,2),exact(1,0,2)],sc:[[1,2],[2,3]],forecast:[2,0],gate:[1,1,1]}];
function audit(f,idx){let {rows,sc,forecast,gate}=f,cs=[],is=[],direct=[],pvs=[],flags=[],grid=[];stat.systems++;
 for(let k=1;k<rows.length;k++){let [p,q,l,r]=system(rows,k,sc),v=vertices(p,2),w=vertices(q,4);stat.cuts++;assert(Boolean(v.length)===Boolean(w.length),"feasibility");if(v.length){cs.push(k);stat.feasibleCuts++}for(let x of v){assert(lift(l,x)&&lift(r,x),"lift");stat.projectedVertices++}for(let [x,d] of w){assert(p.every(z=>dot(z.slice(0,2),x.slice(0,2))<=z[2]*d),"project");stat.directVertices++}
 let dirs=[forecast,[0,1],[1,0],[1,3],[2,1],[3,2]],br=[];for(let c of dirs){let b=bounds(v,c),b0=bounds(w,[...c,0,0]);assert(JSON.stringify(b)===JSON.stringify(b0),"forecast");stat.forecastChecks++;br.push(b)}is.push(br[0]);direct.push(w);pvs.push(v);flags.push(br)}
 let union=merge(is);if(cs.length&&cs.at(-1)-cs[0]+1>cs.length)stat.cutHoles++;if(union.length>1)stat.forecastHoles++;
 // At a fixed positive calibration point, each left prefix becomes harder,
 // and each right suffix easier. Check exact fixed-point cutoff interval.
 for(let a=2;a<=6;a++)for(let b=0;b<=6;b++){let x=[[a,b],2],valid=[];for(let k=1;k<rows.length;k++){let [p,q,l,r]=system(rows,k,sc),yes=Boolean(lift(l,x)&&lift(r,x));assert(yes===p.every(z=>dot(z.slice(0,2),x[0])<=z[2]*x[1]),"grid");if(yes)valid.push(k);stat.gridChecks++}assert(!valid.length||valid.at(-1)-valid[0]+1===valid.length,"fixed cut interval");grid.push(valid)}
 // Independent evidence gate is orthogonal, and does not use fit results.
 const admitted=gate.every(Boolean);if(admitted)stat.gatedForecasts++;else stat.unresolvedGates++;
 let result={idx,rows,sc,forecast,gate,admitted,cuts:cs,union,intervals:is,projected:pvs,direct,allForecasts:flags,grid};if(full)records.push(result);return {cuts:cs,union,intervals:is,admitted};
}
let examples=fixtures.map(audit);
assert(JSON.stringify(examples[0].cuts)==="[1,3]","sharp cut hole");
assert(examples[0].union.length===2,"sharp forecast gap");
for(let i=0;i<120;i++){let n=2+R(4),sc=[[1,1+R(3)],[1,1+R(3)]],rows=[],a=1+R(3),b=R(4),k=1+R(n-1),c=sc.map(([l,u])=>a*(l+R(u-l+1)));
 for(let j=0;j<n;j++){let m=R(4),h=R(4),w=c[j<k?0:1]*m+b*h,err=R(3),noise=i%3===0?R(7)-3:0;w=Math.max(0,w+noise);rows.push([Math.max(0,m-R(2)),m+R(2),Math.max(0,h-R(2)),h+R(2),Math.max(0,w-err),w+err])}
 audit({rows,sc,forecast:[1+R(3),R(4)],gate:[1,R(2),R(2)]},i+4);
}
console.log(JSON.stringify({run:459,stat,examples,...(full?{records}:{})}));
