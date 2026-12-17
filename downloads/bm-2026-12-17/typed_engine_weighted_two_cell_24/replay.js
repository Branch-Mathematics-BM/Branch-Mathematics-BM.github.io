'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const sum=a=>a.reduce((x,y)=>x+y,0);
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
function solve(B,E,w){
 const G=B.map(()=>[]);E.forEach(([u,v,b])=>{G[u].push([v,b]);G[v].push([u,b])});
 const S=[],D=[],free=[];let lo=0,hi=0,LI=0,HI=0,integer=true;
 for(let r=0;r<B.length;r++)if(S[r]===undefined){
  S[r]=1;D[r]=0;const Q=[r];let l=-Infinity,h=Infinity,force=null;
  for(let k=0;k<Q.length;k++){
   const i=Q[k],[a,b]=B[i];l=Math.max(l,S[i]===1?2*a-D[i]:D[i]-2*b);h=Math.min(h,S[i]===1?2*b-D[i]:D[i]-2*a);
   for(const [j,c] of G[i]){
    if(S[j]===undefined){S[j]=-S[i];D[j]=2*c-D[i];Q.push(j)}
    const s=S[i]+S[j],d=2*c-D[i]-D[j];
    if(!s){if(d)return {kind:'edge-inconsistent'}}
    else {const t=d/s;if(force!==null&&t!==force)return {kind:'edge-inconsistent'};force=t}
   }
  }
  if(force!==null){l=Math.max(l,force);h=Math.min(h,force)}
  if(l>h)return {kind:'bounds-inconsistent'};
  const a=sum(Q.map(i=>w[i]*S[i])),b=sum(Q.map(i=>w[i]*D[i])),v=x=>a*x+b;
  lo+=Math.min(v(l),v(h));hi+=Math.max(v(l),v(h));
  const u=2*Math.ceil(l/2),z=2*Math.floor(h/2);
  if(u>z)integer=false;
  else {LI+=Math.min(v(u),v(z));HI+=Math.max(v(u),v(z));free.push({slope:a,constant:b,root:[u,z]})}
 }
 return {kind:integer?'integer-feasible':'half-only',real:[lo,hi],integer:integer?[LI,HI]:null,free:integer?free:null};
}
function brute(B,E,w){
 let all=[],int=[];
 function go(v){
  const i=v.length;if(i===B.length){
   if(E.every(([i,j,b])=>v[i]+v[j]===2*b)){const f=sum(v.map((x,i)=>x*w[i]));all.push(f);if(v.every(x=>x%2===0))int.push(f)}
   return;
  }
  for(let x=2*B[i][0];x<=2*B[i][1];x++)go([...v,x]);
 }
 go([]);
 const mm=a=>a.length?[Math.min(...a),Math.max(...a)]:null;
 return {real:mm(all),integer:mm(int),attainable:[...new Set(int)].sort((a,b)=>a-b)};
}
const W=[1,-2,3,1],out={fixtures:0,kinds:{},witnesses:{}};
function run(B,E,w){
 const a=solve(B,E,w),b=brute(B,E,w);
 ok(JSON.stringify(a.real??null)===JSON.stringify(b.real));
 ok(JSON.stringify(a.integer??null)===JSON.stringify(b.integer));
 if(a.integer){
  let T=new Set([0]);
  for(const {slope,constant,root:[l,h]} of a.free){
   const U=new Set();for(let q=l;q<=h;q+=2)for(const t of T)U.add(t+slope*q+constant);T=U;
  }
  ok(JSON.stringify([...T].sort((a,b)=>a-b))===JSON.stringify(b.attainable));
 }return {a,b};
}
for(let m=0;m<4**6;m++){
 const E=[];pairs.forEach(([i,j],k)=>{const d=Math.floor(m/4**k)%4;if(d)E.push([i,j,d-1])});
 for(const B of [[[0,2],[0,2],[0,2],[0,2]],[[0,1],[1,2],[0,2],[0,1]]]){
   const {a}=run(B,E,W);out.fixtures++;out.kinds[a.kind]=(out.kinds[a.kind]||0)+1;
 }
}
out.witnesses.odd=run([[0,1],[0,1],[0,1]],[[0,1,1],[1,2,1],[0,2,1]],[1,1,1]);
out.witnesses.integerGap=run([[0,4],[0,4]],[[0,1,4]],[1,-1]);
console.log(JSON.stringify(out,null,2));