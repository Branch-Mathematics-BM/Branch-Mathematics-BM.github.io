"use strict";
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
const frac=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function dominance(n,k,E,groups){
 let D=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(groups[i]===groups[j]){
 D[i][j]=true; if(i===j)continue; let mask=(1<<i)|(1<<j);
 for(let t=0;t<1<<n;t++)if(!(t&mask)&&pop(t)===k-1&&E[t|(1<<i)]<E[t|(1<<j)]){D[i][j]=false;break}}
 return D.map((row,i)=>row.map((x,j)=>i!==j&&x&&(!D[j][i]||i<j)));
}
function chains(D){
 let n=D.length,R=Array(n).fill(-1);
 function aug(i,seen){for(let j=0;j<n;j++)if(D[i][j]&&!seen[j]){seen[j]=true;if(R[j]<0||aug(R[j],seen)){R[j]=i;return true}}return false}
 for(let i=0;i<n;i++)aug(i,Array(n).fill(false));
 let next=Array(n).fill(-1);R.forEach((i,j)=>{if(i>=0)next[i]=j});
 let C=[];for(let j=0;j<n;j++)if(R[j]<0){let c=[];for(let i=j;i>=0;i=next[i])c.push(i);C.push(c)}
 if(C.flat().length!==n)throw Error("chain");return C;
}
function ideals(D){
 let n=D.length,up=[],down=[],all=(1<<n)-1,out=[],calls=0;
 for(let i=0;i<n;i++){up[i]=down[i]=1<<i;for(let j=0;j<n;j++){if(D[j][i])up[i]|=1<<j;if(D[i][j])down[i]|=1<<j}}
 function rec(free,yes){calls++;if(!free){out.push(yes);return}
 let i=31-Math.clz32(free&-free);
 // Exclude i and its weaker successors; include i and stronger predecessors.
 rec(free&~down[i],yes);
 rec(free&~up[i],yes|(free&up[i]));
 }
 rec(all,0);return {out,calls};
}
function valid(D,m){return D.every((r,i)=>r.every((x,j)=>!(x&&(m>>j&1)&&!(m>>i&1))))}
function optimumPartitions(D){
 let n=D.length,N=1<<n,chain=Array(N).fill(true),parts=Array.from({length:N},()=>new Map());
 for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let j=i+1;j<n;j++)if((m>>j&1)&&!D[i][j]&&!D[j][i])chain[m]=false;
 parts[0].set(0,{p:1,c:[]});
 for(let m=1;m<N;m++){let b=m&-m;for(let s=m;s;s=(s-1)&m)if((s&b)&&chain[s])for(let [k,v] of parts[m^s]){
 let p=(pop(s)+1)*v.p,old=parts[m].get(k+1);if(!old||p<old.p)parts[m].set(k+1,{p,c:[s,...v.c]})}}
 let a=[...parts[N-1]].sort((a,b)=>a[0]-b[0]);return {byWidth:a.map(([width,v])=>({width,...v})),minWidth:a[0][1].p,minProduct:Math.min(...a.map(x=>x[1].p))};
}
let seed=345,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
function event(n,k,type){let E=Array(1<<n).fill(0),M=E.map((_,i)=>i).filter(i=>pop(i)===k),a=Array.from({length:n},()=>rand(9)),b=Array.from({length:n},()=>rand(9)),sum=(m,A)=>A.reduce((s,x,i)=>s+((m>>i)&1)*x,0),t=sum(M[rand(M.length)],a),u=sum(M[rand(M.length)],b),law=Array.from({length:2+rand(3)},()=>Array.from({length:n},()=>{let l=rand(9);return[l,l+rand(6)]}));
 for(let m of M){if(type===0)E[m]=+(sum(m,a)>=t);else if(type===1)E[m]=+(sum(m,a)>=t||sum(m,b)>=u);else if(type===2)E[m]=+law.some(L=>{let lo=-100,hi=100;for(let i=0;i<n;i++)if(!(m>>i&1)){lo=Math.max(lo,L[i][0]);hi=Math.min(hi,L[i][1])}return lo<=hi});else E[m]=rand(2)}
 return E;
}
function probabilities(n,k,E,group,L,H){
 let M=E.map((_,i)=>i).filter(i=>pop(i)===k),P=[];
 for(let m=0;m<1<<n;m++){let a=0,b=0,W=group.map((g,i)=>m>>i&1?H[g]:L[g]);for(let s of M){let w=1;for(let i=0;i<n;i++)if(s>>i&1)w*=W[i];b+=w;if(E[s])a+=w}P.push(frac(a,b))}return P;
}
function table(M,P,group,high){
 let T=new Map();for(let m of M){let K=[0,0,0];for(let i=0;i<group.length;i++)if(m>>i&1)K[group[i]]++;let key=K.join(","),old=T.get(key);if(!old||(high?cmp(P[m],old.p)>0:cmp(P[m],old.p)<0))T.set(key,{m,p:P[m]})}return T
}
const S={common:{families:0,fullCorners:0,chainCandidates:0,idealCandidates:0,strictVsChain:0,quotaChecks:0,closureChecks:0,recursionCalls:0,largestVsChain:null},grouped:{families:0,fullCorners:0,chainCandidates:0,idealCandidates:0,strictVsChain:0,quotaChecks:0,closureChecks:0,recursionCalls:0,largestVsChain:null},partitionChecks:0,matchingProductSuboptimal:0,minWidthProductSuboptimal:0,generalPosets:0,generalMinWidthProductSuboptimal:0,explicit:null};
for(let t=0;t<1000;t++){
 let n=5+rand(5),k=1+rand(n-1),E=event(n,k,t%4),g=t<700?Array(n).fill(0):Array.from({length:n},()=>rand(3)),D=dominance(n,k,E,g),C=chains(D),count=C.reduce((p,c)=>p*(1+c.length),1),{out:A,calls}=ideals(D),N=1<<n,B=A.map(m=>(N-1)^m),P=probabilities(n,k,E,g,[1,2,3],[5,6,7]),M=P.map((_,i)=>i),Q=t<700?S.common:S.grouped;
 let expected=M.filter(m=>valid(D,m));if(new Set(A).size!==A.length||expected.length!==A.length||expected.some(m=>!A.includes(m)))throw Error("ideal enumeration");
 if(calls!==2*A.length-1||A.length>count)throw Error("enumeration bound");
 Q.families++;Q.fullCorners+=N;Q.chainCandidates+=count;Q.idealCandidates+=A.length;Q.strictVsChain+=+(A.length<count);Q.closureChecks+=N;Q.recursionCalls+=calls;
 for(let high of [true,false]){let base=table(M,P,g,high),got=table(high?A:B,P,g,high);if(base.size!==got.size)throw Error("quota missing");for(let [key,v] of base){if(!got.has(key)||cmp(v.p,got.get(key).p))throw Error("quota optimum");Q.quotaChecks++}}
 if(!Q.largestVsChain||count/A.length>Q.largestVsChain.factor)Q.largestVsChain={n,k,type:t%4,groups:g,dominance:D.map(r=>r.map(Number)),chains:C,full:N,chainCandidates:count,ideals:A.length,factor:count/A.length};
 if(t<250){let opt=optimumPartitions(D);if(opt.byWidth[0].width!==C.length||A.length>opt.minProduct||count<opt.minProduct)throw Error("partition");S.partitionChecks++;S.matchingProductSuboptimal+=+(opt.minProduct<count);S.minWidthProductSuboptimal+=+(opt.minProduct<opt.minWidth)}
}
for(let t=0;t<500;t++){
 let n=6+rand(4),D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<j&&rand(4)===0));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]&&D[k][j])D[i][j]=true;
 let opt=optimumPartitions(D),I=ideals(D).out;if(opt.minProduct<I.length||chains(D).length!==opt.byWidth[0].width)throw Error("arbitrary poset");S.generalPosets++;S.generalMinWidthProductSuboptimal+=+(opt.minProduct<opt.minWidth)
}
// Two disjoint six-chains, plus every cross relation forced by A4 > B1.
let n=12,D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<j&&((i<6&&j<6)||(i>=6&&j>=6)||(i<=4&&j>=7))));
let opt=optimumPartitions(D),I=ideals(D),C=chains(D);
if(opt.byWidth[0].width!==2||opt.minWidth!==49||opt.minProduct!==44||I.out.length!==24)throw Error("explicit "+JSON.stringify({opt,ideals:I.out.length}));
S.explicit={n,chains:C,minWidthProduct:opt.minWidth,minProduct:opt.minProduct,productByWidth:opt.byWidth,idealCount:I.out.length,fullCorners:1<<n,idealMasks:I.out};
console.log(JSON.stringify(S,null,2));
