"use strict";
let seed=3572026;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function ok(c){if(!c)throw Error("check")}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("zero denominator");let g=gcd(a,b);return [a/g,b/g]}
function add(a,b){return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return add(a,F(-b[0],b[1]))}
function mul(a,b){return F(a[0]*b[0],a[1]*b[1])}
function div(a,b){return F(a[0]*b[1],a[1]*b[0])}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const Z=F(0),O=F(1);
function show(a){return a[0]+"/"+a[1]}
function ch(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
function summarize(A,B,k){
 let n=A.length+B.length,a=A.length,b=B.length,lo=Math.max(0,k-b),hi=Math.min(a,k),J=Array.from({length:hi-lo+1},(_,i)=>i+lo);
 let I=A.concat(B).map(([l,u],i)=>({l,u,i,g:i<a?0:1})).sort((v,w)=>v.u-w.u||v.i-w.i);
 let counts=J.map(()=>0n),den=J.map(j=>ch(a,j)*ch(b,k-j)),brute=J.map(()=>0n),masks=0;
 for(let h=0;h<n;h++){let v=I[h],c=[0,0];for(let t=h+1;t<n;t++)if(I[t].l<=v.u)c[I[t].g]++;
  J.forEach((j,t)=>counts[t]+=ch(c[0],j-(v.g===0?1:0))*ch(c[1],k-j-(v.g===1?1:0)));
 }
 const z=A.concat(B);
 for(let s=1;s<2**n;s++){let j=0,r=0,l=-Infinity,u=Infinity;for(let i=0;i<n;i++)if(s>>i&1){r++;if(i<a)j++;l=Math.max(l,z[i][0]);u=Math.min(u,z[i][1])}if(r===k){masks++;if(l<=u)brute[j-lo]++}}
 ok(counts.every((v,i)=>v===brute[i]));return {J,v:counts.map((v,i)=>F(v,den[i])),den,masks}
}
function extrema(J,v,m1,m2){
 let low=null,high=null,vertices=0;
 function consider(ids,w){if(w.some(x=>cmp(x,Z)<0))return;
  let s=Z,x=Z,y=Z,z=Z;for(let t=0;t<ids.length;t++){let i=ids[t],j=J[i];s=add(s,w[t]);x=add(x,mul(w[t],F(j)));y=add(y,mul(w[t],F(j*j)));z=add(z,mul(w[t],v[i]))}
  if(cmp(s,O)||cmp(x,m1)||(m2!==null&&cmp(y,m2)))return;
  vertices++;if(low===null||cmp(z,low.z)<0)low={z,ids,w};if(high===null||cmp(z,high.z)>0)high={z,ids,w};
 }
 for(let i=0;i<J.length;i++)consider([i],[O]);
 for(let i=0;i<J.length;i++)for(let h=i+1;h<J.length;h++){let w=div(sub(F(J[h]),m1),F(J[h]-J[i]));consider([i,h],[w,sub(O,w)]);}
 if(m2!==null)for(let i=0;i<J.length;i++)for(let h=i+1;h<J.length;h++)for(let t=h+1;t<J.length;t++){
  let ids=[i,h,t],w=ids.map((s,p)=>{let a=J[s],b=J[ids[(p+1)%3]],c=J[ids[(p+2)%3]];return div(add(sub(m2,mul(F(b+c),m1)),F(b*c)),F((a-b)*(a-c)))});
  consider(ids,w);
 }
 ok(low!==null);return {low:low.z,high:high.z,vertices}
}
function moments(J,v,w){let s=w.reduce((a,b)=>a+b,0n),m1=Z,m2=Z,obj=Z;for(let i=0;i<J.length;i++){let p=F(w[i],s);m1=add(m1,mul(p,F(J[i])));m2=add(m2,mul(p,F(J[i]*J[i])));obj=add(obj,mul(p,v[i]))}return {m1,m2,obj}}
let stats={families:0,subsetMasks:0,countCells:0,contracts:0,firstMomentVertices:0,twoMomentVertices:0,strictTightening:0,pointIdentified:0,nonidentified:0,gridMixtures:0,gridDistinctMomentPairs:0,uniformContracts:0};
function checkFamily(A,B,k,grid){
 let {J,v,den,masks}=summarize(A,B,k);stats.families++;stats.subsetMasks+=masks;stats.countCells+=J.length;
 function test(m){let a=extrema(J,v,m.m1,null),b=extrema(J,v,m.m1,m.m2);stats.contracts++;stats.firstMomentVertices+=a.vertices;stats.twoMomentVertices+=b.vertices;
 ok(cmp(a.low,b.low)<=0&&cmp(a.high,b.high)>=0&&cmp(b.low,m.obj)<=0&&cmp(b.high,m.obj)>=0);
 if(cmp(a.low,b.low)<0||cmp(a.high,b.high)>0)stats.strictTightening++;
 if(cmp(b.low,b.high)===0)stats.pointIdentified++;else stats.nonidentified++;
 return b;}
 let uni=moments(J,v,den),b=test(uni);stats.uniformContracts++;
 for(let t=0;t<5;t++)test(moments(J,v,J.map(()=>BigInt(1+rnd(7)))));
 if(grid){let memo=new Map(),w=J.map(()=>0n);
  function rec(i,left){if(i===J.length-1){w[i]=BigInt(left);let m=moments(J,v,w),key=show(m.m1)+","+show(m.m2);
    let b=memo.get(key);if(!b){b=extrema(J,v,m.m1,m.m2);memo.set(key,b)}
    ok(cmp(b.low,m.obj)<=0&&cmp(b.high,m.obj)>=0);stats.gridMixtures++;return}
   for(let v=0;v<=left;v++){w[i]=BigInt(v);rec(i+1,left-v)}}
  rec(0,8);stats.gridDistinctMomentPairs+=memo.size;
 }
 return {J,v,den,uni,b}
}
function iv(){let l=rnd(10)-5;return [l,l+rnd(6)]}
for(let t=0;t<360;t++){let a=2+rnd(5),b=2+rnd(5),k=1+rnd(a+b);checkFamily(Array.from({length:a},iv),Array.from({length:b},iv),k,t<100)}
let ex=checkFamily(Array(4).fill([0,0]),Array(4).fill([1,1]),4,true);
ok(show(ex.b.low)==="0/1"&&show(ex.b.high)==="1/7"&&show(ex.uni.obj)==="1/35");
let low=moments(ex.J,ex.v,[0n,2n,3n,2n,0n]),high=moments(ex.J,ex.v,[1n,0n,12n,0n,1n]);
ok(cmp(low.m1,ex.uni.m1)===0&&cmp(low.m2,ex.uni.m2)===0&&cmp(high.m1,ex.uni.m1)===0&&cmp(high.m2,ex.uni.m2)===0);
let example={J:ex.J,conditionalSuccess:ex.v.map(show),mean:show(ex.uni.m1),secondMoment:show(ex.uni.m2),uniform:show(ex.uni.obj),sharp:[show(ex.b.low),show(ex.b.high)],lowWeights:[0,2,3,2,0],highWeights:[1,0,12,0,1]};
console.log(JSON.stringify({stats,example},null,2));
