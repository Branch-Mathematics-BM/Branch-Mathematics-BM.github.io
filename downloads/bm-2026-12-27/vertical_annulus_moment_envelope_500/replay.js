// Run 500: exact vertical-moment force envelopes, with finite LP vertex replay.
// All source configurations are synthetic uniform projected annuli.
const full=process.argv.includes('--full'), rows=[], stats={exteriorRadii:0,interiorRadii:0,seriesTerms:0,signChecks:0,rootBisections:0,forceCertificates:0,quadCalls:0,quadNodes:0,quadChecks:0,momentContracts:0,vertices:0,pureVertices:0,pairVertices:0,tripleVertices:0,strictLowerChecks:0,strictUpperChecks:0,equalityChecks:0,gapChecks:0,oppositeSignWitnesses:0,tailChecks:0,varianceSignThresholds:0,varianceSignChecks:0};
const X=1000n,W=100000000n,D=10n**26n,check=(v,m)=>{if(!v)throw Error(m)},floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,num=a=>Number(a)/Number(D);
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
 if(signOnly?(L>0n||H<0n):(H-L<=D/10n**15n)){
 if(full)rows.push({type:signOnly?'sign_series':'force_series',x:String(x),xDen:String(X),w:str(w),p,terms:j+1,lower:String(L),upper:String(H),scale:String(D)});return[L,H]}
 }throw Error('unresolved series '+x+' '+w+' '+p)
}
function sign(x,w,p){stats.signChecks++;return series(x,w,p,true)[0]>0n?1:-1}
const cache=new Map();
function force(x,w){let key=x+':'+w;if(cache.has(key))return cache.get(key);stats.forceCertificates++;
 let [L,H]=series(x,w,3,false),a=(X*X+x*x)*w[1]+w[0]*X*X,b=X*X*w[1];
 const sl=sqrtFloor(floor(a**3n*D*D,b**3n)),sh=sl+1n;check(sl>0n,'denom');
 const out=[[floor(L*D,sl),floor(L*D,sh),floor(H*D,sl),floor(H*D,sh)].reduce(min),[ceil(L*D,sl),ceil(L*D,sh),ceil(H*D,sl),ceil(H*D,sh)].reduce(max)];
 cache.set(key,out);return out}
function quad(x,w,N=8192){let F=0,d1=0,d2=0,d3=0;for(let j=0;j<N;j++){let c=Math.cos(2*Math.PI*(j+.5)/N),d=1+x*x+w-2*x*c,z=x-c;F+=z*d**(-1.5);d1-=1.5*z*d**(-2.5);d2+=3.75*z*d**(-3.5);d3-=13.125*z*d**(-4.5)}stats.quadCalls++;stats.quadNodes+=N;return[F/N,d1/N,d2/N,d3/N]}
function bracket(x,p){let L=0n,R=4n*W;check(sign(x,rat(L,W),p)<0&&sign(x,rat(R,W),p)>0,'root ends');while(R-L>1n){let M=(L+R)>>1n;if(sign(x,rat(M,W),p)<0)L=M;else R=M;stats.rootBisections++}return[L,R]}
function peakForce(x,L,R){let f=force(x,rat(L,W)),dm=min((X-x)**2n*W+L*X*X,X*X*W),dd=X*X*W;
 return[f[0],f[1]+ceil(15n*(X+x)*(R-L)**2n*dd**4n*D,8n*X*W**2n*dm**4n)]}
function mix(fs,ps){let L=0n,U=0n;for(let j=0;j<fs.length;j++){check(ps[j][0]>=0n,'nonnegative weight');L+=floor(fs[j][0]*ps[j][0],ps[j][1]);U+=ceil(fs[j][1]*ps[j][0],ps[j][1])}return[L,U]}
const Z=rat(0n),O=rat(1n),R4=rat(4n),radii=[50,100,250,500,750,900,950,990,1250,1500,2000,3000],means=[1n,2n,4n,8n,12n].map(i=>rat(i,4n)),multipliers=[1n,2n,4n,8n],examples=[],roots=[],summaries=[],signThresholds=[];
for(const i of radii){
 const x=BigInt(i),ext=x<X,F0=force(x,Z);let Bk=null,P=null;
 if(ext){stats.exteriorRadii++;Bk=[3,5,7,9].map(p=>bracket(x,p));for(let j=0;j<3;j++)check(Bk[j][1]<Bk[j+1][0],'ordered derivative roots');check(F0[1]<0n,'outward at zero');P=peakForce(x,...Bk[1]);check(P[0]>0n,'positive peak');
 for(let j=0;j<4;j++){const [L,R]=Bk[j],lo=quad(i/1000,Number(L-100n)/Number(W)),hi=quad(i/1000,Number(R+100n)/Number(W)),sg=j%2===0?-1:1;check(sg*lo[j]>0&&sg*hi[j]<0,'independent root signs');stats.quadChecks++}
 roots.push({x:i/1000,rootBrackets:Bk.map(v=>v.map(String)),den:String(W),force0:F0.map(String),peak:P.map(String),scale:String(D)});
 }else{stats.interiorRadii++;check(F0[0]>0n,'interior positive')}
 for(const a of [0n,1n,2n,4n,8n,16n,64n,256n]){const w=rat(a,4n),f=force(x,w),q=quad(i/1000,rn(w));check(q[0]>=num(f[0])-1e-10&&q[0]<=num(f[1])+1e-10,'independent force quadrature');stats.quadChecks++;if(!ext)check(q[0]>0&&q[1]<0&&q[2]>0&&q[3]<0,'interior derivative signs');if(full)rows.push({type:'quadrature',x:i/1000,w:str(w),f:f.map(String),q})}
 for(const m of means){
 const fm=force(x,m),mBelow=ext&&cmp(m,rat(Bk[1][0],W))<=0n;
 if(ext)check(mBelow||cmp(m,rat(Bk[1][1],W))>0n,'mean not unresolved at peak');
 if(ext&&fm[0]>0n){let L=m[0]*W/m[1],R=2n*L;const test=B=>{let b=rat(B,W),p=div(m,b),v=mix([F0,force(x,b)],[sub(O,p),p]);stats.varianceSignChecks++;check(v[0]>0n||v[1]<0n,'variance sign interval');return v[0]>0n?1:-1};check(test(L)>0,'pure positive');while(test(R)>0)R*=2n;while(R-L>1n){let M=(L+R)>>1n;if(test(M)>0)L=M;else R=M}stats.varianceSignThresholds++;const rec={type:'variance_sign_threshold',x:i/1000,m:str(m),B:[String(L),String(R)],den:String(W),s:[str(mul(m,rat(L,W))),str(mul(m,rat(R,W)))]};signThresholds.push(rec);if(full)rows.push(rec)}
 // For mean-only contracts choose arbitrarily long rare tails, with the same exact mean.
 for(const tail of [32n,512n,8192n]){
 let b=rat(tail),p=div(m,b),f=force(x,b),away=mix([F0,f],[sub(O,p),p]);let d=ext?away[1]-F0[0]:F0[1]-away[0],bound=ext?P[1]-F0[0]:F0[1];check(d<=ceil(bound*p[0],p[1])+8n*(D/10n**15n),'rare-tail convergence');stats.tailChecks++;
 if(ext&&fm[0]>0n&&away[1]<0n)stats.oppositeSignWitnesses++;
 if(full)rows.push({type:'rare_tail',x:i/1000,m:str(m),b:str(b),weights:[str(sub(O,p)),str(p)],force:away.map(String),pure:fm.map(String)});
 if(ext&&!mBelow){const h=rat(Bk[1][0],W),q=div(sub(m,h),sub(b,h));let e=mix([force(x,h),f],[sub(O,q),q]);check(e[1]<=P[1]+10n,'peak tail');check(P[1]-e[0]<=P[1]-force(x,h)[0]+ceil((P[1]-F0[0])*q[0],q[1])+10n,'peak-tail convergence');stats.tailChecks++;if(full)rows.push({type:'peak_rare_tail',x:i/1000,m:str(m),h:str(h),b:str(b),weights:[str(sub(O,q)),str(q)],force:e.map(String)})}
 }
 for(const k of multipliers){
 const b=mul(m,rat(k)),s=mul(m,b),p=div(m,b),two=mix([F0,force(x,b)],[sub(O,p),p]);
 const sharpUpper=!ext||mBelow||k===1n,low=ext?two:fm,up=ext?(mBelow||k===1n?fm:P):two;
 const grid=[0n,1n,2n,3n,4n,5n,6n,8n,12n,16n,24n,32n,48n,64n,96n].map(v=>rat(v,4n)).concat([m,b]).sort((a,b)=>Number(cmp(a,b))).filter((a,j,A)=>j===0||cmp(a,A[j-1])!==0n);
 const fs=grid.map(w=>force(x,w));let local=0,lv=Infinity,uv=-Infinity,gap=null,tau=null;
 if(ext&&!mBelow&&k>1n){tau=div(add(m,rat(Bk[1][1],W)),rat(2n));const deficit=P[0]-force(x,tau)[1];check(deficit>0n,'strict peak deficit');const n=mul(sub(m,tau),sub(m,tau)),den=add(sub(s,mul(rat(2n),mul(tau,m))),mul(tau,tau)),frac=div(n,den);gap=P[1]-floor(deficit*frac[0],frac[1]);check(gap<P[0],'finite second moment strict peak cap')}
 function vertex(ids,ps){
 if(ps.some(v=>v[0]<=0n))return;
 let total=Z,m1=Z,m2=Z;for(let j=0;j<ids.length;j++){let w=grid[ids[j]],p=ps[j];total=add(total,p);m1=add(m1,mul(p,w));m2=add(m2,mul(p,mul(w,w)))}
 check(cmp(total,O)===0n&&cmp(m1,m)===0n&&cmp(m2,s)<=0n,'feasible LP vertex');
 let v=mix(ids.map(j=>fs[j]),ps),pure=ids.length===1&&cmp(grid[ids[0]],m)===0n,sharp2=k===1n?pure:ids.length===2&&cmp(grid[ids[0]],Z)===0n&&cmp(grid[ids[1]],b)===0n;
 let leq=ext?sharp2:pure,ueq=ext?(mBelow||k===1n)&&pure:sharp2;
 if(leq){check(v[0]<=low[1]&&v[1]>=low[0],'lower attainment');stats.equalityChecks++}else{check(v[0]>low[1],'strict lower '+i+' '+m+' '+k+' '+ids+' '+v+' '+low);stats.strictLowerChecks++}
 if(ueq){check(v[0]<=up[1]&&v[1]>=up[0],'upper attainment');stats.equalityChecks++}else{check(v[1]<up[0],'strict upper '+i+' '+m+' '+k+' '+ids+' '+v+' '+up);stats.strictUpperChecks++}
 if(gap!==null){check(v[1]<=gap,'finite second moment upper gap');stats.gapChecks++}
 local++;stats.vertices++;stats[['','pureVertices','pairVertices','tripleVertices'][ids.length]]++;
 lv=Math.min(lv,num(v[0]));uv=Math.max(uv,num(v[1]));if(full)rows.push({type:'lp_vertex',x:i/1000,m:str(m),s:str(s),support:ids.map(j=>str(grid[j])),weights:ps.map(str),second:str(m2),force:v.map(String),lowerEquality:leq,upperEquality:ueq});
 }
 for(let a=0;a<grid.length;a++)if(cmp(grid[a],m)===0n)vertex([a],[O]);
 for(let a=0;a<grid.length;a++)for(let c=a+1;c<grid.length;c++){let A=grid[a],C=grid[c];if(cmp(A,m)>=0n||cmp(C,m)<=0n)continue;let q=div(sub(m,A),sub(C,A)),p=sub(O,q);if(cmp(add(mul(p,mul(A,A)),mul(q,mul(C,C))),s)<=0n)vertex([a,c],[p,q])}
 for(let a=0;a<grid.length;a++)for(let c=a+1;c<grid.length;c++)for(let d=c+1;d<grid.length;d++){
 let ws=[grid[a],grid[c],grid[d]],ps=ws.map((w,j)=>{let u=ws[(j+1)%3],v=ws[(j+2)%3];return div(add(sub(s,mul(m,add(u,v))),mul(u,v)),mul(sub(w,u),sub(w,v)))});
 if(ps.every(p=>p[0]>0n))vertex([a,c,d],ps)
 }
 check(local>0,'LP nonempty');stats.momentContracts++;
 let rec={type:'moment_contract',x:i/1000,m:str(m),s:str(s),b:str(b),lower:low.map(String),upper:up.map(String),upperIsSharp:sharpUpper,strictPeakUpper:gap===null?null:String(gap),tau:tau===null?null:str(tau),gridVertices:local,gridMin:lv,gridMax:uv,scale:String(D)};
 if(full)rows.push(rec);if([100,500,900,1500].includes(i)&&[2n,8n].includes(m[0]*4n/m[1])&&k===4n)examples.push(rec);summaries.push(rec)
 }
 }
}
console.log(JSON.stringify(full?{...stats,roots,examples,signThresholds,contracts:summaries,rows}:{...stats,roots,examples,signThresholds}));

