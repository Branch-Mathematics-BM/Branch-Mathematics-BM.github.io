// Run 317: projected spherical-shell aperture compatibility and mass bounds.
const assert=(v,m)=>{if(!v)throw Error(m)};
const S={domains:0,convexityChecks:0,mixtureChecks:0,endpointChecks:0,massBoundChecks:0,massWitnessChecks:0,independentFalseAccept:null,example:null,maxMassWitnessResidual:0};
function fraction(R,r){let t=(R/r)**2;return t/(1+Math.sqrt(1-t))}
function f(x,q){let t=q*x*(2-x);return t/(1+Math.sqrt(1-t))}
function domain(R1,R2,lo,hi){
 let a=fraction(R1,hi),b=fraction(R1,lo),q=(R2/R1)**2,fa=f(a,q),fb=f(b,q),m=(fb-fa)/(b-a),c=fa-m*a;
 return {R1,R2,lo,hi,a,b,q,fa,fb,m,c};
}
const chord=(D,x)=>D.m*x+D.c;
function close(a,b){return Math.abs(a-b)<=2e-11*Math.max(1,Math.abs(a),Math.abs(b))}
function radius(D,x){return D.R1/Math.sqrt(x*(2-x))}
function massBounds(D,X,Y){
 let rho=Y/X,xmax=2*(rho-D.q)/(rho*rho-D.q),xmin=D.c/(rho-D.m);
 return [X/xmax,X/xmin,xmin,xmax]
}
let seed=317;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let t=0;t<480;t++){
 let R1=1+rnd(7),R2=R1+1+rnd(7),lo=R2+1+rnd(9),hi=lo+1+rnd(20),D=domain(R1,R2,lo,hi);S.domains++;
 let {a,b,q}=D;assert(a>0&&a<b&&D.c<0&&D.m>D.fb/b,"chord signs");
 for(let i=0;i<=100;i++){
  let x=a+(b-a)*i/100,g=f(x,q);assert(g<=chord(D,x)+1e-12&&close(g,fraction(R2,radius(D,x))),"geometry");S.convexityChecks++;
  let rho=g/x;assert(rho>=D.fa/a-1e-12&&rho<=D.fb/b+1e-12,"ratio");
 }
 for(let k=0;k<80;k++){
  let count=1+rnd(8),W=0,X=0,Y=0,values=[];
  for(let j=0;j<count;j++){let x=a+(b-a)*rnd(101)/100,w=1+rnd(100);values.push([x,w]);W+=w;X+=w*x;Y+=w*f(x,q)}
  let mu=X/W,nu=Y/W,low=f(mu,q),high=chord(D,mu);
  assert(low<=nu+1e-12&&nu<=high+1e-12,"joint bounds");S.mixtureChecks++;
  let w=(mu-a)/(b-a);
  assert(close((1-w)*a+w*b,mu)&&close((1-w)*D.fa+w*D.fb,high),"endpoint");S.endpointChecks++;
  let [Mlo,Mhi,xmin,xmax]=massBounds(D,X,Y);
  assert(Mlo<=W+1e-8&&W<=Mhi+1e-8&&xmin<=xmax+1e-12,"mass bounds");S.massBoundChecks++;
  let z=(xmin-a)/(b-a);
  let y0=Mlo*f(xmax,q),y1=Mhi*((1-z)*D.fa+z*D.fb),x0=Mlo*xmax,x1=Mhi*((1-z)*a+z*b);
  assert(z>=-1e-10&&z<=1+1e-10&&close(y0,Y)&&close(y1,Y)&&close(x0,X)&&close(x1,X),"witness");
  S.maxMassWitnessResidual=Math.max(S.maxMassWitnessResidual,Math.abs(y0-Y),Math.abs(y1-Y),Math.abs(x0-X),Math.abs(x1-X));S.massWitnessChecks+=2;
 }
}
let D=domain(1,2,3,10),mu=.03,X=3,Y=100*f(mu,D.q);
let [Mlo,Mhi,xmin,xmax]=massBounds(D,X,Y);
S.example={R1:D.R1,R2:D.R2,support:[D.lo,D.hi],mu,sharpProjectedFraction2:[f(mu,D.q),chord(D,mu)],independentFraction2:[D.fa,D.fb],X,Y,sharpExteriorMass:[Mlo,Mhi],minMassShellRadius:radius(D,xmax),maxMassEndpointNearWeight:(xmin-D.a)/(D.b-D.a)};
S.independentFalseAccept={fraction1:mu,fraction2:D.fa,independentPass:true,jointPass:D.fa>=f(mu,D.q)};
console.log(JSON.stringify(S,null,2));
