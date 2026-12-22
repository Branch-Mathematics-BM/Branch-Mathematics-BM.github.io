function avg(a,b,x,d,m,H){
 const q=d-m*x,knots=[a,b];
 if(m!==0)for(const v of [0,H]){
  const t=(v-q)/m;if(t>a&&t<b)knots.push(t);
 }
 knots.sort((r,s)=>r-s);
 let z=0;
 for(let j=1;j<knots.length;j++){
  const l=knots[j-1],r=knots[j],f=q+m*(l+r)/2;
  const V=(r-l)*(r*r+r*l+l*l)/3,W=(r-l)*(r+l)*(r*r+l*l)/4;
  z+=f<=0?0:f>=H?H*V:q*V+m*W;
 }
 return z/((b-a)*(b*b+b*a+a*a)/3);
}
function upper(a,x,b,L,H,m){
 if(L===0)return {right:m,d:m};
 if(m===0)return {right:avg(x,b,x,0,L,H),d:0};
 if(m===H)return {right:H,d:H+L*(x-a)};
 let lo=0,hi=H+L*(x-a);
 for(let i=0;i<55;i++){
  const d=(lo+hi)/2;
  if(avg(a,x,x,d,L,H)<m)lo=d;else hi=d;
 }
 const d=(lo+hi)/2;
 return {right:avg(x,b,x,d,L,H),d};
}
function range(a,x,b,L,H,m){
 return [H-upper(a,x,b,L,H,H-m).right,upper(a,x,b,L,H,m).right];
}
function oldRange(a,b,x,L,H,l,h){
 const left=d=>avg(a,b,x,d,b<=x?L:-L,H);
 const right=d=>avg(a,b,x,d,b<=x?-L:L,H);
 let lo=0,hi=H;
 for(let i=0;i<50;i++){const d=(lo+hi)/2;if(right(d)<l)lo=d;else hi=d;}
 const first=hi;lo=0;hi=H;
 for(let i=0;i<50;i++){const d=(lo+hi)/2;if(left(d)>h)hi=d;else lo=d;}
 return [first,lo];
}
function mu(a,b){return .75*(b+a)*(b*b+a*a)/(b*b+b*a+a*a)}
function minSlope(a,x,b,H,m,n){
 if(n===m)return 0;
 if(n<m)return minSlope(a,x,b,H,H-m,H-n);
 if(m===0&&n===H)return Infinity;
 let lo=(n-m)/(mu(x,b)-mu(a,x)),hi=Math.max(1,lo);
 if(upper(a,x,b,lo,H,m).right>=n-1e-11)return lo;
 while(upper(a,x,b,hi,H,m).right<n){hi*=2;if(hi>1e7)throw Error("high slope");}
 for(let j=0;j<45;j++){const v=(lo+hi)/2;if(upper(a,x,b,v,H,m).right<n)lo=v;else hi=v;}
 return hi;
}
let cases=0,comparisonChecks=0,witnessChecks=0,slopeCases=0,strictCapPenalty=0,affineExact=0,infinite=0,maxRatio=0,examples=[];
for(const x of [.2,.5,.8])for(const w1 of [.05,.1,.2])for(const w2 of [.05,.1,.2]){
 const a=x-w1,b=x+w2,H=1;
 for(const L of [0,.1,.5,1,3,10])for(let i=0;i<=20;i++){
  const m=i/20,R=range(a,x,b,L,H,m),U=upper(a,x,b,L,H,m);
  const mate=upper(a,x,b,L,H,H-m);
  if(Math.abs(avg(a,x,x,U.d,L,H)-m)>1e-9||Math.abs(avg(a,x,x,mate.d,L,H)-(H-m))>1e-9)throw Error("ramp witness");
  witnessChecks+=2;cases++;
  const I=oldRange(a,x,x,L,H,m,m);
  for(let j=0;j<=20;j++){
   const n=j/20,J=oldRange(x,b,x,L,H,n,n);
   const prev=Math.max(I[0],J[0])<=Math.min(I[1],J[1])+1e-9;
   const fresh=n>=R[0]-1e-9&&n<=R[1]+1e-9;
   if(prev!==fresh)throw Error("prior comparison");
   comparisonChecks++;
  }
 }
 for(let i=0;i<=10;i++)for(let j=i+1;j<=10;j++){
  const m=i/10,n=j/10;
  const M=minSlope(a,x,b,H,m,n);
  const lower=(n-m)/(mu(x,b)-mu(a,x)),intercept=m+lower*(x-mu(a,x));
  const affineOk=intercept+lower*(a-x)>=-1e-10&&intercept+lower*(b-x)<=H+1e-10;
  slopeCases++;
  if(!Number.isFinite(M)){infinite++;if(m!==0||n!==H)throw Error("unexpected infinite");continue}
  if(M<lower-1e-10||upper(a,x,b,M,H,m).right<n-1e-9)throw Error("slope endpoint");
  if(affineOk){affineExact++;if(Math.abs(M-lower)>1e-8)throw Error("affine disagreement")}
  else{strictCapPenalty++;if(M<=lower+1e-8)throw Error("strict cap penalty");}
  maxRatio=Math.max(maxRatio,M/lower);
  if(x===.5&&w1===.2&&w2===.2&&[[0,.5],[.1,.9],[.4,.6],[0,.9]].some(z=>z[0]===m&&z[1]===n))examples.push({a,x,b,m,n,uncappedLowerBound:lower,cappedMinimum:M,ratio:M/lower,affineOk});
 }
}
console.log(JSON.stringify({cases,comparisonChecks,witnessChecks,slopeCases,strictCapPenalty,affineExact,infinite,maxRatio,examples},null,2));
