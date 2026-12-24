"use strict";
const S={domains:0,words:0,receiptGroups:0,contracts:0,zeroPolynomial:0,factoredContracts:0,endpointUndefined:0,pointChecks:0,undefinedPointChecks:0,certificateLeaves:0,sampledRangeChecks:0,strictEndpointMiss:0,exactRange:0,worstGap:0,example:null,definedEndpointExample:null};
const C=(n,k)=>{let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
const zeros=d=>Array(d+1).fill(0n);
const sum=(a,b)=>a.map((v,i)=>v+b[i]);
const rat=(n,d)=>[n,d];
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
const num=a=>Number(a[0])/Number(a[1]);
function info(w){let K=0,T=0,m=0,r=0,N=[0,0,0,0];for(let i=0;i<w.length;i++){K+=w[i];r=w[i]?r+1:0;m=Math.max(m,r);if(i){T+=w[i]!==w[i-1];N[2*w[i-1]+w[i]]++;}}return {K,T,m,N,s:w[0]};}
function weights(P,D,A,L){let Q=(D-P)*L,u=A*(D-P),v=P*(L-A);return [Q-v,v,Q-u,u].map(BigInt);}
function coeff(i,l,h,P,D){let c=[BigInt(i.s?P:D-P)];for(let j=0;j<4;j++)for(let k=0;k<i.N[j];k++){let a=zeros(c.length);for(let t=0;t<c.length;t++){a[t]+=c[t]*l[j];a[t+1]+=c[t]*h[j];}c=a;}return c;}
function direct(i,l,h,P,D,r,s){let w=l.map((v,j)=>v*BigInt(s-r)+h[j]*BigInt(r));return BigInt(i.s?P:D-P)*i.N.reduce((z,k,j)=>z*w[j]**BigInt(k),1n);}
function evalRaw(a,r,s){let d=a.length-1;return a.reduce((z,v,j)=>z+v*BigInt(r)**BigInt(j)*BigInt(s-r)**BigInt(d-j),0n);}
function split(a){let d=a.length-1,L=zeros(d),R=zeros(d),row=a;for(let i=0;i<=d;i++){let scale=2n**BigInt(d-i);L[i]=row[0]*scale;R[d-i]=row[row.length-1]*scale;row=row.slice(1).map((x,j)=>x+row[j]);}return [L,R];}
function cert(N,D,depth){
 let low=[1n,1n],high=[0n,1n],innerLow=[1n,1n],innerHigh=[0n,1n];
 function visit(a,b,k){
  if(!k){S.certificateLeaves++;for(let i=0;i<a.length;i++)if(b[i]){let r=rat(a[i],b[i]);low=min(low,r);high=max(high,r);}
   for(let i of [0,a.length-1])if(b[i]){let r=rat(a[i],b[i]);innerLow=min(innerLow,r);innerHigh=max(innerHigh,r);}return;
  }
  let [al,ar]=split(a),[bl,br]=split(b);visit(al,bl,k-1);visit(ar,br,k-1);
 }
 visit(N,D,depth);return {low,high,innerLow,innerHigh};
}
function scale(a){let d=a.length-1,f=1n;for(let i=2;i<=d;i++)f*=BigInt(i);return a.map((v,j)=>v*(f/C(d,j)));}
function describe(a){return {n:String(a[0]),d:String(a[1]),value:num(a)};}
for(let n=4;n<=11;n++){
 let groups=new Map();
 for(let m=0;m<2**n;m++){
  let w=Array.from({length:n},(_,j)=>(m>>j)&1),i=info(w),mid=Math.floor(n/2),a=info(w.slice(0,mid)),b=info(w.slice(mid));
  let key=[a.K,a.T,b.K,b.T].join(",");
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(i);S.words++;
 }
 for(let [P,D,A,L,B] of [[1,4,0,6,6],[1,2,0,6,6],[3,4,4,6,6],[2,5,1,6,6],[3,4,17,24,23]]){
  const l=weights(P,D,A,L),h=weights(P,D,B,L);S.domains++;S.receiptGroups+=groups.size;
  for(let [key,ws] of groups){
   let hist=Array.from({length:n+1},()=>zeros(n-1));
   let directHist=Array.from({length:4},()=>Array(n+1).fill(0n)),points=[[0,1],[1,3],[2,5],[1,1]];
   for(const i of ws){hist[i.m]=sum(hist[i.m],coeff(i,l,h,P,D));for(let j=0;j<points.length;j++)directHist[j][i.m]+=direct(i,l,h,P,D,...points[j]);}
   const den=hist.reduce(sum,zeros(n-1));
   for(let k=2;k<=n;k++){
    let N=hist.slice(k).reduce(sum,zeros(n-1));S.contracts++;
    for(let j=0;j<points.length;j++){
      let d=evalRaw(den,...points[j]),v=evalRaw(N,...points[j]),dd=directHist[j].reduce((a,b)=>a+b,0n),vv=directHist[j].slice(k).reduce((a,b)=>a+b,0n);
      if(d!==dd||v!==vv)throw Error("polynomial");S.pointChecks++;if(!d)S.undefinedPointChecks++;
    }
    if(!den.some(x=>x)){S.zeroPolynomial++;continue;}
    let start=den.findIndex(x=>x),end=den.length-1;while(!den[end])end--;
    if(start||end!==n-1){S.factoredContracts++;S.endpointUndefined+=Number(start>0)+Number(end<n-1);}
    let a=N.slice(start,end+1),b=den.slice(start,end+1);
    if(N.some((x,j)=>(j<start||j>end)&&x))throw Error("bad factoring");
    const c=cert(scale(a),scale(b),5),d0=rat(a[0],b[0]),d1=rat(a[a.length-1],b[b.length-1]);
    if(cmp(c.innerLow,c.low)<0||cmp(c.innerHigh,c.high)>0)throw Error("bad enclosure");
    let gap=Math.max(num(c.innerLow)-num(c.low),num(c.high)-num(c.innerHigh));S.worstGap=Math.max(S.worstGap,gap);
    if(cmp(c.low,c.innerLow)===0&&cmp(c.high,c.innerHigh)===0)S.exactRange++;
    for(let j=0;j<=16;j++){let v=rat(evalRaw(a,j,16),evalRaw(b,j,16));if(cmp(v,c.low)<0||cmp(v,c.high)>0)throw Error("range");S.sampledRangeChecks++;}
    if(cmp(c.innerLow,min(d0,d1))<0||cmp(c.innerHigh,max(d0,d1))>0){
      S.strictEndpointMiss++;
      const example={n,key,p:P/D,persistence:[A/L,B/L],k,endpointLimits:[describe(d0),describe(d1)],endpointDefined:[start===0,end===n-1],certifiedMin:[describe(c.low),describe(c.innerLow)],certifiedMax:[describe(c.innerHigh),describe(c.high)]};
      if(!S.example)S.example=example;
      if(!S.definedEndpointExample&&start===0&&end===n-1)S.definedEndpointExample=example;
    }
   }
  }
 }
}
console.log(JSON.stringify(S));
