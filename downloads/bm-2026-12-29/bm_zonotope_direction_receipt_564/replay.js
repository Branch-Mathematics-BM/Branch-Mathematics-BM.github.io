// Run 564 - exact integer zonotope receiver, deterministic, no external data.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=5642026,checks=0;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),zero=d=>Array(d).fill(0);
function ok(v,m){checks++;if(!v)throw Error(m)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a}
function prim(v){let g=v.reduce(gcd,0);if(!g)return null;let u=v.map(x=>x/g);if(u.find(x=>x)!==undefined&&u.find(x=>x)<0)u=mul(u,-1);return [u,g]}
function signature(c,V){let m=new Map();for(const v of V){let p=prim(v);if(!p)continue;let [u,g]=p,k=u.join(",");m.set(k,[u,(m.get(k)?.[1]??0)+g])}return {c:c.slice(),w:[...m.values()].sort((a,b)=>a[0].join(",").localeCompare(b[0].join(",")))}}
function H(S,l){return dot(S.c,l)+S.w.reduce((s,[u,k])=>s+k*Math.abs(dot(u,l)),0)}
function expand(S){return S.w.map(([u,k])=>mul(u,k))}
function verts(c,V){let a=[c];for(let v of V)a=a.flatMap(x=>[add(x,v),add(x,mul(v,-1))]);return a}
function hull(P){let a=[...new Map(P.map(x=>[x.join(","),x])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(a.length<2)return a;let cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);function half(p){let h=[];for(let x of p){while(h.length>=2&&cross(h.at(-2),h.at(-1),x)<=0)h.pop();h.push(x)}return h}return half(a).slice(0,-1).concat(half(a.slice().reverse()).slice(0,-1))}
function cusp(S,u,others){let d=u.length,j=u.findIndex(x=>x),v=zero(d);
if(d>1){let B=[];for(let i=0;i<d;i++)if(i!==j){let b=zero(d);b[i]=u[j];b[j]=-u[i];B.push(b)}
let t=1;for(;t<=others.length*(d-2)+1;t++){v=B.reduce((sum,b,i)=>add(sum,mul(b,t**i)),zero(d));if(others.every(w=>dot(w,v)!==0))break}
ok(others.every(w=>dot(w,v)!==0),"isolating normal")}
ok(dot(v,u)===0,"orthogonal");let D=1+Math.max(0,...others.map(w=>Math.abs(dot(w,u))));let l=mul(v,D),a=add(l,u),b=add(l,mul(u,-1));let J=H(S,a)+H(S,b)-2*H(S,l);return {l,u,J,expected:2*dot(u,u)*(S.w.find(([w])=>eq(w,u))?.[1]??0)}}
let cases=[],tot={replays:0,vertices:0,supports:0,cusps:0,hulls:0,merges:0,images:0,counterSets:0};
for(let d=1;d<=4;d++)for(let j=0;j<100;j++){
  const c=Array.from({length:d},()=>rnd(13)-6);
  const V=Array.from({length:j%7},()=>Array.from({length:d},()=>rnd(7)-3));
  const S=signature(c,V),V2=V.flatMap(v=>{let p=prim(v);if(!p)return [v];let [u,k]=p;return Array.from({length:k},(_,i)=>mul(u,i%2?1:-1))}).reverse();
  const T=signature(c,V2);ok(eq(S,T),"split reverse");ok(eq(S,signature(c,expand(S))),"canonical");
  const P=verts(c,V);tot.vertices+=P.length;if(d===2){ok(eq(hull(P),hull(verts(c,expand(S)))),"hull");tot.hulls++}
  let support=[];for(let i=0;i<12;i++){let l=Array.from({length:d},()=>rnd(11)-5),a=H(S,l),b=Math.max(...P.map(x=>dot(x,l)));ok(a===b,"vertices support");ok(H(S,l)-H(S,mul(l,-1))===2*dot(c,l),"center");support.push([l,a,b]);tot.supports++}
  let witnesses=[];for(let [u] of S.w){let other=S.w.map(x=>x[0]).filter(w=>!eq(w,u));let r=cusp(S,u,other);ok(r.J===r.expected,"cusp");
  let altered=signature(c,expand(S).filter(v=>!eq(prim(v)[0],u)));let z=cusp(altered,u,other);ok(z.J===0&&r.J>0,"delete distinction");witnesses.push([r,z]);tot.cusps++;}
  let k=Math.floor(V.length/2),A=signature(zero(d),V.slice(0,k)),B=signature(c,V.slice(k)),M=signature(add(A.c,B.c),expand(A).concat(expand(B)));ok(eq(S,M),"independent graft");tot.merges++;
  let R=Array.from({length:2},()=>Array.from({length:d},()=>rnd(5)-2)),image=x=>R.map(r=>dot(r,x)),I=signature(image(c),V.map(image)),I2=signature(image(S.c),expand(S).map(image));ok(eq(I,I2),"linear image");ok(eq(hull(P.map(image)),hull(verts(I.c,expand(I)))),"image hull");tot.images++;
  cases.push({d,j,c,V,signature:S,split:V2,support,witnesses,image:R,imageSignature:I});tot.replays++;
}
let counter=[];
for(let b1=0;b1<=4;b1++)for(let b2=0;b2<=4;b2++)for(let b3=0;b3<=4;b3++){
let keys=new Set(),codes=new Set(),bounds=[b1,b2,b3],N=(b1+1)*(b2+1)*(b3+1);
for(let i=0;i<=b1;i++)for(let j=0;j<=b2;j++)for(let k=0;k<=b3;k++){
let w=[i,j,k],S=signature([0,0],[[i,0],[0,j],[k,k]]),code=i+(b1+1)*(j+(b2+1)*k);let r=code,dec=bounds.map(b=>{let v=r%(b+1);r=Math.floor(r/(b+1));return v});ok(eq(w,dec),"mixed radix");keys.add(JSON.stringify(S));codes.add(code)}
ok(keys.size===N&&codes.size===N,"count");counter.push({bounds,N,bits:Math.ceil(Math.log2(N))});tot.counterSets++}
let controls={sameMarginalsDifferentJoint:{independent:signature([0,0],[[1,0],[0,1]]),matched:signature([0,0],[[1,1]]),probe:[1,-1]},sameAxisWidths:{square:signature([0,0],[[1,0],[0,1]]),diagonal:signature([0,0],[[1,1]]),axis:[[1,0],[0,1]]},shift:{a:signature([0,0],[[1,0]]),b:signature([2,0],[[1,0]])},integerOriginParity:[]};
ok(H(controls.sameMarginalsDifferentJoint.independent,[1,-1])===2&&H(controls.sameMarginalsDifferentJoint.matched,[1,-1])===0,"correlation");
for(let l of controls.sameAxisWidths.axis)ok(H(controls.sameAxisWidths.square,l)===H(controls.sameAxisWidths.diagonal,l),"axis alias");
ok(H(controls.shift.a,[1,0])!==H(controls.shift.b,[1,0]),"shift");
for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)for(let k=0;k<=3;k++){let w=[i,j,k],sum=[i+k,j+k],allowed=sum.every(x=>x%2===0);controls.integerOriginParity.push({w,sum,allowed});ok(allowed===((i%2===k%2)&&(j%2===k%2)),"parity")}
let result={run:564,scope:"integer doubled-coordinate zonotope support, continuous independent interval controls; not discrete histories",checks,...tot,counterExamples:controls,caseCount:cases.length,rawRows:cases.length+counter.length+(controls.integerOriginParity.length)+3};
console.log(JSON.stringify(full?{...result,cases,counter}:result));
