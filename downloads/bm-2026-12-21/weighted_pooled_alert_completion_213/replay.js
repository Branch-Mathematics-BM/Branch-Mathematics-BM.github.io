// -1 = missing; fixed zero splits a below-threshold run. Count only missing zeros.
function fast(a,w,k){
 const n=a.length,Q=a.filter(x=>x<0).length;
 let dp=Array.from({length:Q+1},()=>Array(n+1).fill(Infinity));
 dp[0][0]=0;
 let f=0;
 const floor=Array(n+2).fill(0);
 for(let i=1;i<=n+1;i++){floor[i]=Math.max(i-k,f);if(a[i-1]===0)f=i;}
 const result=[];
 for(let t=0;t<=Q;t++){
  const queues=[[],[]],head=[0,0];
  for(let i=1;i<=n+1;i++){
   const rows=[dp[t],t?dp[t-1]:null];
   for(let s=0;s<2;s++){
    const z=queues[s],r=rows[s];
    if(!r)continue;
    if(Number.isFinite(r[i-1])){
     while(z.length>head[s] && r[z.at(-1)]>=r[i-1])z.pop();
     z.push(i-1);
    }
    while(head[s]<z.length && z[head[s]]<floor[i])head[s]++;
   }
   const s=a[i-1]<0?1:0, j=queues[s][head[s]], row=rows[s];
   if(i===n+1)result.push(j===undefined?null:row[j]);
   else if(a[i-1]!==1 && j!==undefined)dp[t][i]=row[j]+(s?w[i-1]:0);
  }
 }
 return result;
}
function brute(a,w,k){
 const q=a.filter(x=>x<0).length,out=Array(q+1).fill(Infinity);
 for(let m=0;m<(1<<q);m++){
  let g=0,t=0,j=0,c=0,ok=true;
  for(let i=0;i<a.length;i++){
   let x=a[i];
   if(x<0){x=(m>>j++)&1;if(!x){t++;c+=w[i];}}
   g=x?g+1:0;if(g>=k){ok=false;break;}
  }
  if(ok)out[t]=Math.min(out[t],c);
 }
 return out.map(x=>Number.isFinite(x)?x:null);
}
let contracts=0,answers=0,impossible=0;
for(let n=1;n<=9;n++)for(let m=0;m<3**n;m++){
 let a=[],w=[],b=m;
 for(let i=0;i<n;i++){a.push(b%3-1);b=Math.floor(b/3);w.push((m*13+i*17+m*i)%19-9);}
 for(let k=1;k<=n+1;k++){
  const x=fast(a,w,k),y=brute(a,w,k);
  if(JSON.stringify(x)!==JSON.stringify(y))throw Error(JSON.stringify({a,w,k,x,y}));
  contracts++;answers+=x.length;impossible+=x.filter(z=>z===null).length;
 }
}
const example={readings:[-1,-1,1,-1,1,-1],costs:[3,-4,0,2,0,5],runLength:3};
example.minCostsByMissingZeroCount=fast(example.readings,example.costs,example.runLength);
console.log(JSON.stringify({contracts,answers,impossible,example},null,2));
