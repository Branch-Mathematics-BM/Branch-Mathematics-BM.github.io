const full=process.argv.includes("--full");
let checks=0, fixtures=0, maps=0, stateChecks=0, contextChecks=0, closureChecks=0, pairChecks=0, collisions=0, strict=0,ties=0, seed=7392027;
const records=[];
function ok(v,m){checks++;if(!v)throw Error(m)}
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>16)%n}
function ids(a){let d=new Map;return a.map(x=>{let k=JSON.stringify(x);if(!d.has(k))d.set(k,d.size);return d.get(k)})}
function sz(a){return new Set(a).size}
function bits(k){let b=0;for(let v=1;v<k;v*=2)b++;return b}
function key(a){return a.join(",")}
function comp(a,b){return a.map(x=>b[x])}
function classify(n,G,start,out,name,kind){
 const N=n+1,I=Array.from({length:N},(_,i)=>i),A=I.map(i=>i===0?1:0);
 const M=[I],idx=new Map([[key(I),0]]),parent=[[-1,-1]],right=[];
 for(let i=0;i<M.length;i++){
  let row=[];G.forEach((g,j)=>{let a=comp(M[i],g),k=key(a);if(!idx.has(k)){idx.set(k,M.length);M.push(a);parent.push([i,j])}row.push(idx.get(k))});right.push(row);
 }
 let left=M.map(a=>G.map(g=>idx.get(key(comp(g,a)))));
 for(let i=0;i<M.length;i++){ok(M[i][n]===n,"absorbing");if(i){let [p,g]=parent[i];ok(p<i&&key(comp(M[p],G[g]))===key(M[i]),"generator witness")}for(let j=0;j<G.length;j++){ok(right[i][j]!==undefined&&left[i][j]!==undefined,"closure");closureChecks++}}
 let R=[start],rs=new Set(R);for(let i=0;i<R.length;i++)for(let g of G)if(!rs.has(g[R[i]])){rs.add(g[R[i]]);R.push(g[R[i]])}
 R.sort((a,b)=>a-b);
 let p=ids(R.map(x=>out[x])),rounds=0;
 const pos=new Map(R.map((x,i)=>[x,i]));
 for(;;){let q=ids(R.map((x,i)=>[p[i],...G.map(g=>p[pos.get(g[x])])]));rounds++;if(sz(q)===sz(p)){p=q;break}p=q}
 let oracle=ids(R.map(x=>M.map(a=>out[a[x]])));
 ok(key(oracle)===key(p),"state future equivalence");
 for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){
   let eq=p[i]===p[j];ok(eq===(oracle[i]===oracle[j]),"state equality");stateChecks++;
   if(eq)for(let g of G)ok(p[pos.get(g[R[i]])]===p[pos.get(g[R[j]])],"descent")
 }
 const reps=Array.from({length:sz(p)},(_,c)=>R[p.indexOf(c)]);
 let induced=M.map(a=>reps.map(x=>p[pos.get(a[x])])), c=ids(induced),K=sz(c);
 for(let a of M)for(let i=0;i<R.length;i++){ok(p[pos.get(a[R[i]])]===p[pos.get(a[reps[p[i]]])],"induced well defined");contextChecks++}
 let h=ids(M.map(a=>out[a[start]])),hrounds=0;
 for(;;){let q=ids(M.map((a,i)=>[h[i],...right[i].map(j=>h[j]),...left[i].map(j=>h[j])]));hrounds++;if(sz(q)===sz(h)){h=q;break}h=q}
 ok(key(c)===key(h),"two-sided congruence oracle");
 // Literal distinguishing contexts for all pairs in small monoids; larger: one witness per input/output cell.
 let witnesses=[], wcount=0;
 const prefix=new Map(R.map(x=>[x,M.findIndex(a=>a[start]===x)]));
 let suffix=R.map(x=>R.map(y=>M.findIndex(a=>out[a[x]]!==out[a[y]])));
 for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){ok((suffix[i][j]<0)===(p[i]===p[j]),"suffix separation");ok(M[prefix.get(R[i])][start]===R[i],"prefix reaches")}
 let current=ids(M.map(a=>p[pos.get(a[start])])),currentSize=sz(current),by=new Map;
 for(let i=0;i<M.length;i++){
  let z=current[i];if(!by.has(z))by.set(z,i);let j=by.get(z);
  if(c[i]!==c[j]){let x=reps.find(x=>p[pos.get(M[i][x])]!==p[pos.get(M[j][x])]),l=prefix.get(x),r=suffix[pos.get(M[i][x])][pos.get(M[j][x])];
   ok(l>=0&&r>=0&&out[M[r][M[i][M[l][start]]]]!==out[M[r][M[j][M[l][start]]]],"fixed seed collision");
   collisions++;if(witnesses.length<16)witnesses.push({i,j,l,r,x});wcount++;
  }
 }
 if(M.length<=625)for(let i=0;i<M.length;i++)for(let j=0;j<i;j++){
  let x=reps.find(x=>p[pos.get(M[i][x])]!==p[pos.get(M[j][x])]);
  ok((x===undefined)===(c[i]===c[j]),"pair criterion");pairChecks++;
  if(x!==undefined){let l=prefix.get(x),r=suffix[pos.get(M[i][x])][pos.get(M[j][x])];ok(out[M[r][M[i][M[l][start]]]]!==out[M[r][M[j][M[l][start]]]],"literal witness")}
 }
 const width=bits(K),seedWidth=bits(sz(p));ok(currentSize===sz(p),"reachable state count");
 if(width>seedWidth)strict++;else ties++;
 if(kind==="full"||kind==="total"){
  let expect=kind==="full"?N**n:n**n;
  ok(M.length===expect&&K===expect,"all maps and distinct");ok(sz(p)===(kind==="full"?N:n),"minimal state count");
  // Independent direct radix enumeration, including encoder/decoder and supplied table evaluation.
  let base=kind==="full"?N:n;
  for(let k=0;k<expect;k++){let a=[],v=k;for(let z=0;z<n;z++){a.push(v%base);v=Math.floor(v/base)}a.push(n);let j=idx.get(key(a));ok(j!==undefined,"radix enumeration");let enc=0,mul=1;for(let z=0;z<n;z++){enc+=M[j][z]*mul;mul*=base}ok(enc===k,"optimal fixed width code");ok(k<2**width,"width");if(width)ok(expect>2**(width-1),"one fewer bit impossible")}
 }
 fixtures++; maps+=M.length;
 records.push({name,kind,n,start,out,G,R,stateClasses:p,rounds,monoid:M,parent,right,left,transformClasses:c,contextClasses:h,hrounds,current,seedWidth,width,K,currentSize,wcount,witnesses,induced});
}
for(let n=2;n<=5;n++){
 let I=Array.from({length:n+1},(_,i)=>i),C=I.map(i=>i<n?(i+1)%n:n),S=I.slice(),E=I.slice(),D=I.slice();S[0]=1;S[1]=0;E[1]=0;D[0]=n;
 let O=I.map(i=>i===n?2:i===0?1:0);
 classify(n,[C,S,E,D],0,O,"all partial maps n="+n,"full");
 classify(n,[C,S,E],0,O,"all total maps n="+n,"total");
 classify(n,[C,S],0,O,"permutations n="+n,"restricted");
 classify(n,[C],0,O,"cyclic n="+n,"restricted");
 classify(n,[E,D],0,O,"restricted reachability n="+n,"restricted");
 classify(n,[C,S,E,D],0,I.map(i=>i===n?2:0),"only definedness n="+n,"restricted");
}
for(let i=0;i<80;i++){
 let n=2+rnd(3),k=1+rnd(4),G=Array.from({length:k},()=>Array.from({length:n+1},(_,j)=>j===n?n:rnd(n+1)));
 let out=Array.from({length:n+1},(_,j)=>j===n?2:rnd(2));
 classify(n,G,rnd(n),out,"generated "+i,"restricted");
}
const summary={run:739,fixtures,maps,checks,stateChecks,contextChecks,closureChecks,pairChecks,collisions,strict,ties,controls:records.slice(0,24).map(({name,K,currentSize,seedWidth,width,wcount})=>({name,K,currentSize,seedWidth,width,wcount}))};
console.log(JSON.stringify(full?{...summary,records}:summary));
