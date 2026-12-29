// Run 581: exact rational polynomial projection and recovery; Node >=18; no dependencies.
let checks=0;function ck(x){checks++;if(!x)throw Error("assert "+checks)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),z=Q(0),one=Q(1),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function trim(a){a=a.slice();while(a.length>1&&a.at(-1)[0]===0n)a.pop();return a.length?a:[z]}
function pa(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||z,b[i]||z)))}
const sc=(a,c)=>trim(a.map(v=>mul(v,c))),ps=(a,b)=>pa(a,sc(b,Q(-1))),shift=a=>trim([z,...a]);
function pm(a,b){let c=Array(a.length+b.length-1).fill(z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return trim(c)}
const der=a=>trim(a.slice(1).map((v,i)=>mul(v,Q(i+1)))),val=(a,x)=>a.reduceRight((s,v)=>add(mul(s,x),v),z),eqp=(a,b)=>{a=trim(a);b=trim(b);return a.length===b.length&&a.every((x,i)=>eq(x,b[i]))};
const om=[one,Q(-1)],pow=(a,n)=>{let r=[one];while(n--)r=pm(r,a);return r};
function divx(a){ck(a[0][0]===0n);return trim(a.slice(1))}
function divom(a){let b=[],v=z;for(let i=0;i<a.length-1;i++){v=add(v,a[i]);b.push(v)}ck(eq(a.at(-1),neg(v)));return trim(b)}
function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
// A[f](R) / sqrt(1-u) for f(r)=f(x), x=r^2, u=R^2, truncated at r=1.
function monA(j){let a=[z];for(let k=0;k<=j;k++){let term=sc(pow(om,k),Q(2n*choose(j,k),2*k+1));for(let i=0;i<j-k;i++)term=shift(term);a=pa(a,term)}return a}
const mons=Array.from({length:12},(_,j)=>monA(j));
function A(f){return f.reduce((a,c,i)=>pa(a,sc(mons[i],c)),[z])}
function IA(g){let x=trim(g),f=Array(x.length).fill(z);for(let j=x.length-1;j>=0;j--){let v=div(x[j]||z,mons[j][j]);f[j]=v;x=ps(x,sc(mons[j],v))}ck(eqp(x,[z]));return trim(f)}
// Independent projection: integrate along line coordinate z with x=u+(1-u)v^2, v in [0,1].
// This directly integrates p*(1-u/x)+t*u/x and its companion using d/x when d(0)=0.
function losdirect(t,dox,u){let af=(f)=>{let total=z;for(let j=0;j<f.length;j++)for(let k=0;k<=j;k++){let c=mul(f[j],Q(2n*choose(j,k),2*k+1));let powq=(v,n)=>{let r=one;while(n--)r=mul(r,v);return r};total=add(total,mul(c,mul(powq(u,j-k),powq(sub(one,u),k))))}return total};
 let D=shift(dox),L=sub(af(pa(t,D)),mul(u,af(dox))),U=add(af(t),mul(u,af(dox))),V=af(t);return [L,U,V]}
function project(p,t){let d=ps(p,t),G=A(divx(d)),V=A(t),J=shift(G),F=ps(A(d),J);return {L:pa(V,F),U:pa(V,J),V,F,J,d}}
function JfromF(F){return ps(shift(divom(F)),sc(shift(der(F)),Q(2)))}
function FD(g){return pa(pm([one,Q(-4)],g),sc(pm(om,shift(der(g))),Q(2)))}
function invD(D){let x=trim(D),g=Array(Math.max(1,x.length-1)).fill(z);for(let j=x.length-2;j>=0;j--){let e=Array(j+1).fill(z);e[j]=one;let col=FD(e),v=div(x[j+1]||z,Q(-4-2*j));g[j]=v;x=ps(x,sc(col,v))}ck(eqp(x,[z]));return pm(om,g)}
function recover(L,U,V,kind){let t,d,p;
 if(kind==="LV"){t=IA(V);let J=JfromF(ps(L,V));d=shift(IA(divx(J)));p=pa(t,d)}
 if(kind==="UV"){t=IA(V);d=shift(IA(divx(ps(U,V))));p=pa(t,d)}
 if(kind==="LU"){let F=invD(ps(L,U)),J=JfromF(F);d=shift(IA(divx(J)));let sum=IA(pa(L,U));p=sc(pa(sum,d),Q(1,2));t=sc(ps(sum,d),Q(1,2))}
 return {p,t}}
let seed=581;function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
function serialize(x){return JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?v.toString():v))}
let cases=[],nulls=[],powers=[];
for(let k=1;k<=7;k++)for(let l=0;l<12;l++){let h=pow(om,k),base=pm(h,[Q(3+rnd(4)),Q(rnd(3))]),d=pm(shift(h),[Q(rnd(5)-2,4),Q(rnd(5)-2,4)]),p=pa(base,d),t=base;
 let v=project(p,t);ck(eqp(v.J,JfromF(v.F)));ck(eqp(A(p),ps(pa(v.L,v.U),v.V)));
 for(const knd of ["LV","UV","LU"]){let rr=recover(v.L,v.U,v.V,knd);ck(eqp(rr.p,p));ck(eqp(rr.t,t))}
 for(let j=1;j<=9;j++){let u=Q(j,10),obs=losdirect(t,divx(d),u);ck(eq(obs[0],val(v.L,u)));ck(eq(obs[1],val(v.U,u)));ck(eq(obs[2],val(v.V,u)));ck(val(p,u)[0]>0n&&val(t,u)[0]>0n)}
 cases.push({k,l,p,t,...v})}
// Single-channel null fixtures with common nu=(1-u)^(k-1), base stress c(1-u)^k.
for(let k=1;k<=8;k++)for(let c=2;c<=5;c++){let h0=pow(om,k),d=shift(h0),h=sc(pow(om,k+1),Q(1,2*(k+1))),z0=sc(h0,Q(c)),base=project(z0,z0);
 for(const mode of ["L","U","V"])for(const e of [Q(-1,2),Q(1,2)]){let dp,dt;
 if(mode==="L"){dp=ps(d,h);dt=sc(h,Q(-1))}
 if(mode==="U"){dp=h;dt=ps(h,d)}
 if(mode==="V"){dp=d;dt=[z]}
 let p=pa(z0,sc(dp,e)),t=pa(z0,sc(dt,e)),v=project(p,t);ck(eqp(v[mode],base[mode]));ck(!eqp(p,z0)||!eqp(t,z0));let forceRatio=[]; // g/r=-(2 p_x+2d/x)/nu.
 for(let j=1;j<=9;j++){let x=Q(j,10),nu=val(pow(om,k-1),x);let g=div(mul(Q(-2),val(pa(der(p),divx(ps(p,t))),x)),nu);
 let pred=mode==="L"?sub(Q(2*k*c),mul(e,sub(Q(5),mul(Q(5+2*k),x)))):mode==="U"?sub(Q(2*k*c),mul(e,sub(one,x))):sub(Q(2*k*c),mul(e,sub(Q(4),mul(Q(4+2*k),x))));
 ck(eq(g,pred));ck(g[0]>0n);ck(val(p,x)[0]>0n&&val(t,x)[0]>0n);forceRatio.push({x,g})}
 ck(forceRatio.some(o=>!eq(o.g,Q(2*k*c))));nulls.push({k,c,mode,e,p,t,observed:v[mode],forceRatio})}}
// Power-law identity by beta recurrence C(k+2)/C(k)=(k-1)/k; test even k by integer integration recurrence and exact endpoint coefficients.
let C=Q(1);for(let k=2;k<=20;k+=2){let next=mul(C,Q(k-1,k)),ratio=div(next,C);for(const beta of [Q(0),Q(1,2),Q(-1,2)]){let L=sub(one,mul(beta,ratio)),U=sub(one,div(beta,Q(k))),V=sub(one,beta);ck(eq(add(L,U),add(one,V)));ck(eq(sub(U,V),mul(Q(k-1),sub(L,V))));powers.push({k,beta,ratio,L,U,V})}C=next}
let compact={run:581,assertions:checks,projectionAndPairCases:cases.length,singleChannelNullCases:nulls.length,powerLawCases:powers.length,fullGroups:cases.length+nulls.length+powers.length,trialBetaHalfInner:["3/4","3/4","1/2"],trialBetaHalfOuter:["7/12","11/12","1/2"]};
console.log(JSON.stringify(serialize(process.argv.includes("--full")?{...compact,cases,nulls,powers}:compact),null,2));
