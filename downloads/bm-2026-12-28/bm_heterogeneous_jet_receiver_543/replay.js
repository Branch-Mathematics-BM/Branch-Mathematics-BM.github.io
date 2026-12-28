"use strict";
const full=process.argv.includes("--full"),rows=[],C={contracts:0,nonzeroPolynomials:0,supportMasks:0,targetGate:0,unweighted:0,weighted:0,dp:0,asymmetric:0,weightedTotalFalse:0,weightedRescues:0,witnesses:0,decoder:0,decodeEmpty:0,decodeUnique:0,literalWords:0,literalAmbiguous:0};
function ck(x,msg){if(!x)throw Error(msg)}
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const masks=n=>Array.from({length:1<<n},(_,i)=>i), subm=(s)=>{let a=[];for(let t=s;;t=(t-1)&s){a.push(t);if(!t)return a}};
const weight=(s,w)=>w.reduce((v,x,i)=>v+((s>>i&1)?x:0),0),mod=(x,q)=>(x%q+q)%q;
function digits(z,n,q){let a=[];for(let i=0;i<n;i++){a.push(z%q);z=Math.floor(z/q)}return a}
function bin(n,k){if(k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
function jet(p,a,m,q){return Array.from({length:m},(_,k)=>mod(p.reduce((v,c,j)=>v+(j>=k?c*bin(j,k)*a**(j-k):0),0),q))}
function pmul(a,b,q){let c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=mod(c[i+j]+x*y,q)));return c}
function rootpoly(mask,m,q){let p=[1];m.forEach((v,i)=>{if(mask>>i&1)for(let j=0;j<v;j++)p=pmul(p,[-i,1],q)});return p}
function support(p,m,q){let s=0;m.forEach((v,i)=>{if(jet(p,i,v,q).some(x=>x))s|=1<<i});return s}
function target(p,ts,q){return ts.reduce((mask,[a,k],i)=>mask|(jet(p,a,k+1,q)[k]!==0?1<<i:0),0)}
function code(p,m,q){return m.map((v,i)=>jet(p,i,v,q))}
function mism(a,b){let s=0;a.forEach((v,i)=>{if(v.some((x,j)=>x!==b[i][j]))s|=1<<i});return s}
function solve(A,rhs,d,q){let M=A.map((v,i)=>[...v,rhs[i]]),r=0;for(let j=0;j<=d&&r<M.length;j++){let t=M.findIndex((v,i)=>i>=r&&v[j]);if(t<0)continue;[M[t],M[r]]=[M[r],M[t]];let inv=1;while(mod(inv*M[r][j],q)!==1)inv++;M[r]=M[r].map(v=>mod(v*inv,q));for(let i=0;i<M.length;i++)if(i!==r){let v=M[i][j];M[i]=M[i].map((x,k)=>mod(x-v*M[r][k],q));}r++}if(M.some(v=>v.slice(0,d+1).every(x=>!x)&&v[d+1]))return null;if(r<d+1)return undefined;return M.slice(0,d+1).map(v=>v[d+1])}
function decode(y,m,d,q,E,w,B){const all=(1<<m.length)-1,out=new Map();for(const U of subm(all^E))if(weight(U,w)<=B){let S=all^(E|U);if(weight(S,m)<=d)continue;let A=[],v=[];m.forEach((mi,i)=>{if(S>>i&1)for(let k=0;k<mi;k++){A.push(Array.from({length:d+1},(_,j)=>j<k?0:mod(bin(j,k)*i**(j-k),q)));v.push(y[i][k])}});let p=solve(A,v,d,q);ck(p!==undefined,"full jet rank");if(p&&weight(mism(code(p,m,q),y)&~E,w)<=B)out.set(p.join(","),p)}return [...out.keys()].sort();}
function dp(m,w,E,B0,B1){let v=Array.from({length:B0+1},()=>Array(B1+1).fill(-Infinity));v[0][0]=0;for(let i=0;i<m.length;i++)if(!(E>>i&1)){let next=v.map(r=>r.slice());for(let j=0;j<=B0;j++)for(let k=0;k<=B1;k++)if(Number.isFinite(v[j][k])){if(j+w[i]<=B0)next[j+w[i]][k]=Math.max(next[j+w[i]][k],v[j][k]+m[i]);if(k+w[i]<=B1)next[j][k+w[i]]=Math.max(next[j][k+w[i]],v[j][k]+m[i]);}v=next;}return Math.max(...v.flat())}
function split(D,w,B0,B1){return subm(D).find(U=>weight(U,w)<=B0&&weight(D^U,w)<=B1)}
for(const q of [3,5])for(let n=2;n<=Math.min(q-1,4);n++)for(let j=0;j<3**n;j++){let m=digits(j,n,3).map(x=>x+1),all=(1<<n)-1,ts=[...Array.from({length:n+1},(_,a)=>[a,0]),[0,1],[n,1],[0,2]],M=m.reduce((a,b)=>a+b,0);
for(let d=0;d<=Math.min(4,M);d++){C.contracts++;let found=new Set(),tar=new Array(all+1).fill(0),polys=[],min=n;
 for(let i=0;i<q**(d+1);i++){const p=digits(i,d+1,q);polys.push(p);if(i===0)continue;let D=support(p,m,q);found.add(D);tar[D]|=target(p,ts,q);min=Math.min(min,pop(D));C.nonzeroPolynomials++}
 let expectedMin=n;const targets=[],allowed=[];
 for(let U of masks(n)){let S=all^U,w=weight(S,m),R=w<=d?rootpoly(S,m,q):null;ck(found.has(U)===(w<=d),"support theorem");if(R){ck(support(R,m,q)===U,"root witness");C.witnesses++;expectedMin=Math.min(expectedMin,pop(U));}
 C.supportMasks++;let pred=0,actual=0;if(R)for(let j=0;j<=d-w;j++)pred|=target([...Array(j).fill(0),...R],ts,q);for(const D of subm(U))actual|=tar[D];ck(pred===actual,"target kernel");C.targetGate++;targets.push(pred);if(R)allowed.push(U);
 }
 ck(expectedMin===min,"distance");const sort=m.slice().sort((a,b)=>a-b);let sum=0,k=0;for(const x of sort)if(sum+x<=d){sum+=x;k++}else break;ck(min===n-k,"distance sorted");
 const unweighted=[];for(let e=0;e<=n;e++)for(let s=0;s<=n;s++){let th=n-2*e-s,unique=th>=0&&sort.slice(0,th).reduce((a,b)=>a+b,0)>d;let actual=!allowed.some(D=>pop(D)<=2*e+s);ck(unique===actual,"Hamming error-erasure");C.unweighted++;unweighted.push([e,s,unique])}
 const weighted=[];for(let t=0;t<3;t++){let w=m.map((v,i)=>t===0?1:t===1?1+(i*2+j)%4:2+(i+j)%3);for(const E of [0,1<<(j%n)])for(let B=0;B<=4;B++){let avail=all^E,aff=subm(avail).filter(U=>weight(U,w)<=B),reached=new Set();for(const U of aff)for(const V of aff)reached.add(E|U|V);
 let mat=0;for(const U of reached)mat|=targets[U];let ambiguous=[...reached].some(U=>weight(all^U,m)<=d),actual=allowed.some(D=>split(D&avail,w,B,B)!==undefined);
 ck(ambiguous===actual,"weighted union vs partition");let optimum=dp(m,w,E,B,B),brute=Math.max(...[...reached].map(U=>weight(U&avail,m)));ck(optimum===brute&&(M-weight(E,m)-optimum<=d)===actual,'dynamic programming');C.dp++;let asymmetric=allowed.some(D=>split(D&avail,w,B,B+1)!==undefined),optAsym=dp(m,w,E,B,B+1);ck((M-weight(E,m)-optAsym<=d)===asymmetric,'asymmetric budgets');C.asymmetric++;let total=allowed.some(D=>weight(D&avail,w)<=2*B);if(total&&!actual){C.weightedTotalFalse++;C.weightedRescues++;}
 let actualTarget=0;for(const D of found)if(split(D&avail,w,B,B)!==undefined)actualTarget|=tar[D];ck(mat===actualTarget,"weighted target");C.weighted++;
 let details={w,E,B,optimum,asymmetricBudget:[B,B+1],asymmetricOptimum:optAsym,asymmetricAmbiguous:asymmetric,unique:!actual,totalCostSuggestsAmbiguity:total,ambiguousTargets:mat};if(actual){let D=allowed.find(D=>split(D&avail,w,B,B)!==undefined),U=split(D&avail,w,B,B),V=(D&avail)^U,R=rootpoly(all^D,m,q);let y=code(R,m,q).map((v,i)=>U>>i&1?v:v.map(()=>0));ck(weight(mism(code([0],m,q),y)&avail,w)<=B&&weight(mism(code(R,m,q),y)&avail,w)<=B,"shared word");details.witness={D,U,V,p:R,y};}
 if(!actual&&t===1&&B<=2&&E===0){let p=polys[(j+d+B)%polys.length],y=code(p,m,q),U=aff[aff.length-1];for(let i=0;i<n;i++)if(U>>i&1)y[i][0]=mod(y[i][0]+1,q);let decoded=decode(y,m,d,q,E,w,B),literal=polys.filter(p=>weight(mism(code(p,m,q),y)&avail,w)<=B).map(p=>p.join(",")).sort();ck(JSON.stringify(decoded)===JSON.stringify(literal)&&decoded.length===1,"decode");C.decoder++;C.decodeUnique++;details.decoder={truth:p,corruptMask:U,y,decoded};
 let garbage=y.map((v,i)=>v.map((x,k)=>mod(x+i+k+1,q))),dd=decode(garbage,m,d,q,E,w,B),ll=polys.filter(p=>weight(mism(code(p,m,q),garbage)&avail,w)<=B).map(p=>p.join(",")).sort();ck(JSON.stringify(dd)===JSON.stringify(ll),"decoder arbitrary");C.decoder++;if(!dd.length)C.decodeEmpty++;else C.decodeUnique++;
 }
 weighted.push(details);}}
 rows.push({kind:"contract",q,n,m,d,targets:ts,min,possibleDifferenceMasks:allowed,targetChangeMasksByCoveredSet:targets,unweighted,weighted});
}}
 // Literal received words on tiny alphabet: enumerate every complete word independent of support argument.
for(let q of [3])for(let m of [[1,1],[1,2],[2,2]])for(let d=0;d<=2;d++)for(let w of [[1,1],[1,3],[2,2]])for(let B=0;B<=3;B++)for(let E of [0,1]){let polys=Array.from({length:q**(d+1)},(_,i)=>digits(i,d+1,q)),codes=polys.map(p=>code(p,m,q)),max=0,amb=0,M=m[0]+m[1];for(let i=0;i<q**M;i++){let a=digits(i,M,q),y=[a.slice(0,m[0]),a.slice(m[0])],ct=codes.filter(c=>weight(mism(c,y)&~E,w)<=B).length;C.literalWords++;max=Math.max(max,ct);if(ct>1){amb++;C.literalAmbiguous++}}
 let predicted=polys.slice(1).some(p=>split(support(p,m,q)&~E,w,B,B)!==undefined);ck(predicted===(max>1),"literal words");rows.push({kind:"literal",q,m,d,w,B,E,words:q**M,ambiguousWords:amb,maxList:max});}
 // Weighted counterexample: total 8 but cannot split 3,3,2 into two budgets 4.
 ck(split(7,[3,3,2],4,4)===undefined,"weighted total counterexample");
 const fixture={m:[1,1,1],degree:0,cost:[3,3,2],budget:4,allDistinctConstants:true,totalDisagreementCost:8,split:null,unique:true};
 const lacunary={q:5,degree:2,p:[4,0,1],samples:[[1,0],[4,0],[0,1]]};ck(lacunary.samples.every(([a,k])=>jet(lacunary.p,a,k+1,5)[k]===0),'lacunary');const characteristic={q:3,p:[0,0,0,1],hasse3:jet([0,0,0,1],0,4,3)[3]};ck(characteristic.hasse3===1,'Hasse characteristic');const out={run:543,counts:C,fixture,lacunary,characteristic,scope:"formal univariate polynomial Hasse prefix jets, block error and erasure contracts; exact finite field replay"};if(full)out.rows=rows;console.log(JSON.stringify(out));

