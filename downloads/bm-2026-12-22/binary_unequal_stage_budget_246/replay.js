function gain(r,x,y){return Math.min(r,x*y)+Math.min(1-r,(1-x)*(1-y));}
function solve(r,d,e){
 const a=Math.max(0,r-d),b=Math.min(1,r+d),c=Math.max(0,r-e),f=Math.min(1,r+e),candidates=[];
 function add(x,y){if(Number.isFinite(x)&&Number.isFinite(y)&&x>=a-1e-12&&x<=b+1e-12&&y>=c-1e-12&&y<=f+1e-12)candidates.push([Math.max(a,Math.min(b,x)),Math.max(c,Math.min(f,y))]);}
 for(const x of [a,b]){
  for(const y of [c,f])add(x,y);
  if(x>0)add(x,r/x);
  if(x<1)add(x,1-(1-r)/(1-x));
 }
 for(const y of [c,f]){
  if(y>0)add(r/y,y);
  if(y<1)add(1-(1-r)/(1-y),y);
 }
 add(Math.sqrt(r),Math.sqrt(r));add(1-Math.sqrt(1-r),1-Math.sqrt(1-r));
 if(r===0||r===1)add(r,r);
 let best=-1,witness=null;
 for(const [x,y] of candidates){const v=gain(r,x,y);if(v>best){best=v;witness=[x,y];}}
 return {overlap:best,witness,candidates:candidates.length};
}
// Run 245, T=2, for a two-category law.
function same(r,d){
 const s=Math.max(r,1-r),p=Math.min(Math.sqrt(s),s+d,1);
 return r>=.5?p:1-p;
}
let cases=0,gridChecks=0,witnessChecks=0,symmetricChecks=0,strictMeanBound=0,strictMinBound=0,naiveSuboptimal=0,maxMeanGap=0,maxNaiveGap=0,examples=[];
for(let i=0;i<=40;i++)for(let j=0;j<=20;j++)for(let k=0;k<=20;k++){
 const r=i/40,d=j/20,e=k/20,S=solve(r,d,e),[x,y]=S.witness;
 cases++;
 if(Math.abs(x-r)>d+1e-10||Math.abs(y-r)>e+1e-10||Math.abs(gain(r,x,y)-S.overlap)>1e-10)throw Error("witness");
 witnessChecks++;
 const m=same(r,Math.min(d,e)),a=same(r,(d+e)/2),lo=gain(r,m,m),hi=gain(r,a,a),naive=gain(r,same(r,d),same(r,e));
 if(S.overlap<lo-1e-10||S.overlap>hi+1e-10||S.overlap<naive-1e-10)throw Error("common budget bounds");
 if(hi>S.overlap+1e-10)strictMeanBound++;
 if(S.overlap>lo+1e-10)strictMinBound++;
 if(S.overlap>naive+1e-10)naiveSuboptimal++;
 maxMeanGap=Math.max(maxMeanGap,hi-S.overlap);maxNaiveGap=Math.max(maxNaiveGap,S.overlap-naive);
 if(j===k){if(Math.abs(S.overlap-hi)>1e-10)throw Error("equal budgets");symmetricChecks++;}
 const lowX=Math.max(0,r-d),highX=Math.min(1,r+d),lowY=Math.max(0,r-e),highY=Math.min(1,r+e);
 for(let p=0;p<=16;p++)for(let q=0;q<=16;q++){
  const X=lowX+(highX-lowX)*p/16,Y=lowY+(highY-lowY)*q/16;
  if(gain(r,X,Y)>S.overlap+1e-10)throw Error("grid");
  gridChecks++;
 }
 if((r===.6&&d===0&&e===.3)||(r===.5&&d===.05&&e===.4)||(r===.8&&d===.05&&e===.25)||(r===.5&&d===.1&&e===.8))examples.push({r,d,e,...S,lowerCommonBudgetOverlap:lo,upperAverageBudgetOverlap:hi,naiveOverlap:naive});
}
console.log(JSON.stringify({cases,gridChecks,witnessChecks,symmetricChecks,strictMeanBound,strictMinBound,naiveSuboptimal,maxMeanGap,maxNaiveGap,examples},null,2));
