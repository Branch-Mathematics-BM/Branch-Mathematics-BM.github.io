"use strict";
const full=process.argv.includes("--full"),raw=[];
let seed=463;function R(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function F(n,d=1){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const z=F(0),one=F(1),two=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],abs=a=>a[0]<0n?neg(a):a,min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b,sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i]))),eq=(a,b)=>cmp(a,b)===0n,assert=(x,m)=>{if(!x)throw Error(m)};
const enc=o=>JSON.parse(JSON.stringify(o,(_,x)=>typeof x==="bigint"?x.toString():x));
function solve(A,b){let M=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],z))k++;if(k===n)return null;[M[j],M[k]]=[M[k],M[j]];let d=M[j][j];M[j]=M[j].map(x=>div(x,d));for(let i=0;i<n;i++)if(i!==j){let c=M[i][j];M[i]=M[i].map((x,k)=>sub(x,mul(c,M[j][k])))}}return M.map(r=>r[n])}
function pd(A,g){let M=A.map((r,i)=>r.map((x,j)=>i===j?sub(x,g):x));for(let j=0;j<M.length;j++){let d=M[j][j];if(cmp(d,z)<=0n)return false;for(let i=j+1;i<M.length;i++)for(let k=j+1;k<M.length;k++)M[i][k]=sub(M[i][k],div(mul(M[i][j],M[j][k]),d))}return true}
function bracket(test,hi){let lo=z,count=0,w=test(z);if(!w)return {range:[z,z],w:null,count:1};for(let i=0;i<20;i++){let g=div(add(lo,hi),two),ok=test(g);count++;if(ok){lo=g;w=ok}else hi=g}return {range:[lo,hi],w,count:count+1}}
let stat={systems:0,scalar:0,block:0,oldPositive:0,rowPositive:0,symPositive:0,oldFailedDespiteGap:0,rowFailedDespiteGap:0,rowStrictOld:0,rowStrictSym:0,exactScalarComparison:0,checks:0,optimizedWeightChecks:0,actualGapChecks:0,ldlTests:0,collectiveExamples:0};
function audit(f,idx){let Ps=f.coords.map(p=>p.map(r=>r.map(x=>F(x,f.scale||1)))),k=Ps.length,n=Ps[0].length,N=n*k,d=Array.from({length:n},(_,i)=>Ps.map(p=>p[i][i]).reduce(min)),dm=d.reduce(min),q=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?z:Ps.map(p=>div(abs(p[i][j]),p[i][i])).reduce(max))),T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?d[i]:neg(Ps.map(p=>abs(p[i][j])).reduce(max))));
 let P=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i%k===j%k?Ps[i%k][Math.floor(i/k)][Math.floor(j/k)]:z));
 assert(pd(P,z),"not SPD");stat.actualGapChecks++;
 function strict(g,old){let M=q.map((r,i)=>r.map((x,j)=>i===j?sub(one,div(g,old?dm:d[i])):neg(x))),w=solve(M,Array(n).fill(one));stat.checks++;if(!w||w.some(x=>cmp(x,z)<=0n))return null;
  assert(M.every((r,i)=>eq(dot(r,w),one)),"weight solve");let theta=q.map((r,i)=>div(dot(r,w),w[i])),row=d.map((x,i)=>mul(x,sub(one,theta[i]))),prior=mul(dm,sub(one,theta.reduce(max)));
  assert(cmp(old?prior:row.reduce(min),g)>0n,"strict weight");assert(pd(P,g),"false positive gap");stat.optimizedWeightChecks++;stat.actualGapChecks++;return {w,theta,row,prior}}
 const old=bracket(g=>strict(g,true),dm),row=bracket(g=>strict(g,false),dm),sym=bracket(g=>{stat.ldlTests++;return pd(T,g)?true:null},dm),actual=bracket(g=>{stat.actualGapChecks++;return pd(P,g)?true:null},dm);
 assert(cmp(row.range[0],old.range[0])>=0n&&cmp(row.range[0],sym.range[0])>=0n&&cmp(actual.range[0],row.range[0])>=0n,"ordered bounds");
 assert(Boolean(old.w)===(cmp(old.range[0],z)>0n)&&Boolean(row.w)===(cmp(row.range[0],z)>0n)&&Boolean(sym.w)===(cmp(sym.range[0],z)>0n),"tiny positive unresolved");if(cmp(old.range[0],z)>0n)stat.oldPositive++;else stat.oldFailedDespiteGap++;if(cmp(row.range[0],z)>0n)stat.rowPositive++;else stat.rowFailedDespiteGap++;if(cmp(sym.range[0],z)>0n)stat.symPositive++;
 if(cmp(row.range[0],old.range[1])>0n)stat.rowStrictOld++;if(cmp(row.range[0],sym.range[1])>0n)stat.rowStrictSym++;
 if(k===1){stat.scalar++;assert(row.range.every((x,i)=>eq(x,sym.range[i])),"scalar comparison");stat.exactScalarComparison++}else stat.block++;
 stat.systems++;let out={idx,...f,d,q,T,old,row,sym,actual,P};if(full)raw.push(enc(out));return enc({d,old:old.range,row:row.range,sym:sym.range,actual:actual.range});
}
let examples=[];
examples.push(audit({coords:[[[1,-1],[-1,4]]]},0));
examples.push(audit({coords:[[[1,0],[0,1]],[[4,2],[2,4]]]},1));
examples.push(audit({coords:[[[3,2,2],[2,3,2],[2,2,3]]]},2));
// Signed cancellation makes comparison fail; exact gap 1.
assert(examples[2].row[0][0]==="0","cancellation");
for(let s of [1,10,100,1000]){let n=4,P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2*s+1:(Math.abs(i-j)===1||Math.abs(i-j)===n-1)?-s:0));let f={coords:[P],scale:s},r=audit(f,examples.length);let lo=F(...r.actual[0]),hi=F(...r.actual[1]);assert(cmp(lo,F(1,s))<=0n&&cmp(hi,F(1,s))>=0n,"collective exact");assert(r.row.every((x,i)=>eq(F(...x),F(...r.actual[i]))),"comparison exact");examples.push(r);stat.collectiveExamples++}
function gram(n){let A=Array.from({length:n},()=>Array.from({length:n},()=>R(11)-5)),diag=Array.from({length:n},()=>1+R(9));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>A.reduce((s,r)=>s+r[i]*r[j],0)+(i===j?diag[i]:0)))}
for(let z=0;z<180;z++){let n=2+R(4),k=z%2?2:1,coords=Array.from({length:k},()=>gram(n));audit({coords},examples.length+z)}
// A positive-weight fingerprint: direct margin [d_i (1-theta_i)] and global
// product use identical weights; the new row certificate strictly improves.
console.log(JSON.stringify({run:463,stat,examples,...(full?{raw}:{})}));
