// Run 453: conditional compact flux calibration as exact typed append/graft receipt.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=453202612;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function parse(a){if(typeof a!=="string"||!/^[-]?\d+(\/[-]?\d+)?$/.test(a))throw Error("rational");return Q(...a.split("/"))}
const st=q=>q[1]===1n?q[0].toString():q.join("/");
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const base=[[-1n,0n,-1n],[1n,0n,5n],[0n,-1n,0n],[-3n,1n,0n]];
const tag="BTFR003|synthetic-shared-beta|A[1,5]|beta[0,3]|normalized-acceleration-v1";
const zero=Q(0),eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+" "+JSON.stringify([a,b]))};
const key=p=>p.map(st).join(",");
function normalize(row){
 if(row.tag!==tag||row.source!=="independent-proxy-declared"||!["u","milli-u","kilo-u"].includes(row.unit))return null;
 let x,l,u;try{x=parse(row.x);const scale={u:Q(1),"milli-u":Q(1,1000),"kilo-u":Q(1000)}[row.unit];l=mul(parse(row.l),scale);u=mul(parse(row.u),scale)}catch(e){return null}
 if(cmp(x,zero)<0||cmp(l,zero)<0||cmp(l,u)>0)return null;
 // x = p/q; z = r/s; integer row for A + x B <= z.
 let hi=[x[1]*u[1],x[0]*u[1],u[0]*x[1]],lo=[-x[1]*l[1],-x[0]*l[1],-l[0]*x[1]];
 return {norm:[st(x),st(l),st(u)],c:[lo,hi]};
}
function value([a,b,r],p){return sub(add(mul(Q(a),p[0]),mul(Q(b),p[1])),Q(r))}
function vertices(C){
 let M=new Map;
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){let [a,b,e]=C[i],[f,g,h]=C[j],d=a*g-b*f;if(!d)continue;let p=[Q(e*g-b*h,d),Q(a*h-e*f,d)];
 if(C.every(c=>cmp(value(c,p),zero)<=0))M.set(key(p),p)}
 return [...M.values()].sort((p,q)=>cmp(p[0],q[0])||cmp(p[1],q[1]))
}
const vv=v=>v.map(p=>p.map(st));
function all(rows){return [...base,...rows.flatMap(r=>r.c)]}
function result(V,x){if(!V.length)return null;let y=V.map(p=>add(p[0],mul(x,p[1]))).sort(cmp);return [st(y[0]),st(y.at(-1))]}
function reduce(rows){
 let V=vertices(all(rows));if(!V.length)return {tag,empty:true,rows:[],V:[]};
 // Retain rows with either boundary tight anywhere on the polygon.
 let keep=rows.filter(r=>r.c.some(c=>V.some(p=>cmp(value(c,p),zero)===0)));
 return {tag,empty:false,rows:keep,V};
}
function append(S,row){let r=normalize(row);if(!r)return {status:"outside",S};if(S.empty)return {status:"inconsistent",S};let T=reduce([...S.rows,r]);return {status:T.empty?"inconsistent":"accepted",S:T}}
function graft(S,T){if(S.tag!==tag||T.tag!==tag)return {status:"outside",S};if(S.empty||T.empty)return {status:"inconsistent",S:{tag,empty:true,rows:[],V:[]}};let U=reduce([...S.rows,...T.rows]);return {status:U.empty?"inconsistent":"accepted",S:U}}
function raw(x,l,u,unit="u"){let fac={u:Q(1),"milli-u":Q(1000),"kilo-u":Q(1,1000)}[unit];return {tag,source:"independent-proxy-declared",unit,x:st(x),l:st(mul(l,fac)),u:st(mul(u,fac))}}
function fm(C,x){ // Change coordinate Z=A+xB, eliminate B exactly via pair combination.
 let D=C.map(([a,b,r])=>[a*x[1],b*x[1]-a*x[0],r*x[1]]),out=D.filter(k=>!k[1]).map(([a,b,r])=>[a,r]);
 for(let [a,b,r] of D.filter(k=>k[1]>0n))for(let [p,q,s] of D.filter(k=>k[1]<0n))out.push([b*p-q*a,b*s-q*r]);
 let l=null,u=null;for(let [a,r] of out){if(a===0n){if(r<0n)return null;continue}let v=Q(r,a);if(a<0n){if(l===null||cmp(v,l)>0)l=v}else{if(u===null||cmp(v,u)<0)u=v}}
 if(l===null||u===null)throw Error("bounded prior");return cmp(l,u)>0?null:[st(l),st(u)]
}
const stat={systems:0,prefixChecks:0,reducedRows:0,totalRows:0,projectionChecks:0,graftChecks:0,unitChecks:0,invalidChecks:0,inconsistent:0,nonempty:0};
const ledger=[];
for(let t=0;t<700;t++){
 let rows=[],history=[],S=reduce([]),snap=[],n=1+rnd(13);
 for(let i=0;i<n;i++){let x=Q(rnd(13),1+rnd(5)),l=Q(rnd(40),1+rnd(4)),u=add(l,Q(rnd(24),1+rnd(4)));if(rnd(4)===0){let a=Q(2),b=Q(3);let z=add(a,mul(x,b));l=cmp(sub(z,Q(1)),zero)<0?zero:sub(z,Q(1));u=add(z,Q(1))}
 let r=raw(x,l,u,["u","milli-u","kilo-u"][rnd(3)]);let norm=normalize(r);eq(norm.norm,normalize(raw(x,l,u)).norm,"unit normalization");stat.unitChecks++;
 rows.push(r);history.push(norm);S=append(S,r).S;let V=vertices(all(history));eq(vv(S.V),vv(V),"prefix polygon");stat.prefixChecks++;if(S.empty)stat.inconsistent++;else stat.nonempty++;
 stat.reducedRows+=S.rows.length;stat.totalRows+=history.length;
 let forecasts=[];for(let j=0;j<4;j++){let x=Q(rnd(17),1+rnd(5)),v=result(S.V,x);eq(v,fm(all(history),x),"FM projection");stat.projectionChecks++;forecasts.push([st(x),v])}
 snap.push({V:vv(S.V),retained:S.rows.map(r=>r.norm),forecasts});
 }
 let B=reduce([]),C=reduce([]);rows.forEach((r,i)=>{if(i%2)B=append(B,r).S;else C=append(C,r).S});
 let both=graft(B,C).S,rev=graft(C,B).S;eq(vv(both.V),vv(S.V),"graft");eq(vv(rev.V),vv(S.V),"reverse graft");stat.graftChecks+=2;
 for(let patch of [{tag:"other"},{source:"derived-from-target"},{unit:"mass"},{x:"-1"},{l:"99",u:"1"},{x:"1/0"}]){let r=append(S,{...rows[0],...patch});eq(r.status,"outside","typed guard");if(r.S!==S)throw Error("changed state");stat.invalidChecks++}
 let wrong=graft(S,{...B,tag:"different-prior"});eq(wrong.status,"outside","graft tag");if(wrong.S!==S)throw Error("changed state");stat.invalidChecks++;
 stat.systems++;ledger.push({rows,snap,graft:vv(both.V)});
}
// Arbitrarily many original observations essential for future forecast family.
// Tangents to f(B)=4-B^2/8 on 0<B<2.
const sharp=[];
for(let n of [1,2,3,4,6,8,12,16,24,32]){
 let rows=[];for(let i=1;i<=n;i++){let b=Q(2*i,n+1),x=mul(b,Q(1,4)),u=add(Q(4),mul(mul(b,b),Q(1,8)));rows.push(normalize(raw(x,zero,u)))}
 let S=reduce(rows);eq(S.rows.length,n,"all essential");
 let deletions=[];for(let i=0;i<n;i++){let x=parse(rows[i].norm[0]),normal=result(S.V,x),cut=fm(all(rows.filter((_,j)=>i!==j)),x);if(cmp(parse(cut[1]),parse(normal[1]))<=0)throw Error("nonessential tangent");deletions.push([i,normal[1],cut[1]])}
 sharp.push({n,retained:S.rows.length,vertices:S.V.length,deletions})
}
// One current scalar interval cannot replace parameter correlation.
const a=reduce([normalize(raw(Q(0),Q(2),Q(2)))]),b=reduce([normalize(raw(Q(0),Q(3),Q(3)))]);
 // Use two exact sloped observations to exhibit same current prediction but differing parameters.
const P=reduce([normalize(raw(Q(0),Q(2),Q(2))),normalize(raw(Q(1),Q(4),Q(4)))]),T=reduce([normalize(raw(Q(0),Q(3),Q(3))),normalize(raw(Q(1),Q(4),Q(4)))]);
eq(result(P.V,Q(1)),result(T.V,Q(1)),"current same");let next=raw(Q(0),Q(2),Q(2));eq([append(P,next).status,append(T,next).status],["accepted","inconsistent"],"later distinguish");
let out={scope:"synthetic conditional BTFR normalized affine calibration",stat,sharp:sharp.map(z=>({n:z.n,retained:z.retained,vertices:z.vertices,firstDeletion:z.deletions[0]})),sameCurrent:{x1:result(P.V,Q(1)),P:vv(P.V),T:vv(T.V),later:[append(P,next).status,append(T,next).status]}};if(full)out.ledger={fixtures:ledger,sharp};console.log(JSON.stringify(out,null,2));
