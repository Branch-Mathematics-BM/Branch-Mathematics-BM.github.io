"use strict";
const full=typeof process!=="undefined"&&process.argv.includes("--full");
const S=10n**15n;
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){const y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const F=(n,d=1n)=>[n,d],sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),gt=(a,b)=>a[0]*b[1]>a[1]*b[0],sq=a=>mul(a,a);
function sFloor(i,d){return isqrt(S*S*(5n*d-i)*(i-d)**3n/(27n*d**4n));}
function bounds(i,j,d){
 const l=sFloor(i,d),h=sFloor(j,d)+1n;
 return {al:F((S+l)*i*i,2n*S*(i*i+2n*d*d)),bh:F((S-l)*(j-d),2n*S*(5n*d-j)),
 ah:F((S+h)*j*j,2n*S*(j*j+2n*d*d)),bl:F((S-h>0n?S-h:0n)*(i-d),2n*S*(5n*d-i))};
}
function lower(A,B,b){const v=sub(sub(A,B),sq(b));return v[0]>0n&&gt(sq(v),mul(F(4n),mul(sq(b),B)));}
function upper(A,B,b){const v=sub(sub(A,B),sq(b));return v[0]<0n||gt(mul(F(4n),mul(sq(b),B)),sq(v));}
let original=0;for(let i=1000n;i<4000n;i++){let {al,bh}=bounds(i,i+1n,1000n);if(!lower(al,bh,F(29n,100n)))throw Error("prior bound");original++;}
const b=F(2953666n,10000000n),hi=F(2953667n,10000000n);
let stack=[[1n,4n,1n,0]],visited=0,leaves=0,maxDepth=0,coverage=0n,records=[];
while(stack.length){
 const [i,j,d,depth]=stack.pop();visited++;maxDepth=Math.max(maxDepth,depth);const {al,bh}=bounds(i,j,d);
 if(lower(al,bh,b)){leaves++;if(full)records.push([i.toString(),j.toString(),d.toString(),depth]);coverage+=3n*(1n<<BigInt(40-depth));}
 else{if(depth>=40)throw Error("not certified");stack.push([i*2n,i+j,d*2n,depth+1],[i+j,j*2n,d*2n,depth+1]);}
}
if(coverage!==3n*(1n<<40n))throw Error("coverage");
const u=141066n,den=100000n,{ah,bl}=bounds(u,u,den);
if(!upper(ah,bl,hi))throw Error("upper witness");
// Algebraic checks: signed a^2 plus s^2 exactly 1; L profile parameter identity.
// Independent numerical check of derivative formula on nonextreme u values.
let identityChecks=0,derivativeChecks=0,maxErr=0;
for(let i=1001n;i<5000n;i++){
 const d=1000n;
 if((4n*d-i)**2n*(i*i+2n*d*d)+(5n*d-i)*(i-d)**3n!==27n*d**4n)throw Error("spin identity");identityChecks++;
 const z=Number(i)/1000,a=(4-z)*Math.sqrt(z*z+2)/(3*Math.sqrt(3)),s=Math.sqrt((5-z)*(z-1)**3/27);
 const E=z/Math.sqrt(z*z+2),L=2*(1+2*z)/(3*Math.sqrt(3)),k=Math.sqrt((1+s)/2);
 const direct=k*E-a*(L-2*a*E)/(4*k*s);
 const form=k*E-Math.sign(4-z)*Math.sqrt((1-s)*(z-1)/(2*(5-z)));
 const err=Math.abs(direct-form);maxErr=Math.max(maxErr,err);if(err>1e-10)throw Error("derivative mismatch");derivativeChecks++;
 if(z>=4&&form+1e-12<Math.sqrt(8/9))throw Error("retrograde");
}
const c=9428090n; // floor(10^7 sqrt(8/9))
if(c*c*9n>=8n*10000000n**2n||(c+1n)**2n*9n<=8n*10000000n**2n)throw Error("reverse rational bracket");
const masses={centralFit:4297000,statisticalPlus:12000,systematicSensitivityPlus:40000,comparisonHaloLower:120000000000,comparisonHaloCentral:137000000000,comparisonHaloUpper:155000000000};
const M=BigInt(masses.centralFit+masses.statisticalPlus+masses.systematicSensitivityPlus);
const rows=[];for(const f of [0n,1n,5n,10n,25n,50n,100n]){
 const coeff=2953666n*(100n-f)+c*f,divisor=100n*10000000n;
 const cap=M*divisor/coeff,ratio=BigInt(masses.comparisonHaloLower)*coeff/(M*divisor);
 rows.push({retrogradePercent:Number(f),maxRestMassFloor:Number(cap),minimumRatioFloor:Number(ratio)});
}
console.log(JSON.stringify({scope:"conditional classical equatorial ISCO accretion, no empirical history inferred",originalGridCells:original,adaptive:{visited,leaves,maxDepth,exactCoverage:true,lower:"0.2953666",upperWitness:"0.2953667",uWitness:"1.41066"},identityChecks,derivativeChecks,floatingDifferenceBelow1eMinus10:true,retrogradeLower:"0.9428090",masses,mixedHistorySensitivity:rows,...(full?{certificateCells:records}:{})}));
