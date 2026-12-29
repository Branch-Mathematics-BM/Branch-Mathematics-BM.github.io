// Run 565: exact shared-resource interval receivers, small integer fixtures.
let full=typeof process!=="undefined"&&process.argv.includes("--full"),seed=5652026,checks=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function ok(x,m){checks++;if(!x)throw Error(m)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
function F(n,d=1){if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function plus(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function times(a,b){return F(a[0]*b[0],a[1]*b[1])}
const neg=a=>[-a[0],a[1]],cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],max=(a,b)=>cmp(a,b)>=0?a:b;
function greedy(V,a,p,l,b2,cap){const A=sum(a),base=F(dot(p,l));if(b2<0||(!cap&&b2>2*A))return null;
 const q=V.map(v=>dot(v,l)),idx=q.map((_,i)=>i).sort((i,j)=>q[j]*a[i]-q[i]*a[j]||i-j);
 let rem=Math.min(b2,2*A),h=base,allocation=a.map(()=>0),mu=F(0);
 for(let i of idx){if(cap&&q[i]<=0)break;let x=Math.min(rem,2*a[i]);allocation[i]=x;h=plus(h,F(q[i]*x,2*a[i]));rem-=x;mu=F(q[i],a[i]);if(!rem)break}
 if(cap&&(rem||b2>2*A||cmp(mu,F(0))<0))mu=F(0);
 if(!idx.length)mu=F(0);
 if(!cap&&b2===0&&idx.length)mu=F(q[idx[0]],a[idx[0]]);
 if(cap&&b2===0)mu=max(F(0),mu);
 let dual=plus(base,times(mu,F(b2,2)));
 for(let i=0;i<a.length;i++)dual=plus(dual,max(F(0),plus(F(q[i]),neg(times(mu,F(a[i]))))));
 ok(eq(h,dual),"dual");ok(cap?sum(allocation)<=b2:sum(allocation)===b2,"resource");ok(allocation.every((x,i)=>x>=0&&x<=2*a[i]),"bounds");
 return {h,mu,allocation,dual}
}
function brute(V,a,p,l,b2,cap){let n=a.length,q=V.map(v=>dot(v,l)),base=dot(p,l),best=null,count=0;
 if(b2<0)return {best,count};
 function add(n,d){let h=F(n,d);if(!best||cmp(h,best)>0)best=h;count++}
 for(let mask=0;mask<2**n;mask++){
 let cost=0,value=base;for(let i=0;i<n;i++)if(mask>>i&1){cost+=2*a[i];value+=q[i]}
 if(cap?cost<=b2:cost===b2)add(value,1);
 if(cost<=b2)for(let j=0;j<n;j++)if(!(mask>>j&1)){let rem=b2-cost;if(rem>0&&rem<2*a[j])add(value*2*a[j]+q[j]*rem,2*a[j])}
 }return {best,count}}
function compress(V,a,cap){let m=new Map();for(let i=0;i<V.length;i++){if(cap&&V[i].every(v=>v===0))continue;let g=V[i].concat(a[i]).reduce(gcd,0),u=V[i].concat(a[i]).map(x=>x/g),key=u.join(",");m.set(key,[u,(m.get(key)?.[1]??0)+g])}
 let z=[...m.values()].sort((a,b)=>a[0].join(",").localeCompare(b[0].join(",")));return {V:z.map(([u,g])=>u.slice(0,-1).map(x=>x*g)),a:z.map(([u,g])=>u.at(-1)*g)}}
let cases=[],tot={slopeReceipts:0,slopeBins:0,contracts:0,objectives:0,vertexChecks:0,compressedChecks:0,graftChecks:0,capNullChecks:0,ties:0,invalid:0,dualChecks:0};
for(let d=1;d<=3;d++)for(let j=0;j<80;j++){
 let n=j%6+1,a=Array.from({length:n},()=>1+rnd(5)),V=Array.from({length:n},()=>Array.from({length:d},()=>rnd(9)-4)),p=Array.from({length:d},()=>rnd(5)-2);
 if(j%4===0)V[0]=Array(d).fill(0);
 if(j%7===0&&n>1){V[1]=V[0].map(x=>2*x);a[1]=2*a[0]}
 let A=sum(a),b2s=[-1,0,1,rnd(2*A+1),A,2*A-1,2*A,2*A+3],out=[],C=compress(V,a,false),D=compress(V,a,true);
 for(let k=0;k<5;k++){
  let l=Array.from({length:d},()=>rnd(9)-4);if(k===0)l=Array(d).fill(0);
  let q=V.map(v=>dot(v,l));if(q.some((x,i)=>q.some((y,h)=>h!==i&&x*a[h]===y*a[i])))tot.ties++;
  for(let b2 of b2s){let row={l,b2};
   for(let cap of [false,true]){
    let G=greedy(V,a,p,l,b2,cap),B=brute(V,a,p,l,b2,cap);
    ok(eq(G?.h??null,B.best),"enumeration");tot.objectives++;tot.vertexChecks+=B.count;
    if(!G)tot.invalid++;else tot.dualChecks++;
    let Z=cap?D:C,R=greedy(Z.V,Z.a,p,l,b2,cap);
    ok(eq(G?.h??null,R?.h??null),"canonical compression");tot.compressedChecks++;
    row[cap?"cap":"eq"]={G,B,compressed:R};
    if(cap&&b2>=0){let E=greedy(V.concat([Array(d).fill(0)]),a.concat(3),p,l,b2,true);ok(eq(G.h,E.h),"zero rate cap");tot.capNullChecks++}
   }
   // split budget: test integer/half-integer split for this half-integer b; vertices give splits on this grid.
   if(b2>=0&&b2<=2*A){let m=Math.floor(n/2),a1=a.slice(0,m),a2=a.slice(m),V1=V.slice(0,m),V2=V.slice(m),best=null;
    for(let b=0;b<=b2;b++){let x=greedy(V1,a1,p,l,b,false),y=greedy(V2,a2,Array(d).fill(0),l,b2-b,false);if(x&&y){let h=plus(x.h,y.h);best=best?max(h,best):h}}
    ok(eq(best,row.eq.G.h),"shared split");row.splitBest=best;tot.graftChecks++}
   out.push(row)
  }
 }
 // A generic integer direction isolates all distinct nonzero rates in this dictionary.
 let probe=null;for(let t=1;t<=100;t++){
  let l=Array.from({length:d},(_,i)=>t**i),s=C.V.map((v,i)=>F(dot(v,l),C.a[i]));
  if(s.every((x,i)=>((x[0]===0)===C.V[i].every(y=>y===0))&&s.every((y,h)=>h===i||cmp(x,y)!==0))){probe=l;break}
 }
 ok(!!probe,"generic probe");
 let recover=[];
 for(let cap of [false,true])for(let sign of [1,-1]){
  let l=probe.map(x=>sign*x),hist={};
  for(let b=0;b<A;b++){let low=brute(V,a,p,l,2*b,cap).best,hi=brute(V,a,p,l,2*b+2,cap).best,s=plus(hi,neg(low));if(!cap||s[0]>0){let k=s.join("/");hist[k]=(hist[k]??0)+1}tot.slopeBins++}
  let expected={};for(let i=0;i<C.a.length;i++){let s=F(dot(C.V[i],l),C.a[i]);if(!cap||s[0]>0)expected[s.join("/")]=C.a[i]}
  const ordered=x=>Object.entries(x).sort((a,b)=>a[0].localeCompare(b[0]));
  ok(eq(ordered(hist),ordered(expected)),"slope recovery");recover.push({cap,sign,hist,expected});tot.slopeReceipts++;
 }
 cases.push({d,j,V,a,p,C,D,out,probe,recover});tot.contracts++;
}
let counter={swappedCost:[],nullRate:[],capVsEquality:[],splitFixed:[]};
const V=[[1,0],[0,1]],p=[0,0],l=[1,0];
for(let cap of [false,true]){let x=greedy(V,[1,2],p,l,2,cap),y=greedy(V,[2,1],p,l,2,cap);ok(!eq(x.h,y.h),"cost alias");counter.swappedCost.push({cap,x,y})}
for(let b2=0;b2<=8;b2++){let x=greedy([[1]],[2],[0],[1],b2,true),y=greedy([[1],[0]],[2,2],[0],[1],b2,true),u=greedy([[1]],[2],[0],[1],b2,false),v=greedy([[1],[0]],[2,2],[0],[1],b2,false);ok(eq(x.h,y.h),"null cap");counter.nullRate.push({b2,x,y,u,v})}
let x=greedy([[-2]],[2],[0],[1],2,false),y=greedy([[-2]],[2],[0],[1],2,true);ok(cmp(x.h,y.h)<0,"cap versus exact");counter.capVsEquality.push({x,y});
let z=greedy([[3],[1]],[1,1],[0],[1],2,false),fixed=plus(greedy([[3]],[1],[0],[1],1,false).h,greedy([[1]],[1],[0],[1],1,false).h);ok(cmp(z.h,fixed)>0,"fixed split loss");counter.splitFixed.push({z,fixed});
const result={run:565,scope:"finite continuous intervals, exact one-resource equality or cap",checks,...tot,rawRows:cases.length+counter.swappedCost.length+counter.nullRate.length+counter.capVsEquality.length+counter.splitFixed.length,counter};console.log(JSON.stringify(full?{...result,cases}:result));
