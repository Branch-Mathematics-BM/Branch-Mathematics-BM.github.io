"use strict";
const full=process.argv.includes("--full"),rows=[];
const put=x=>{if(full)rows.push(x)},assert=(x,m)=>{if(!x)throw Error(m)};
let seed=61228;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n},ri=n=>rnd(2*n+1)-n;
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>Number((a[0]*b[1]>b[0]*a[1]))-Number((a[0]*b[1]<b[0]*a[1])),str=a=>a[0]+"/"+a[1];
const zero=Q(0),sum=a=>a.reduce(add,zero),qdot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),minus=(a,b)=>a.map((x,i)=>x-b[i]),sq=a=>dot(a,a),dist=(a,b)=>sq(minus(a,b));
function det(A){const n=A.length;if(!n)return 1n;if(n===1)return BigInt(A[0][0]);let s=0n;for(let i=0;i<n;i++)s+=(i%2?-1n:1n)*BigInt(A[0][i])*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i)));return s}
const gram=V=>V.map(v=>V.map(w=>dot(v,w)));
function principal(A){let good=true,r=0,counts=0;for(let mask=1;mask<(1<<A.length);mask++){let I=A.map((_,i)=>i).filter(i=>(mask>>i)&1),v=det(I.map(i=>I.map(j=>A[i][j])));counts++;if(v<0n)good=false;if(v>0n)r=Math.max(r,I.length)}return {good,r:good?r:null,counts}}
function schur(A){let B=A.map(r=>r.map(x=>Q(x))),rank=0,n=A.length,terms=[];
 while(true){if(B.some((r,i)=>r[i][0]<0n))return {good:false,r:null};
 let k=B.findIndex((r,i)=>r[i][0]>0n);if(k<0){if(B.some(r=>r.some(x=>x[0]!==0n)))return {good:false,r:null};break}
 let v=B.map(r=>r[k]),p=B[k][k];terms.push({v,p});B=B.map((r,i)=>r.map((x,j)=>sub(x,div(mul(v[i],v[j]),p))));rank++;
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)assert(cmp(sum(terms.map(({v,p})=>div(mul(v[i],v[j]),p))),Q(A[i][j]))===0,"Schur reconstruction");
 return {good:true,r:rank};
}
function distMat(P){return P.map(a=>P.map(b=>dist(a,b)))}
function anchored2(D){return D.slice(1).map((r,i)=>D.slice(1).map((_,j)=>D[i+1][0]+D[j+1][0]-r[j+1]))}
function basis(V){let I=[];for(let i=0;i<V.length;i++)if(det(gram([...I.map(j=>V[j]),V[i]]))>0n)I.push(i);return I}
function proj(V,I,B){let A=gram(I.map(i=>V[i])), rhs=I.map(i=>B[i]),den=det(A),co=rhs.map((_,j)=>sum(rhs.map((q,k)=>{let minor=A.filter((_,i)=>i!==k).map(r=>r.filter((_,l)=>l!==j));return mul(q,Q((k+j)%2?-det(minor):det(minor),den))})));return co}
function state(P,R,d){const V=P.slice(1).map(p=>minus(p,P[0])),I=basis(V),B=V.map((v,i)=>Q(R[0]+sq(v)-R[i+1],2)),co=proj(V,I,B),p=Array.from({length:d},(_,j)=>sum(I.map((i,k)=>mul(co[k],Q(V[i][j]))))),cons=V.every((v,i)=>cmp(qdot(p,v.map(x=>Q(x))),B[i])===0),rho=sub(Q(R[0]),qdot(p,p)),k=d-I.length,good=R.every(x=>x>=0)&&cons&&rho[0]>=0n&&(k>0||rho[0]===0n);return {V,I,p,rho,k,good,cons}}
function residualDirection(S,P,a,R0,q){
 const w=minus(a,P[0]),co=proj(S.V,S.I,S.V.map(v=>Q(dot(v,w)))),wp=w.map((_,j)=>sum(S.I.map((i,k)=>mul(co[k],Q(S.V[i][j]))))),W=w.map((x,i)=>sub(Q(x),wp[i])),center=sub(Q(R0+sq(w)),mul(Q(2),qdot(S.p,w.map(x=>Q(x)))));return {W,t:div(sub(center,Q(q)),Q(2))};
}
function joint2(S,P,a,b,R0,q1,q2){
 if(!S.good||q1<0||q2<0)return {ok:false};
 const A=residualDirection(S,P,a,R0,q1),B=residualDirection(S,P,b,R0,q2),g=qdot(A.W,A.W),h=qdot(A.W,B.W),j=qdot(B.W,B.W),D=sub(mul(g,j),mul(h,h)),t=A.t,u=B.t;let r,n;
 if(D[0]>0n){r=2;n=div(add(sub(mul(j,mul(t,t)),mul(Q(2),mul(h,mul(t,u)))),mul(g,mul(u,u))),D);}
 else if(g[0]>0n){r=1;if(cmp(mul(g,u),mul(h,t))!==0)return {ok:false};n=div(mul(t,t),g);}
 else if(j[0]>0n){r=1;if(t[0]!==0n)return {ok:false};n=div(mul(u,u),j);}
 else {r=0;if(t[0]||u[0])return {ok:false};n=zero;}
 let diff=sub(S.rho,n);return {ok:diff[0]>=0n&&(S.k>r||diff[0]===0n),rank:r,minNormSquared:str(n),remainingSquared:str(diff)};
}
function query(S,P,newA,q,R0){if(!S.good)return {ok:false,kind:"empty"};const w=minus(newA,P[0]),B=S.V.map(v=>Q(dot(v,w))),co=proj(S.V,S.I,B),wp=w.map((_,j)=>sum(S.I.map((i,k)=>mul(co[k],Q(S.V[i][j]))))),perp=sub(Q(sq(w)),qdot(wp,wp)),center=sub(Q(R0+sq(w)),mul(Q(2),qdot(S.p,w.map(x=>Q(x))))),delta=sub(Q(q),center),width=mul(Q(4),mul(S.rho,perp)),test=cmp(mul(delta,delta),width);let kind=width[0]===0n?"point":S.k===1?"two-endpoints":"interval";return {ok:q>=0&&(kind==="interval"?test<=0:test===0),kind,center:str(center),widthSquared:str(width),perpSquared:str(perp)}}
const st={distanceMatrices:0,edmAccepted:0,edmRejected:0,coordinateMatrices:0,principalMinors:0,geometryPairs:0,orientationFull:0,orientationRankDeficient:0,rangeContracts:0,rangeFeasible:0,rangeInfeasible:0,queries:0,queryFeasible:0,queryInfeasible:0,queryPoint:0,queryEndpoints:0,queryInterval:0,endpointInteriorRejected:0,jointContracts:0,jointFeasible:0,jointIndividuallyFeasibleButConflict:0,triangles:0,triangleDegenerate:0};
for(let k=0;k<1800;k++){let d=1+rnd(3),n=2+rnd(4),P=Array.from({length:n},()=>Array.from({length:d},()=>ri(3))),D=distMat(P),coords=k%3!==0;if(!coords){for(let i=0;i<n;i++)for(let j=0;j<i;j++)D[i][j]=D[j][i]=ri(10)}
 let G=anchored2(D),A=principal(G),B=schur(G);assert(A.good===B.good&&A.r===B.r,"PSD/rank");if(coords){assert(A.good&&A.r===basis(P.slice(1).map(p=>minus(p,P[0]))).length,"native rank");st.coordinateMatrices++}
 st.distanceMatrices++;st.principalMinors+=A.counts;if(A.good)st.edmAccepted++;else st.edmRejected++;put({lane:"distance",D,coords:coords?P:null,gram2:G,psd:A.good,rank:A.r});
 if(coords){let C=P.map(p=>p.map((x,i)=>i===0?-x+2:x-1)),DC=distMat(C),V=P.slice(1).map(p=>minus(p,P[0])),W=C.slice(1).map(p=>minus(p,C[0])),I=basis(V);assert(JSON.stringify(D)===JSON.stringify(DC),"reflection distances");let orient=null;if(I.length===d){let a=det(I.map(i=>V[i])),b=det(I.map(i=>W[i]));assert(a===-b&&a!==0n,"chirality");orient=[String(a),String(b)];st.orientationFull++}else st.orientationRankDeficient++;st.geometryPairs++;put({lane:"reflection",P,C,rank:I.length,orient})}
}
function oracle(P,R,d){const D=distMat(P);D.forEach((r,i)=>r.push(R[i]));D.push([...R,0]);const A=principal(anchored2(D));st.principalMinors+=A.counts;return A.good&&A.r<=d}
for(let k=0;k<900;k++){
 let d=1+rnd(3),n=1+rnd(4),rankCap=k%4===0?Math.max(0,d-1):d;
 let P=Array.from({length:n},()=>Array.from({length:d},(_,j)=>j<rankCap?ri(2):0)),X=Array.from({length:d},()=>ri(3));
 for(let t=0;t<6;t++){
 let R=t===0?P.map(p=>dist(p,X)):t===1?P.map(p=>dist(p,X)+1):t===2?P.map(()=>rnd(12)):t===3?P.map(p=>dist(p,X)-1):t===4?P.map(p=>dist(p,X)+(rnd(3)-1)):P.map(()=>ri(4));
 let S=state(P,R,d),ok=oracle(P,R,d);assert(S.good===ok,"range oracle");if(t===0)assert(ok,"native point");st.rangeContracts++;if(ok)st.rangeFeasible++;else st.rangeInfeasible++;
 let queries=[];for(let j=0;j<5;j++){
 let qA=Array.from({length:d},()=>ri(3)),q=j===0?dist(qA,X):rnd(22),G=query(S,P,qA,q,R[0]),N=oracle([...P,qA],[...R,q],d);assert(G.ok===N,"query oracle");st.queries++;if(N)st.queryFeasible++;else st.queryInfeasible++;if(S.good){if(G.kind==="point")st.queryPoint++;else if(G.kind==="two-endpoints")st.queryEndpoints++;else st.queryInterval++}
 queries.push({anchor:qA,q,gate:G,oracle:N});
 }
 const J1=queries[1],J2=queries[2],joint=joint2(S,P,J1.anchor,J2.anchor,R[0],J1.q,J2.q),Joracle=oracle([...P,J1.anchor,J2.anchor],[...R,J1.q,J2.q],d);
 assert(joint.ok===Joracle,"joint oracle");st.jointContracts++;if(Joracle)st.jointFeasible++;if(J1.oracle&&J2.oracle&&!Joracle)st.jointIndividuallyFeasibleButConflict++;
 put({lane:"ranges",joint:{first:1,second:2,gate:joint,oracle:Joracle},d,P,R,point:t===0?X:null,spanRank:S.I.length,projected:S.p.map(str),residualSquared:str(S.rho),consistent:S.cons,feasible:ok,queries});
 }
}
// Dedicated one-dimensional hidden fibre with two endpoint squared readings 1 and9; interval interior 5 impossible.
for(let r=1;r<=12;r++)for(let b=1;b<=12;b++){let P=[[0]],R=[r*r],S=state(P,R,1),center=r*r+b*b,G=query(S,P,[b],center,R[0]);assert(!G.ok&&G.kind==="two-endpoints"&&!oracle([...P,[b]],[...R,center],1),"two endpoints");st.endpointInteriorRejected++;put({lane:"endpoint-interior",r,b,center,G,endpoints:[(r-b)**2,(r+b)**2]})}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){let U=[a,b],V=[c,d],u=sq(U),v=sq(V),p=dot(U,V),delta=a*d-b*c;assert(dist(U,V)===u+v-2*p&&u*v-p*p===delta*delta,"trigonometry");let A=u,B=v,C=dist(U,V);assert(2*(A*B+B*C+C*A)-A*A-B*B-C*C===4*delta*delta,"Heron squared");st.triangles++;if(delta===0)st.triangleDegenerate++;put({lane:"triangles",U,V,sidesSquared:[A,B,C],dot:p,orientedDoubleArea:delta})}
const report={research:"BM geometric reconstruction and oriented receivers",checks:st};console.log(JSON.stringify(full?{report,rows}:report,null,full?0:2));

