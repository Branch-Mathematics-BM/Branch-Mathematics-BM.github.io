function product(a){return a.reduce((s,v)=>s*v,1)}
function gain(r,x){return Math.min(r,product(x))+Math.min(1-r,product(x.map(v=>1-v)))}
function cap(a,b,R){
 const lo=product(a),hi=product(b);
 if(R<lo-1e-13||R>hi+1e-13)return null;
 if(R<=lo)return a.slice();
 if(R>=hi)return b.slice();
 let l=0,h=1;
 const vector=z=>a.map((v,i)=>Math.max(v,Math.min(b[i],z)));
 for(let k=0;k<60;k++){const m=(l+h)/2;if(product(vector(m))<R)l=m;else h=m;}
 return vector((l+h)/2);
}
function solve(r,d){
 const a=d.map(v=>Math.max(0,r-v)),b=d.map(v=>Math.min(1,r+v));
 const U=cap(a,b,r),Z=cap(b.map(v=>1-v),a.map(v=>1-v),1-r);
 const C=[a,b];if(U)C.push(U);if(Z)C.push(Z.map(v=>1-v));
 let best=-1,witness=null;
 for(const x of C){const z=gain(r,x);if(z>best){best=z;witness=x;}}
 return {best,witness,a,b,capOne:U,capZero:Z?Z.map(v=>1-v):null};
}
function greedyCommon(r,T,e){
 const s=Math.max(r,1-r),p=Math.min(s**(1/T),s+e);
 return r>=.5?p:1-p;
}
function oldBinary(r,d,e){
 const a=Math.max(0,r-d),b=Math.min(1,r+d),c=Math.max(0,r-e),f=Math.min(1,r+e),V=[];
 function add(x,y){if(Number.isFinite(x)&&Number.isFinite(y)&&x>=a-1e-12&&x<=b+1e-12&&y>=c-1e-12&&y<=f+1e-12)V.push([Math.max(a,Math.min(b,x)),Math.max(c,Math.min(f,y))]);}
 for(const x of [a,b]){for(const y of [c,f])add(x,y);if(x>0)add(x,r/x);if(x<1)add(x,1-(1-r)/(1-x));}
 for(const y of [c,f]){if(y>0)add(r/y,y);if(y<1)add(1-(1-r)/(1-y),y);}
 add(Math.sqrt(r),Math.sqrt(r));add(1-Math.sqrt(1-r),1-Math.sqrt(1-r));
 return Math.max(...V.map(v=>gain(r,v)));
}
let cases=0,vertexChecks=0,gridChecks=0,witnessChecks=0,oldChecks=0,symmetricChecks=0,strictAverage=0,strictNaive=0,examples=[];
function run(r,d,gridN){
 const T=d.length,S=solve(r,d),{a,b,witness}=S;cases++;
 if(witness.some((v,i)=>v<a[i]-1e-10||v>b[i]+1e-10)||Math.abs(gain(r,witness)-S.best)>1e-10)throw Error("witness");
 witnessChecks++;
 for(let mask=0;mask<(1<<T);mask++){const x=a.map((v,i)=>((mask>>i)&1)?b[i]:v);if(gain(r,x)>S.best+1e-10)throw Error("vertex");vertexChecks++;}
 if(T===2){if(Math.abs(oldBinary(r,...d)-S.best)>1e-10)throw Error("old exact");oldChecks++;}
 const lower=greedyCommon(r,T,Math.min(...d)),upper=greedyCommon(r,T,d.reduce((s,v)=>s+v,0)/T),L=gain(r,Array(T).fill(lower)),U=gain(r,Array(T).fill(upper)),naive=gain(r,d.map(v=>greedyCommon(r,T,v)));
 if(S.best<L-1e-10||S.best>U+1e-10||S.best<naive-1e-10)throw Error("comparison");
 if(U>S.best+1e-10)strictAverage++;if(S.best>naive+1e-10)strictNaive++;
 if(d.every(v=>v===d[0])){if(Math.abs(S.best-L)>1e-10)throw Error("equal");symmetricChecks++;}
 if(gridN>0){
  function recurse(i,x){if(i===T){if(gain(r,x)>S.best+1e-10)throw Error("grid");gridChecks++;return;}for(let j=0;j<=gridN;j++)recurse(i+1,[...x,a[i]+(b[i]-a[i])*j/gridN]);}
  recurse(0,[]);
 }
 return {...S,avgBound:U,naiveOverlap:naive};
}
for(let i=0;i<=20;i++)for(let j=0;j<=10;j++)for(let k=0;k<=10;k++)run(i/20,[j/10,k/10],4);
for(let i=0;i<=10;i++)for(const a of [0,.1,.3,.6,1])for(const b of [0,.1,.3,.6,1])for(const c of [0,.1,.3,.6,1])run(i/10,[a,b,c],5);
let seed=247;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(let j=0;j<2500;j++){
 const T=4+Math.floor(random()*5),r=random(),d=Array.from({length:T},()=>random());
 run(r,d,T<=5?2:0);
}
for(const [r,d] of [[.5,[.05,.4,.6]],[.6,[0,.3,.9]],[.8,[.05,.25,.4,.1]],[.3,[.02,.1,.4,.5,.8]],[.8,[.1,.3,.4]],[.5,[.2,.4,.5]]])examples.push({r,d,...run(r,d,3)});
console.log(JSON.stringify({cases,vertexChecks,gridChecks,witnessChecks,oldChecks,symmetricChecks,strictAverage,strictNaive,examples},null,2));
