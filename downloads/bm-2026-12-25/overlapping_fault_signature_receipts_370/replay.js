// Shared-fault signature receipt. GF(2), exact integer arithmetic.
let seed=37020261225>>>0;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n;}
function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}
function span(rows){let S=[0],seen=new Set(S); for(const r of rows){const old=S.length;for(let j=0;j<old;j++){const x=S[j]^r.v;if(!seen.has(x)){seen.add(x);S.push(x);}}}return S.reduce((m,v)=>(m|(1<<v))>>>0,0);}
function insert(b,v){for(let i=b.length-1;i>=0;i--)if(v&(1<<i)){if(b[i])v^=b[i];else{b[i]=v;return true;}}return false;}
function pick(rows,d,contained=true){const out=[];let sigs=[...new Set(rows.map(r=>r.s))].sort((a,b)=>pop(a)-pop(b)||a-b);
for(const s of sigs){const b=Array(d).fill(0);if(contained)for(const r of out)if((r.s&s)===r.s)insert(b,r.v);
for(const r of rows.filter(r=>r.s===s).sort((a,b)=>a.w-b.w||a.id-b.id))if(insert(b,r.v))out.push(r);}
return out;}
function cost(rows){return rows.reduce((a,r)=>a+r.w,0);}
function clean(rows,F){return rows.filter(r=>!(r.s&F));}
function check(A,B,G){for(let F=0;F<1<<G;F++){C.spanChecks++;if(span(clean(A,F))!==span(clean(B,F)))throw Error("clean span");}}
function budgets(rows,groupCosts,E,D,target){const g=groupCosts.length,sets=Array.from({length:1<<g},(_,f)=>f),price=f=>groupCosts.reduce((a,w,j)=>a+((f>>j&1)?w:0),0),a=sets.filter(f=>price(f)<=E),z=sets.filter(f=>price(f)<=D);for(const F of a)for(const H of a)for(const Z of z){C.tripleChecks++;if(!(span(clean(rows,F|H|Z))&(1<<target)))return false;}return true;}
function words(rows,d,groupCosts,E,D,target){const g=groupCosts.length,sets=Array.from({length:1<<g},(_,f)=>f),price=f=>groupCosts.reduce((a,w,j)=>a+((f>>j&1)?w:0),0),a=sets.filter(f=>price(f)<=E),z=sets.filter(f=>price(f)<=D),seen=new Map();
for(const Z of z){const erased=rows.reduce((m,r,i)=>m|((r.s&Z)?1<<i:0),0);
for(let x=0;x<1<<d;x++){const y=rows.reduce((m,r,i)=>m|((pop(r.v&x)%2)<<i),0),t=pop(x&target)%2;
for(const F of a){const corrupt=rows.reduce((m,r,i)=>m|((r.s&F)?1<<i:0),0)&~erased;
for(let flip=corrupt;;flip=(flip-1)&corrupt){const key=erased+":"+((y^flip)&~erased); C.wordChecks++;if(seen.has(key)&&seen.get(key)!==t)return false;seen.set(key,t);if(!flip)break;}}}}return true;}
const C={systems:0,spanChecks:0,subsets:0,feasibleSubsets:0,mergeChecks:0,thresholdChecks:0,appendChecks:0,tripleChecks:0,wordChecks:0,wordContracts:0,originalRows:0,receiptRows:0,signatureOnlyRows:0,strictSignatureSavings:0,originalCost:0,receiptCost:0,signatureCost:0,blindBasisFailures:0,strictTargetOnlyCases:0};
let ledger=[];
for(let j=0;j<800;j++){let d=2+rnd(3),g=2+rnd(3),n=4+rnd(8),rows=[];
for(let i=0;i<n;i++){let v=rnd(1<<d),s=(rnd(256)>>>3)%(1<<g),w=1+(rnd(257)%15);rows.push({id:i,v,s,w});}
if(j%6===0){rows[0].s=0;rows[0].v=1;rows[1].s=1;rows[1].v=1;}
const R=pick(rows,d),I=pick(rows,d,false);check(rows,R,g);check(rows,I,g);
let tables=Array.from({length:1<<g},(_,f)=>span(clean(rows,f))),best=Infinity,minN=Infinity;
for(let m=0;m<1<<n;m++){C.subsets++;let X=rows.filter((_,i)=>m>>i&1);if(tables.every((t,f)=>span(clean(X,f))===t)){C.feasibleSubsets++;best=Math.min(best,cost(X));minN=Math.min(minN,X.length);}}
if(cost(R)!==best||R.length!==minN)throw Error("optimality");
for(const s of new Set(rows.map(r=>r.s))){const lower=rows.filter(r=>r.s!==s&&(r.s&s)===r.s);for(const w of new Set(rows.filter(r=>r.s===s).map(r=>r.w))){let good=lower.concat(rows.filter(r=>r.s===s&&r.w<=w)),got=lower.concat(R.filter(r=>r.s===s&&r.w<=w));C.thresholdChecks++;if(span(good)!==span(got))throw Error("priced quotient");}}
for(let k=0;k<3;k++){const A=[],B=[];for(const r of rows)(rnd(257)%2?A:B).push(r);
const merged=pick(pick(A,d).concat(pick(B,d)),d);check(rows,merged,g);C.mergeChecks++;if(cost(merged)!==best||merged.length!==minN)throw Error("merge opt");
const cut=1+rnd(n-1),added=pick(pick(rows.slice(0,cut),d).concat(rows.slice(cut)),d);check(rows,added,g);C.appendChecks++;if(cost(added)!==best||added.length!==minN)throw Error("append opt");}
const global=pick(rows.map(r=>({...r,s:0})),d).map(r=>rows[r.id]);if(tables.some((t,f)=>span(clean(global,f))!==t))C.blindBasisFailures++;
let gc=Array.from({length:g},()=>1+rnd(3)),target=1+rnd((1<<d)-1);
for(let e=0;e<3;e++)for(let z=0;z<3;z++){const a=budgets(rows,gc,e,z,target),b=budgets(R,gc,e,z,target);if(a!==b)throw Error("fault contract");if(j<180&&n<=8){C.wordContracts++;if(a!==words(rows,d,gc,e,z,target)||b!==words(R,d,gc,e,z,target))throw Error("received word");}}
const only=rows.filter(r=>r.v===target&&r.s===0);if(only.length&&R.length>1)C.strictTargetOnlyCases++;
C.systems++;C.originalRows+=n;C.receiptRows+=R.length;C.signatureOnlyRows+=I.length;C.originalCost+=cost(rows);C.receiptCost+=cost(R);C.signatureCost+=cost(I);if(R.length<I.length)C.strictSignatureSavings++;
ledger.push({j,d,g,rows,receipt:R.map(r=>r.id),signatureBasis:I.map(r=>r.id),best,minN,gc,target});}
const fixture=[{id:0,s:1,v:1,w:1},{id:1,s:1,v:1,w:1},{id:2,s:1,v:1,w:1}];
if(budgets(fixture,[1],1,0,1))throw Error("shared fault example");
const out={seed:37020261225,...C,sharedFaultExample:{rows:3,coordinateErrors:1,coordinateSafe:true,oneGroupFaultSafe:false},sample:ledger[0]};
if(typeof process!=="undefined"&&process.argv.includes("--full"))out.systemLedger=ledger;
console.log(JSON.stringify(out));
