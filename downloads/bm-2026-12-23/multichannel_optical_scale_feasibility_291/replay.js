// Run 291: finite optical inverse scale feasibility and nonconvex mass monotonic filter.
// Rational input: ns=7/10; radius x=X/1000, D=R*ns=Dnum/1000,
// a=ns*Y=Anum/1000. q rational. Use BigInt for direct exact comparisons.
const assert=(x,m)=>{if(!x)throw Error(m)};
let stat={fixtures:0,rationalChecks:0,metricChecks:0,massChecks:0,polynomialChecks:0,disconnected:0,rootCellChecks:0,firstDisconnected:null,forwardSignalChecks:0,maxForwardError:0,example:null};
function polys(rows){
 let out=[];
 // Positive lapse and positive h1,h2 generate strict 1+a*q>0, q>0, q<1.
 out.push({c:[0,1,0],strict:true},{c:[1,-1,0],strict:true});
 for(let r of rows){
  let D=r.D/1000,a=r.a/1000;
  out.push({c:[1,a,0],strict:true},{c:[1-D,-2*D*a,-D*a*a],strict:false});
 }
 for(let i=1;i<rows.length;i++){
  let p=rows[i-1],r=rows[i],x=p.x/1000,y=r.x/1000,A=x*p.D/1000,B=y*r.D/1000,a=p.a/1000,b=r.a/1000;
  out.push({c:[y-x+A-B,2*(A*a-B*b),A*a*a-B*b*b],strict:false});
 }return out
}
function roots(c){
 let [a,b,d]=c;if(Math.abs(d)<1e-15){return Math.abs(b)<1e-15?[]:[-a/b]}
 let disc=b*b-4*d*a;if(disc<-1e-14)return [];let s=Math.sqrt(Math.max(0,disc));return [(-b-s)/(2*d),(-b+s)/(2*d)]
}
function evalP(c,q){return c[0]+q*(c[1]+q*c[2])}
function cells(rows){
 let ps=polys(rows),pts=[0,1];for(let p of ps)for(let q of roots(p.c))if(q>0&&q<1)pts.push(q);
 pts.sort((a,b)=>a-b);pts=pts.filter((x,i)=>!i||Math.abs(x-pts[i-1])>1e-10);
 let valid=q=>ps.every(p=>p.strict?evalP(p.c,q)>1e-11:evalP(p.c,q)>=-1e-11);
 let cc=[],openEnd=false;
 for(let i=0;i<pts.length;i++){
  let p=pts[i],v=valid(p);stat.rootCellChecks++;
  if(v){let z=cc[cc.length-1];if(z&&z.hi===p)z.rightClosed=true;else cc.push({lo:p,hi:p,leftClosed:true,rightClosed:true});}
  if(i+1<pts.length){
   let h=pts[i+1],yes=valid((p+h)/2);stat.rootCellChecks++;
   if(yes){let z=cc[cc.length-1];if(z&&z.hi===p&&z.rightClosed){z.hi=h;z.rightClosed=false;}else cc.push({lo:p,hi:h,leftClosed:false,rightClosed:false});}
  }
 }return cc
}
function exact(rows,num,den){
 let N=BigInt(num),Q=BigInt(den),U=1000n*Q,S=U*U*1000n,prev=null,ok=N>0n&&N<Q;
 let massOk=true,metricOk=ok;
 for(let r of rows){
  let P=U+BigInt(r.a)*N,D=BigInt(r.D),c=S-D*P*P;
  let valid=P>0n&&c>=0n;metricOk=metricOk&&valid;stat.metricChecks++;
  let m=BigInt(r.x)*c;
  if(prev!==null){massOk=massOk&&m>=prev;stat.massChecks++;}
  prev=m;
 }return {metricOk,massOk,ok:metricOk&&massOk}
}
function check(rows){
 stat.fixtures++;let C=cells(rows);if(C.length>1){stat.disconnected++;if(!stat.firstDisconnected)stat.firstDisconnected={rows,C};}
 let ps=polys(rows);
 for(let i=1;i<200;i++){
  let q=i/200,truth=exact(rows,i,200),values=ps.map(p=>evalP(p.c,q)),pred=ps.every((p,j)=>p.strict?values[j]>1e-11:values[j]>=-1e-11);
  // Numerical root classification is checked away from near-zero strict boundaries.
  let close=ps.some((p,j)=>Math.abs(values[j])<1e-10);
  if(!close){
   assert(truth.ok===pred,"exact vs polynomial");stat.polynomialChecks++;
   assert(truth.ok===C.some(s=>q>s.lo&&q<s.hi||q===s.lo&&s.leftClosed||q===s.hi&&s.rightClosed),"cell classification");
  }
  stat.rationalChecks++;
  if(truth.metricOk){
   // Unknown energies and shared clock vary with q, while 3 forward profiles remain fixed.
   let ns=.7,zs=[1/ns,1/ns-.1,1/ns-.2],Bs=1/q,lambda2=ns**3/Bs;
   for(let r of rows){
    let D=r.D/1000,a=r.a/1000,R=D/ns,Y=a/ns,n=ns/(1+a*q),c=1-D*(1+a*q)**2;
    for(let z of zs){
     let h=1/ns-z*q,observed=R*(z+Y),replay=n*(1-c)/lambda2*(1-h*n),err=Math.abs(replay-observed);
     assert(h>0&&1-h*n>0&&Math.abs(replay-observed)<1e-10,"signal");stat.maxForwardError=Math.max(stat.maxForwardError,err);stat.forwardSignalChecks++;
    }
   }
  }
 }
 return C
}
let example=[{x:250,D:48,a:3000},{x:400,D:368,a:500},{x:1000,D:700,a:0}];
stat.example={rows:example,scaleSet:check(example),massQuadraticInteger:[37,-188,178],exactRoots:"(94 ± 15 sqrt(10))/178"};
let seed=291;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let k=0;k<2000;k++){
 let x=100+rand(350),y=x+50+rand(900-x-50);
 let a=rand(4000),b=rand(a+1);
 let rows=[{x,D:1+rand(999),a},{x:y,D:1+rand(999),a:b},{x:1000,D:700,a:0}];
 check(rows);
}
console.log(JSON.stringify(stat,null,2));
