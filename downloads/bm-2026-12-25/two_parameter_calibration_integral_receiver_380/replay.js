// Run 380. Exact rational two-parameter calibration.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const Q=(n,d=1)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
const A=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),D=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),C=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0},F=a=>a[1]===1n?String(a[0]):a.join("/"),Z=Q(0),one=Q(1),two=Q(2),mid=(a,b)=>D(A(a,b),two),mx=(a,b)=>C(a,b)>=0?a:b,mn=(a,b)=>C(a,b)<=0?a:b;
const add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),scale=(a,t)=>a.map(x=>M(x,t)),lerp=(a,b,t)=>add(a,scale(sub(b,a),t)),dot=(a,b)=>A(M(a[0],b[0]),M(a[1],b[1])),cross=(a,b)=>S(M(a[0],b[1]),M(a[1],b[0])),qpt=(x,y)=>[Q(x),Q(y)],key=p=>p.map(F).join(","),same=(a,b)=>key(a)===key(b);
const ev=(l,p)=>A(Q(l[0]),dot(l.slice(1).map(x=>Q(x)),p));
function clean(ps){let a=[];for(let p of ps)if(!a.length||!same(a.at(-1),p))a.push(p);if(a.length>1&&same(a[0],a.at(-1)))a.pop();return [...new Map(a.map(p=>[key(p),p])).values()]}
function clip(ps,l){let out=[];for(let i=0;i<ps.length;i++){let p=ps[i],q=ps[(i+1)%ps.length],a=ev(l,p),b=ev(l,q),s=C(a,Z),t=C(b,Z);if(s<=0)out.push(p);if(s*t<0)out.push(lerp(p,q,D(a,S(a,b))))}return clean(out)}
function area(ps){let a=Z;for(let i=0;i<ps.length;i++)a=A(a,cross(ps[i],ps[(i+1)%ps.length]));return a}
function feasible(chs,box){let [x,X,y,Y]=box,ps=clean([qpt(x,y),qpt(X,y),qpt(X,Y),qpt(x,Y)]);for(let ch of chs)for(let i of ch.rows)for(let j of ch.rows){let l=[i.l-j.h-ch.L*Math.abs(j.x-i.x),j.c[0]-i.c[0],j.c[1]-i.c[1]];ps=clip(ps,l);if(!ps.length)return []}return ps}
function norm(chs,s){return chs.map(ch=>{let sign=s*Math.sign(ch.w);return {L:ch.L,w:Math.abs(ch.w),rows:ch.rows.map(r=>sign===1?r:{x:r.x,c:r.c.map(v=>-v),l:-r.h,h:-r.l})}})}
function groups(ch){let out=[];for(let k=1;k<ch.rows.length;k++){let x=ch.rows[k-1].x,y=ch.rows[k].x,left=[],right=[];for(let r of ch.rows){let m=r.x<=x?-ch.L:ch.L,l={m,b:[r.l-m*r.x,...r.c.map(x=>-x)]};(m<0?left:right).push(l)}out.push({x,y,left,right,w:ch.w})}return out}
const intc=(l,p)=>ev(l.b,p),val=(l,t,p)=>A(intc(l,p),M(Q(l.m),t)),trap=(l,x,y,p)=>D(M(S(y,x),A(val(l,x,p),val(l,y,p))),two);
function choose(ls,p){return ls.reduce((a,b)=>C(intc(a,p),intc(b,p))>=0?a:b)}
function integral(gs,p){let z=Z;for(let g of gs){let x=Q(g.x),y=Q(g.y),l=choose(g.left,p),r=choose(g.right,p),t=mx(x,mn(y,D(S(intc(l,p),intc(r,p)),Q(r.m-l.m))));z=A(z,M(Q(g.w),A(trap(l,x,t,p),trap(r,t,y,p))))}return z}
function oracle(gs,p){let z=Z;for(let g of gs){let ls=[...g.left,...g.right],x=Q(g.x),y=Q(g.y),ks=[x,y];for(let i=0;i<ls.length;i++)for(let j=0;j<i;j++){let a=ls[i],b=ls[j];if(a.m===b.m)continue;let t=D(S(intc(b,p),intc(a,p)),Q(a.m-b.m));if(C(x,t)<0&&C(t,y)<0)ks.push(t)}ks=[...new Map(ks.map(x=>[F(x),x])).values()].sort(C);let vv=t=>ls.map(l=>val(l,t,p)).reduce(mx);for(let i=1;i<ks.length;i++)z=A(z,M(Q(g.w),D(M(S(ks[i],ks[i-1]),A(vv(ks[i]),vv(ks[i-1]))),two)))}return z}
function lines(gs){let out=new Map;function push(a,b,x){let q=a.b.map((v,i)=>v-b.b[i]);q[0]+=(a.m-b.m)*x;if(!q[1]&&!q[2])return;let d=Number(q.reduce((g,x)=>gcd(g,BigInt(x)),0n)),s=q.find(v=>v!==0)>0?1:-1;q=q.map(v=>v*s/d);out.set(q.join(","),q)}
for(let g of gs){for(let ls of [g.left,g.right])for(let i=0;i<ls.length;i++)for(let j=0;j<i;j++)push(ls[i],ls[j],0);for(let a of g.left)for(let b of g.right){push(a,b,g.x);push(a,b,g.y)}}return [...out.values()]}
function partition(ps,ls){let cells=[ps];for(let l of ls){let next=[];for(let p of cells){let signs=p.map(v=>C(ev(l,v),Z));if(signs.includes(-1)&&signs.includes(1))next.push(clip(p,l),clip(p,l.map(x=>-x)));else next.push(p)}cells=next}return cells}
let counts={systems:0,infeasible:0,zeroArea:0,cells:0,edges:0,stationary:0,interior:0,oracle:0,grid:0,poly:0,cornerLowerMiss:0,cornerUpperMiss:0,independentOverwidth:0,peakCells:0};
function eq(a,b){counts.oracle++;if(C(a,b))throw Error(F(a)+" != "+F(b))}
function inside(ps,p){for(let i=0;i<ps.length;i++){let a=ps[i],b=ps[(i+1)%ps.length];if(C(cross(sub(b,a),sub(p,a)),Z)<0)return false}return true}
function solve(chs,ps){
let gs=chs.flatMap(groups),cs=partition(ps,lines(gs)),best=null,at=null;counts.cells+=cs.length;counts.peakCells=Math.max(counts.peakCells,cs.length);
const calc=p=>integral(gs,p);function take(p,v){eq(v,oracle(gs,p));if(best===null||C(v,best)<0){best=v;at=p}}
for(let cell of cs){
for(let p of cell)take(p,calc(p));
for(let i=0;i<cell.length;i++){let a=cell[i],b=cell[(i+1)%cell.length];if(same(a,b))continue;counts.edges++;let u=calc(a),v=calc(lerp(a,b,Q(1,2))),w=calc(b),P=M(two,A(S(u,M(two,v)),w)),B=S(S(w,u),P);if(C(P,Z)<0)throw Error("nonconvex edge");let t=Q(1,4),p=lerp(a,b,t);eq(A(u,M(t,A(B,M(P,t)))),oracle(gs,p));counts.poly++;if(C(P,Z)>0){let t=D(N(B),M(two,P));if(C(t,Z)>0&&C(t,one)<0){counts.stationary++;take(lerp(a,b,t),A(u,M(t,A(B,M(P,t)))))}}}
if(C(area(cell),Z)<=0)continue;
let o=cell[0],a=cell[1],b=cell.slice(2).find(p=>C(cross(sub(a,o),sub(p,o)),Z)!==0);if(!b)throw Error("no triangle");let U=sub(a,o),V=sub(b,o),f=(s,t)=>calc(add(o,add(scale(U,s),scale(V,t)))),p0=calc(o),pa=calc(a),pb=calc(b),h=Q(1,2);
let aa=M(two,A(S(p0,M(two,f(h,Z))),pa)),bb=M(two,A(S(p0,M(two,f(Z,h))),pb)),d=S(S(pa,p0),aa),e=S(S(pb,p0),bb);
let ab=M(Q(4),S(S(S(S(S(f(h,h),p0),M(aa,Q(1,4))),M(bb,Q(1,4))),M(d,h)),M(e,h)));
let poly=(s,t)=>A(p0,A(A(M(aa,M(s,s)),M(bb,M(t,t))),A(M(ab,M(s,t)),A(M(d,s),M(e,t)))));
for(let [s,t] of [[Q(1,4),Q(1,4)],[Q(1,5),Q(2,5)]]){eq(poly(s,t),oracle(gs,add(o,add(scale(U,s),scale(V,t)))));counts.poly++}
let det=S(M(M(two,aa),M(two,bb)),M(ab,ab));if(C(aa,Z)<0||C(bb,Z)<0||C(det,Z)<0)throw Error("nonconvex cell");
if(C(det,Z)>0){let s=D(S(M(ab,e),M(M(two,bb),d)),det),t=D(S(M(ab,d),M(M(two,aa),e)),det),p=add(o,add(scale(U,s),scale(V,t)));if(inside(cell,p)){counts.interior++;take(p,poly(s,t))}}
}
let corner=ps.map(calc).reduce(mn);for(let a of ps)for(let b of ps)for(let k=0;k<=4;k++){let p=lerp(a,b,Q(k,4));if(C(oracle(gs,p),best)<0)throw Error("grid better");counts.grid++}
eq(best,oracle(gs,at));return {v:best,p:at,corner}
}
function compute(chs,box,checkIndependent=true){let ps=feasible(chs,box);if(!ps.length)return null;let lo=solve(norm(chs,1),ps),hi=solve(norm(chs,-1),ps);if(C(lo.v,N(hi.v))>0)throw Error("inverted");
let ind=null;if(checkIndependent){let l=Z,h=Z;for(let ch of chs){l=A(l,solve(norm([ch],1),ps).v);h=S(h,solve(norm([ch],-1),ps).v)}if(C(l,lo.v)>0||C(h,N(hi.v))<0)throw Error("independent invalid");ind=[F(l),F(h)];if(C(l,lo.v)<0||C(h,N(hi.v))>0)counts.independentOverwidth++}
if(C(lo.v,lo.corner)<0)counts.cornerLowerMiss++;if(C(hi.v,hi.corner)<0)counts.cornerUpperMiss++;return {polygon:ps.map(p=>p.map(F)),lo:F(lo.v),hi:F(N(hi.v)),loAt:lo.p.map(F),hiAt:hi.p.map(F),corner:[F(lo.corner),F(N(hi.corner))],ind}
}
function ex(c,d=0){return {L:2,w:1,rows:[{x:-1,c:c.map(x=>-x),l:-d,h:-d},{x:1,c,l:d,h:d}]}}
let example=compute([ex([1,0]),ex([0,1])],[-1,1,-1,1]);if(example.lo!=="-4"||example.hi!=="4"||example.corner.join()!=="-3,3")throw Error("example");
let over=compute([ex([1,1],-1),ex([1,1],1)],[-1,1,-1,1]);if(over.lo!=="-3"||over.hi!=="3"||over.ind.join()!=="-4,4")throw Error("overwidth");
let segment=compute([ex([1,1])],[0,0,-1,1]);if(segment.lo!=="-2"||segment.hi!=="2")throw Error("segment");
let seed=380;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let ledger=[];
for(let k=0;k<96;k++){let chs=[],nc=1+rand(2);for(let j=0;j<nc;j++){let L=1+rand(3),w=(1+rand(2))*(rand(2)?1:-1),rows=[],n=2+rand(3),x=-2,base=rand(5)-2,theta=[rand(3)-1,rand(3)-1];for(let i=0;i<n;i++){if(i){let s=1+rand(2);x+=s;base+=rand(2*L*s+1)-L*s}let c=[rand(5)-2,rand(5)-2],y=base+c[0]*theta[0]+c[1]*theta[1]+(k%3===0?rand(9)-4:0);rows.push({x,c,l:y-rand(2),h:y+rand(2)})}chs.push({L,w,rows})}
let box=k%13===0?[0,0,-2,2]:k%17===0?[0,0,0,0]:[-2,2,-2,2],ps=feasible(chs,box);counts.systems++;if(!ps.length)counts.infeasible++;else if(C(area(ps),Z)===0)counts.zeroArea++;let out=compute(chs,box);ledger.push({chs,box,out})}
console.log(JSON.stringify({example,over,segment,counts,...(typeof process!=="undefined"&&process.argv.includes("--full")?{ledger}:{})},null,2));
