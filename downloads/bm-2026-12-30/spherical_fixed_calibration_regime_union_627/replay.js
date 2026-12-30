// Run 627: exact rational line-segment shared-law and finite rectangular regime tests.
const full=process.argv.includes("--full"),records=[],counts={assertions:0,fixtures:0,modes:0,thresholdTrials:0,modePolygonChecks:0,convexFalseAccepts:0,convexGapTrials:0,targetGapTrials:0,robustCommonRejects:0,unionIntervals:0,intersectionChecks:0,analytic:0};
function ok(t,m){counts.assertions++;if(!t)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("division by zero");if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g}add(o){o=q(o);return new Q(this.a*o.b+o.a*this.b,this.b*o.b)}neg(){return new Q(-this.a,this.b)}sub(o){return this.add(q(o).neg())}mul(o){o=q(o);return new Q(this.a*o.a,this.b*o.b)}div(o){o=q(o);return new Q(this.a*o.b,this.b*o.a)}cmp(o){o=q(o);let z=this.a*o.b-o.a*this.b;return z<0n?-1:z>0n?1:0}abs(){return this.cmp(0)<0?this.neg():this}toJSON(){return this.b===1n?String(this.a):this.a+"/"+this.b}}
function q(x){return x instanceof Q?x:new Q(x)}
const min=v=>v.reduce((a,b)=>a.cmp(b)<=0?a:b),max=v=>v.reduce((a,b)=>a.cmp(b)>=0?a:b);
const plus=(a,b)=>a.map((x,i)=>x.add(b[i])),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),cross=(a,b)=>a[0].mul(b[1]).sub(a[1].mul(b[0]));
function bound(I,a,b){if(!I)return null;a=q(a);b=q(b);if(!b.cmp(0))return a.cmp(0)<=0?I:null;let s=a.neg().div(b),l=I[0],u=I[1];if(b.cmp(0)>0)u=min([u,s]);else l=max([l,s]);return l.cmp(u)<=0?[l,u]:null}
function eqBound(I,a,b){return bound(bound(I,a,b),q(a).neg(),q(b).neg())}
function boxInterval(v,d,w,L){let I=[q(0),q(1)];for(let i=0;i<2;i++){let e=w[i].mul(L);I=bound(I,v[i].sub(e),d[i]);I=bound(I,v[i].neg().sub(e),d[i].neg())}return I}
function minLambda(v,d,w){let I=[q(0),q(1)],lines=[[q(0),q(0)]];for(let i=0;i<2;i++){if(w[i].cmp(0)===0){I=eqBound(I,v[i],d[i]);if(!I)return null}else{let a=v[i].div(w[i]),b=d[i].div(w[i]);lines.push([a,b],[a.neg(),b.neg()])}}
 let S=I.slice();for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [a,b]=lines[i],[c,e]=lines[j];if(b.cmp(e)!==0){let s=c.sub(a).div(b.sub(e));if(s.cmp(I[0])>=0&&s.cmp(I[1])<=0)S.push(s)}}return min(S.map(s=>max(lines.map(([a,b])=>a.add(b.mul(s))))))}
function hull(points){let p=points.slice().sort((a,b)=>a[0].cmp(b[0])||a[1].cmp(b[1])).filter((a,i,ar)=>!i||a[0].cmp(ar[i-1][0])!==0||a[1].cmp(ar[i-1][1])!==0);if(p.length<=1)return p;function half(P){let h=[];for(let x of P){while(h.length>=2&&cross(sub(h[h.length-1],h[h.length-2]),sub(x,h[h.length-2])).cmp(0)<=0)h.pop();h.push(x)}return h}return [...half(p).slice(0,-1),...half(p.slice().reverse()).slice(0,-1)]}
function corners(w,L){let e=w.map(x=>x.mul(L));return [[e[0],e[1]],[e[0],e[1].neg()],[e[0].neg(),e[1]],[e[0].neg(),e[1].neg()]]}
function polyInterval(v,d,P){let I=[q(0),q(1)];if(P.length===1){for(let i=0;i<2;i++)I=eqBound(I,v[i].sub(P[0][i]),d[i]);return I}
 if(P.length===2){let e=sub(P[1],P[0]);I=eqBound(I,cross(e,sub(v,P[0])),cross(e,d));let j=e[0].cmp(0)!==0?0:1,l=min(P.map(p=>p[j])),u=max(P.map(p=>p[j]));return bound(bound(I,v[j].sub(u),d[j]),l.sub(v[j]),d[j].neg())}
 for(let j=0;j<P.length;j++){let p=P[j],e=sub(P[(j+1)%P.length],p);I=bound(I,cross(e,sub(v,p)).neg(),cross(e,d).neg())}return I}
function eqI(a,b){return (!a&&!b)||(a&&b&&a[0].cmp(b[0])===0&&a[1].cmp(b[1])===0)}
function merge(I){let m=I.filter(Boolean).sort((a,b)=>a[0].cmp(b[0])||a[1].cmp(b[1])),out=[];for(let v of m){if(out.length&&v[0].cmp(out[out.length-1][1])<=0)out[out.length-1]=[out[out.length-1][0],max([out[out.length-1][1],v[1]])];else out.push(v)}return out}
function minConv(v,d,P){if(P.length<=2){ // degenerate centered segment or point: exact normal, gauge along nonzero coordinate
 if(P.length===1)return minLambda(v,d,[q(0),q(0)]);let e=sub(P[1],P[0]),I=eqBound([q(0),q(1)],cross(e,v),cross(e,d));if(!I)return null;let j=e[0].cmp(0)!==0?0:1,w=max(P.map(p=>p[j].abs())),a=v[j].div(w),b=d[j].div(w),S=I.slice();if(b.cmp(0)!==0){let z=a.neg().div(b);if(z.cmp(I[0])>=0&&z.cmp(I[1])<=0)S.push(z)}return min(S.map(s=>a.add(b.mul(s)).abs()))}
 let lines=[[q(0),q(0)]];for(let j=0;j<P.length;j++){let p=P[j],e=sub(P[(j+1)%P.length],p),h=cross(e,p).neg();ok(h.cmp(0)>0,"origin interior");lines.push([cross(e,v).neg().div(h),cross(e,d).neg().div(h)])}
 let S=[q(0),q(1)];for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let [a,b]=lines[i],[c,e]=lines[j];if(b.cmp(e)!==0){let s=c.sub(a).div(b.sub(e));if(s.cmp(0)>=0&&s.cmp(1)<=0)S.push(s)}}return min(S.map(s=>max(lines.map(([a,b])=>a.add(b.mul(s))))))}
let seed=627;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let fixtures=[];
for(let t=0;t<240;t++){let f0=[q(rnd(9)-4),q(rnd(9)-4)],f1=[q(rnd(9)-4),q(rnd(9)-4)],y=[new Q(rnd(15)-7,2),new Q(rnd(15)-7,2)],W=Array.from({length:2+rnd(4)},()=>[new Q(rnd(7),2),new Q(rnd(7),2)]);fixtures.push({f0,f1,y,W})}
// analytic false acceptance and target-gap controls
fixtures.push({f0:[q(0),q(0)],f1:[q(0),q(0)],y:[q(1),q(1)],W:[[q(1),q(0)],[q(0),q(1)]]});
for(let i=2;i<=12;i++)fixtures.push({f0:[q(0),q(0)],f1:[q(0),q(0)],y:[q(1),q(1)],W:[[q(1),new Q(1,i)],[new Q(1,i),q(1)]]});
fixtures.push({f0:[q(0),q(2)],f1:[q(2),q(0)],y:[q(0),q(0)],W:[[q(2),new Q(1,4)],[new Q(1,4),q(2)]]});
for(let t=0;t<fixtures.length;t++){
 let {f0,f1,y,W}=fixtures[t],v=sub(y,f0),d=sub(f0,f1),lam=W.map(w=>minLambda(v,d,w)),finite=lam.filter(x=>x!==null),trueMin=finite.length?min(finite):null,allMin=finite.length===W.length?max(finite):null,commonW=[0,1].map(i=>min(W.map(w=>w[i]))),commonMin=minLambda(v,d,commonW),C=hull(W.flatMap(w=>corners(w,q(1)))),convMin=minConv(v,d,C);
 counts.fixtures++;counts.modes+=W.length;ok(trueMin===null||convMin!==null&&convMin.cmp(trueMin)<=0,"convex threshold lower");ok(commonMin===null||allMin!==null&&commonMin.cmp(allMin)>=0,"common threshold upper");
 let tests=[q(0),q(1),q(2),...finite,...[convMin,commonMin,allMin].filter(z=>z!==null)];if(trueMin!==null&&trueMin.cmp(0)>0)tests.push(trueMin.div(2));if(trueMin!==null)tests.push(trueMin.add(new Q(1,3)));
 for(let L of tests){let I=W.map(w=>boxInterval(v,d,w,L)),J=W.map(w=>polyInterval(v,d,hull(corners(w,L))));
 // Independent reading membership from Minkowski polygon K + λU, not residual interval logic.
 let kp=W.map(w=>hull(corners(w,L).flatMap(c=>[plus(f0,c),plus(f1,c)]))),members=kp.map(P=>polyInterval(y,[q(0),q(0)],P)!==null);
 for(let j=0;j<W.length;j++){ok(eqI(I[j],J[j]),"mode interval via edge polygon");ok((I[j]!==null)===members[j],"Minkowski membership");ok((I[j]!==null)===(lam[j]!==null&&L.cmp(lam[j])>=0),"threshold equivalence");counts.modePolygonChecks++}
 let union=merge(I),conv=polyInterval(v,d,hull(W.flatMap(w=>corners(w,L)))),common=boxInterval(v,d,commonW,L),inter=[q(0),q(1)];for(let i of I){if(!i){inter=null;break}if(inter){let l=max([inter[0],i[0]]),u=min([inter[1],i[1]]);inter=l.cmp(u)<=0?[l,u]:null}}
 ok(eqI(common,inter),"common law intersection");counts.intersectionChecks++;
 ok((conv!==null)===(convMin!==null&&L.cmp(convMin)>=0),"convex threshold consistency");ok((common!==null)===(commonMin!==null&&L.cmp(commonMin)>=0),"common threshold consistency");ok(I.every(i=>!i||conv&&conv[0].cmp(i[0])<=0&&conv[1].cmp(i[1])>=0),"convex contains union");
 ok(union.length<=W.length,"component count");for(let j=1;j<union.length;j++)ok(union[j-1][1].cmp(union[j][0])<0,"merged strict gaps");counts.unionIntervals+=union.length;
 if(conv&&!union.length)counts.convexFalseAccepts++;if(union.length>1)counts.targetGapTrials++;if(conv&&union.length&&(!eqI(conv,[union[0][0],union[union.length-1][1]])||union.length>1))counts.convexGapTrials++;if(I.every(Boolean)&&!common)counts.robustCommonRejects++;counts.thresholdTrials++;
 if(full)records.push({kind:"fixture",t,f0,f1,y,W,L,lam,trueMin,allMin,commonMin,convMin,I,J,kp,members,union,conv,common});
 }
 if(t===240){ok(trueMin===null&&convMin.cmp(2)===0,"degenerate infinite gap");counts.analytic++}
 if(t>=241&&t<=251){let n=t-239;ok(trueMin.cmp(n)===0&&convMin.cmp(new Q(2*n,n+1))===0,"unbounded ratio example");counts.analytic++}
 if(t===252){let I=W.map(w=>boxInterval(v,d,w,q(1))),U=merge(I);ok(eqI(U[0],[q(0),new Q(1,8)])&&eqI(U[1],[new Q(7,8),q(1)]),"target gap");ok(eqI(polyInterval(v,d,hull(W.flatMap(w=>corners(w,q(1))))),[q(0),q(1)]),"convex fills gap");ok(allMin.cmp(new Q(8,9))===0&&commonMin.cmp(4)===0,"all-mode versus common-law thresholds");counts.analytic++}
}
console.log(JSON.stringify(full?{run:627,counts,records}:{run:627,counts}));
