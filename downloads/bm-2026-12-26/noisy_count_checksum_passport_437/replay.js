"use strict";
const ck=(v,m)=>{if(!v)throw Error(m)},mod=(v,n)=>((v%n)+n)%n, dist=(a,b)=>a.reduce((s,x,i)=>s+Math.abs(x-b[i]),0),hd=(a,b)=>a.reduce((s,x,i)=>s+(x!==b[i]),0);
let checks={dimensions:0,displacements:0,localCrossPairs:0,alphabetCandidatePairs:0,receivedMessages:0,trustedMessages:0,masks:0,completions:0,graphEdges:0,colorNodes:0,colorChecks:0,targetSavings:0,maskReportChecks:0};
function ball(d){let O=Array(d).fill(0),B=[O];for(let i=0;i<d;i++)for(let s of [-1,1]){let x=O.slice();x[i]=s;B.push(x)}return B;}
function design(d){let best=null;for(let a=2;a<=2*d+1;a++)for(let b=a;b<=2*d+1;b++){checks.alphabetCandidatePairs++;if((a-1)*(b-1)>=2*d&&(!best||a*b<best[0]*best[1]))best=[a,b];}let [a,b]=best,seen=new Set(),columns=[];
 for(let i=1;i<a;i++)for(let j=1;j<b;j++){let k=i*b+j,neg=(a-i)*b+b-j;if(k===neg||seen.has(k)||seen.has(neg))continue;seen.add(k);seen.add(neg);if(columns.length<d)columns.push([i,j]);}
 ck(columns.length===d,"inverse pairs");return {a,b,columns};}
function code(x,D){return [mod(x.reduce((s,v,i)=>s+v*D.columns[i][0],0),D.a),mod(x.reduce((s,v,i)=>s+v*D.columns[i][1],0),D.b)];}
function trusted(x){return mod(x.reduce((s,v,i)=>s+(i+1)*v,0),2*x.length+1);}
function neighbors(x){return ball(x.length).map(b=>x.map((v,i)=>v+b[i]));}
function testLocal(d,D){
 const origin=Array(d).fill(0),B=ball(d),C=code(origin,D);
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let a=B[i],b=B[j],dp=dist(a,b);ck(trusted(a)!==trusted(b),"trusted cross");ck(hd(code(a,D),code(b,D))>=(dp===1?2:1),"noisy cross");checks.localCrossPairs++}
 let S=new Map;for(let a of B)for(let b of B){let x=a.map((v,i)=>v+b[i]);S.set(x.join(","),x)}
 for(let x of S.values()){let s=dist(x,origin);if(!s)continue;ck(trusted(x)!==trusted(origin),"trusted displacement");ck(hd(code(x,D),C)>=(s===1?2:1),"noisy displacement");checks.displacements++}
}
function pointSet(d,side){let P=[[]];for(let i=0;i<d;i++)P=P.flatMap(p=>Array.from({length:side},(_,j)=>p.concat(j)));return P;}
function verifyChannel(P,D){
 let T=new Map(),M=new Map();function put(M,report,symbol,x){let k=report.join(",")+"|"+symbol.join(","),id=x.join(","),old=M.get(k);ck(old===undefined||old===id,"ambiguous received message");M.set(k,id);}
 for(let x of P){let c=code(x,D);for(let u of neighbors(x)){put(T,u,[trusted(x)],x);put(M,u,c,x);checks.trustedMessages++;checks.receivedMessages++}
 for(let i=0;i<2;i++)for(let j=0;j<(i===0?D.a:D.b);j++){if(j===c[i])continue;let z=c.slice();z[i]=j;put(M,x,z,x);checks.receivedMessages++}}
 return {points:P.length,trustedDistinct:T.size,noisyDistinct:M.size};
}
let dimensions=[];
for(let d=1;d<=20;d++){let D=design(d);testLocal(d,D);let actual=d<=7?verifyChannel(pointSet(d,3),D):null;dimensions.push({d,trustedAlphabet:2*d+1,noisyAlphabets:[D.a,D.b],product:D.a*D.b,columns:D.columns,actual});checks.dimensions++;}
// Independent exact graph coloring for a known ternary word. Vertices are
// attainable count pairs and their exact longest-run support is a label.
function graph(P,target){let A=P.map(()=>[]);for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(dist(P[i].v,P[j].v)<=2&&(!target||P[i].label!==P[j].label)){A[i].push(j);A[j].push(i);checks.graphEdges++}return A;}
function coloring(A,q){let n=A.length,C=Array(n).fill(-1);function dfs(done){checks.colorNodes++;if(done===n)return true;let best=-1,sat=-1,deg=-1,used;
 for(let i=0;i<n;i++)if(C[i]<0){let U=new Set(A[i].filter(j=>C[j]>=0).map(j=>C[j]));if(U.size>sat||(U.size===sat&&A[i].length>deg)){best=i;sat=U.size;deg=A[i].length;used=U;}}
 if(sat>=q)return false;
 let max=Math.min(q-1,Math.max(-1,...C)+1);
 for(let c=0;c<=max;c++)if(!used.has(c)){C[best]=c;if(dfs(done+1))return true;C[best]=-1}return false;}
 return dfs(0)?C:null;
}
const exact=(A)=>{for(let q=1;q<=5;q++){let c=coloring(A,q);if(c){for(let i=0;i<A.length;i++)for(let j of A[i]){ck(c[i]!==c[j],"color invalid");checks.colorChecks++;}return {q,c};}}throw Error("5 color bound");};
function stats(x){let k=0,r=0,h=0,s=0;for(let v of x){if(v){k++;if(s===0)r++;s++;h=Math.max(h,s)}else s=0;}return [k,r,h];}
function feasible(p){let M=new Map(),x=p.slice();function f(i){if(i===x.length){let [k,r,h]=stats(x),key=k+","+r,S=M.get(key)||new Set;S.add(h);M.set(key,S);checks.completions++;return;}if(p[i]===2){x[i]=0;f(i+1);x[i]=1;f(i+1)}else f(i+1)}f(0);
 return [...M].map(([key,S])=>({v:key.split(",").map(Number),label:[...S].sort((a,b)=>a-b).join(",")})).sort((a,b)=>a.v[0]-b.v[0]||a.v[1]-b.v[1]);}
let summary=[],firstFivePair=null,firstFiveTarget=null,bestSaving=null,graphCache=new Map;
for(let n=0;n<=8;n++){let counts=Array.from({length:6},()=>Array(6).fill(0));for(let i=0;i<3**n;i++){let j=i,p=Array.from({length:n},()=>{let x=j%3;j=Math.floor(j/3);return x}),P=feasible(p);checks.masks++;
 let key=JSON.stringify(P),res=graphCache.get(key);
 if(!res){let A=graph(P,false),B=graph(P,true),a=exact(A),b=exact(B);res={a,b};graphCache.set(key,res);}
 let {a,b}=res;let pairMap=new Map(),targetMap=new Map();for(let j=0;j<P.length;j++)for(let report of neighbors(P[j].v)){let key=report.join(',')+'|'+a.c[j],key2=report.join(',')+'|'+b.c[j],id=P[j].v.join(','),label=P[j].label;ck(!pairMap.has(key)||pairMap.get(key)===id,'pair decode');ck(!targetMap.has(key2)||targetMap.get(key2)===label,'target decode');pairMap.set(key,id);targetMap.set(key2,label);checks.maskReportChecks+=2;}ck(b.q<=a.q,"target improvement");counts[a.q][b.q]++;
 if(b.q<a.q)checks.targetSavings++;
 let entry={p:p.join(""),points:P,pairAlphabet:a.q,targetAlphabet:b.q,pairColors:a.c,targetColors:b.c};
 if(a.q===5&&!firstFivePair)firstFivePair=entry;if(b.q===5&&!firstFiveTarget)firstFiveTarget=entry;if(!bestSaving||a.q-b.q>bestSaving.pairAlphabet-bestSaving.targetAlphabet)bestSaving=entry;
 }summary.push({n,counts});}
console.log(JSON.stringify({checks,dimensions,graphCacheSize:graphCache.size,summary,firstFivePair,firstFiveTarget,bestSaving},null,2));
