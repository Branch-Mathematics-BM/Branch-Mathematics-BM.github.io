"use strict";
let seed=3602026;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(x){if(!x)throw Error("check")}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function combos(n,k){let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)rec(a.concat(i),i+1)}rec([],0);return out}
function det(M){if(M.length===0)return 1n;if(M.length===1)return M[0][0];return M[0].reduce((s,x,i)=>s+(i%2?-1n:1n)*x*det(M.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n)}
function signature(A,d){for(let r=Math.min(A.length,d);r>=1;r--){let g=0n;for(let I of combos(A.length,r))for(let J of combos(d,r))g=gcd(g,det(I.map(i=>J.map(j=>BigInt(A[i].v[j])))));if(g)return r+":"+g}return "0:1"}
function receipt(A,d){let B=[],s="0:1";for(let x of A){let v=signature(B.concat(x),d);if(v!==s){B.push(x);s=v}}return B}
function robust(A,d,B){let rem=new Map(A.map(x=>[x.id,x.c])),S=new Map();for(let j=0;j<=B;j++){let L=receipt(A.filter(x=>rem.get(x.id)>0),d);for(let x of L){S.set(x.id,x);rem.set(x.id,rem.get(x.id)-1)}}return [...S.values()]}
function surviving(A,D){return A.filter(x=>!D.has(x.id))}
function modular(A,d,m){let N=m**d,seen=new Uint8Array(N),q=[0];seen[0]=1;for(let i=0;i<q.length;i++){let z=q[i],v=[];for(let j=0;j<d;j++){v.push(z%m);z=Math.floor(z/m)}for(let a of A){let t=0,p=1;for(let j=0;j<d;j++){t+=((v[j]+a.v[j])%m+m)%m*p;p*=m}if(!seen[t]){seen[t]=1;q.push(t)}}}return seen.join("")}
function rational(A,d){let B=[],s=0;for(let x of A){let r=+signature(B.concat(x),d).split(":")[0];if(r>s){B.push(x);s=r}}return B}
let stats={systems:0,originalRows:0,latticeRows:0,rationalRows:0,weightedRows:0,unitRows:0,withdrawalChecks:0,mergeChecks:0,appendChecks:0,modularChecks:0,rationalModularFailures:0,nonrobustFailures:0,integerSignatureChecks:0,sharpPrimeFamilies:0,omissionFailures:0};
for(let t=0;t<300;t++){
 let d=2+rnd(2),n=3+rnd(5),B=rnd(3),A=Array.from({length:n},(_,id)=>({id,c:1+rnd(3),v:Array.from({length:d},()=>rnd(13)-6)}));
 let U=A.map(x=>({...x,c:1})),R=receipt(A,d),Q=rational(A,d),S=robust(A,d,B),T=robust(U,d,B),mid=1+rnd(n-1);
 let M=robust(robust(A.slice(0,mid),d,B).concat(robust(A.slice(mid),d,B)),d,B);
 let X={id:n,c:1+rnd(3),v:Array.from({length:d},()=>rnd(13)-6)},P=robust(S.concat(X),d,B),AX=A.concat(X);
 stats.systems++;stats.originalRows+=n;stats.latticeRows+=R.length;stats.rationalRows+=Q.length;stats.weightedRows+=S.length;stats.unitRows+=T.length;
 ok(signature(A,d)===signature(R,d));stats.integerSignatureChecks++;
 for(let mask=0;mask<2**(n+1);mask++){
  let D=new Set(),cost=0;for(let i=0;i<=n;i++)if(mask>>i&1){D.add(i);cost+=AX[i].c}
  if(cost>B)continue;
  if(!(mask>>n&1)){let sig=signature(surviving(A,D),d);
   ok(sig===signature(surviving(S,D),d));ok(sig===signature(surviving(M,D),d));stats.withdrawalChecks++;stats.mergeChecks++;
   if(sig!==signature(surviving(R,D),d))stats.nonrobustFailures++;
   for(let m of [2,3,4,5,6]){let a=modular(surviving(A,D),d,m);ok(a===modular(surviving(S,D),d,m));stats.modularChecks++;}
  }
  ok(signature(surviving(AX,D),d)===signature(surviving(P,D),d));stats.appendChecks++;
 }
 for(let m of [2,3,4,5,6,7,8])if(modular(A,d,m)!==modular(Q,d,m))stats.rationalModularFailures++;
}
let primes=[2,3,5,7,11,13,17,19,23,29];for(let n=2;n<=primes.length;n++){
 let all=primes.slice(0,n).reduce((a,b)=>a*b,1),A=primes.slice(0,n).map((p,id)=>({id,c:1,v:[all/p]}));
 ok(signature(A,1)==="1:1"&&receipt(A,1).length===n);stats.sharpPrimeFamilies++;
 for(let i=0;i<n;i++){let W=A.filter(x=>x.id!==i);ok(signature(W,1)==="1:"+primes[i]);stats.omissionFailures++}
}
let fixture=[{id:0,c:1,v:[6,0]},{id:1,c:1,v:[10,0]},{id:2,c:1,v:[15,0]}];
console.log(JSON.stringify({stats,fixture:{rows:fixture.map(x=>x.v),rationalRows:rational(fixture,2).length,integerRows:receipt(fixture,2).length,fullSignature:signature(fixture,2),omissions:fixture.map((_,i)=>signature(fixture.filter((_,j)=>i!==j),2))}},null,2));
