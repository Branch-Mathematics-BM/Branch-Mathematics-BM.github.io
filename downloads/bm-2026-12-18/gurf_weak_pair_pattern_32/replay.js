"use strict";
const pow=(a,b)=>a**BigInt(b);
const pop=n=>n?1+pop(n&(n-1)):0;
let mass_checks=0, block_normalizations=0, shape_checks=0;
for(let m=1;m<=9;m++)for(let q=2;q<=9;q++)for(let d=0;d<q;d++){
 const a=BigInt(q+d),b=BigInt(q-d), Q=BigInt(q),den=2n*pow(2n*Q,m);
 let total=0n,min=den,max=0n;
 for(let w=0;w<(1<<m);w++){
   const j=pop(w),v=pow(a,j)*pow(b,m-j)+pow(b,j)*pow(a,m-j);
   if(v<min)min=v;if(v>max)max=v;
   total+=v;
   let independent=1n,pos=1n,neg=1n;
   for(let i=0;i<m;i++){
     const up=w>>i&1;
     independent*=a+b;
     pos*=up?a:b;neg*=up?b:a;
   }
   if(v!==pos+neg||independent!==pow(2n*Q,m))throw Error("mass");
   mass_checks++;
 }
 if(total!==den)throw Error("normalization");
 if((min===max)!==(m===1||d===0))throw Error("identifiability");
 if(m===2){
   const same=2n*(a*a+b*b),diff=4n*a*b;
   if(same+diff!==den||same*Q*Q!==den*(Q*Q+BigInt(d*d))/2n)throw Error("pair correlation");
 }
 block_normalizations++;shape_checks++;
}
function weights(n,p){
 const W=new Float64Array(n+1),m=Math.floor((n+1)*p);
 W[m]=1;let sum=1;
 for(let k=m;k>0;k--){W[k-1]=W[k]*(k/(n-k+1))*((1-p)/p);sum+=W[k-1];}
 for(let k=m;k<n;k++){W[k+1]=W[k]*((n-k)/(k+1))*(p/(1-p));sum+=W[k+1];}
 return [W,sum];
}
function at(n,p,alpha){
 const [N,D]=weights(n,.5);
 let j=n+1,s=0;
 while(j>0&&s+N[j-1]<=alpha*D){j--;s+=N[j];}
 const [W,Z]=weights(n,p);
 let power=0;
 for(let i=j;i<=n;i++)power+=W[i];
 return {n,threshold:j,size:s/D,power:power/Z};
}
const plans=[];
for(const d of [.2,.3,.4,.5]){
 const p=(1+d*d)/2;let last;
 for(let n=1;n<=6500;n++){
   const r=at(n,p,.05);
   if(r.power>=.9){plans.push({abs_conditional_mean:d,p_equal:p,...r,previous_n_power:last?.power??null});break;}
   last=r;
 }
}
if(plans.length!==4)throw Error("planning range");
console.log(JSON.stringify({mass_checks,block_normalizations,shape_checks,plans},null,2));
