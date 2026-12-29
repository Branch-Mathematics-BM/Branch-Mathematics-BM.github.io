// Run 578: exact finite checks of weighted-shell and private-codebook bounds.
const full=process.argv.includes("--full"), rows=[], counts={shell:0,rounding:0,greedy:0,facet:0,parity:0,scaling:0};let assertions=0;
function check(b,msg){assertions++;if(!b)throw Error(msg)}
function rec(k,r){counts[k]++;if(full)rows.push({kind:k,...r})}
function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(n+1-j)/j;return Math.round(v)}
function pop(n){let v=0;while(n){v+=n&1;n>>>=1}return v}
let state=578;function rnd(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n}
const sum=a=>a.reduce((p,q)=>p+q,0),dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),abs=a=>sum(a.map(Math.abs));
const corner=(d,i)=>Array.from({length:d},(_,j)=>(i>>j&1)?1:-1);
for(let d=2;d<=10;d++) for(let trial=0;trial<28;trial++){
 const w=Array.from({length:d},(_,i)=>trial===0?1:trial===1?(i===0?100:0):rnd(101));if(!sum(w))w[0]=1;
 const W=sum(w);
 for(let t=0;t<=d;t++){
  let vals=[];for(let mask=0;mask<2**d;mask++)if(pop(mask)===t)vals.push(sum(w.filter((_,i)=>mask>>i&1)));
  const C=choose(d,t), total=sum(vals);check(vals.length===C,"shell count");check(total*d===C*t*W,"weighted mean");
  for(const [a,b] of [[1,5],[1,3],[2,5],[1,2]]){
   if(t*b>=a*d)continue;
   const good=vals.filter(v=>v*b<=a*W).length;
   check(good*a*d>=C*(a*d-t*b),"Markov shell");
   // Whole-cube weighted direction, sign-corner translated to all plus.
   let whole=0;for(let mask=0;mask<2**d;mask++)if(sum(w.filter((_,i)=>mask>>i&1))*b<=a*W)whole++;
   check(whole>=good,"whole shell inclusion");
   rec("shell",{d,w,t,threshold:[a,b],C,total,good,whole,boundNumerator:C*(a*d-t*b),boundDenominator:a*d});
  }
 }
}
for(let d=2;d<=20;d++)for(let j=0;j<60;j++){
 let a=Array.from({length:d},()=>rnd(201)-100);if(!abs(a))a[0]=1;
 let W=abs(a),m=d*(2+rnd(25)),q=a.map(v=>Math.round(m*v/W)),Q=abs(q);
 check(Q>0,"nonzero net");
 let err=sum(a.map((v,i)=>Math.abs(v*Q-q[i]*W)));
 check(err*m<=2*d*W*Q,"net rounding");
 const v=corner(d,rnd(2**Math.min(d,20)));
 check(Math.abs(dot(a,v)*Q-dot(q,v)*W)<=err,"support Lipschitz");
 rec("rounding",{d,a,m,q,W,Q,err,v});
}
// Exact integer support cover of normalized grid. d=2,3 only.
for(const [d,m,a,b] of [[2,8,1,4],[3,12,1,3],[3,12,2,5]]){
 const V=Array.from({length:2**d},(_,i)=>corner(d,i));let net=[];
 function grid(q){if(q.length===d){if(abs(q))net.push(q);return}for(let x=-m;x<=m;x++)grid([...q,x])}grid([]);
 const initial=net.length,selected=[];
 while(net.length){let best=-1,bc=-1;
  for(let i=0;i<V.length;i++){const c=net.filter(q=>b*dot(q,V[i])>=(b-2*a)*abs(q)).length;if(c>bc){bc=c;best=i}}
  check(bc>0,"greedy progress");check(!selected.includes(best),"unique decoder");
  const old=net.length;net=net.filter(q=>b*dot(q,V[best])<(b-2*a)*abs(q));selected.push(best);
  check(old-net.length===bc,"cover count");rec("greedy",{d,m,a,b,initial,old,removed:bc,remaining:net.length,selected:[...selected]});
 }
 // Independently recover exact inradius in L-infinity via all supporting facets.
 const P=selected.map(i=>V[i]),facets=[];
 if(d===2)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const [x,y]=P[i].map((v,k)=>v-P[j][k]);facets.push([y,-x],[-y,x])}
 if(d===3)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){
  const u=P[j].map((v,l)=>v-P[i][l]),v=P[k].map((v,l)=>v-P[i][l]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  facets.push(n,n.map(x=>-x));
 }
 let minN=1,minD=1,num=0;for(const n of facets){if(!abs(n))continue;const h=Math.max(...P.map(v=>dot(n,v)));if(P.filter(v=>dot(n,v)===h).length<d)continue;num++;
  if(h*minD<minN*abs(n)){minN=h;minD=abs(n)}
  check(h*b*m>=((b-2*a)*m-2*d*b)*abs(n),"independent facet check");
  rec("facet",{d,m,a,b,selected,n,h,norm:abs(n)});
 }
 check(num>0&&minN>0,"positive full dimensional inradius");
}
// Explicit even parity dictionary: if x omitted, uniform on its d neighbors.
for(let d=2;d<=10;d++)for(let x=0;x<2**d;x++){
 const V=pop(x)%2?Array.from({length:d},(_,j)=>x^(1<<j)):[x];
 check(V.every(i=>pop(i)%2===0),"parity code");
 const mis=Array.from({length:d},(_,j)=>V.filter(y=>(x^y)>>j&1).length);
 check(mis.every(v=>v*d<=V.length),"coordinate guarantee");
 rec("parity",{d,x,V,mis});
}
// Numerical widths from explicit net bound; use log-binomial to avoid overflow.
const h=x=>-x*Math.log2(x)-(1-x)*Math.log2(1-x);
for(const eps of [.05,.1,.2,.3,.4,.45])for(const d of [128,256,512,1024,2048,4096,8192]){
 const e0=eps-2/d,e1=eps-1/d;if(e0<=0)continue;
 const t=Math.floor(e0*d),m=d*d;
 let logC=0;for(let i=1;i<=t;i++)logC+=Math.log2((d+1-i)/i);
 const logp=Math.log2(1-e0/e1)+logC-d,lnN=d*Math.log(2*m+1),logK=Math.log2(lnN+1)-logp;
 const lower=d*(1-h(eps)), upper=Math.min(d,Math.ceil(logK+1)); // explicit safe one-bit rounding above ceil(K)
 check(upper>=lower-1e-8,"rate interval");
 rec("scaling",{d,eps,t,m,logC,logp,lower,upper,rateLower:lower/d,rateUpper:upper/d,gap:upper-lower});
}
console.log(JSON.stringify({run:578,assertions,counts,...(full?{rows}:{})}));
