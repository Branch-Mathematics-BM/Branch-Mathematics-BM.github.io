// Run 450: Passport domain-specific lawful acquisition. Node.js, no dependencies.
const full=typeof process!=="undefined"&&process.argv.includes("--full");
let seed=450202612;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
const rows=[],stats={fixtures:0,tolerances:0,states:0,budgetChecks:0,stableOrders:0,policyChecks:0,fixedSubsets:0,impossible:0,adaptiveOnly:0,strictFiniteSavings:0,forced:0};
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+": "+JSON.stringify([a,b]))};
function examine(F,eps){
 const n=F.y.length,Q=F.q,all=(1<<n)-1;
 const ids=S=>Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
 const legal=(S,q)=>(S&~q.allow)===0;
 function split(S,q){const m=new Map;for(const i of ids(S))m.set(q.val[i],(m.get(q.val[i])||0)|(1<<i));return [...m.values()]}
 function range(S){const a=ids(S).map(i=>F.y[i]);return [Math.min(...a),Math.max(...a)]}
 const accept=S=>{const [a,b]=range(S);return b-a<=2*eps};
 const memo=new Map;
 function dp(S){if(memo.has(S))return memo.get(S);stats.states++;let cost=Infinity,pick=-1;
 if(accept(S))cost=0;else for(let j=0;j<Q.length;j++){let q=Q[j];if(!legal(S,q))continue;let c=split(S,q);if(c.length<2)continue;let v=q.cost+Math.max(...c.map(dp).map(a=>a.cost));if(v<cost){cost=v;pick=j}}
 const z={cost,pick};memo.set(S,z);return z}
 const optimum=dp(all).cost;
 // Independent budget oracle: explicit remaining query indices, world arrays and exact integer budget.
 function can(W,unused,b){let v=W.map(i=>F.y[i]);if(Math.max(...v)-Math.min(...v)<=2*eps)return true;
 for(const j of unused){const q=Q[j];if(q.cost>b||W.some(i=>!(q.allow>>i&1)))continue;
 const answers=[...new Set(W.map(i=>q.val[i]))];if(answers.length<2)continue;
 let rem=unused.filter(k=>k!==j);if(answers.every(a=>can(W.filter(i=>q.val[i]===a),rem,b-q.cost)))return true}
 return false}
 const cap=Q.reduce((a,q)=>a+q.cost,0),J=Q.map((_,j)=>j);
 for(let b=0;b<=cap;b++){stats.budgetChecks++;eq(can(ids(all),J,b),optimum<=b,"adaptive cost oracle")}
 function checkPolicy(S,spent){const d=dp(S);stats.policyChecks++;if(d.cost===0){if(!accept(S))throw Error("terminal");return spent}
 const q=Q[d.pick];if(!q||!legal(S,q))throw Error("illegal policy");
 return Math.max(...split(S,q).map(T=>checkPolicy(T,spent+q.cost)))}
 if(Number.isFinite(optimum))eq(checkPolicy(all,0),optimum,"policy cost");
 // Saturate under two opposite query orders and randomized orders.
 function closure(S,order){for(let j of order){let q=Q[j];if(!legal(S,q))continue;let child=split(S,q);if(child.length>1)return child.flatMap(T=>closure(T,order))}return [S]}
 const C=closure(all,J).sort((a,b)=>a-b);
 for(let k=0;k<5;k++){let order=J.slice();if(k===0)order.reverse();else for(let j=order.length-1;j>0;j--){let v=rnd(j+1);[order[j],order[v]]=[order[v],order[j]]}
 eq(closure(all,order).sort((a,b)=>a-b),C,"stable partition");stats.stableOrders++}
 eq(C.every(accept),Number.isFinite(optimum),"saturation impossibility");
 // Independently enumerate every feasible policy partition (small state), prove none splits stable cells.
 const pmemo=new Map;
 function partitions(W,unused){let key=W.join(",")+"|"+unused.join(",");if(pmemo.has(key))return pmemo.get(key);let out=new Map;function add(P){P=P.slice().sort((a,b)=>a-b);out.set(P.join(","),P)}
 add([W.reduce((s,i)=>s|(1<<i),0)]);
 for(let j of unused){let q=Q[j];if(W.some(i=>!(q.allow>>i&1)))continue;let vals=[...new Set(W.map(i=>q.val[i]))];if(vals.length<2)continue;
 let prod=[[]];for(let v of vals){const child=partitions(W.filter(i=>q.val[i]===v),unused.filter(k=>k!==j));prod=prod.flatMap(a=>child.map(b=>a.concat(b)))}
 for(let P of prod)add(P)}
 const a=[...out.values()];pmemo.set(key,a);return a}
 const PP=partitions(ids(all),J);for(const P of PP)for(const s of C){stats.policyChecks++;if(!P.some(t=>(s&t)===s))throw Error("stable cell was split")}
 // Nonadaptive: every selected query must be authorized on the initial domain.
 let fixed=Infinity,fixedMask=0;
 for(let M=0;M<1<<Q.length;M++){stats.fixedSubsets++;let sel=J.filter(j=>M>>j&1);if(sel.some(j=>!legal(all,Q[j])))continue;
 let m=new Map;for(let i=0;i<n;i++){let key=JSON.stringify(sel.map(j=>Q[j].val[i]));m.set(key,(m.get(key)||0)|(1<<i))}
 if([...m.values()].every(accept)){let c=sel.reduce((a,j)=>a+Q[j].cost,0);if(c<fixed){fixed=c;fixedMask=M}}}
 if(fixed<optimum)throw Error("fixed beats adaptive");if(!Number.isFinite(optimum))stats.impossible++;else if(!Number.isFinite(fixed))stats.adaptiveOnly++;else if(fixed>optimum)stats.strictFiniteSavings++;
 if(optimum===0)stats.forced++;
 let z={eps,optimum:Number.isFinite(optimum)?optimum:null,fixed:Number.isFinite(fixed)?fixed:null,fixedMask,stable:C,obstructions:C.filter(S=>!accept(S)).map(S=>({S,range:range(S)})),partitions:PP.length,policy:[...memo.entries()].map(([S,d])=>[S,Number.isFinite(d.cost)?d.cost:null,d.pick])};rows.push(z);stats.tolerances++;return z;
}
const fixtureRows=[];
for(let t=0;t<800;t++){let n=2+rnd(7),m=1+rnd(6),all=(1<<n)-1;
 let F={y:Array.from({length:n},()=>rnd(9)-4),q:Array.from({length:m},()=>({allow:rnd(4)===0?all:rnd(1<<n),cost:1+rnd(4),val:Array.from({length:n},()=>rnd(3))}))};
 let start=rows.length;for(let eps of [0,1,2])examine(F,eps);fixtureRows.push({F,results:rows.slice(start)});stats.fixtures++}
const families=[];
for(let m=2;m<=12;m++){// m selector values, bit b; analytic construction. Verify all possible fixed subset supports and adaptive access.
 for(let gated of [false,true]){let W=Array.from({length:2*m},(_,i)=>[i>>1,i&1]);let query=(i,w)=>i===0?w[0]:(w[0]===i-1?w[1]:0);let allowed=(i,w)=>i===0||!gated||w[0]===i-1;
 let fixed=null,checked=0;
 for(let M=0;M<(1<<(m+1));M++){let sel=Array.from({length:m+1},(_,i)=>i).filter(i=>M>>i&1);if(!sel.every(i=>W.every(w=>allowed(i,w))))continue;checked++;
 let map=new Map;let ok=true;for(let w of W){let k=JSON.stringify(sel.map(i=>query(i,w)));if(map.has(k)&&map.get(k)!==w[1])ok=false;map.set(k,w[1])}
 if(ok&&(fixed===null||sel.length<fixed))fixed=sel.length}
 eq(fixed,gated?null:m,"family fixed");
 for(let w of W){if(!allowed(0,w)||!allowed(1+query(0,w),w)||query(1+query(0,w),w)!==w[1])throw Error("adaptive family")}
 for(let i=0;i<=m;i++){if(!W.every(w=>allowed(i,w)))continue;let a=new Map;for(let w of W){let k=query(i,w);if(!a.has(k))a.set(k,new Set);a.get(k).add(w[1])}if([...a.values()].every(s=>s.size===1))throw Error("one query solves family")}
 families.push({m,gated,adaptive:2,fixed,legalFixedSubsets:checked})}}
const out={scope:"synthetic finite typed observation/access contracts",stats,families};if(full)out.fixtures=fixtureRows;
console.log(JSON.stringify(out,null,2));
