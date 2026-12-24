"use strict";
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function frac(a,b){let x=a,y=b;while(y){let z=x%y;x=y;y=z}return [a/x,b/x]}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function extrema(A){let lo=null,hi=null;for(let [m,p] of A){if(!lo||cmp(p,lo.p)<0)lo={m,p};if(!hi||cmp(p,hi.p)>0)hi={m,p}}return {lo,hi}}
function odds(n,k,E,L,H){
 let masks=Array.from({length:1<<n},(_,i)=>i).filter(m=>pop(m)===k);
 let powers=Array.from({length:k+1},(_,i)=>L**(k-i)*H**i);
 let P=[];
 for(let h=0;h<(1<<n);h++){let a=0,b=0;for(let m of masks){let w=powers[pop(h&m)];b+=w;if(E[m])a+=w}P.push(frac(a,b))}
 return P;
}
function dominance(n,k,E){
 let D=Array.from({length:n},()=>Array(n).fill(true));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
  let b=(1<<i)|(1<<j);
  for(let m=0;m<(1<<n);m++)if(!(m&b)&&pop(m)===k-1&&E[m|(1<<i)]<E[m|(1<<j)]){D[i][j]=false;break}
 }
 return D;
}
function chains(D){
 let n=D.length,adj=D.map((r,i)=>r.map((v,j)=>v&&i!==j&&(!D[j][i]||i<j)?j:-1).filter(j=>j>=0)),R=Array(n).fill(-1);
 function aug(i,seen){for(let j of adj[i])if(!seen[j]){seen[j]=true;if(R[j]<0||aug(R[j],seen)){R[j]=i;return true}}return false}
 for(let i=0;i<n;i++)aug(i,Array(n).fill(false));
 let next=Array(n).fill(-1);R.forEach((i,j)=>{if(i>=0)next[i]=j});
 let C=[];for(let j=0;j<n;j++)if(R[j]<0){let c=[];for(let i=j;i>=0;i=next[i])c.push(i);C.push(c)}
 if(C.flat().length!==n)throw Error("chain cover");return C;
}
function candidates(C,reverse=false){
 let A=[0];for(let c0 of C){let c=reverse?c0.slice().reverse():c0,p=[0];for(let i of c)p.push(p[p.length-1]|(1<<i));A=A.flatMap(m=>p.map(x=>m|x))}return A
}
let seed=344,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
function event(n,k,type){
 let E=new Array(1<<n).fill(0),masks=E.map((_,i)=>i).filter(m=>pop(m)===k),a=Array.from({length:n},()=>rand(9)),b=Array.from({length:n},()=>rand(9)),sum=(m,A)=>A.reduce((s,x,i)=>s+((m>>i)&1)*x,0);
 let t1=sum(masks[rand(masks.length)],a),t2=sum(masks[rand(masks.length)],b);
 let law=Array.from({length:2+rand(3)},()=>{let intervals=Array.from({length:n},()=>{let l=rand(9);return [l,l+rand(6)]});return intervals});
 for(let m of masks){
  if(type===0)E[m]=+(sum(m,a)>=t1);
  else if(type===1)E[m]=+(sum(m,a)>=t1||sum(m,b)>=t2);
  else if(type===2)E[m]=+law.some(L=>{let lo=-100,hi=100;for(let i=0;i<n;i++)if(!(m>>i&1)){lo=Math.max(lo,L[i][0]);hi=Math.min(hi,L[i][1])}return lo<=hi});
  else E[m]=rand(2);
 }
 return E;
}
let S={families:0,corners:0,maxCandidates:0,minCandidates:0,strictReductions:0,chainCounts:{},swapChecks:0,transitivityChecks:0,interiorChecks:0,nonconstant:0,byType:[],largestReduction:null,naiveCounterexample:null,fixedCountCounterexample:null};
for(let t=0;t<4;t++)S.byType.push({type:t,families:0,corners:0,candidates:0,strict:0});
for(let trial=0;trial<640;trial++){
 let n=5+rand(5),k=1+rand(n-1),type=trial%4,L=1+rand(2),H=L+1+rand(5),E=event(n,k,type);
 let D=dominance(n,k,E),C=chains(D),P=odds(n,k,E,L,H),A=candidates(C),B=candidates(C,true),all=extrema(P.map((p,m)=>[m,p])),hi=extrema(A.map(m=>[m,P[m]])).hi,lo=extrema(B.map(m=>[m,P[m]])).lo;
 if(cmp(all.hi.p,hi.p)||cmp(all.lo.p,lo.p))throw Error("corner reduction");
 let Q=S.byType[type];Q.families++;Q.corners+=P.length;Q.candidates+=A.length;
 S.families++;S.corners+=P.length;S.maxCandidates+=A.length;S.minCandidates+=B.length;S.chainCounts[C.length]=(S.chainCounts[C.length]||0)+1;
 if(cmp(hi.p,lo.p))S.nonconstant++;
 if(A.length<P.length){S.strictReductions++;Q.strict++}
 if(!S.largestReduction||P.length/A.length>S.largestReduction.factor)S.largestReduction={n,k,type,L,H,chains:C,corners:P.length,candidates:A.length,factor:P.length/A.length,lo,hi};
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let h=0;h<n;h++){if(D[i][j]&&D[j][h]&&!D[i][h])throw Error("transitivity");S.transitivityChecks++}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&D[i][j]){
  for(let m=0;m<P.length;m++)if(!(m>>i&1)&&(m>>j&1)){
   if(cmp(P[m^(1<<i)^(1<<j)],P[m])<0)throw Error("swap");S.swapChecks++;
  }
 }
 for(let z=0;z<5;z++){
  let W=Array.from({length:n},()=>4*L+rand(4*(H-L)+1)),a=0,b=0;
  for(let m=0;m<(1<<n);m++)if(pop(m)===k){
   let w=1;for(let i=0;i<n;i++)if(m>>i&1)w*=W[i];b+=w;if(E[m])a+=w;
  }
  // With n<=9, k<=8 and W<=28, total and ratio products against
  // reduced corner denominators remain exact for these values using BigInt.
  const compareExact=(x,y)=>BigInt(x[0])*BigInt(y[1])-BigInt(y[0])*BigInt(x[1]);
  if(compareExact([a,b],lo.p)<0n||compareExact([a,b],hi.p)>0n)throw Error("interior");
  S.interiorChecks++;
 }
}
// Search graph events on 2-subsets for failures of ordering by degree.
let n=6,k=2,edges=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)edges.push((1<<i)|(1<<j));
for(let g=1;g<(1<<edges.length)&&(!S.naiveCounterexample||!S.fixedCountCounterexample);g++){
 let E=Array(1<<n).fill(0),deg=Array(n).fill(0);
 edges.forEach((m,i)=>{if(g>>i&1){E[m]=1;for(let j=0;j<n;j++)if(m>>j&1)deg[j]++}});
 let order=deg.map((_,i)=>i).sort((a,b)=>deg[b]-deg[a]||a-b),A=candidates([order]);
 let P=odds(n,k,E,1,7),all=extrema(P.map((p,m)=>[m,p])).hi,naive=extrema(A.map(m=>[m,P[m]])).hi;
 if(!S.naiveCounterexample&&cmp(all.p,naive.p)>0)S.naiveCounterexample={winningPairs:edges.filter(m=>E[m]),degrees:deg,order,all,naive};
 if(!S.fixedCountCounterexample)for(let h=1;h<n;h++)if(deg[order[h-1]]>deg[order[h]]){
  let best=extrema(P.map((p,m)=>[m,p]).filter(([m])=>pop(m)===h)).hi,score=P[A[h]];
  if(cmp(best.p,score)>0){S.fixedCountCounterexample={winningPairs:edges.filter(m=>E[m]),degrees:deg,order,h,all:best,degreePrefix:{m:A[h],p:score}};break}
 }
}
// Positive odds with different boxes: a swap may leave the allowed domain.
S.heterogeneousBox={n:2,k:1,event:"only identity 0",oddsBoxes:[[1,2],[3,4]],minimum:[1,5],maximum:[2,5],note:"every allowed vector has the lower odds on the more desirable identity"};

// Separate endpoint boxes on known groups; swaps allowed only within equal-box groups.
S.groupBoxChecks=0;S.groupBoxCorners=0;S.groupBoxCandidates=0;S.groupBoxStrict=0;
for(let trial=0;trial<240;trial++){
 let n=5+rand(4),k=1+rand(n-1),E=event(n,k,trial%4),D=dominance(n,k,E);
 let group=Array.from({length:n},()=>rand(3)),L=[1,2,4],H=[3,5,7];
 let DG=D.map((r,i)=>r.map((v,j)=>v&&group[i]===group[j]));
 let C=chains(DG),A=candidates(C),B=candidates(C,true),P=[];
 const masks=Array.from({length:1<<n},(_,i)=>i).filter(m=>pop(m)===k);
 for(let h=0;h<(1<<n);h++){
  let a=0,b=0,W=group.map((g,i)=>h>>i&1?H[g]:L[g]);
  for(let m of masks){let w=1;for(let i=0;i<n;i++)if(m>>i&1)w*=W[i];b+=w;if(E[m])a+=w}
  P.push(frac(a,b));
 }
 let all=extrema(P.map((p,m)=>[m,p]));
 if(cmp(all.hi.p,extrema(A.map(m=>[m,P[m]])).hi.p)||cmp(all.lo.p,extrema(B.map(m=>[m,P[m]])).lo.p))throw Error("group box");
 S.groupBoxChecks++;S.groupBoxCorners+=P.length;S.groupBoxCandidates+=A.length;S.groupBoxStrict+=+(A.length<P.length);
}
console.log(JSON.stringify(S,null,2));
