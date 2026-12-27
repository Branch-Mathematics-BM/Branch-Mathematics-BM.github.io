// Run 486: stable linear constant-conditional receivers on diagonal permission networks.
const full=process.argv.includes('--full'),rows=[],out={networks:0,rank_contracts:0,mode_rank_checks:0,edge_inclusion_checks:0,separator_checks:0,decoder_checks:0,low_rank_collisions:0,strict_dynamic_penalties:0,full_rank_penalties:0,closed_walk_pair_checks:0,nonlinear_support_cases:0,nonlinear_class_checks:0,positive_rate_word_checks:0,zero_mask_counterexamples:0};
function ck(x,m){if(!x)throw Error(m)}
const abs=a=>a<0n?-a:a;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n}function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error('zero denominator');let g=gcd(a,b);return[a/g,b/g]}
const z=q(0),one=q(1),add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),F=a=>a[0]+'/'+a[1],pow=(a,j)=>q(a[0]**BigInt(j),a[1]**BigInt(j)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),z),vec=(n,f)=>Array.from({length:n},(_,i)=>f(i)),mult=(a,b)=>a.map((x,i)=>mul(x,b[i]));
function rank(A){if(!A.length)return 0;let B=A.map(row=>{let l=1n;for(let x of row)l=l/gcd(l,x[1])*x[1];return row.map(x=>x[0]*(l/x[1]))}),r=0;for(let j=0;j<B[0].length&&r<B.length;j++){let k=r;while(k<B.length&&!B[k][j])k++;if(k===B.length)continue;[B[k],B[r]]=[B[r],B[k]];for(let i=r+1;i<B.length;i++)if(B[i][j]){let a=B[r][j],b=B[i][j],s=gcd(a,b);for(let c=j;c<B[i].length;c++)B[i][c]=a/s*B[i][c]-b/s*B[r][c];let g=B[i].reduce((u,v)=>gcd(u,v),0n);if(g>1n)B[i]=B[i].map(x=>x/g)}r++}return r}
function pop(x){let n=0;while(x){n+=x&1;x>>>=1}return n}
let seed=486;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let n=2;n<=8;n++)for(let p=1;p<=3;p++)for(let h=0;h<8;h++){
 let labels=vec(n,i=>h===0?0:h===1?i:h===2?i%2:h===3?Math.floor(i/2):rand(1+(h%4)));
 let P=vec(p,j=>vec(n,i=>j===0?one:q(1+rand(9),10))),edges=[];
 function edge(i,j,B){let D=vec(n,s=>div(mul(B[s],P[j][s]),P[i][s]));ck(D.every(x=>x[0]>0n&&x[0]<=x[1]),'positive substochastic');edges.push({i,j,B,D})}
 function grouped(){let v=new Map;return labels.map(l=>{if(!v.has(l))v.set(l,q(1+rand(8),100));return v.get(l)})}
 for(let j=1;j<p;j++){edge(0,j,vec(n,()=>one));edge(j,0,grouped())}
 for(let i=0;i<p;i++)edge(i,i,grouped());
 if(p>2){edge(1,2,grouped());edge(2,1,grouped())}
 let g=new Map;for(let s=0;s<n;s++){let key=edges.map(e=>F(e.B[s])).join(',');if(!g.has(key))g.set(key,[]);g.get(key).push(s)}
 let groups=[...g.values()],groupIndex=vec(n,s=>groups.findIndex(G=>G.includes(s)));
 let R=vec(p,j=>j===0?vec(n,()=>one):edges.find(e=>e.i===j&&e.j===0).D);
 let loops=edges.map(e=>mult(mult(P[e.i],e.D),R[e.j])).concat(P.map((a,i)=>mult(a,R[i])));
 // independent short closed-walk tuple, using path products rather than edge normalization
 for(let s=0;s<n;s++)for(let t=s+1;t<n;t++){ck(loops.every(v=>F(v[s])===F(v[t]))===(groupIndex[s]===groupIndex[t]),'closed walk tuple');out.closed_walk_pair_checks++}
 out.networks++;
 let network={n,p,h,labels,groups,P:P.map(v=>v.map(F)),edges:edges.map(e=>({i:e.i,j:e.j,D:e.D.map(F),B:e.B.map(F)}))};
 if(full)rows.push({type:'network',...network});
 for(let k=0;k<n;k++){
  let expected=groups.reduce((a,G)=>a+Math.min(G.length,2*k+1),0),stat=Math.min(n,2*k+1),basis=[];
  for(let G of groups)for(let d=0;d<Math.min(G.length,2*k+1);d++)basis.push(vec(n,i=>G.includes(i)?q(BigInt(i+1)**BigInt(d)):z));
  let W=P.map(v=>basis.map(b=>b.map((x,i)=>div(x,v[i]))));
  for(let U of W){ck(rank(U)===expected,'rank');out.mode_rank_checks++}
  for(let e of edges)for(let w of W[e.j]){let v=mult(e.D,w);ck(rank(W[e.i].concat([v]))===expected,'stable span');out.edge_inclusion_checks++;if(full)rows.push({type:'edge_span',n,p,h,k,i:e.i,j:e.j,D:e.D.map(F),target:w.map(F),pullback:v.map(F),rank:expected})}
  let masks=[];for(let T=0;T<1<<n;T++)if(pop(T)===k)masks.push(T);
  for(let T of masks){
   let v=vec(n,i=>{let G=groups[groupIndex[i]],c=one;for(let j of G)if(T>>j&1)c=mul(c,q((i-j)**2));return c});
   // Exact support; each block polynomial clipped to full coordinate basis when necessary.
   ck(v.every((x,i)=>(x[0]===0n)===Boolean(T>>i&1)),'support');
   ck(rank(basis.concat([v]))===expected,'separator span');out.separator_checks++;
   // Model independent nonnegative priors; signs after gauge scaling must agree with support query.
   for(let j=0;j<p;j++){let x=vec(n,i=>q(rand(4),1+rand(4))),vj=v.map((a,i)=>div(a,P[j][i]));ck((dot(vj,x)[0]>0n)===x.some((a,i)=>a[0]>0n&&!(T>>i&1)),'decode');out.decoder_checks++;if(full)rows.push({type:'decode',n,p,h,k,T,mode:j,input:x.map(F),separator:vj.map(F),value:F(dot(vj,x)),defined:dot(vj,x)[0]>0n})}
  }
  // Independent explicit lower-rank witnesses for a direct-sum moment candidate deficient in a block.
  let collisions=[];
  for(let G of groups){let want=Math.min(G.length,2*k+1);if(want<=1)continue;let r=want-1,I=G.slice(0,r+1),d=vec(n,i=>{if(!I.includes(i))return z;let a=1n;for(let j of I)if(i!==j)a*=BigInt(i-j);return q(1,a)});
   for(let j=0;j<r;j++)ck(dot(d,vec(n,i=>q(BigInt(i+1)**BigInt(j))))[0]===0n,'barycentric annihilator');
   let pos=I.filter(i=>d[i][0]>0n),negat=I.filter(i=>d[i][0]<0n),small=pos.length<=negat.length?pos:negat,other=small===pos?negat:pos;
   ck(small.length<=k&&other.length>0,'sign split');let T=new Set(small);for(let i=0;i<n&&T.size<k;i++)if(i!==other[0])T.add(i);ck(T.size===k&&!T.has(other[0]),'padding');
   let x=d.map(v=>v[0]>0n?v:z),y=d.map(v=>v[0]<0n?neg(v):z);
   ck(x.some((v,i)=>v[0]>0n&&!T.has(i))!==y.some((v,i)=>v[0]>0n&&!T.has(i)),'explicit collision');
   out.low_rank_collisions++;collisions.push({G,r,I,d:d.map(F),T:[...T]});
  }
  out.rank_contracts++;if(expected>stat)out.strict_dynamic_penalties++;if(expected===n&&expected>stat)out.full_rank_penalties++;
  if(full)rows.push({type:'rank',n,p,h,k,staticRank:stat,stableRank:expected,groups,separators:masks.length,collisions});
 }
}
// Positive diagonal actions preserve supports. Constant conditional outputs for all k-sets
// identify every support of size <=k separately, larger supports become one class.
function choose(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x)}
for(let n=2;n<=11;n++)for(let k=0;k<n;k++){let U=(1<<n)-1,T=vec(1<<n,i=>i).filter(t=>pop(t)===k),sig=new Map;
 for(let S=0;S<=U;S++){let key=T.map(t=>(S&~t)?'1':'0').join(''),expected=pop(S)<=k?S:-1;
  if(sig.has(key))ck(sig.get(key)===expected,'false merge');else sig.set(key,expected);out.nonlinear_class_checks++;if(full)rows.push({type:'support_class',n,k,S,representative:expected})}
 let count=1+vec(k+1,j=>choose(n,j)).reduce((a,b)=>a+b,0);ck(sig.size===count,'nonlinear count');
 for(let j=0;j<12;j++){let S=rand(U+1),x=vec(n,i=>(S>>i&1)?q(1+rand(5)):z);for(let a=0;a<6;a++){x=mult(x,vec(n,()=>q(1+rand(9),10)));let Z=x.reduce((v,u,i)=>v|(u[0]>0n?1<<i:0),0);ck(Z===S,'support preservation');out.positive_rate_word_checks++;if(full)rows.push({type:'support_word',n,k,S,trial:j,step:a,inputAfter:x.map(F),support:Z})}}
 // A zero diagonal can distinguish two larger supports even at k=0.
 let X=1,Y=2;if(k===0){ck(T.every(t=>Boolean(X&~t)===Boolean(Y&~t)),'initial equal');ck(Boolean(X&1)!==Boolean(Y&1),'after zero mask');out.zero_mask_counterexamples++}
 out.nonlinear_support_cases++;if(full)rows.push({type:'nonlinear',n,k,classes:count,bits:Math.ceil(Math.log2(count))});
}
console.log(JSON.stringify(full?{...out,rows}:out));
