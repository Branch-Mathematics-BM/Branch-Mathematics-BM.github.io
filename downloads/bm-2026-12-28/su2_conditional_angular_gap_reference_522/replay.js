// Run 522, exact full single-link SU(2) spectral sector audit.
const full=process.argv.includes('--full'),rows=[],C={levelBrackets:0,counts:0,ldlChecks:0,finiteTailChecks:0,coverage:0,coefficientChecks:0,smallChecks:0,positionChecks:0,positionNodes:0,priorChecks:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const one=q(1),zero=q(0),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],F=a=>a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]);
const D=100000000n,B=1000000n,diag=(l,j)=>q(4*(l+j)*(l+j+2)),c2=(l,j)=>q((j+1)*(j+2*l+2),4*(j+l+1)*(j+l+2)),t2=(l,j,b)=>mul(sq(b),c2(l,j));
function floorQ(a){return a[0]>=0n?a[0]/a[1]:(a[0]-a[1]+1n)/a[1]}
function tail(l,N,L,E,b){
 let M=N+L,dm=sub(diag(l,M),E);ck(cmp(dm,b)>0n,'tail floor');
 let lo=div(one,dm),hi=div(one,sub(dm,b));
 for(let j=M-1;j>=N;j--){let a=sub(diag(l,j),E),t=t2(l,j,b),x=sub(a,mul(t,lo)),y=sub(a,mul(t,hi));ck(y[0]>0n,'tail pos');lo=div(one,x);hi=div(one,y)}
 ck(cmp(lo,hi)<=0n,'tail order');return[lo,hi]
}
// Integer determinant recurrence after common scaling. The final Schur correction is rational.
let cache=new Map();
function sturm(l,N,E,b,c=zero){
 C.counts++;
 if(!b[0]){let k=0;for(let j=0;j<N;j++)if(sub(sub(diag(l,j),E),j===N-1?c:zero)[0]<0n)k++;return k}
 const key=[l,N,F(b),E[1]].join('|');let z=cache.get(key);
 if(!z){let L=1n;for(let j=0;j<N-1;j++){let t=c2(l,j)[1];L=L*t/gcd(L,t)}
 let S=E[1]*b[1]*L,offs=[];
 for(let j=0;j<N-1;j++){let t=t2(l,j,b);ck(S*S*t[0]%t[1]===0n,'scale');offs.push(S*S*t[0]/t[1])}
 z={S,offs};cache.set(key,z)}
 let {S,offs}=z,ee=E[0]*(S/E[1]),p=1n,old=0n,last=1,k=0;
 for(let j=0;j<N;j++){let a=BigInt(4*(l+j)*(l+j+2))*S-ee,next=j===N-1?(a*c[1]-S*c[0])*p-(j?offs[j-1]*c[1]*old:0n):a*p-(j?offs[j-1]*old:0n);
 if(next){let sign=next>0n?1:-1;if(sign!==last)k++;last=sign}old=p;p=next}return k
}
function ldl(l,N,E,b,c=zero){
 let a=Array.from({length:N},(_,j)=>sub(sub(diag(l,j),E),j===N-1?c:zero)),k=0;
 for(let j=0;j<N;j++){if(!a[j][0]){if(j+1<N&&b[0]){k++;j++}continue}
 if(a[j][0]<0n)k++;if(j+1<N)a[j+1]=sub(a[j+1],div(t2(l,j,b),a[j]))}return k
}
let seed=522;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let l=0;l<=4;l++)for(let n=2;n<=12;n++)for(let k=0;k<10;k++){let b=q(rand(100),1+rand(5)),E=k===0?diag(l,0):q(rand(1600)-300,1+rand(7)),c=q(rand(40),1+rand(7)),a=sturm(l,n,E,b,c);ck(a===ldl(l,n,E,b,c),'LDL');C.ldlChecks++;if(full)rows.push({type:'ldl',l,n,beta:F(b),E:F(E),c:F(c),count:a})}
for(let l=0;l<=8;l++)for(let j=0;j<=24;j++){let x=c2(l,j);ck(cmp(x,zero)>0n&&cmp(x,q(1,4))<=0n,'coeff');if(l===0)ck(cmp(x,q(1,4))===0n,'class');let up=q(j+1,2*(j+l+1)),ratio=q((j+2*l+2)*(j+l+1),(j+1)*(j+l+2));ck(cmp(mul(sq(up),ratio),x)===0n,'norm');C.coefficientChecks++}
function bisect(low,high,pred,grid){while(high-low>1n){let m=(low+high)>>1n;if(pred(q(m,grid)))low=m;else high=m}return[low,high]}
function level(l,j,b,grid,depth,detail){
 let N=2;while(cmp(sub(diag(l,N),b),q(33))<=0n)N++;
 let low=floorQ(neg(mul(add(b,one),q(grid)))),high=33n*grid;
 function count(E){let [a,d]=tail(l,N,depth,E,b),t=t2(l,N-1,b);return[sturm(l,N,E,b,mul(t,a)),sturm(l,N,E,b,mul(t,d))]}
 let x=bisect(low,high,E=>count(E)[1]<=j,grid)[0],y=bisect(low,high,E=>count(E)[0]<=j,grid)[1];ck(x<=y,'bracket');
 for(const v of [x,y]){let E=q(v,grid),[a,d]=count(E),ref=sturm(l,N+depth+12,E,b);ck(a<=ref&&ref<=d,'larger finite');C.finiteTailChecks++}
 C.levelBrackets++;if(full&&detail)rows.push({type:'level',l,j,beta:F(b),N,depth,bounds:[F(q(x,grid)),F(q(y,grid))]});return [x,y]
}
const enc=(a,g=D)=>a.map(x=>F(q(x,g))),app=(a,g=D)=>a.map(x=>Number(x)/Number(g));
// Analytical small-coupling proof by eliminating site zero and positive tail at E=12.
for(let k=1;k<=128;k++){let b=q(k,16),mhi=div(one,sub(q(20),b)),lo=sub(div(sq(b),q(48)),mul(t2(0,1,b),mhi));ck(lo[0]>=0n,'small');C.smallChecks++;if(full)rows.push({type:'small',beta:F(b),schurLower:F(lo)})}
// Continuous interval certification. A coarse energy grid is sufficient for the gap SIGN.
const G=1000n;let current=8n*B,end=10000n*B,first=null,last=null,minMargin=null;
while(current<end){let b=q(current,B),r=level(0,1,b,G,4,false),a=level(1,0,b,G,4,false),margin=r[0]-a[1];ck(margin>0n,'positive point margin');
 let step=margin*B*2n/(5n*G);ck(step>0n,'positive step');let next=current+step;if(next>end)next=end;
 let cert=sub(q(margin,G),q(2n*(next-current),B));ck(cert[0]>0n,'covered');
 let row={type:'coverage',left:F(b),right:F(q(next,B)),radial:enc(r,G),angular:enc(a,G),pointDifference:F(q(margin,G)),margin:F(cert)};
 if(!first)first=row;last=row;if(minMargin===null||cmp(cert,minMargin)<0n)minMargin=cert;if(full)rows.push(row);
 C.coverage++;current=next;cache.clear();ck(C.coverage<5000,'cap')
}
ck(current===end,'complete coverage');
function position(l,b,N,j){let h=Math.PI/(N+1),off=-4/(h*h),d=Array.from({length:N},(_,i)=>-2*off-4+4*l*(l+1)/Math.sin(h*(i+1))**2-b*Math.cos(h*(i+1)));
 function count(E){let a=d[0]-E,k=a<0?1:0;for(let i=1;i<N;i++){if(Math.abs(a)<1e-14)a=-1e-14;a=d[i]-E-off*off/a;if(a<0)k++}return k}
 let low=-b-5,high=40;for(let i=0;i<55;i++){let m=(low+high)/2;if(count(m)<=j)low=m;else high=m}C.positionNodes+=N;return(low+high)/2}
const samples=[],betas=[q(0),q(1,1000),q(348,100000),q(3,64),q(3,16),q(1),q(3),q(8),q(10),q(30),q(100),q(300),q(1000),q(3000),q(10000)];
for(const b of betas){let g=level(0,0,b,D,8,true),r=level(0,1,b,D,8,true),a=level(1,0,b,D,8,true),rad=app([r[0]-g[1],r[1]-g[0]]),ang=app([a[0]-g[1],a[1]-g[0]]).map(x=>x/4),diff=app([r[0]-a[1],r[1]-a[0]]),n=num(b),ref=[];
 for(const N of [512,1024,2048]){let x=position(0,n,N,0),y=position(0,n,N,1),z=position(1,n,N,0);ref.push({N,ground:x,radial:y,angular:z,gap:(z-x)/4})}
 let err=Math.abs(ref[2].gap-(ang[0]+ang[1])/2);ck(err<Math.max(.005,.00005*Math.max(1,n)),'coordinate sanity');C.positionChecks++;
 if(b[0]){ck(ang[0]>0,'positive gap');if(n>=.1)ck(diff[0]>0,'sample ordering')}
 let prior={0:12,1:12.02912124395,10:14.54875949165,100:51.12246661615,1000:173.7640051213,10000:560.6485378786};
 if(prior[n]!==undefined){ck(rad[0]<=prior[n]+1e-7&&rad[1]>=prior[n]-1e-7,'radial regression');C.priorChecks++}
 let row={type:'sample',beta:F(b),ground:enc(g),radialFirst:enc(r),angularFirst:enc(a),radialGap:rad,conditionalGap:ang,radialMinusAngular:diff,position:ref,error:err};
 if(full)rows.push(row);samples.push({beta:F(b),radialGap:rad,conditionalGap:ang,radialMinusAngular:diff,error:err});cache.clear()
}
console.log(JSON.stringify(full?{result:{...C,range:['0<beta<=8 analytic','8<=beta<=10000 interval cover'],minCoverageMargin:F(minMargin),first,last,samples},rows}:{...C,range:['0<beta<=8 analytic','8<=beta<=10000 interval cover'],minCoverageMargin:F(minMargin),first,last,samples}));
