"use strict";
const mod=(a,m)=>((a%m)+m)%m;
function pop(x){let z=0;for(;x;x&=x-1)z++;return z}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return Math.abs(a)}
function primes(m){let z=[];for(let p=2;p<=m;p++)if(m%p===0){z.push(p);while(m%p===0)m/=p}return z}
function valuation(x,p,m){let r=0;while(m%p===0&&x%p===0){r++;m/=p;x/=p}return r}
function uf(n){let a=Array.from({length:n},(_,i)=>i);function root(x){while(a[x]!==x){a[x]=a[a[x]];x=a[x]}return x}return {root,join(i,j){i=root(i);j=root(j);if(i===j)return false;a[j]=i;return true}}}
function certificate(n,m,E,mask,one=false){
 let F=uf(n),K=0,A=Array.from({length:n},()=>[]);
 for(let i=0;i<E.length;i++)if(mask>>i&1){let [u,v,b]=E[i];if(F.join(u,v)){K|=1<<i;A[u].push([v,b]);A[v].push([u,-b])}}
 let p=Array(n).fill(null),C=Array(n).fill(-1);
 for(let i=0;i<n;i++)if(p[i]===null){p[i]=0;C[i]=i;let Q=[i];for(let u of Q)for(let [v,b] of A[u])if(p[v]===null){p[v]=mod(p[u]+b,m);C[v]=i;Q.push(v)}}
 let ps=primes(m),components=new Map();
 for(let i=0;i<n;i++)if(!components.has(C[i]))components.set(C[i],{g:m,best:ps.map(q=>({val:valuation(0,q,m),id:-1})),first:-1});
 for(let i=0;i<E.length;i++)if(mask>>i&1){let [u,v,b]=E[i],x=mod(p[u]+b-p[v],m),c=components.get(C[u]);c.g=gcd(c.g,x);if(x&&c.first<0)c.first=i;
  ps.forEach((q,j)=>{let val=valuation(x,q,m);if(val<c.best[j].val)c.best[j]={val,id:i}})
 }
 for(let c of components.values())if(one){if(c.first>=0)K|=1<<c.first}else for(let x of c.best)if(x.id>=0)K|=1<<x.id;
 return {K,C,p,g:Array.from({length:n},(_,i)=>components.get(C[i]).g),componentCount:components.size};
}
function lift(n,m,E,mask){
 let F=uf(n*m);
 for(let i=0;i<E.length;i++)if(mask>>i&1){let [u,v,b]=E[i];for(let j=0;j<m;j++)F.join(u*m+j,v*m+mod(j+b,m))}
 let ids=new Map(),out=[];for(let j=0;j<n*m;j++){let x=F.root(j);if(!ids.has(x))ids.set(x,ids.size);out.push(ids.get(x))}return out
}
function eq(a,b){return a.every((x,i)=>x===b[i])}
function model(n,m,R){
 let a=[];for(let i=0;i<n;i++)for(let k=0;k<m;k++){let v=i*m+k;let key=R.C[i]+":"+mod(k-R.p[i],R.g[i]);a.push(key)}
 let ids=new Map();return a.map(k=>{if(!ids.has(k))ids.set(k,ids.size);return ids.get(k)})
}
function receipt(n,m,E,c,B,mask){
 let left=c.map((w,i)=>mask>>i&1?w:0),K=0,t=0,blocks=0;
 while(t<=B){
  let alive=left.reduce((z,x,i)=>z|(x?1<<i:0),0),R=certificate(n,m,E,alive).K;
  if(!R)break;let ids=left.map((_,i)=>i).filter(i=>R>>i&1),q=Math.min(B+1-t,...ids.map(i=>left[i]));
  for(let i of ids)left[i]-=q;K|=R;t+=q;blocks++;
 }
 return {K,blocks};
}
function cost(c,z){return c.reduce((s,x,i)=>s+((z>>i&1)?x:0),0)}
function cutSupport(n,m,E,x){
 let z=0;for(let i=0;i<E.length;i++){let [u,v,b]=E[i];for(let k=0;k<m;k++)if((x>>(u*m+k)&1)!==(x>>(v*m+mod(k+b,m))&1)){z|=1<<i;break}}return z
}
function cutOK(support,c,B,full,K){for(let z of support)if(cost(c,K&z)<Math.min(B+1,cost(c,full&z)))return false;return true}
function brute(n,m,E,c,B,full,K){for(let z=full;;z=(z-1)&full){if(cost(c,z)<=B&&!eq(lift(n,m,E,full&~z),lift(n,m,E,K&~z)))return false;if(!z)break}return true}
let seed=349,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
let S={families:0,originalEdges:0,baseEdges:0,robustEdges:0,basisBlocks:0,liftModelChecks:0,baseChecks:0,withdrawalChecks:0,mergeChecks:0,componentChecks:0,oneWitnessFailures:0,cutEquivalenceChecks:0,cutFamilies:0,oneWitnessExample:null,sharp:[]};
for(let t=0;t<800;t++){
 let n=3+rand(4),m=[2,3,4,6,12,30][t%6],a=4+rand(7),E=Array.from({length:a},()=>[rand(n),rand(n),rand(m)]),c=Array.from({length:a},()=>1+rand(5)),B=rand(7),full=(1<<a)-1;
 let F=certificate(n,m,E,full),K=receipt(n,m,E,c,B,full),A=lift(n,m,E,full),one=certificate(n,m,E,full,true).K;
 if(!eq(model(n,m,F),A)||!eq(lift(n,m,E,F.K),A)||pop(F.K)>n-F.componentCount+primes(m).length*F.componentCount)throw Error("base");
 S.families++;S.originalEdges+=a;S.baseEdges+=pop(F.K);S.robustEdges+=pop(K.K);S.basisBlocks+=K.blocks;S.liftModelChecks++;S.baseChecks++;
 if(!eq(lift(n,m,E,one),A)){S.oneWitnessFailures++;if(!S.oneWitnessExample)S.oneWitnessExample={n,m,E,certificate:F.K,one,g:F.g}}
 let L=rand(1<<a),R=full^L,merge=receipt(n,m,E,c,B,receipt(n,m,E,c,B,L).K|receipt(n,m,E,c,B,R).K).K;
 for(let z=0;z<=full;z++)if(cost(c,z)<=B){
  let ref=lift(n,m,E,full&~z),got=lift(n,m,E,K.K&~z),F0=certificate(n,m,E,full&~z);
  if(!eq(ref,got)||!eq(ref,model(n,m,F0))||!eq(ref,lift(n,m,E,merge&~z)))throw Error("robust");
  S.withdrawalChecks++;S.mergeChecks++;S.liftModelChecks++;
  // A component consistent iff its zero-sheet vertex cannot reach any other sheet.
  for(let i=0;i<n;i++){let consistent=F0.g[i]===m;let direct=ref.slice(i*m,(i+1)*m).every((x,j)=>j===0||x!==ref[i*m]);if(consistent!==direct)throw Error("component");S.componentChecks++}
 }
}
for(let t=0;t<160;t++){
 let n=2+rand(2),m=2+rand(2),a=3+rand(5),E=Array.from({length:a},()=>[rand(n),rand(n),rand(m)]),c=Array.from({length:a},()=>1+rand(4)),B=rand(5),full=(1<<a)-1;
 // One representative per complementary cut, deduplicated reading support masks.
 let support=new Set();for(let x=1;x<1<<(n*m-1);x++)support.add(cutSupport(n,m,E,x));
 for(let K=0;K<=full;K++){if(cutOK(support,c,B,full,K)!==brute(n,m,E,c,B,full,K))throw Error("cut characterization");S.cutEquivalenceChecks++}S.cutFamilies++;
}
for(let m of [2,6,30,210,12,60]){
 let ps=primes(m),E=ps.map(p=>[0,0,m/p]),full=(1<<E.length)-1,F=certificate(1,m,E,full);
 if(F.K!==full||F.g[0]!==gcd(0,ps.reduce((g,p)=>gcd(g,m/p),m)))throw Error("sharp");
 for(let i=0;i<E.length;i++)if(eq(lift(1,m,E,full),lift(1,m,E,full^(1<<i))))throw Error("prime omission");
 S.sharp.push({m,distinctPrimes:ps.length,edges:E,fullGCD:F.g[0],omittedGCDs:E.map((_,i)=>certificate(1,m,E,full^(1<<i)).g[0])})
}
console.log(JSON.stringify(S,null,2));
