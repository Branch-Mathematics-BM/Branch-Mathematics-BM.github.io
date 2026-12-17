'use strict';
const cmp=([a,b],[c,d])=>a*d-b*c;
const fr=(a,b)=>b<0?[-a,-b]:[a,b];
const low=[1,1],high=[4,1];
function fit(R){
 let lo=low,hi=high;
 for(const [x,l] of R)for(const [z,,u] of R){const d=z-x,e=u-l;if(!d){if(e<0)return false;continue}const f=fr(e,d);
 if(d<0&&cmp(f,lo)>0)lo=f;if(d>0&&cmp(f,hi)<0)hi=f}
 return cmp(lo,hi)<=0;
}
function direct(R){return !fit(R)&&[...new Set(R.map(r=>r[3]))].every(g=>!fit(R.filter(r=>r[3]!==g)))}
function coreMasks(R){
 const C=new Set();
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j;k<R.length;k++){
  const S=k===j?[R[i],R[j]]:[R[i],R[j],R[k]];
  if(!fit(S))C.add(S.reduce((m,r)=>m|(1<<r[3]),0));
 }return [...C];
}
function cover(R){
 const C=coreMasks(R);if(!C.length||C.reduce((a,b)=>a&b)!==0)return false;
 return true;
}
function shrink(R){if(!direct(R))return [];let Q=R.slice();for(const row of R){const S=Q.filter(r=>r!==row);if(direct(S))Q=S}return Q}
let s=78331173;function rand(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return(s>>>8)%n}
const out={tests:0,robustReject:0,certSizes:{},best:[],rowVsGroup:{groupRejectButRowAccept:0,rowRejectButGroupAccept:0}};
function run(R){let v=direct(R);if(v!==cover(R))throw Error('verdict');
 let r=R.map(([x,l,u],i)=>[x,l,u,i]),w=direct(r);
 if(v&&!w)out.rowVsGroup.groupRejectButRowAccept++;
 if(w&&!v)out.rowVsGroup.rowRejectButGroupAccept++;
 out.tests++;if(!v)return;out.robustReject++;
 const Q=shrink(R);if(!cover(Q)||Q.some((_,i)=>direct(Q.filter((_,j)=>j!==i))))throw Error('certificate');
 out.certSizes[Q.length]=(out.certSizes[Q.length]||0)+1;
 if(Q.length>out.best.length)out.best=Q;
}
for(let t=0;t<30000;t++){
 const n=6+rand(7),G=2+rand(5),R=[];
 for(let i=0;i<n;i++){const x=rand(17)-8,y=2*x+rand(41)-20,r=rand(16);R.push([x,y-r,y+r,rand(G)])}
 run(R);
}
function arrange(R){
 const lines=R.flatMap(([x,l,u])=>[[x,l],[x,u]]),gs=[low,high];
 for(const [x,y] of lines)for(const [z,w] of lines)if(x!==z){const g=fr(y-w,x-z);if(cmp(g,low)>=0&&cmp(g,high)<=0)gs.push(g)}
 return gs.some(([a,b])=>R.length===0||R.some(([x,l])=>{const c=b*l-a*x;return R.every(([t,d,e])=>b*d<=a*t+c&&a*t+c<=b*e)}));
}
const groups=[...new Set(out.best.map(r=>r[3]))].sort((a,b)=>a-b);
const answers=R=>groups.filter(g=>arrange(R.filter(r=>r[3]!==g)));
out.independentWitness={afterGroupDeletion:answers(out.best),afterRowDeletion:out.best.map((_,i)=>answers(out.best.filter((_,j)=>i!==j)))};
if(out.best.length!==7||out.independentWitness.afterGroupDeletion.length||out.independentWitness.afterRowDeletion.some(v=>!v.length))throw Error('sharp witness validation');
console.log(JSON.stringify(out,null,2));