// Run 520. Exact linear schedule contracts over prime fields.
// node replay.js [--full]; no external libraries or data.
const full=process.argv.includes('--full'),records=[],C={universal:0,pairGates:0,closureBasisTests:0,literalContexts:0,quotientChecks:0,currentFalse:0,initialFalse:0,nativeHidden:0,dag:0,ideals:0,localSwapGates:0,orders:0,dagPairs:0,dagContextPassGlobalFail:0,dagFalseInitial:0,cutQuotients:0,cutTransitions:0,cutLiteralStates:0};
let seed=5202026;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>9)%n}
const zero=n=>Array(n).fill(0),vc=(n,i)=>zero(n).map((_,j)=>+(j===i)),mod=(x,q)=>((x%q)+q)%q;
const dot=(a,b,q)=>mod(a.reduce((s,x,i)=>s+x*b[i],0),q);
const mv=(A,x,q)=>A.map(a=>dot(a,x,q));
const rm=(x,A,q)=>A[0].map((_,i)=>mod(A.reduce((s,a,j)=>s+x[j]*a[i],0),q));
const sub=(a,b,q)=>a.map((x,i)=>mod(x-b[i],q));
const mm=(A,B,q)=>A.map(x=>rm(x,B,q));
const eq=(a,b)=>a.join(',')===b.join(',');
const nonzero=a=>a.some(x=>x!==0);
const key=x=>x.join(',');
function assert(a,m){if(!a)throw Error(m)}
function inv(a,q){for(let x=1;x<q;x++)if(a*x%q===1)return x;throw Error('nonfield')}
// Basis stores genuine input vectors + witness strings, and an independent echelon vector.
function insert(B,x,w,q){
 let y=x.slice();
 for(const a of B){let v=y[a.p];if(v)y=y.map((z,i)=>mod(z-v*a.y[i],q))}
 const p=y.findIndex(z=>z);if(p<0)return false;
 const v=inv(y[p],q);B.push({x:x.slice(),w:w.slice(),p,y:y.map(z=>z*v%q)});return true;
}
function closure(A,X,q,left){
 const B=[];for(let i=0;i<X.length;i++)insert(B,X[i],[i],q);
 for(let k=0;k<B.length;k++)for(let i=0;i<A.length;i++){
  const a=B[k],x=left?rm(a.x,A[i],q):mv(A[i],a.x,q);
  insert(B,x,[...a.w,i],q);
 }
 return B;
}
function orbit(A,X,q,left){
 const M=new Map(),B=[];for(let i=0;i<X.length;i++){let x=X[i];if(!M.has(key(x))){M.set(key(x),true);B.push({x,w:[i]})}}
 for(let k=0;k<B.length;k++)for(let i=0;i<A.length;i++){
  const a=B[k],x=left?rm(a.x,A[i],q):mv(A[i],a.x,q);if(!M.has(key(x))){M.set(key(x),true);B.push({x,w:[...a.w,i]})}
 }
 return B;
}
const pairDiff=(A,i,j,x,q)=>sub(mv(A[j],mv(A[i],x,q),q),mv(A[i],mv(A[j],x,q),q),q);
function scalarGate(A,i,j,U,V,q){let witness=null;
 for(const u of U)for(const v of V){const delta=pairDiff(A,i,j,u.x,q),z=dot(v.x,delta,q);C.closureBasisTests++;if(z&&!witness)witness={prefix:u.w,suffix:v.w.slice(1).reverse(),output:v.w[0],value:z}}
 return witness;
}
function independence(A,X,Y,q,tag){
 const n=A[0].length,U=closure(A,X,q,false),V=closure(A,Y,q,true), Ou=orbit(A,X,q,false),Ov=orbit(A,Y,q,true);
 assert(U.every(u=>u.w.length-1<=n-1)&&V.every(v=>v.w.length-1<=n-1),'basis witness bound');
 const Q=[];for(const u of U)insert(Q,V.map(v=>dot(v.x,u.x,q)),[],q);
 const distinct=new Set(Ou.map(u=>key(V.map(v=>dot(v.x,u.x,q)))));
 // Quotient equality is exact on literal reachable orbit: compare all future row outcomes.
 const by=new Map();for(const u of Ou){
  const r=key(V.map(v=>dot(v.x,u.x,q))),r2=key(Ov.map(v=>dot(v.x,u.x,q)));
  if(by.has(r))assert(by.get(r)===r2,'observable quotient');
  else by.set(r,r2);C.quotientChecks++;
 }
 assert(new Set(by.values()).size===by.size&&by.size===distinct.size,'converse quotient');
 const res=[];
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
  const witness=scalarGate(A,i,j,U,V,q);
  let brute=false;
  for(const u of Ou){
   let diff=pairDiff(A,i,j,u.x,q);
   for(const v of Ov){C.literalContexts++;if(dot(v.x,diff,q))brute=true}
  }
  assert(!!witness===brute,'orbit gate');
  if(witness){
   let u=X[witness.prefix[0]];
   for(const a of witness.prefix.slice(1))u=mv(A[a],u,q);
   let d=pairDiff(A,i,j,u,q);for(const a of witness.suffix)d=mv(A[a],d,q);
   assert(dot(Y[witness.output],d,q)===witness.value,'literal certificate');
  }
  const current=U.every(u=>Y.every(v=>!dot(v,pairDiff(A,i,j,u.x,q),q)));
  const initial=X.every(x=>V.every(v=>!dot(v.x,pairDiff(A,i,j,x,q),q)));
  const native=Array.from({length:n},(_,k)=>vc(n,k)).every(x=>!nonzero(pairDiff(A,i,j,x,q)));
  if(current&&brute)C.currentFalse++;
  if(initial&&brute)C.initialFalse++;
  if(!native&&!brute)C.nativeHidden++;
  res.push({i,j,pass:!brute,currentOnly:current,initialOnly:initial,native,witness});
  C.pairGates++;
 }
 C.universal++;
 const row={type:'universal',tag,q,A,X,Y,reachableRank:U.length,observableRank:V.length,quotientRank:Q.length,orbitStates:Ou.length,orbitRows:Ov.length,actualClasses:by.size,results:res};
 if(full)records.push(row);return row;
}
function mats(n,q,k){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Math.floor(k/q**(i*n+j))%q))}
const examples={};
function examplesOf(row){for(const r of row.results){
 if(r.currentOnly&&!r.pass&&!examples.current)examples.current=row;
 if(r.initialOnly&&!r.pass&&!examples.initial)examples.initial=row;
 if(!r.native&&r.pass&&row.quotientRank>0&&!examples.hidden)examples.hidden=row;
}}
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let x=0;x<4;x++)for(let y=0;y<4;y++){
 let X=[[x%2,x>>1]],Y=[[y%2,y>>1]];
 examplesOf(independence([mats(2,2,a),mats(2,2,b)],X,Y,2,'exhaustive'));
}
for(let t=0;t<600;t++){
 const q=t%3===0?3:2,n=2+t%3,a=2+t%2;
 const A=Array.from({length:a},()=>Array.from({length:n},()=>Array.from({length:n},()=>rand(q))));
 const X=Array.from({length:1+t%2},()=>Array.from({length:n},()=>rand(q))),Y=Array.from({length:1+(t%5===0)},()=>Array.from({length:n},()=>rand(q)));
 examplesOf(independence(A,X,Y,q,'seeded'));
}
// Fixed finite event DAG: exact prefix and suffix conditioned spans at each ideal.
// Direct comparison: all literal topological schedules; no reuse of closure output.
function dag(A,X,Y,q,pred,tag){
 const m=pred.length,L=(1<<m)-1,ideals=[];
 const legal=S=>pred.every((P,i)=>!(S>>i&1)||(S&P)===P);
 const enabled=S=>pred.map((P,i)=>i).filter(i=>!(S>>i&1)&&(S&pred[i])===pred[i]);
 for(let S=0;S<=L;S++)if(legal(S))ideals.push(S);
 const U=Array.from({length:L+1},()=>[]),V=Array.from({length:L+1},()=>[]);
 X.forEach((x,i)=>insert(U[0],x,[i],q));Y.forEach((y,i)=>insert(V[L],y,[i],q));
 for(const S of ideals)for(const i of enabled(S))for(const u of U[S])insert(U[S|1<<i],mv(A[i],u.x,q),[...u.w,i],q);
 for(const S of ideals.slice().reverse())for(const i of enabled(S))for(const v of V[S|1<<i])insert(V[S],rm(v.x,A[i],q),[...v.w,i],q);
 let fail=null,gateRows=[];
 for(const S of ideals){
  let E=enabled(S);
  for(let a=0;a<E.length;a++)for(let b=a+1;b<E.length;b++){
   let i=E[a],j=E[b],T=S|1<<i|1<<j,w=scalarGate(A,i,j,U[S],V[T],q);
   if(w&&!fail)fail={S,i,j,...w};gateRows.push({S,i,j,pass:!w,witness:w});
   C.localSwapGates++;
  }
 }
 const rows=[], prefix=Array.from({length:L+1},()=>new Map()),suffix=Array.from({length:L+1},()=>new Map());
 function enumerate(S,w,states){
  for(const x of states)prefix[S].set(key(x),x);
  if(S===L){rows.push({w,output:states.flatMap(x=>Y.map(y=>dot(y,x,q)))});return}
  for(const i of enabled(S))enumerate(S|1<<i,[...w,i],states.map(x=>mv(A[i],x,q)));
 }
 enumerate(0,[],X);
 for(const row of rows){
  let S=L,vs=Y.map(y=>y.slice());
  for(const y of vs)suffix[S].set(key(y),y);
  for(let k=m-1;k>=0;k--){const i=row.w[k];S^=1<<i;vs=vs.map(y=>rm(y,A[i],q));for(const y of vs)suffix[S].set(key(y),y)}
 }
 const cutRows=[];
 for(const S of ideals){
  const ub=[],vb=[],qb=[];
  for(const x of prefix[S].values())insert(ub,x,[],q);
  for(const v of suffix[S].values())insert(vb,v,[],q);
  assert(ub.length===U[S].length&&vb.length===V[S].length,'cut literal rank');
  for(const u of U[S])insert(qb,V[S].map(v=>dot(v.x,u.x,q)),[],q);
  const map=new Map(),map2=new Map(),trans=new Map();
  const code=(S,x)=>key(V[S].map(v=>dot(v.x,x,q)));
  for(const x of prefix[S].values()){
    const z=code(S,x),w=key([...suffix[S].values()].map(v=>dot(v,x,q)));
    if(map.has(z))assert(map.get(z)===w,'cut same receipt same future');
    if(map2.has(w))assert(map2.get(w)===z,'cut converse');
    map.set(z,w);map2.set(w,z);C.cutLiteralStates++;
    for(const i of enabled(S)){
      const T=S|1<<i,z2=code(T,mv(A[i],x,q)),k=z+'|'+i;
      if(trans.has(k))assert(trans.get(k)===z2,'cut autonomous update');
      trans.set(k,z2);C.cutTransitions++;
    }
  }
  cutRows.push({S,u:U[S].length,v:V[S].length,rank:qb.length,actualStates:prefix[S].size,actualClasses:map.size});
  C.cutQuotients++;
 }
 let nativeSame=rows.every(r=>eq(r.output,rows[0].output));
 assert(nativeSame===!fail,'fixed DAG gate');
 const lookup=new Map(rows.map(r=>[key(r.w),r]));
 // Independently compare every actual adjacent swap that remains a legal schedule,
 // retain failures by ideal and pair, then check each local gate individually.
 const context=new Map();
 for(const r of rows){
  let S=0;
  for(let t=0;t<m-1;t++){
   const i=r.w[t],j=r.w[t+1],w=r.w.slice();w[t]=j;w[t+1]=i;
   const other=lookup.get(key(w));
   if(other){const k=[S,Math.min(i,j),Math.max(i,j)].join(','),bad=!eq(r.output,other.output);context.set(k,(context.get(k)||false)||bad);C.dagPairs++}
   S|=1<<i;
  }
 }
 for(const g of gateRows)assert(context.has([g.S,g.i,g.j].join(','))&&context.get([g.S,g.i,g.j].join(','))===!g.pass,'local gate oracle');
 if(fail){
  const w1=[...fail.prefix.slice(1),fail.i,fail.j,...fail.suffix],w2=[...fail.prefix.slice(1),fail.j,fail.i,...fail.suffix];
  const a=lookup.get(key(w1)),b=lookup.get(key(w2));assert(a&&b&&!eq(a.output,b.output),'DAG witness legal');
 }
 // Universal gate on every incomparable action pair: sufficient but not necessary on this DAG.
 const u=closure(A,X,q,false),v=closure(A,Y,q,true);let global=false;
 const seen=new Set(gateRows.map(g=>[g.i,g.j].join(',')));
 for(const p of seen){let [i,j]=p.split(',').map(Number);if(scalarGate(A,i,j,u,v,q))global=true}
 if(nativeSame&&global)C.dagContextPassGlobalFail++;
 const initialGate=[...seen].every(p=>{const [i,j]=p.split(',').map(Number);return X.every(x=>Y.every(y=>!dot(y,pairDiff(A,i,j,x,q),q)))});
 if(initialGate&&!nativeSame)C.dagFalseInitial++;
 C.dag++;C.ideals+=ideals.length;C.orders+=rows.length;
 const result={type:'dag',tag,q,A,X,Y,pred,ideals:cutRows,gates:gateRows,schedules:rows,pass:nativeSame,globalPass:!global,initialGate,fail};
 if(full)records.push(result);return result;
}
// All 64 increasing-edge DAGs on 4 events, six exact fixtures each.
for(let mask=0;mask<64;mask++){
 const pred=zero(4);let k=0;for(let j=1;j<4;j++)for(let i=0;i<j;i++)if(mask>>k++&1)pred[j]|=1<<i;
 for(let t=0;t<6;t++){
  const q=2+t%2,n=2+t%2,A=Array.from({length:4},()=>Array.from({length:n},()=>Array.from({length:n},()=>rand(q))));
  const X=[vc(n,t%n)],Y=[vc(n,(t+1)%n)];
  const r=dag(A,X,Y,q,pred,'four-event');
  if(r.pass&&!r.globalPass&&!examples.dagLocal)examples.dagLocal={...r,schedules:r.schedules.slice(0,5)};
 }
}
for(let t=0;t<192;t++){
 const q=2+t%2,n=2+t%2,m=5+t%3,pred=zero(m);
 for(let j=1;j<m;j++)for(let i=0;i<j;i++)if(rand(4)===0)pred[j]|=1<<i;
 const A=Array.from({length:m},()=>Array.from({length:n},()=>Array.from({length:n},()=>rand(q))));
 const X=[vc(n,t%n)],Y=[vc(n,(t+1)%n)];
 const r=dag(A,X,Y,q,pred,'seeded larger DAG');
 if(r.pass&&!r.globalPass&&!examples.dagLocal)examples.dagLocal={...r,schedules:r.schedules.slice(0,5)};
}
// Small exact hand constructions: suffix and prefix reveal an otherwise invisible commutator.
const E=(n,i,j)=>Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>+(a===i&&b===j)));
const A0=E(3,0,1),B0=E(3,1,2),D0=E(3,1,0),P0=E(3,2,1);
const workedSuffix=independence([A0,B0,D0],[[0,0,1]],[[0,1,0]],3,'worked-suffix');
const workedPrefix=independence([A0,B0,P0],[[0,1,0]],[[1,0,0]],3,'worked-prefix');
const workedHidden=independence([A0,B0],[[0,0,1]],[[0,1,0]],3,'worked-hidden');
assert(workedSuffix.results[0].currentOnly&&!workedSuffix.results[0].pass,'suffix example');
assert(workedPrefix.results[0].initialOnly&&!workedPrefix.results[0].pass,'prefix example');
assert(!workedHidden.results[0].native&&workedHidden.results[0].pass,'hidden example');
function lift(M){return [[1,0,0,0],...M.map(r=>[0,...r])]}
const workedDAG=dag([lift(A0),lift(B0),lift(Array.from({length:3},()=>zero(3)))],[[1,0,0,1]],[[1,1,0,0]],3,[0,0,3],'worked-nonzero-dag');
assert(workedDAG.pass&&!workedDAG.globalPass&&workedDAG.schedules.every(r=>r.output[0]===1),'nonzero DAG');
examples.worked={suffix:workedSuffix,prefix:workedPrefix,hidden:workedHidden,dag:workedDAG};
const summary={...C,examples};console.log(JSON.stringify(full?{summary,records}:summary));
