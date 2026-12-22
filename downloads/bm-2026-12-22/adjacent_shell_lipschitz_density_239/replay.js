// Exact integration of a clipped, piecewise affine envelope against t^2 dt.
function envelope(a,b,x,d,L,H,sign){
 const side=b<=x?-1:1;
 const m=sign*L*side,q=d-m*x;
 const knots=[a,b];
 if(m!==0)for(const h of [0,H]){
  const t=(h-q)/m;if(t>a&&t<b)knots.push(t);
 }
 knots.sort((r,s)=>r-s);
 let z=0;
 for(let j=1;j<knots.length;j++){
  const l=knots[j-1],r=knots[j],mid=(l+r)/2,f=q+m*mid;
  const v=(r-l)*(r*r+r*l+l*l)/3;
  const fourth=(r-l)*(r+l)*(r*r+l*l)/4;
  z+=f<=0?0:f>=H?H*v:q*v+m*fourth;
 }
 return z/((b-a)*(b*b+b*a+a*a)/3);
}
function range(a,b,x,L,H,l,h){
 if(envelope(a,b,x,H,L,H,1)<l-1e-12||envelope(a,b,x,0,L,H,-1)>h+1e-12)return null;
 // First value whose upper envelope reaches l, last whose lower envelope stays below h.
 let lo=0,hi=H;
 for(let i=0;i<55;i++){
  const m=(lo+hi)/2;
  if(envelope(a,b,x,m,L,H,1)<l)lo=m;else hi=m;
 }
 const first=envelope(a,b,x,0,L,H,1)>=l?0:hi;lo=0;hi=H;
 for(let i=0;i<55;i++){
  const m=(lo+hi)/2;
  if(envelope(a,b,x,m,L,H,-1)>h)hi=m;else lo=m;
 }
 const last=envelope(a,b,x,H,L,H,-1)<=h?H:lo;
 return first<=last+1e-11?[first,last]:null;
}
function exactJoint(a,x,b,L,H,l1,h1,l2,h2){
 const left=range(a,x,x,L,H,l1,h1),right=range(x,b,x,L,H,l2,h2);
 if(!left||!right)return {left,right,joint:null};
 const lo=Math.max(left[0],right[0]),hi=Math.min(left[1],right[1]);
 return {left,right,joint:lo<=hi+1e-11?[lo,hi]:null};
}
let envelopeChecks=0,maxQuadratureError=0,queries=0,pointChecks=0,witnessChecks=0,rejectedJoint=0,incompatibleDespiteSeparate=0,firstConflict=null;
function clip(z,H){return Math.min(H,Math.max(0,z))}
for(const x of [.2,.5,.8])for(const w of [.05,.1,.2])for(const side of [-1,1]){
 const a=side<0?x-w:x,b=side<0?x:x+w;
 for(const L of [0,.5,1,3])for(const H of [.5,1,2])for(let i=0;i<=10;i++)for(const sign of [-1,1]){
  const d=H*i/10,v=envelope(a,b,x,d,L,H,sign);
  let num=0,den=0;
  for(let j=0;j<256;j++){
   const l=a+(b-a)*j/256,r=a+(b-a)*(j+1)/256,t=(l+r)/2;
   const weight=(r-l)*(r*r+r*l+l*l)/3;
   num+=weight*clip(d+sign*L*Math.abs(t-x),H);den+=weight;
  }
  const err=Math.abs(v-num/den);
  if(err>L*(b-a)/512+1e-10)throw Error("integral");
  envelopeChecks++;maxQuadratureError=Math.max(maxQuadratureError,err);
 }
}
const bins=[[0,0],[0,.1],[.1,.2],[.2,.4],[.4,.6],[.6,.8],[.8,.9],[.9,1],[1,1],[0,1]];
for(const x of [.2,.5,.8])for(const w1 of [.05,.1,.2])for(const w2 of [.05,.1,.2])for(const L of [0,.5,1,3,10]){
 const a=x-w1,b=x+w2,H=1;
 for(const [l1,h1] of bins)for(const [l2,h2] of bins){
  const r=exactJoint(a,x,b,L,H,l1,h1,l2,h2);
  queries++;if(!r.joint){rejectedJoint++;if(r.left&&r.right){incompatibleDespiteSeparate++;if(!firstConflict)firstConflict={a,x,b,L,left:[l1,h1],right:[l2,h2],...r};}}
  for(let k=0;k<=40;k++){
   const d=k/40;
   const direct=envelope(a,x,x,d,L,H,-1)<=h1+1e-10&&envelope(a,x,x,d,L,H,1)>=l1-1e-10&&envelope(x,b,x,d,L,H,-1)<=h2+1e-10&&envelope(x,b,x,d,L,H,1)>=l2-1e-10;
   const inRange=!!r.joint&&d>=r.joint[0]-1e-10&&d<=r.joint[1]+1e-10;
   if(direct!==inRange)throw Error("range");
   pointChecks++;
  }
  if(r.joint)for(const d of [r.joint[0],(r.joint[0]+r.joint[1])/2,r.joint[1]]){
   for(const [p,q,l,h] of [[a,x,l1,h1],[x,b,l2,h2]]){
    const mn=envelope(p,q,x,d,L,H,-1),mx=envelope(p,q,x,d,L,H,1),target=Math.max(l,mn);
    if(target>Math.min(h,mx)+1e-9)throw Error("witness target");
    const lambda=mx-mn>1e-12?clip((target-mn)/(mx-mn),1):0;
    const avg=(1-lambda)*mn+lambda*mx;
    if(avg<l-1e-9||avg>h+1e-9)throw Error("witness average");
    const F=t=>(1-lambda)*clip(d-L*Math.abs(t-x),H)+lambda*clip(d+L*Math.abs(t-x),H);
    let last=F(p);
    for(let i=1;i<=8;i++){
     const t=p+(q-p)*i/8,v=F(t);
     if(v<-1e-10||v>H+1e-10||Math.abs(v-last)>L*(q-p)/8+1e-10)throw Error("witness Lipschitz");
     last=v;witnessChecks++;
    }
    if(Math.abs(F(x)-d)>1e-10)throw Error("join");
   }
  }
 }
}
const example=exactJoint(.2,.5,.8,1,1,0,.15,.85,1);
const compatible=exactJoint(.2,.5,.8,1,1,.32,.35,.54,.57);
console.log(JSON.stringify({envelopeChecks,maxQuadratureError,queries,pointChecks,witnessChecks,rejectedJoint,incompatibleDespiteSeparate,firstConflict,example,compatible},null,2));
