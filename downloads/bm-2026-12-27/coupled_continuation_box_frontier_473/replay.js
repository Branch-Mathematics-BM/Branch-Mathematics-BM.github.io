const full=process.argv.includes("--full");
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b]}return a}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("div0");if(d<0n){n=-n;d=-d}const h=gcd(n,d);this.n=n/h;this.d=d/h}
 add(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 sub(b){return new Q(this.n*b.d-b.n*this.d,this.d*b.d)}
 mul(b){return new Q(this.n*b.n,this.d*b.d)}
 div(b){return new Q(this.n*b.d,this.d*b.n)}
 cmp(b){const a=this.n*b.d-b.n*this.d;return a<0n?-1:a>0n?1:0}
 toJSON(){return this.d===1n?String(this.n):this.n+"/"+this.d}}
const q=(n,d=1)=>new Q(n,d),Z=q(0),O=q(1),H=q(1,2),T=q(2),eq=(a,b)=>a.cmp(b)===0,lt=(a,b)=>a.cmp(b)<0,le=(a,b)=>a.cmp(b)<=0,sq=x=>x.mul(x),cube=x=>sq(x).mul(x);
function ok(x){if(!x)throw Error("assert")}
function F(a,b,x){return [a.add(H.mul(x[1]).mul(x[2])),b.add(H.mul(x[0]).mul(x[2])),b.add(H.mul(x[0]).mul(x[1]))]}
const veq=(x,y)=>x.every((v,i)=>eq(v,y[i])),vle=(x,y)=>x.every((v,i)=>le(v,y[i])),vlt=(x,y)=>x.every((v,i)=>lt(v,y[i]));
const num=v=>Number(v.n)/Number(v.d);
function h(a,b,u){return u.sub(a).mul(sq(O.sub(H.mul(u)))).sub(H.mul(sq(b)))}
function strict(a,b){return lt(a,T)&&lt(q(27).mul(sq(b)),q(16).mul(cube(O.sub(H.mul(a)))))}
function gap(a,b){return lt(a,O)&&lt(q(250).mul(sq(b)),O.sub(a).mul(sq(q(9).sub(q(4).mul(a)))))}
function scalar(a,b){return lt(a,H)&&lt(T.mul(sq(b)),H.mul(H.sub(a)))} // optimally weighted symmetric source spectral radius <1/2
function crit(a){return q(2).add(T.mul(a)).div(q(3))}
function box(a,b,u,requireGap){
 const base=b.div(O.sub(H.mul(u)));let d=O;
 for(let k=0;k<100;k++){let v=base.add(d),w=[u,v,v];if(vlt(F(a,b,w),w)&&(!requireGap||lt(u.add(T.mul(sq(v))),O)))return w;d=d.div(T)}
 throw Error("box construction")
}
function interval(a,b){if(eq(b,Z))return [a,a];let l=a,r=crit(a);for(let j=0;j<44;j++){const m=l.add(r).div(T);if(lt(h(a,b,m),Z))l=m;else r=m}return [l,r]}
const C={contracts:0,strictBoxes:0,unbounded:0,exactCritical:0,gapBoxes:0,gapCritical:0,scalarPass:0,extraGap:0,rootChecks:0,independentIteration:0,unboundedPath:0,gridFaces:0,gridSubsolutions:0,asymmetricModels:0,asymmetricGrid:0,asymmetricSubsolutions:0,polylineChecks:0};
const records=full?[]:null;
for(let i=0;i<=90;i++)for(let j=0;j<=40;j++){
 const a=q(i,40),b=q(j,40),s=strict(a,b),g=gap(a,b),c=scalar(a,b);C.contracts++;
 // Independent cubic derivative maximum using h evaluated at the stationary point.
 ok(s===(lt(a,T)&&lt(Z,h(a,b,crit(a)))));
 if(lt(a,T)&&eq(h(a,b,crit(a)),Z))C.exactCritical++;
 if(c)C.scalarPass++;if(g&&!c)C.extraGap++;if(c)ok(g);if(g)ok(s);
 let result={a,b,s,g,c};
 if(s){
  C.strictBoxes++;let w=box(a,b,crit(a),false);ok(vlt(F(a,b,w),w));result.box=w;
  const [l,r]=interval(a,b);ok(le(h(a,b,l),Z)&&le(Z,h(a,b,r)));C.rootChecks++;
  const yl=b.div(O.sub(H.mul(l))),yr=b.div(O.sub(H.mul(r)));result.root=[l,r,yl,yr];
  const bound=q(1).add(q(4).mul(a)).div(q(5));
  ok(g===(lt(a,O)&&lt(Z,h(a,b,bound))));
  if(g){let w=box(a,b,bound,true);ok(vlt(F(a,b,w),w)&&lt(w[0].add(T.mul(sq(w[1]))),O));C.gapBoxes++;result.gapBox=w}
  else if(lt(a,O)&&eq(h(a,b,bound),Z))C.gapCritical++;
  // Independent monotone fixed point iteration in floating point, not used as certificate.
  let x=0,y=0;for(let k=0;k<5000;k++){const X=num(a)+.5*y*y,Y=num(b)+.5*x*y;if(Math.max(Math.abs(X-x),Math.abs(Y-y))<1e-13){x=X;y=Y;break}x=X;y=Y}
  ok(x>=num(l)-1e-7&&x<=num(r)+1e-7&&y>=num(yl)-1e-7&&y<=num(yr)+1e-7);C.independentIteration++;result.iteration=[x,y];
  // Exhaust one set of face/grid subsolutions in a small down-box.
  if(i%5===0&&j%5===0){const N=8;for(let I=0;I<=N;I++)for(let J=0;J<=N;J++)for(let K=0;K<=N;K++){const v=w.map((u,k)=>u.mul(q([I,J,K][k],N))),fv=F(a,b,v);C.gridFaces++;if(vle(v,fv)){C.gridSubsolutions++;ok(le(v[0],r)&&le(v[1],yr)&&le(v[2],yr))}}}
 }else{
  C.unbounded++;const path=[]; // first (t*a,0,0), then (a+v²/2,v,v)
  for(let k=0;k<=80;k++){const v=q(k,8),w=[a.add(H.mul(sq(v))),v,v];ok(vle(w,F(a,b,w)));C.unboundedPath++;if(full)path.push(w)}
  if(full)result.path=path
 }
 if(full)records.push(result)
}
// Generic positive quadratic maps with arbitrary asymmetric coefficients and a constructed strict box.
let state=710473;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
for(let m=0;m<60;m++){
 const d=m%2?3:4,U=Array.from({length:d},()=>q(2+rand(6),2));
 const weights=Array.from({length:d},(_,i)=>[q(1+rand(6),20),q(rand(6),20),q(rand(6),20),q(rand(6),20)]);
 const indices=Array.from({length:d},()=>[rand(d),rand(d),rand(d),rand(d)]);
 function G(x){return weights.map((w,i)=>{let [j,k,l,r]=indices[i];return U[i].mul(w[0].add(w[1].mul(x[j].div(U[j]))).add(w[2].mul(x[k].div(U[k])).mul(x[l].div(U[l]))).add(w[3].mul(sq(x[r].div(U[r])))))})}
 ok(vlt(G(U),U));let lower=U.map(()=>Z),upper=U;const rounds=[];
 for(let k=0;k<5;k++){let next=G(lower),up=G(upper);ok(vle(lower,next)&&vle(up,upper)&&vle(next,up));
  for(let z=0;z<=7;z++){const x=lower.map((v,i)=>v.add(q(z,7).mul(next[i].sub(v))));ok(vle(x,G(x)));C.polylineChecks++}
  lower=next;upper=up;rounds.push({lower,upper})
 }
 const N=5;let accepted=0;
 function scan(a=[]){if(a.length<d){for(let k=0;k<=N;k++)scan([...a,k]);return}let x=a.map((v,i)=>U[i].mul(q(v,N)));C.asymmetricGrid++;if(vle(x,G(x))){ok(vle(x,upper));C.asymmetricSubsolutions++;accepted++}}
 scan();C.asymmetricModels++;if(full)records.push({generic:true,U,weights,indices,rounds,accepted})
}
const examples=[{a:q(7,10),b:q(1,20)},{a:q(1,2),b:q(1,2)},{a:q(3,8),b:q(3,8)},{a:q(0),b:q(0)}].map(({a,b})=>({a,b,strict:strict(a,b),gap:gap(a,b),scalar:scalar(a,b),root:strict(a,b)?interval(a,b):null}));
const result={counts:C,examples};if(full)result.records=records;console.log(JSON.stringify(result));
