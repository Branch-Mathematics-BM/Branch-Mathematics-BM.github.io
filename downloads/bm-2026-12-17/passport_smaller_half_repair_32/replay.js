'use strict';
function ok(b){if(!b)throw Error('check failed')}
function canon(p){const m=new Map();return p.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)})}
function round(T,p){const k=T[0].length;for(;;){let q=canon(p.map((x,i)=>[x,...T[i].map(j=>p[j])].join(',')));if(q.every((x,i)=>x===p[i]))return q;p=q}}
function distinguish(T,p,i,j){const n=T.length, seen=new Set(),todo=[[i,j]];while(todo.length){const [x,y]=todo.pop();if(p[x]!==p[y])return true;const z=x*n+y;if(seen.has(z))continue;seen.add(z);for(let a=0;a<T[x].length;a++)todo.push([T[x][a],T[y][a]])}return false}
function repair(T,U,p,style,full=false){
 const n=T.length,k=T[0].length,B=new Map(),W=new Set(),inv=Array.from({length:k},()=>Array.from({length:n},()=>[]));let next=Math.max(...p)+1,edges=0,scans=0,pops=0;
 for(let i=0;i<n;i++){if(!B.has(p[i]))B.set(p[i],[]);B.get(p[i]).push(i);for(let a=0;a<k;a++){inv[a][U[i][a]].push(i);if(p[T[i][a]]!==p[U[i][a]]){W.add(p[T[i][a]]);W.add(p[U[i][a]])}}}
 if(full)for(const id of B.keys())W.add(id);
 while(W.size){
   const id=W.values().next().value,S=B.get(id);W.delete(id);pops++;
   for(let a=0;a<k;a++){
     const X=new Set();for(const j of S){scans++;for(const i of inv[a][j]){X.add(i);edges++}}
     for(const [h,C] of [...B]){const L=C.filter(i=>X.has(i)),R=C.filter(i=>!X.has(i));if(!L.length||!R.length)continue;
       B.delete(h);const pending=W.delete(h),l=next++,r=next++;B.set(l,L);B.set(r,R);
       if(pending||style==='both'){W.add(l);W.add(r)}else W.add(L.length<=R.length?l:r);
     }
   }
 }
 const q=[];for(const [h,C] of B)for(const i of C)q[i]=h;
 return {q:canon(q),edges,scans,pops};
}
let seed=14719211;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%n}
const out={cases:0,pairs:0,emptySeeds:0,ties:0,less:0,more:0,work:{small:0,both:0,fullSmall:0},chain:[]};
function run(T,U,p,oracle=true){
 const ref=round(U,p),small=repair(T,U,p,'small'),both=repair(T,U,p,'both'),full=repair(T,U,p,'small',true);
 for(const v of [small,both,full])ok(v.q.join()===ref.join());
 if(oracle){out.cases++;if(!small.pops)out.emptySeeds++;out[small.edges===both.edges?'ties':small.edges<both.edges?'less':'more']++;for(const [l,v] of [['small',small],['both',both],['fullSmall',full]])out.work[l]+=v.edges;
 for(let i=0;i<p.length;i++)for(let j=0;j<p.length;j++){ok(distinguish(U,p,i,j)===(ref[i]!==ref[j]));out.pairs++}}
 return [small,both,full].map(({q,...w})=>w);
}
for(let n=3;n<=11;n++)for(let t=0;t<260;t++){
 const k=1+rnd(3),T=Array.from({length:n},()=>Array.from({length:k},()=>rnd(n))),U=T.map(r=>r.slice()),p=round(T,canon(T.map(()=>rnd(3))));
 for(let j=0,e=1+rnd(5);j<e;j++)U[rnd(n)][rnd(k)]=rnd(n);run(T,U,p);
}
for(const n of [16,64,256,1024]){
 const T=Array.from({length:n},(_,i)=>[i===0?0:i-1]);T[n-1]=[n-1];
 const U=T.map(r=>r.slice());U[0][0]=n-1;
 out.chain.push({n,work:run(T,U,canon(T.map((_,i)=>+(i===n-1))),false)});
}
console.log(JSON.stringify(out,null,2));
