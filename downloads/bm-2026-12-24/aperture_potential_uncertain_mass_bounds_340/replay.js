// Run 340: aperture plus central potential, uncertain receiver geometry.
let seed=340;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/2**32;
const EPS=1e-9,rad=(a,z)=>(z*z+a*a)/(2*z);
const zAt=(a,r)=>a*a/(r+Math.sqrt(r*r-a*a));
const rsum=(p,x,a)=>(x*x+(a*p)**2)/(2*x);
function chord(a,l,h){const rl=rad(a,l),rh=rad(a,h),b=(rh-rl)/(h-l);return [rl-b*l,b];}
const lo=(p,x,a)=>rsum(p,x,a);
const hi=(p,x,a,l,h)=>{const [u,v]=chord(a,l,h);return u*p+v*x;};
function close(x,y){return Math.abs(x-y)<=1e-8*Math.max(1,Math.abs(x),Math.abs(y));}
function box(a,l,h,p0,p1,x0,x1){
 const pl=Math.max(p0,x0/h),ph=Math.min(p1,x1/l);if(pl>ph+EPS)return null;
 const xl=Math.min(x1,h*pl),xh=Math.max(x0,l*ph);
 return {min:lo(pl,xl,a),max:hi(ph,xh,a,l,h),loAt:[pl,xl],hiAt:[ph,xh]};
}
function clip(poly,f){
 let out=[];if(!poly.length)return out;
 for(let i=0;i<poly.length;i++){
  const A=poly[i],B=poly[(i+1)%poly.length],u=f(A),v=f(B);
  if(u>=-1e-12)out.push(A);
  if((u>1e-12&&v<-1e-12)||(u<-1e-12&&v>1e-12)){const t=u/(u-v);out.push(A.map((x,j)=>x+t*(B[j]-x)));}
 }
 return out;
}
function intersect(poly,l,h){return clip(clip(poly,([p,x])=>x-l*p),([p,x])=>h*p-x);}
function polygon(a,l,h,poly){
 const V=intersect(poly,l,h);if(!V.length)return null;
 const cand=V.slice();
 for(let i=0;i<V.length;i++){
  const [p,x]=V[i],[q,y]=V[(i+1)%V.length];if(Math.abs(y-x)<1e-12)continue;
  const s=(q-p)/(y-x),b=p-s*x,r=a*Math.abs(b)/Math.sqrt(1+(a*s)**2);
  if(r>Math.min(x,y)&&r<Math.max(x,y))cand.push([s*r+b,r]);
 }
 const loAt=cand.reduce((a0,b)=>lo(...a0,a)<=lo(...b,a)?a0:b),hiAt=V.reduce((a0,b)=>hi(...a0,a,l,h)>=hi(...b,a,l,h)?a0:b);
 return {min:lo(...loAt,a),max:hi(...hiAt,a,l,h),loAt,hiAt,V,cand};
}
// Independent finite support grid LP vertex enumeration in mass coordinates.
function lp(a,l,h,P0,P1,X0,X1,zs){
 let mn=Infinity,mx=-Infinity,vs=0;
 const v=zs.map(z=>1/rad(a,z)),w=zs.map((z,i)=>z*v[i]);
 function evaluate(p,x,m){if(m>=-EPS&&p>=P0-EPS&&p<=P1+EPS&&x>=X0-EPS&&x<=X1+EPS){mn=Math.min(mn,m);mx=Math.max(mx,m);vs++;}}
 for(let i=0;i<zs.length;i++){
  for(const p of [P0,P1])evaluate(p,p*w[i]/v[i],p/v[i]);
  for(const x of [X0,X1])evaluate(x*v[i]/w[i],x,x/w[i]);
  for(let j=i+1;j<zs.length;j++){
   const d=v[i]*w[j]-v[j]*w[i];if(Math.abs(d)<1e-15)continue;
   for(const p of [P0,P1])for(const x of [X0,X1]){
    const a0=(p*w[j]-x*v[j])/d,b0=(x*v[i]-p*w[i])/d;
    if(a0>=-EPS&&b0>=-EPS)evaluate(p,x,a0+b0);
   }
  }
 }
 return {mn,mx,vs};
}
function witnesses(a,l,h,R){
 const [p,x]=R.loAt,z=x/p,m=p*rad(a,z);
 if(!close(m,R.min)||!close(m/rad(a,z),p)||!close(m*z/rad(a,z),x))throw Error("lower");
 const [q,y]=R.hiAt,t=y/q,w=(t-l)/(h-l),m0=q*(1-w)*rad(a,l),m1=q*w*rad(a,h);
 if(w<-EPS||w>1+EPS||!close(m0+m1,R.max)||!close(m0/rad(a,l)+m1/rad(a,h),q)||!close(l*m0/rad(a,l)+h*m1/rad(a,h),y))throw Error("upper");
}
let boxes=0,empty=0,polyChecks=0,lpChecks=0,lpVertices=0,witness=0,edges=0,interior=0,polygonCases=0,correlatedTighter=0,sampleChecks=0,maxTightening=0,example=null;
for(let t=0;t<2500;t++){
 const a=1+3*rand(),l=a*(.04+.3*rand()),h=a*(.55+.4*rand());
 const p0=1+8*rand(),p1=p0+1+8*rand(),x0=a*(.1+6*rand()),x1=x0+a*(.05+4*rand());
 const B=box(a,l,h,p0,p1,x0,x1),P=polygon(a,l,h,[[p0,x0],[p1,x0],[p1,x1],[p0,x1]]);
 boxes++;if(!B!==!P)throw Error("feasible");
 if(!B){empty++;continue;}
 if(!close(B.min,P.min)||!close(B.max,P.max))throw Error("box");
 polyChecks++;witnesses(a,l,h,B);witness+=2;
 const zs=Array.from({length:9},(_,i)=>l+(h-l)*i/8).concat(B.loAt[1]/B.loAt[0]);
 const V=lp(a,l,h,p0,p1,x0,x1,zs);
 if(!close(V.mn,B.min)||!close(V.mx,B.max))throw Error("LP");lpChecks++;lpVertices+=V.vs;
}
// Correlated convex measurement polygons: diamonds around positive centers.
for(let t=0;t<2000;t++){
 const a=1+2*rand(),l=a*(.05+.25*rand()),h=a*(.65+.3*rand()),p=2+5*rand(),x=a*(.2+3*rand());
 const dp=p*(.1+.4*rand()),dx=x*(.1+.4*rand()),k=(rand()-.5)*dx;
 const poly=[[p-dp,x-k],[p,x-dx],[p+dp,x+k],[p,x+dx]];
 const R=polygon(a,l,h,poly);if(!R)continue;polygonCases++;witnesses(a,l,h,R);witness+=2;
 let gridMin=Infinity,gridMax=-Infinity;
 for(let i=0;i<R.V.length;i++){
  const A=R.V[i],B=R.V[(i+1)%R.V.length];const at=t=>A.map((v,j)=>v+t*(B[j]-v));
  let z0=0,z1=1;for(let j=0;j<80;j++){
   const u=(2*z0+z1)/3,v=(z0+2*z1)/3;if(lo(...at(u),a)<lo(...at(v),a))z1=v;else z0=u;
  }
  gridMin=Math.min(gridMin,lo(...at(0),a),lo(...at(1),a),lo(...at((z0+z1)/2),a));
  gridMax=Math.max(gridMax,hi(...A,a,l,h),hi(...B,a,l,h));edges++;
  for(let k=0;k<=20;k++){const s=at(k/20);if(lo(...s,a)<R.min-EPS||hi(...s,a,l,h)>R.max+EPS)throw Error("sample");sampleChecks++;}
 }
 if(!close(gridMin,R.min)||!close(gridMax,R.max))throw Error("edge optimizer");
 if(!R.V.some(v=>close(v[0],R.loAt[0])&&close(v[1],R.loAt[1])))interior++;
 const B=box(a,l,h,Math.min(...poly.map(v=>v[0])),Math.max(...poly.map(v=>v[0])),Math.min(...poly.map(v=>v[1])),Math.max(...poly.map(v=>v[1])));
 if(B.min>R.min+EPS||B.max<R.max-EPS)throw Error("outer box");
 const tight=(B.max-B.min)-(R.max-R.min);
 if(tight>EPS)correlatedTighter++;
 if(tight>maxTightening){maxTightening=tight;example={a,l,h,innerRadius:rad(a,h),outerRadius:rad(a,l),poly,correlated:{min:R.min,max:R.max,loAt:R.loAt,hiAt:R.hiAt},independentBox:B,tight};}
}
let unboundedChecks=0;
for(let i=0;i<1000;i++){
 const a=1+rand(),h=.8*a,p=1+rand(),z=h*(.1+.8*rand());
 let prev=lo(p,p*z,a);for(const l of [z/10,z/100,z/10000]){const high=hi(p,p*z,a,l,h);if(high<=prev)throw Error("unbound");prev=high;unboundedChecks++;}
}
console.log(JSON.stringify({boxes,empty,polyChecks,lpChecks,lpVertices,witness,polygonCases,edges,interiorEdgeMin:interior,correlatedTighter,sampleChecks,maxTightening,unboundedChecks,example},null,2));
