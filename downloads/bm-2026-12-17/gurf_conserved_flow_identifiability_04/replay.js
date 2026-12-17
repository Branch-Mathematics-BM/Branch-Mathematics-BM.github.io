'use strict';
const E=[[0,1],[1,2],[0,2],[2,3],[3,1],[0,1]];
const n=4, m=E.length;
const V=(k)=>Array.from({length:k},(_,i)=>i);
const dot=(w,x)=>x.reduce((s,t,i)=>s+w[i]*t,0);
const rows=(cap)=>{const xs=[];function rec(x){if(x.length===m){xs.push(x);return;}
for(let a=0;a<=cap[x.length];a++)rec(x.concat(a));}rec([]);return xs;};
const objectives=rows(E.map(()=>2)).map(x=>x.map(a=>a-1));
const bal=x=>{const b=Array(n).fill(0);E.forEach(([u,v],i)=>{b[u]-=x[i];b[v]+=x[i];});return b.join(',');};
function residual(x,cap){
 const arcs=[],reach=V(n).map(i=>V(n).map(j=>i===j));
 E.forEach(([u,v],i)=>{
   if(x[i]<cap[i])arcs.push([u,v,i,1]);
   if(x[i]>0)arcs.push([v,u,i,-1]);
 });
 for(const [u,v] of arcs)reach[u][v]=true;
 for(const k of V(n))for(const i of V(n))for(const j of V(n))
   reach[i][j] ||= reach[i][k]&&reach[k][j];
 return arcs.filter(([u,v])=>reach[v][u]);
}
function invariant(arcs,w){
 const h=Array(n).fill(null);
 for(const root of V(n)){
   if(h[root]!==null)continue;h[root]=0;
   const queue=[root];
   for(let j=0;j<queue.length;j++){
     const u=queue[j];
     for(const [s,v,i,sign] of arcs)if(s===u){
       const value=h[u]+sign*w[i];
       if(h[v]===null){h[v]=value;queue.push(v);}
       else if(h[v]!==value)return false;
     }
   }
 }
 return true;
}
const O={capProfiles:0,fibers:0,feasibleStates:0,fiberObjectiveChecks:0,alternateStartingFlows:0,
 determinate:0,ambiguous:0,individualEdgeCheckFalseUnresolved:0,witness:null};
for(let c=0;c<(1<<m);c++){
 const cap=V(m).map(i=>1+(c>>i&1));
 O.capProfiles++;
 const G=new Map();
 for(const x of rows(cap)){const k=bal(x);if(!G.has(k))G.set(k,[]);G.get(k).push(x);O.feasibleStates++;}
 for(const [key,xs] of G){
   O.fibers++;
   const arcs=residual(xs[0],cap), end=residual(xs[xs.length-1],cap);
   const varying=xs[0].map((v,i)=>xs.some(x=>v!==x[i]));
   for(const w of objectives){
     const base=dot(w,xs[0]);
     const yes=xs.every(x=>dot(w,x)===base);
     const a=invariant(arcs,w), z=invariant(end,w);
     if(a!==yes||z!==yes)throw Error(JSON.stringify({cap,key,xs,w,a,z,yes}));
     O.fiberObjectiveChecks++;
     if(xs.length>1)O.alternateStartingFlows++;
     if(a){O.determinate++;if(w.some((v,i)=>v&&varying[i])){
       O.individualEdgeCheckFalseUnresolved++;
       if(!O.witness)O.witness={cap,nativeBalance:key,w,answer:base,flows:xs};
     }}else O.ambiguous++;
   }
 }
}
console.log(JSON.stringify(O,null,2));
