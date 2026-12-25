"use strict";
const assert=(c,m)=>{if(!c)throw Error(m)};
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
const subset=(a,b)=>(a&b)===a;
const N=4,U=(1<<N)-1,F=[];
for(let f=0;f<(1<<(U+1));f++){
 let w=[];for(let a=0;a<=U;a++)if(f&(1<<a))w.push(a);
 if(!w.some((a,i)=>w.some((b,j)=>i!==j&&subset(a,b))))F.push(w);
}
assert(F.length===168,"antichains");
const conflict=(w,s)=>+w.some(a=>subset(a,s));
const row=[];
let totalStates=0,totalTransitions=0,totalPairs=0;
for(let R=0;R<=U;R++){
 const states=F.length*(U+1),out=[],trans=[],keys=[],fam=new Map;
 const commands=[];for(let i=0;i<N;i++){commands.push([i,0]);if(R&(1<<i))commands.push([i,1])}
 for(let fi=0;fi<F.length;fi++)for(let s=0;s<=U;s++){
   const w=F[fi],g=w.filter(a=>subset(a,s|R)),gf=g.reduce((x,a)=>x|(1<<a),0),L=g.reduce((x,a)=>x|a,0)&R,key=gf+":"+(s&L);
   out.push(conflict(w,s));keys.push(key);fam.set(gf,L);
   trans.push(commands.map(([i,v])=>fi*(U+1)+(v?s|(1<<i):s&~(1<<i))));
 }
 let classes=out.slice(),rounds=0;
 while(true){const names=new Map, next=classes.map((c,i)=>{const k=c+":"+trans[i].map(j=>classes[j]).join(",");if(!names.has(k))names.set(k,names.size);return names.get(k)});
   rounds++;if(new Set(classes).size===names.size){classes=next;break;}classes=next;
 }
 const a=new Map,b=new Map;
 for(let i=0;i<states;i++){const c=classes[i],k=keys[i];assert(!a.has(c)||a.get(c)===k,"class splits");assert(!b.has(k)||b.get(k)===c,"class merges");a.set(c,k);b.set(k,c)}
 const formula=[...fam.values()].reduce((x,L)=>x+2**pop(L),0);assert(a.size===formula,"state formula");
 for(let i=0;i<states;i++)for(let j=0;j<commands.length;j++){
   const [id,v]=commands[j],bit=1<<id,[oldF,oldS]=keys[i].split(":").map(Number);
   let newF=oldF, newS=oldS;
   if(R&bit){if(v)newS|=bit;else newS&=~bit;}
   else for(let w=0;w<=U;w++)if(w&bit)newF&=~(1<<w);
   let L=0;for(let w=0;w<=U;w++)if(newF&(1<<w))L|=w;newS&=L&R;
   assert(keys[trans[i][j]]===newF+":"+newS,"update");
 }
 row.push({R,states,families:fam.size,quotient:formula,rounds,commands:commands.length});
 totalStates+=states;totalTransitions+=states*commands.length;totalPairs+=a.size;
}
// Exact span test with integer row operations, no division.
function rank(A){A=A.map(v=>v.map(BigInt));let k=0;for(let c=0;c<A[0]?.length&&k<A.length;c++){let p=k;while(p<A.length&&A[p][c]===0n)p++;if(p===A.length)continue;[A[k],A[p]]=[A[p],A[k]];for(let i=k+1;i<A.length;i++){const a=A[k][c],b=A[i][c];if(b)for(let j=c;j<A[i].length;j++)A[i][j]=a*A[i][j]-b*A[k][j]}k++;}return k}
const layouts=["125 136 124 256 345 346","123 156 124 256 345 346"];
const layoutResults=layouts.map((str,idx)=>{
 const mat=str.split(" ").map(s=>Array.from({length:6},(_,i)=>+s.includes(String(i+1))));let ok=[],minimal=[];
 for(let mask=0;mask<64;mask++){
   const a=mat.filter((_,i)=>mask&(1<<i)),b=[...a,[1,1,1,1,1,1]],has=rank(a)===rank(b);
   const expected=idx===0?subset(33,mask)||subset(30,mask):mask===63;
   assert(has===expected,"span");if(has)ok.push(mask);
 }
 for(const m of ok)if(!ok.some(q=>q!==m&&subset(q,m)))minimal.push(m);
 return {layout:String.fromCharCode(65+idx),rank:rank(mat),validMasks:ok.length,minimal,minimumWithCommon:10+Math.min(...minimal.map(pop))};
});
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const scale=(a,c)=>a.map(x=>x*c),L=[0,3,-6,4];
const lhs=add([0,-208,256],scale(mul([-240,288],L),-1));
const rhs=scale(mul(mul([0,1],[1,-1]),mul([-2,3],[-2,3])),128);
assert(JSON.stringify(lhs)===JSON.stringify(rhs),"dual polynomial");
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b!==0n,"div0");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const qa=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qm=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qd=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),qs=(a,b)=>qa(a,qm(Q(-1),b)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],show=a=>a.join("/");
const sum=a=>a.reduce(qa,Q(0)),poly=(a,x)=>a.reduceRight((s,c)=>qa(qm(s,x),Q(c)),Q(0));
const atoms=[Q(0),Q(2,3),Q(1)],weights=[Q(23,64),Q(27,64),Q(14,64)];
const m1=sum(atoms.map((x,i)=>qm(x,weights[i]))),m2=sum(atoms.map((x,i)=>qm(qm(x,x),weights[i])));
const evidence=sum(atoms.map((x,i)=>qm(poly(L,x),weights[i]))),num=sum(atoms.map((x,i)=>qm(qm(x,poly(L,x)),weights[i])));
assert(eq(sum(weights),Q(1))&&eq(m1,Q(1,2))&&eq(m2,Q(13,32))&&eq(qd(num,evidence),Q(5,6)),"three atoms");
let grid=0;
for(let i=0;i<=4096;i++){
 const s=Q(13*4096+6*i,16*4096);
 const p=qs(qm(Q(1,2),s),Q(13,32));
 const m3=qs(qm(s,Q(13,32)),qm(p,Q(1,2))),m4=qs(qm(s,m3),qm(p,Q(13,32)));
 const R=qd(qa(qs(Q(39,32),qm(Q(6),m3)),qm(Q(4),m4)),qa(qs(Q(3,2),Q(78,32)),qm(Q(4),m3)));
 const gap=qs(Q(13,16),R);
 const formula=qd(qm(Q(5),qm(qs(Q(3),qm(Q(2),s)),qs(qm(Q(16),s),Q(13)))),qm(Q(32),qs(qm(Q(5),s),Q(1))));
 assert(eq(gap,formula)&&gap[0]>=0n,"two atom gap");grid++;
}
const result={antichains:F.length,totalStates,totalTransitions,totalQuotientStates:totalPairs,restoration:row,layoutSpanChecks:128,layouts:layoutResults,parity:{dualScaledCoefficients:lhs,mean:show(m1),secondMoment:show(m2),evidence:show(evidence),unrestricted:show(qd(num,evidence)),twoAtom:"13/16",gap:"1/48",rationalGridChecks:grid}};
console.log(JSON.stringify(result,null,2));
