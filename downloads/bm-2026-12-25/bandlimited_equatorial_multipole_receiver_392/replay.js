// Run 392: exact equatorial reconstruction of finite exterior multipoles.
let seed=39220261225>>>0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function assert(b,m){if(!b)throw Error(m);}
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,'denominator');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const Z=rat(0),O=rat(1);
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function neg(a){return [-a[0],a[1]];}
function sub(a,b){return add(a,neg(b));}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1]);}
function div(a,b){return rat(a[0]*b[1],a[1]*b[0]);}
function pow(a,n){return n<0?pow(div(O,a),-n):rat(a[0]**BigInt(n),a[1]**BigInt(n));}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1];}
function str(a){return a[1]===1n?String(a[0]):a.join('/');}
function sum(a){return a.reduce(add,Z);}
function val(c,s){return sum(c.map((x,j)=>mul(x,pow(s,j))));}
function der(c,s){return sum(c.slice(1).map((x,j)=>mul(mul(x,rat(j+1)),pow(s,j))));}
function vrow(s,n){return Array.from({length:n},(_,j)=>pow(s,j));}
function drow(s,n){return Array.from({length:n},(_,j)=>j?mul(rat(j),pow(s,j-1)):Z);}
function solve(A,b){let n=A.length;assert(n===b.length&&A.every(r=>r.length===n),'square');let a=A.map((r,i)=>r.concat([b[i]]));
for(let j=0;j<n;j++){let k=a.findIndex((r,i)=>i>=j&&r[j][0]!==0n);assert(k>=0,'singular');[a[j],a[k]]=[a[k],a[j]];let z=a[j][j];a[j]=a[j].map(v=>div(v,z));for(let i=0;i<n;i++)if(i!==j&&a[i][j][0]){let v=a[i][j];a[i]=a[i].map((w,k)=>sub(w,mul(v,a[j][k])));}}return a.map(r=>r[n]);}
function rank(A,n){let a=A.map(r=>r.slice()),i=0;for(let j=0;j<n&&i<a.length;j++){let k=a.findIndex((r,k)=>k>=i&&r[j]!==0n);if(k<0)continue;[a[i],a[k]]=[a[k],a[i]];for(let t=i+1;t<a.length;t++)if(a[t][j]){let x=a[i][j],y=a[t][j];a[t]=a[t].map((v,u)=>x*v-y*a[i][u]);let g=a[t].reduce(gcd,0n);if(g>1n)a[t]=a[t].map(v=>v/g);}i++;}return i;}
function rankFixture(l,slopes){let m=2*l+1,rows=[];for(let s of slopes.map(BigInt)){let X=Array(m).fill(0n),Y=X.slice(),V=X.slice();for(let j=0;j<=l;j++){if(l-j)X[j]=BigInt(l-j)*s**BigInt(j);if(j)Y[j]=BigInt(j)*s**BigInt(j-1);}for(let j=0;j<l;j++)V[l+1+j]=s**BigInt(j);if(l===0)X[0]=1n;rows.push(X,Y,V);}
let r=rank(rows,m),theory=Math.min(l+1,2*slopes.length)+Math.min(l,slopes.length);assert(r===theory,'rank formula');return {l,slopes,rank:r,theory};}
let ranks=[];for(let l=0;l<=12;l++)for(let n=0;n<=l+2;n++)for(let rep=0;rep<3;rep++){let s=[];while(s.length<n){let x=rnd(61)-30;if(!s.includes(x))s.push(x);}ranks.push(rankFixture(l,s));}
function direct(P,Q,a,b,l){let H=Z,J=Z,K=Z;for(let j=0;j<=l;j++){let c=P[j];H=add(H,mul(c,mul(pow(a,l-j),pow(b,j))));if(l-j)J=sub(J,mul(mul(c,rat(l-j)),mul(pow(a,l-j-1),pow(b,j+1))));if(j)J=add(J,mul(mul(c,rat(j)),mul(pow(a,l-j+1),pow(b,j-1))));}
for(let j=0;j<l;j++)K=add(K,mul(Q[j],mul(pow(a,l-1-j),pow(b,j))));return [H,J,K];}
function fixture(L,id){let P=Array.from({length:L+1},(_,l)=>Array.from({length:l+1},()=>rat(rnd(9)-4))),Q=Array.from({length:L+1},(_,l)=>Array.from({length:l},()=>rat(rnd(9)-4)));
let dirs=Array.from({length:Math.max(L,1)},(_,i)=>{let m=BigInt(L+2+i);return [rat(m*m-1n,m*m+1n),rat(2n*m,m*m+1n)];}),u=Array.from({length:L+1},(_,i)=>rat(1,i+3)),mat=u.map(x=>vrow(x,L+1)),recovered=[],radialChecks=0,coefficientChecks=0,angularChecks=0;
for(let [a,b] of dirs){let trueData=P.map((p,l)=>direct(p,Q[l],a,b,l));let samples=u.map(s=>[0,1,2].map(j=>sum(trueData.map((r,l)=>mul(r[j],pow(s,l+(j?2:1)))))));
let h=[0,1,2].map(j=>solve(mat,samples.map((r,i)=>div(r[j],pow(u[i],j?2:1)))));
for(let l=0;l<=L;l++)for(let j=0;j<3;j++){assert(eq(h[j][l],trueData[l][j]),'radial coefficient');radialChecks++;}
recovered.push({a,b,s:div(b,a),h});}
let PR=[],QR=[];
for(let l=0;l<=L;l++){let fs=recovered.map(({a,s,h})=>div(h[0][l],pow(a,l))),ds=recovered.map(({a,s,h})=>mul(pow(a,2-l),add(h[1][l],mul(mul(rat(l),s),h[0][l])))),qs=l?recovered.map(({a,h})=>div(h[2][l],pow(a,l-1))):[];
let n=Math.min(l+1,dirs.length),M=recovered.slice(0,n).map(r=>vrow(r.s,l+1)),p=fs.slice(0,n);if(n<l+1){M.push(drow(recovered[0].s,l+1));p.push(ds[0]);}
let pr=solve(M,p),qr=l?solve(recovered.slice(0,l).map(r=>vrow(r.s,l)),qs.slice(0,l)):[];PR.push(pr);QR.push(qr);
for(let j=0;j<=l;j++){assert(eq(pr[j],P[l][j]),'P coefficient');coefficientChecks++;}
for(let j=0;j<l;j++){assert(eq(qr[j],Q[l][j]),'Q coefficient');coefficientChecks++;}
for(let i=0;i<dirs.length;i++){let s=recovered[i].s;assert(eq(val(pr,s),fs[i])&&eq(der(pr,s),ds[i]),'angular P');angularChecks+=2;if(l){assert(eq(val(qr,s),qs[i]),'angular Q');angularChecks++;}}
}
return {id,L,radialChecks,angularChecks,coefficientChecks,directions:dirs.map(a=>a.map(str)),P:P.map(r=>r.map(str)),Q:Q.map(r=>r.map(str)),recoveredP:PR.map(r=>r.map(str)),recoveredQ:QR.map(r=>r.map(str))};}
let cases=[];for(let z=0;z<72;z++)cases.push(fixture(z%7,z));
function ghost(l){let slopes=Array.from({length:l-1},(_,i)=>i-2),q=[1n];for(let s of slopes){let z=Array(q.length+1).fill(0n);for(let j=0;j<q.length;j++){z[j]-=BigInt(s)*q[j];z[j+1]+=q[j];}q=z;}let checks=0;for(let s of slopes){assert(q.reduce((n,w,j)=>n+w*BigInt(s)**BigInt(j),0n)===0n,'ghost');checks++;}let x=10,v=q.reduce((n,w,j)=>n+w*BigInt(x)**BigInt(j),0n);assert(v!==0n,'ghost visible');return {l,slopes,q:q.map(String),checks,unseen:[x,String(v)]};}
let ghosts=Array.from({length:12},(_,i)=>ghost(i+1));
let a=[1,-2,1],ls=[2,4,6];assert(a.reduce((s,v)=>s+v,0)===0&&a.reduce((s,v,j)=>s+v*(ls[j]+1),0)===0,'ring alias');let off=sum(a.map((v,j)=>mul(rat(v),pow(rat(1,2),ls[j]+1))));assert(eq(off,rat(9,128)),'off ring');
let sums={};for(let k of ['radialChecks','angularChecks','coefficientChecks'])sums[k]=cases.reduce((s,r)=>s+r[k],0);
let full=typeof process!=='undefined'&&process.argv.includes('--full');
console.log(JSON.stringify({run:392,rankFixtures:ranks.length,reconstructionFixtures:cases.length,summary:sums,rankRows:ranks.reduce((s,r)=>s+3*r.slopes.length,0),ghosts:ghosts.length,ghostChecks:ghosts.reduce((s,r)=>s+r.checks,0),example:cases.find(r=>r.L===4),ghostExample:ghosts[4],singleRadiusAlias:{degrees:ls,amplitudesAtRadius:a,offAtDoubleRadius:str(off)},...(full?{ranks,cases,ghostRecords:ghosts}:{})},null,2));
