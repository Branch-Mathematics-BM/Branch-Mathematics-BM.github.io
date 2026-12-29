"use strict";
const full=process.argv.includes("--full"), rows=[], T={contracts:0,queries:0,exactFeasible:0,exactInfeasible:0,capQueries:0,primalVertices:0,dualCandidates:0,dualMatches:0,compressionMatches:0,capNullMatches:0,cuspWitnesses:0,rayChanges:0,assertions:0};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), times=(a,n)=>a.map(x=>x*n), add=(a,b)=>a.map((v,i)=>v+b[i]), gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function fr(n,d=1){if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const compare=(a,b)=>a[0]*b[1]-b[0]*a[1], txt=r=>r?r.join("/") : null;
function ck(x,msg){T.assertions++;if(!x)throw Error(msg)}
function canonical(Z,cap){let m=new Map;for(let z of Z){if(cap&&z[0]===0&&z[1]===0)continue;let w=z.reduce(gcd,0),u=z.map(x=>x/w),key=u.join(",");m.set(key,{u,k:(m.get(key)?.k||0)+w})}return [...m.values()].sort((a,b)=>a.u.join(",")<b.u.join(",")?-1:a.u.join(",")>b.u.join(",")?1:0)}
const expand=C=>C.map(({u,k})=>times(u,k));
function solve2(a,b,c,d,x,y){let D=a*d-b*c;if(!D)return null;let u=x*d-b*y,v=a*y-x*c;if(D<0){D=-D;u=-u;v=-v}return [u,v,D]}
function vertices(Z,b,cap){
  let n=Z.length,out=[];
  for(let mask=0;mask<1<<n;mask++){
    let free=[];for(let i=0;i<n;i++)if(mask>>i&1)free.push(i);
    if(free.length>2)continue;
    for(let bits=0;bits<1<<n;bits++){
      if(bits&mask)continue;let t=Array.from({length:n},(_,i)=>bits>>i&1),u=[0,0];for(let i=0;i<n;i++){u[0]+=t[i]*Z[i][2];u[1]+=t[i]*Z[i][3]}
      const r=b.map((x,j)=>x-u[j]),f=free.length;
      function admit(N,D){if(N.some(x=>x<0||x>D))return;let v=t.map(x=>x*D);for(let j=0;j<f;j++)v[free[j]]=N[j];let a=[0,0],y=[0,0];for(let i=0;i<n;i++){a[0]+=Z[i][2]*v[i];a[1]+=Z[i][3]*v[i];y[0]+=Z[i][0]*v[i];y[1]+=Z[i][1]*v[i]}
        if(a.some((x,j)=>cap?x>b[j]*D:x!==b[j]*D))return;out.push({y,D});T.primalVertices++;
      }
      if(f===0)admit([],1);
      else if(f===1){for(let j=0;j<2;j++){let D=Z[free[0]][2+j];if(D)admit([r[j]],D)}}
      else{let x=Z[free[0]],y=Z[free[1]],s=solve2(x[2],y[2],x[3],y[3],r[0],r[1]);if(s)admit(s.slice(0,2),s[2])}
    }
  }
  return out;
}
function support(V,l,p){let best=null;for(let {y,D} of V){let f=fr(dot(l,y)+D*dot(l,p),D);if(!best||compare(f,best)>0)best=f}return best}
function dual(Z,b,l,cap,p){
  let lines=Z.map(z=>[z[2],z[3],dot(z.slice(0,2),l)]);if(cap)lines.push([1,0,0],[0,1,0]);
  let min=null,where=null;
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let a=lines[i],c=lines[j],s=solve2(a[0],a[1],c[0],c[1],a[2],c[2]);if(!s)continue;let [u,v,D]=s;if(cap&&(u<0||v<0))continue;
  let N=dot(l,p)*D+b[0]*u+b[1]*v;for(let z of Z)N+=Math.max(0,dot(l,z.slice(0,2))*D-u*z[2]-v*z[3]);let f=fr(N,D);T.dualCandidates++;if(!min||compare(f,min)<0){min=f;where=s}}
  return {min,where}
}
const h=(Z,w,p)=>dot(p,w.slice(0,2))+Z.reduce((s,z)=>s+Math.max(0,dot(w,z)),0);
function witness(Z,u,cap){
 let U=canonical(Z,false).map(x=>x.u).filter(z=>z.join(",")!==u.join(","));
 let pivot=u.findIndex(x=>x!==0),idx=[0,1,2,3].filter(i=>i!==pivot),basis=idx.map(i=>Array.from({length:4},(_,j)=>j===i?u[pivot]:j===pivot?-u[i]:0));
 let q=null;for(let n=0;n<=2*U.length+2;n++){let q0=basis.reduce((s,z,i)=>add(s,times(z,n**i)),[0,0,0,0]);if(U.every(z=>dot(q0,z)!==0)){q=q0;break}}
 ck(q!==null&&dot(q,u)===0,"orthogonal distinct");
 let w=q;
 if(cap){let vv=u[0]**2+u[1]**2,a=u[2]+u[3];let w0=[a*u[0],a*u[1],-vv,-vv];ck(vv>0&&dot(w0,u)===0,"interior direction");
 let M=1+Math.max(...U.map(z=>Math.abs(dot(q,z))),...q.map(Math.abs));w=add(times(w0,M),q);
 ck(w[2]<0&&w[3]<0,"strict resource interior")}
 ck(dot(w,u)===0&&U.every(z=>dot(w,z)!==0),"isolated cusp");
 let L=1+Math.max(...U.map(z=>Math.abs(dot(u,z))),...u.map(Math.abs));w=times(w,L);
 let plus=add(w,u),minus=add(w,times(u,-1));
 ck(!cap||[plus,minus].every(v=>v[2]<0&&v[3]<0),"interior both sides");
 ck(U.every(z=>Math.sign(dot(plus,z))===Math.sign(dot(minus,z))),"other signs fixed");
 return {w,plus,minus}
}
let seed=567;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}, dirs=[[1,0],[0,1],[-1,0],[0,-1],[1,-1],[1,1],[-2,3]];
for(let i=0;i<64;i++){
  // Two nonzero independent cost axes, a general branch, one proportional split and one pure resource branch.
  let z1=[random(7)-3,random(7)-3,1+random(3),0],z2=[random(7)-3,random(7)-3,0,1+random(3)];
  if(z1[0]===0&&z1[1]===0)z1[0]=1;if(z2[0]===0&&z2[1]===0)z2[1]=1;
  let z3=[random(7)-3,random(7)-3,1+random(3),1+random(3)],z4=times(z1,1+random(3)),z5=[0,0,random(3),1+random(3)];
  let Z=[z1,z2,z3,z4,z5],p=[random(7)-3,random(7)-3],C=canonical(Z,false),CC=canonical(Z,true),M=expand(C),MC=expand(CC),sum=Z.reduce(add,[0,0,0,0]);T.contracts++;
  let budgets=[[0,0],[1,0],[0,1],[1,1],[sum[2],sum[3]],[sum[2]+1,sum[3]],[Math.floor(sum[2]/2),Math.floor(sum[3]/2)]];
  for(let j=0;j<5;j++)budgets.push([random(sum[2]+2),random(sum[3]+2)]);
  const tests=[];
  for(let b of budgets)for(let cap of [false,true]){
    let V=vertices(Z,b,cap),W=vertices(M,b,cap),X=cap?vertices(MC,b,cap):null;
    ck(!!V.length===!!W.length,"compressed feasible");
    if(cap)ck(!!V.length&&!!X.length,"cap always feasible");else if(V.length)T.exactFeasible++;else T.exactInfeasible++;
    let out=[];
    for(let l of dirs){
      T.queries++;if(cap)T.capQueries++;
      let v=support(V,l,p),w=support(W,l,p);ck(txt(v)===txt(w),"canonical support");T.compressionMatches++;
      if(cap){ck(txt(v)===txt(support(X,l,p)),"cap null invariance");T.capNullMatches++}
      let d=dual(Z,b,l,cap,p);
      if(v){ck(d.min&&compare(v,d.min)===0,"primal-dual");T.dualMatches++}
      out.push({l,primal:txt(v),dual:txt(v?d.min:null),mu:v?d.where:null});
    }
    tests.push({b,cap,vertices:V.length,compressed:W.length,nullFree:X?.length??null,out});
  }
  let cw=[];
  for(let {u,k} of C)for(let cap of [false,true]){
    if(cap&&!u[0]&&!u[1])continue;
    let W=witness(Z,u,cap),a=h(Z,W.plus,p)+h(Z,W.minus,p)-2*h(Z,W.w,p),expect=k*dot(u,u);
    ck(a===expect,"jump");ck(h(M,W.plus,p)+h(M,W.minus,p)-2*h(M,W.w,p)===expect,"canonical jump");
    if(cap)ck(h(MC,W.plus,p)+h(MC,W.minus,p)-2*h(MC,W.w,p)===expect,"cap jump");
    let extra=[...Z,u];ck(h(extra,W.plus,p)+h(extra,W.minus,p)-2*h(extra,W.w,p)===expect+dot(u,u),"changed ray detectable");T.rayChanges++;T.cuspWitnesses++;cw.push({u,k,cap,w:W.w,jump:a,expected:expect});
  }
  rows.push({Z,p,canonical:C,capCanonical:CC,tests,cw});
}
const z=[[1,0,1,2],[1,0,2,1]],p=[0,0];
const examples=[];
for(let b of [[1,2],[2,1]]){let v=support(vertices(z,b,true),[1,0],p);ck(txt(v)==="1/1","opposite budget optimum");examples.push({b,value:txt(v)})}
const base=[[1,0,1,0],[0,1,0,1]],swap=[[1,0,0,1],[0,1,1,0]];
ck(txt(support(vertices(base,[1,0],true),[1,0],p))==="1/1"&&txt(support(vertices(swap,[1,0],true),[1,0],p))==="0/1","swapped same projection");
let extra=[...base,[0,0,1,1]];ck(vertices(extra,[2,2],false).length>0&&vertices(base,[2,2],false).length===0,"zero ray changes exact");
rows.push({kind:"counterexamples",ranking:examples,base,swap,extra});
console.log(JSON.stringify({run:567,totals:T,rawRows:rows.length,...(full?{rows}:{})}));
