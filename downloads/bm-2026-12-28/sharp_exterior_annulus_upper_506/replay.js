// Run 506: exact upper bound for two vertical moments of a projected annulus.
const full=process.argv.includes('--full'),rows=[],stats={seriesTerms:0,signChecks:0,rootBisections:0,derivativeCertificates:0,contracts:0,stationaryBisections:0,dualityChecks:0,quadraticTests:0,quadraticStrict:0,quadraticIntervalTouches:0,vertices:0,pureVertices:0,pairVertices:0,tripleVertices:0,gridUpperChecks:0,meanImproved:0,peakStrict:0,monotonicChecks:0,quadCalls:0,quadNodes:0,quadChecks:0};
const X=1000n,W=1000000000n,D=10n**34n,check=(v,m)=>{if(!v)throw Error(m)},floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,num=a=>Number(a)/Number(D);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a}
function rat(n,d=1n){check(d!==0n,'denominator');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),rn=a=>Number(a[0])/Number(a[1]),str=a=>a.map(String),neg=a=>[-a[0],a[1]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function sqrtFloor(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)>>1n;if(b>=a)return a;a=b}}
function series(x,w,p,signOnly){
 let [wn,wd]=w,yn=2n*x*X*wd,yd=(X*X+x*x)*wd+wn*X*X,u=yn*yn,v=yd*yd;check(u<v&&wn>=0n,'convergence');
 let tl=D,th=D,lo=0n,hi=0n;
 for(let j=0;j<2000000;j++){let J=BigInt(j),P=BigInt(p),cn=x*yd*(4n*J+4n)-X*yn*(4n*J+P),cd=X*yd*(4n*J+4n);
 if(cn>=0n){lo+=floor(cn*tl,cd);hi+=ceil(cn*th,cd)}else{lo+=floor(cn*th,cd);hi+=ceil(cn*tl,cd)}
 const pn=u*(4n*J+P)*(4n*J+P+2n),pd=v*16n*(J+1n)**2n;tl=floor(tl*pn,pd);th=ceil(th*pn,pd);
 // p=3 ratio below u; for p>=5 extra factor strictly decreases to one.
 const rn=p===3?u:u*(4n*J+P+4n)*(4n*J+P+6n),rd=p===3?v:v*16n*(J+2n)**2n;
 stats.seriesTerms++;if(rn>=rd)continue;
 const tail=ceil(6n*th*rd,rd-rn),L=lo-tail,H=hi+tail;
 if(signOnly?(L>0n||H<0n):(H-L<=D/10n**22n)){
 if(full)rows.push({type:signOnly?'sign_series':'force_series',x:String(x),xDen:String(X),w:str(w),p,terms:j+1,lower:String(L),upper:String(H),scale:String(D)});return[L,H]}
 }throw Error('unresolved series '+x+' '+w+' '+p)
}
function sign(x,w,p){stats.signChecks++;return series(x,w,p,true)[0]>0n?1:-1}

const Z=rat(0n),O=rat(1n),T=rat(2n),Q=rat(4n);
const S=(r)=>String(r[0])+'/'+String(r[1]),Istr=v=>v.map(String),Iadd=(a,b)=>[a[0]+b[0],a[1]+b[1]],Ineg=a=>[-a[1],-a[0]],Isub=(a,b)=>Iadd(a,Ineg(b)),hull=(a,b)=>[min(a[0],b[0]),max(a[1],b[1])];
function Imul(a,b){let p=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[floor(p.reduce(min),D),ceil(p.reduce(max),D)]}
function Idiv(a,b){check(b[0]>0n,'positive interval divisor');let v=[floor(a[0]*D,b[0]),floor(a[0]*D,b[1]),floor(a[1]*D,b[0]),floor(a[1]*D,b[1])],w=[ceil(a[0]*D,b[0]),ceil(a[0]*D,b[1]),ceil(a[1]*D,b[0]),ceil(a[1]*D,b[1])];return[v.reduce(min),w.reduce(max)]}
const fromRat=a=>[floor(a[0]*D,a[1]),ceil(a[0]*D,a[1])],times=(a,b)=>Imul(a,fromRat(b)),between=(a,b)=>[fromRat(a)[0],fromRat(b)[1]];
const sqI=a=>a[0]>=0n?Imul(a,a):a[1]<=0n?Imul(Ineg(a),Ineg(a)):[0n,ceil(max(a[0]*a[0],a[1]*a[1]),D)];
const cache=new Map();
function der(x,w,k){
 let key=x+':'+w+':'+k;if(cache.has(key))return cache.get(key);stats.derivativeCertificates++;
 let p=3+2*k,[L,H]=series(x,w,p,false),a=(X*X+x*x)*w[1]+w[0]*X*X,b=X*X*w[1],sl=sqrtFloor(floor(a**BigInt(p)*D*D,b**BigInt(p))),sh=sl+1n;
 check(sl>0n,'power denominator');
 let out=[[floor(L*D,sl),floor(L*D,sh),floor(H*D,sl),floor(H*D,sh)].reduce(min),[ceil(L*D,sl),ceil(L*D,sh),ceil(H*D,sl),ceil(H*D,sh)].reduce(max)];
 let factors=[O,rat(-3n,2n),rat(15n,4n),rat(-105n,8n)];out=times(out,factors[k]);cache.set(key,out);return out
}
const F=(x,w)=>der(x,w,0),F1=(x,w)=>der(x,w,1),F2=(x,w)=>der(x,w,2);
function root(x,p){let L=0n,R=4n*W;check(sign(x,rat(L,W),p)<0&&sign(x,rat(R,W),p)>0,'root ends');while(R-L>1n){let M=(L+R)>>1n;if(sign(x,rat(M,W),p)<0)L=M;else R=M;stats.rootBisections++}return[rat(L,W),rat(R,W)]}
function quad(x,w,N=8192){let a=[0,0,0,0];for(let j=0;j<N;j++){let c=Math.cos(2*Math.PI*(j+.5)/N),d=1+x*x+w-2*x*c,z=x-c;a[0]+=z*d**(-1.5);a[1]-=1.5*z*d**(-2.5);a[2]+=3.75*z*d**(-3.5);a[3]-=13.125*z*d**(-4.5)}stats.quadCalls++;stats.quadNodes+=N;return a.map(x=>x/N)}
function quadCheck(x,w){
 let q=quad(Number(x)/1000,rn(w));for(let k=0;k<4;k++){let a=der(x,w,k);check(q[k]>=num(a[0])-(1e-10+1e-12*Math.abs(q[k]))&&q[k]<=num(a[1])+(1e-10+1e-12*Math.abs(q[k])),'independent quadrature '+x+' '+S(w)+' '+k+' '+q[k]+' '+a.map(num));stats.quadChecks++}
 if(full)rows.push({type:'quadrature',x:String(x),w:str(w),q});
}
function vAt(m,V,u){return add(m,div(V,sub(m,u)))}
function pAt(m,V,u){let d=sub(m,u);return div(V,add(V,mul(d,d)))}
function mix(x,m,V,u){let v=vAt(m,V,u),p=pAt(m,V,u);return Iadd(times(F(x,u),p),times(F(x,v),sub(O,p)))}
function J(x,u,v){
 let d=sub(v,u),z=Isub(times(Iadd(F1(x,u),F1(x,v)),d),times(Isub(F(x,v),F(x,u)),T));return z
}
function rootU(x,m,V,b){
 let L=b[0][0]*W/b[0][1],R=m[0]*W/m[1];check(cmp(rat(L,W),m)<0n,'b below mean');
 let q0=J(x,rat(L,W),vAt(m,V,rat(L,W)));check(q0[0]>0n,'positive at lower peak bracket');
 while(R-L>1n){let k=(L+R)>>1n,u=rat(k,W),v=vAt(m,V,u),q=J(x,u,v);check(q[0]>0n||q[1]<0n,'unresolved stationarity '+x+' '+S(m)+' '+S(V)+' '+S(u)+' '+q);if(q[0]>0n)L=k;else R=k;stats.stationaryBisections++;
  if(full)rows.push({type:'stationary_sign',x:String(x),m:str(m),variance:str(V),u:str(u),v:str(v),J:Istr(q)});
 }
 let lo=rat(L,W),hi=rat(R,W);check(cmp(hi,m)<0n,'upper root finite');return[lo,hi]
}
let examples=[],summaries=[],roots=[];
for(let xi of [50,100,250,500,750,900,950,990]){
 const x=BigInt(xi),b=root(x,5),c=root(x,7),d=root(x,9);
 check(cmp(b[1],c[0])<0n&&cmp(c[1],d[0])<0n,'ordered roots');
 roots.push({x:xi/1000,peak:b.map(str),inflection:c.map(str),thirdRoot:d.map(str)});
 const peakLo=F(x,b[0])[0];
 // More rigorous small bracket upper bound: F'(lo)>0; concavity below c => tangent upper.
 const peak=Iadd(F(x,b[0]),[0n,times(F1(x,b[0]),sub(b[1],b[0]))[1]]);
 quadCheck(x,b[0]);quadCheck(x,c[0]);quadCheck(x,d[0]);
 for(let m of [rat(3n,2n),rat(2n),rat(3n),rat(5n),rat(8n)]){
  check(cmp(m,b[1])>0n,'mean above peak');
  let previous=null;
  for(let V of [rat(1n,100n),rat(1n,4n),rat(1n),rat(4n),rat(16n)]){
   const s=add(mul(m,m),V),[ul,ur]=rootU(x,m,V,b),vl=vAt(m,V,ul),vr=vAt(m,V,ur),pl=pAt(m,V,ul),pr=pAt(m,V,ur);
   check(cmp(ul,b[1])>0n&&cmp(ur,d[0])<0n&&cmp(vl,d[1])>0n,'proper tangency branches');
   let JL=J(x,ul,vl),JR=J(x,ur,vr);check(JL[0]>0n&&JR[1]<0n,'strict root bracket');
   if(previous){check(cmp(ur,previous.ul)<0n&&cmp(vl,previous.vr)>0n,'variance monotonicity');stats.monotonicChecks++}previous={ul,vr};
   let lower=mix(x,m,V,ul),right=mix(x,m,V,ur),optLo=max(lower[0],right[0]),upper=Iadd(times(F(x,ul),pr),times(F(x,vl),sub(O,pr)))[1],opt=[optLo,upper];
   check(opt[0]<=opt[1]&&opt[0]>F(x,m)[1],'strict improvement over pure');stats.meanImproved++;
   check(opt[1]<peakLo,'strict finite cap peak');stats.peakStrict++;
   // Values of F at the true contacts bracketed by monotonicity.
   const Fu=[F(x,ur)[0],F(x,ul)[1]],Fv=[F(x,vr)[0],F(x,vl)[1]],
   f2u=[F2(x,ul)[0],F2(x,ur)[1]],f2v=[F2(x,vr)[0],F2(x,vl)[1]];
   // At u F'' is increasing; integrate F'' over the small root bracket.
   const f1u=Iadd(F1(x,ul),Imul([0n,fromRat(sub(ur,ul))[1]],f2u)),f1v=[F1(x,vl)[0],F1(x,vr)[1]];
   const distance=between(sub(vl,ur),sub(vr,ul)),q2=Idiv(Isub(f1v,f1u),times(distance,T));
   check(q2[0]>0n&&2n*q2[0]>f2u[1]&&2n*q2[0]>f2v[1],'strict contact curvature certificate');stats.dualityChecks++;
   const dm=between(ul,ur);
   const qAt=w=>{let dw=Isub(fromRat(w),dm);return Iadd(Iadd(Fu,Imul(f1u,dw)),Imul(q2,sqI(dw)))};
   let tests=[Z,rat(1n,4n),b[0],c[0],d[0],m,ul,ur,vl,vr,rat(16n),rat(64n),rat(256n)].sort((a,b)=>Number(cmp(a,b))).filter((a,i,A)=>!i||cmp(a,A[i-1])!==0n);
   for(let w of tests){let gap=Isub(qAt(w),F(x,w));check(gap[1]>=0n,'interval contradicts global quadratic');stats.quadraticTests++;if(gap[0]>0n)stats.quadraticStrict++;else stats.quadraticIntervalTouches++;if(full)rows.push({type:'quadratic_probe',x:String(x),m:str(m),variance:str(V),w:str(w),gap:Istr(gap)})}
   // Independent finite moment LP, including exact candidate pair.
   let grid=[Z,rat(1n,2n),b[0],c[0],d[0],m,ul,ur,vl,vr,rat(8n),rat(32n),rat(128n)].sort((a,b)=>Number(cmp(a,b))).filter((a,i,A)=>!i||cmp(a,A[i-1])!==0n);
   const fs=grid.map(w=>F(x,w));let local=0,bestGrid=null;
   function vertex(ids,ps){
    if(ps.some(v=>v[0]<=0n))return;
    let t=Z,m1=Z,m2=Z,f=[0n,0n];for(let j=0;j<ids.length;j++){let w=grid[ids[j]],p=ps[j];t=add(t,p);m1=add(m1,mul(w,p));m2=add(m2,mul(p,mul(w,w)));f=Iadd(f,times(fs[ids[j]],p))}
    check(cmp(t,O)===0n&&cmp(m1,m)===0n&&cmp(m2,s)<=0n,'LP moment vertex');check(f[1]<=opt[1],'LP upper certificate '+xi+' '+S(m)+' '+S(V)+' '+ids);
    if(bestGrid===null||f[0]>bestGrid)bestGrid=f[0];local++;stats.vertices++;stats[['','pureVertices','pairVertices','tripleVertices'][ids.length]]++;stats.gridUpperChecks++;
    if(full)rows.push({type:'LP_vertex',x:String(x),m:str(m),V:str(V),support:ids.map(j=>str(grid[j])),weights:ps.map(str),moment2:str(m2),force:Istr(f)});
   }
   for(let i=0;i<grid.length;i++)if(cmp(grid[i],m)===0n)vertex([i],[O]);
   for(let i=0;i<grid.length;i++)for(let j=i+1;j<grid.length;j++){let a=grid[i],b=grid[j];if(cmp(a,m)>=0n||cmp(b,m)<=0n)continue;let q=div(sub(m,a),sub(b,a)),p=sub(O,q),m2=add(mul(p,mul(a,a)),mul(q,mul(b,b)));if(cmp(m2,s)<=0n)vertex([i,j],[p,q])}
   for(let i=0;i<grid.length;i++)for(let j=i+1;j<grid.length;j++)for(let k=j+1;k<grid.length;k++){let ws=[grid[i],grid[j],grid[k]],ps=ws.map((w,j)=>{let a=ws[(j+1)%3],b=ws[(j+2)%3];return div(add(sub(s,mul(m,add(a,b))),mul(a,b)),mul(sub(w,a),sub(w,b)))});if(ps.every(p=>p[0]>0n))vertex([i,j,k],ps)}
   check(bestGrid!==null&&bestGrid>=optLo,'grid contains both feasible bracket witnesses');
   stats.contracts++;if((xi===500||xi===900)&&[rat(2n),rat(5n)].some(t=>cmp(m,t)===0n))quadCheck(x,ul);
   let rec={type:'contract',x:xi/1000,m:str(m),V:str(V),u:[str(ul),str(ur)],v:[str(vl),str(vr)],p:[str(pl),str(pr)],J:[Istr(JL),Istr(JR)],q2:Istr(q2),value:opt.map(String),valueApprox:opt.map(num),peak:peak.map(String),pure:F(x,m).map(String),gridVertices:local,gridBestLower:String(bestGrid),scale:String(D)};
   summaries.push(rec);if(full)rows.push(rec);if([500,900].includes(xi)&&cmp(m,rat(2n))===0n&&[rat(1n,100n),rat(1n),rat(16n)].some(v=>cmp(V,v)===0n))examples.push(rec);
  }
 }
}
console.log(JSON.stringify(full?{...stats,roots,examples,contracts:summaries,rows}:{...stats,roots,examples}));

