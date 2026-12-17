'use strict';
const ok=b=>{if(!b)throw Error('mismatch')};
const fixed=[[0,1],[1,2]],bits=Array.from({length:8},(_,i)=>[i>>2,(i>>1)&1,i&1]);
const S=576;
function law(v){return bits.map(([a,b,c])=>(a?v[0]:2-v[0])*(b?v[1+a]:2-v[1+a])*(c?v[3+b]:2-v[3+b]))}
function marginal(P){const m=Array.from({length:3},()=>[0,0]),e=fixed.map(()=>[[0,0],[0,0]]);
 P.forEach((v,i)=>{bits[i].forEach((x,j)=>m[j][x]+=v);fixed.forEach(([a,b],j)=>e[j][bits[i][a]][bits[i][b]]+=v)});return {m,e}}
function edge(E,a,b,x,y){return a<b?E.e[a][x][y]:E.e[b][y][x]}
function rooted(root){return root===0?[[0,1],[1,2]]:root===1?[[1,0],[1,2]]:[[2,1],[1,0]]}
function verify(P,joint,r){for(const x of bits){
 let a=joint.m[r][x[r]],b=8;
 for(const [i,j] of rooted(r)){const u=joint.m[i][x[i]];if(!u){a=0;break}a*=edge(joint,i,j,x[i],x[j]);b*=u}
 ok(8*a===P[4*x[0]+2*x[1]+x[2]]*b);
}}
function cost(A,B,r){
 let s=Math.abs(A.m[r][0]-B.m[r][0])*S/8;
 for(const [i,j] of rooted(r))for(let x=0;x<2;x++){
 const a=A.m[i][x],b=B.m[i][x];if(!a||!b)continue;
 const u=edge(A,i,j,x,0),v=edge(B,i,j,x,0);
 s+=S/8*Math.abs(u*b-v*a)/Math.max(a,b);
 }return Math.min(S,s)
}
const V=[];
for(let i=0;i<3**5;i++){const v=Array.from({length:5},(_,j)=>Math.floor(i/3**j)%3),P=law(v),M=marginal(P);V.push({v,P,M});for(let r=0;r<3;r++)verify(P,M,r)}
const out={laws:V.length,weightedChecks:0,pairs:0,betterThanRootZero:0,tightBestNonzero:0,rootWitness:null,parityMixture:null};
for(let i=0;i<V.length;i++)for(let j=0;j<i;j++){
 const {P,M}=V[i], {P:Q,M:N}=V[j];const tv=S/16*P.reduce((t,x,k)=>t+Math.abs(x-Q[k]),0);
 const c=[0,1,2].map(r=>cost(M,N,r));for(const x of c){ok(x>=tv);out.weightedChecks++}
 const b=Math.min(...c);out.pairs++;out.betterThanRootZero+=+(b<c[0]);out.tightBestNonzero+=+(tv>0&&tv===b);
 if(!out.rootWitness&&c[0]>b&&b===tv)out.rootWitness={P,Q,num:c,tv,denom:S};
}
const mixture=k=>[0,1].map(z=>bits.map(([a,b,c])=>a===z&&c===(z^b^k)?4:0));
const X=mixture(0),Y=mixture(1);for(const p of [...X,...Y])for(let r=0;r<3;r++)verify(p,marginal(p),r);
const P=X[0].map((p,i)=>(p+X[1][i])/2),Q=Y[0].map((q,i)=>(q+Y[1][i])/2);
ok(JSON.stringify(marginal(P))===JSON.stringify(marginal(Q)));
ok(P.every((x,i)=>!x||!Q[i]));
out.parityMixture={P,Q,commonEdgeMarginals:marginal(P).e};
console.log(JSON.stringify(out,null,2));