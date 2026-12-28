// Run 541: exact integer/rational graph current receiver.
"use strict";
const full=process.argv.includes("--full"), rows=[], count={graphs:0,contracts:0,trees:0,cycles:0,nonzero:0,treeNull:0,divergence:0,orthogonality:0,trace:0,work:0,chordRecovery:0,fixedMobility:0,variationRank:0,signFamilies:0,signedProtocols:0,distinctIntegrals:0};
const ck=(v,msg)=>{if(!v)throw Error(msg)};
function det(A){if(!A.length)return 1n;let t=0n;for(let j=0;j<A.length;j++)t+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return t;}
const sum=a=>a.reduce((x,y)=>x+y,0n), dot=(a,b)=>sum(a.map((x,i)=>x*b[i])), add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x), mul=(a,k)=>a.map(x=>x*k), eq=(a,b)=>a.every((x,i)=>x===b[i]), str=a=>a.map(String);
function div(n,E,j){const d=Array(n).fill(0n);E.forEach(([a,b],i)=>{d[a]+=j[i];d[b]-=j[i]});return d;}
function forest(n,E){const p=Array.from({length:n},(_,i)=>i),root=i=>p[i]===i?i:root(p[i]);const T=[],C=[];E.forEach(([a,b],i)=>{a=root(a);b=root(b);if(a===b)C.push(i);else{p[a]=b;T.push(i)}});return {T,C};}
function recover(n,E,T,C,d,j){let r=d.slice(), f=Array(E.length).fill(0n);C.forEach(i=>{f[i]=j[i];const[a,b]=E[i];r[a]-=f[i];r[b]+=f[i]});let todo=T.slice();while(todo.length){let deg=Array(n).fill(0);todo.forEach(i=>{deg[E[i][0]]++;deg[E[i][1]]++});let v=deg.indexOf(1);ck(v>=0,"not forest");const k=todo.findIndex(i=>E[i].includes(v)),i=todo.splice(k,1)[0],[a,b]=E[i];f[i]=a===v?r[v]:-r[v];r[a]-=f[i];r[b]+=f[i];}ck(r.every(x=>x===0n),"inconsistent tree");return f;}
function solve(n,E,w,d){const L=Array.from({length:n},()=>Array(n).fill(0n));E.forEach(([a,b],i)=>{L[a][a]+=w[i];L[b][b]+=w[i];L[a][b]-=w[i];L[b][a]-=w[i]});const A=L.slice(0,-1).map(r=>r.slice(0,-1)),den=det(A);ck(den>0n,"det");const ph=A.map((_,j)=>det(A.map((r,i)=>r.map((x,k)=>k===j?d[i]:x))));ph.push(0n);const J=E.map(([a,b],i)=>w[i]*(ph[a]-ph[b]));ck(eq(div(n,E,J),mul(d,den)),"div");count.divergence++;return {den,ph,J};}
function run(n,E,w0,w1,d,kind){const {T,C}=forest(n,E),a=solve(n,E,w0,d),b=solve(n,E,w1,d),den=a.den*b.den, p=mul(a.ph,b.den),q=mul(b.ph,a.den),j=mul(a.J,b.den),k=mul(b.J,a.den),delta=add(j,neg(k)),dD=mul(d,den);
 const start=dD.map(x=> (x>0n?x:-x)+den),mid=add(start,neg(dD));ck(mid.every(x=>x>0n),"positive");ck(eq(div(n,E,j),dD)&&eq(div(n,E,k),dD)&&eq(div(n,E,delta),Array(n).fill(0n)),"trace");count.trace++;
 const dissip=(phi,jj)=>dot(phi,div(n,E,jj));let diss=dissip(p,j)+dissip(q,k);const work=(u,v)=>dot(u,start)+dot(add(neg(v),neg(u)),mid)+dot(v,start);ck(work(p,q)===diss&&work(q,p)===diss,"work");count.work++;
 ck(eq(recover(n,E,T,C,dD,j),j)&&eq(recover(n,E,T,C,dD,k),k)&&eq(recover(n,E,T,C,Array(n).fill(0n),delta),delta),"recovery");count.chordRecovery+=3;
 // Cycle perturbation leaves cross term zero; compare integer energy with common product of conductances.
 const cyc=C.map(i=>recover(n,E,T,C,Array(n).fill(0n),E.map((_,h)=>h===i?1n:0n)));
 for(const [w,jj,phi] of [[w0,j,p],[w1,k,q]])for(const c of cyc){const M=w.reduce((x,y)=>x*y,1n),Q=x=>sum(x.map((v,i)=>v*v*(M/w[i])));ck(dot(phi,div(n,E,c))===0n&&Q(add(jj,c))===Q(jj)+Q(c)&&Q(c)>0n,"minimum");count.orthogonality++;}
 // Same positive W in both stages produces zero integrated current.
 const opposite=solve(n,E,w0,neg(d));ck(eq(add(mul(a.J,opposite.den),mul(opposite.J,a.den)),Array(E.length).fill(0n)),"fixed W");count.fixedMobility++;
 const changed=delta.some(x=>x!==0n);count.contracts++;if(C.length){count.cycles++;if(changed)count.nonzero++}else{count.trees++;ck(!changed,"tree current must coincide");count.treeNull++}
 // Raw ledger keeps exact numerator and common denominator; start may be normalized to unit mass by rescaling.
 rows.push({kind,n,E,w0:str(w0),w1:str(w1),d:str(d),chords:C,den:String(den),potentials:[str(p),str(q)],current:[str(j),str(k)],trace:[str(start),str(mid),str(start)],integralPlus:str(delta),integralMinus:str(neg(delta)),workNumerator:String(diss),workDenominator:String(den*den),nonzero:changed});
}
for(let n=2;n<=5;n++){const all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);for(let mask=1;mask<2**all.length;mask++){const E=all.filter((_,i)=>mask>>i&1),{T,C}=forest(n,E);if(T.length!==n-1)continue;count.graphs++;
 const w=E.map((_,i)=>BigInt(1+(i+mask)%3)),w2=E.map((_,i)=>BigInt(1+(i*2+mask+1)%4));const phi=Array.from({length:n},(_,i)=>BigInt(i*i+i));const d=div(n,E,E.map(([a,b],i)=>w[i]*(phi[a]-phi[b])));run(n,E,w,w2,d,"arbitrary");
 const dd=Array(n).fill(0n);dd[0]=1n;dd[n-1]=-1n;run(n,E,w,w2,dd,"source-sink");
 // One conductance variation per chord: differences span cycle space for distinct baseline potentials.
 const a=solve(n,E,w,d);const vectors=[],blocks=[];for(const i of C){const ww=w.slice();ww[i]+=1n;const b=solve(n,E,ww,d),delta=add(mul(b.J,a.den),neg(mul(a.J,b.den)));vectors.push(C.map(h=>delta[h]));blocks.push({den:a.den*b.den,delta});run(n,E,w,ww,d,"single-chord");}
 ck(det(vectors)!==0n,"chord variation rank");count.variationRank++;
 const denom=blocks.reduce((x,b)=>x*b.den,1n), keys=new Set(),integrals=[];for(let bits=0;bits<2**C.length;bits++){let z=Array(E.length).fill(0n);blocks.forEach((b,i)=>{z=add(z,mul(b.delta,(bits>>i&1?1n:-1n)*(denom/b.den)))});const key=z.map(String).join(",");ck(!keys.has(key),"sign collision");keys.add(key);integrals.push(str(z));}count.signFamilies++;count.signedProtocols+=2**C.length;count.distinctIntegrals+=keys.size;rows.push({kind:"concatenated-sign-family",n,E,chords:C,den:String(denom),integrals,bitWidth:C.length});
}}
 // Portable exact normalized fixture, oriented triangle.
 const E=[[0,1],[1,2],[2,0]], p=[4n,-4n,0n],q=[3n,-3n,0n],w0=[1n,1n,1n],w1=[1n,2n,2n],j=E.map(([a,b],i)=>w0[i]*(p[a]-p[b])),k=E.map(([a,b],i)=>w1[i]*(q[a]-q[b])),x=[16n,16n,16n],mid=add(x,neg(div(3,E,j))),delta=add(j,neg(k));ck(eq(div(3,E,j),div(3,E,k))&&eq(mid,[4n,28n,16n])&&eq(delta,[2n,2n,2n]),"fixture");const diss=dot(p,div(3,E,j))+dot(q,div(3,E,k));ck(diss===168n,"fixture diss");
 const fixture={E,scale:48,potentialPlus:[str(p),str(neg(q))],potentialMinus:[str(q),str(neg(p))],currentPlus:[str(j),str(neg(k))],currentMinus:[str(k),str(neg(j))],trace:[str(x),str(mid),str(x)],integratedPlus:str(delta),integratedMinus:str(neg(delta)),work:"168/2304=7/96"};
 const out={run:541,counts:count,fixture,scope:"finite connected resistive networks, external driving, no physical gravity inference"};if(full)out.rows=rows;console.log(JSON.stringify(out));

