"use strict";
let seed=0x43b71a9c;
function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function solve(T,O,start,check=true){
 const n=T.length,k=T[0].length,N=1<<(2*n),full=N-1,half=(1<<n)-1;
 const known=b=>!(b&half)||!(b&(full^half));
 function edges(b){
   return Array.from({length:k},(_,i)=>{
      const r=[0,0];
      for(let j=0;j<2*n;j++)if((b>>j)&1){
        const a=j%n,to=T[a][i];if(to<0)return null;
        r[O[a][i]]|=1<<(to+(j>=n?n:0));
      }
      return r.filter(Boolean);
   });
 }
 const E=Array.from({length:N},(_,b)=>known(b)?[]:edges(b));
 const V=Array.from({length:N},(_,b)=>known(b)?0:Infinity);
 for(let h=1;h<N;h++){
   const added=[];
   for(let b=1;b<N;b++)if(V[b]===Infinity&&E[b].some(e=>e&&e.every(v=>V[v]<Infinity)))added.push(b);
   if(!added.length)break;
   for(const b of added)V[b]=h;
 }
 let checks=0;
 if(check){
   // Independent finite tree verifier: explicitly partition candidate histories.
   function tree(initial,h){
     if(initial.every(([s,y])=>y===initial[0][1]))return true;
     if(!h)return false;
     for(let a=0;a<k;a++){
       if(!initial.every(([s])=>T[s][a]>=0))continue;
       const branches=[[],[]];
       for(const [s,y] of initial)branches[O[s][a]].push([T[s][a],y]);
       if(branches.every(B=>tree(B,h-1)))return true;
     }
     return false;
   }
   for(let b=1;b<N;b++){
     const initial=Array.from({length:2*n},(_,i)=>i).filter(i=>b>>i&1).map(i=>[i%n,+(i>=n)]);
     for(let h=0;h<=4;h++){if(tree(initial,h)!==(V[b]<=h))throw Error("tree");checks++;}
   }
 }
 // One predetermined list can only use a query legal on every unresolved branch.
 const U=sets=>[...new Set(sets.filter(b=>!known(b)))].sort((a,b)=>a-b);
 const pending=[[U([start]),0]], seen=new Set([U([start]).join(",")]); let fixed=Infinity;
 for(let i=0;i<pending.length;i++){
   const [S,h]=pending[i];if(!S.length){fixed=h;break;}
   for(let a=0;a<k;a++)if(S.every(b=>E[b][a])){
     const next=U(S.flatMap(b=>E[b][a])), key=next.join(",");
     if(!seen.has(key)){seen.add(key);pending.push([next,h+1]);}
   }
 }
 const pairs=[];
 for(let i=0;i<n;i++)if(start>>i&1)for(let j=n;j<2*n;j++)if(start>>j&1)pairs.push(V[1<<i|1<<j]);
 return {adaptive:V[start],fixed,pairwise:pairs.every(Number.isFinite),checks};
}
const stats={fixtures:1200,tree_checks:0,possible:0,pairwise_but_impossible:0,fixed_impossible_but_adaptive_possible:0,adaptive_faster_than_fixed:0};
for(let i=0;i<stats.fixtures;i++){
 const n=3+i%2,k=3,T=Array.from({length:n},()=>Array.from({length:k},()=>rand(n+1)-1));
 const O=T.map(r=>r.map(()=>rand(2))),start=1|(1<<n+1)|(1<<n+2)|(i%2?(1<<3):0);
 const r=solve(T,O,start);
 stats.tree_checks+=r.checks;
 stats.possible+=Number.isFinite(r.adaptive);
 stats.pairwise_but_impossible+=r.pairwise&&!Number.isFinite(r.adaptive);
 stats.fixed_impossible_but_adaptive_possible+=Number.isFinite(r.adaptive)&&!Number.isFinite(r.fixed);
 stats.adaptive_faster_than_fixed+=r.adaptive<r.fixed&&Number.isFinite(r.fixed);
}
// Rows are A,B,C; targets 0,1,1; actions AB, AC, reset.
const witness={T:[[0,0,0],[1,-1,0],[-1,2,0]],O:[[0,0,0],[1,0,0],[0,1,0]],start:49};
const w=solve(witness.T,witness.O,witness.start);
if(!w.pairwise||Number.isFinite(w.adaptive))throw Error("counterexample");
console.log(JSON.stringify({stats,witness:{...witness,pairwise:w.pairwise,adaptive:"impossible",fixed:"impossible"}},null,2));
