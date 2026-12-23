// Run 268: pivot-star erasure graph, ordinary and twofold coloring.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function graph(n,mask){let edges=[],adj=Array.from({length:n},()=>[]),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if((mask>>>k)&1){edges.push([i,j]);adj[i].push(j);adj[j].push(i)}return {n,edges,adj}}
function color(g,fold){
  let order=Array.from({length:g.n},(_,i)=>i).sort((a,b)=>g.adj[b].length-g.adj[a].length||a-b);
  for(let k=fold;k<=fold*g.n;k++){
    let options=[];
    for(let i=0;i<k;i++)if(fold===1)options.push(1<<i);else for(let j=i+1;j<k;j++)options.push((1<<i)|(1<<j));
    let a=Array(g.n).fill(0);a[order[0]]=options[0];
    function visit(t){
      if(t===g.n)return true;
      let i=order[t];for(let x of options){if(g.adj[i].some(j=>(a[j]&x)!==0))continue;a[i]=x;if(visit(t+1))return true;a[i]=0}return false
    }
    if(visit(1))return {k,a}
  }
  throw Error("color infeasible")
}
function clique(g){
  let best=0;for(let mask=1;mask<(1<<g.n);mask++){
    let s=Array.from({length:g.n},(_,i)=>i).filter(i=>mask&(1<<i));
    if(s.length>best&&s.every((i,t)=>s.slice(t+1).every(j=>g.adj[i].includes(j))))best=s.length
  }return best
}
function encode(x,cols){let z=0;for(let j=0;j<cols.length;j++)if(x&(1<<j))z^=cols[j];return z}
let stats={graphs:0,queries:0,cliqueSharp:0,paletteSharp:0,extraSharpFromPalette:0,nonlinearGap:0,widthHistogram:{},firstCliqueGap:null,firstRemainingGap:null};
function test(g){
  let c=color(g,1),d=color(g,2),omega=clique(g);
  let b=1+Math.ceil(Math.log2(c.k+1)),lb=Math.ceil(Math.log2(d.k+2)),clb=Math.ceil(Math.log2(2*(omega+1)));
  assert(clb<=lb&&lb<=b,"bounds");
  let cols=[1<<(b-1),...c.a.map(x=>1+Math.log2(x))];
  // All singletons, all pivot/leaf pairs, and downward closure of declared triples.
  let masks=[0,1];
  for(let i=0;i<g.n;i++)masks.push(1<<(i+1),1|(1<<(i+1)));
  for(let [i,j] of g.edges){let v=(1<<(i+1))|(1<<(j+1));masks.push(v,v|1)}
  for(let x=0;x<(1<<(g.n+1));x++)for(let E of masks){
    let residual=encode(x,cols)^encode(x&~E,cols),match=0,found=-1;
    for(let e=E;;e=(e-1)&E){if(encode(e,cols)===residual){match++;found=(x&~E)|e}if(!e)break}
    assert(match===1&&found===x,"recovery");stats.queries++
  }
  stats.graphs++;stats.widthHistogram[b]=(stats.widthHistogram[b]||0)+1;
  const row={n:g.n,edges:g.edges,chi:c.k,chi2:d.k,omega,linearWidth:b,cliqueLower:clb,paletteLower:lb};
  if(clb===b)stats.cliqueSharp++;else if(!stats.firstCliqueGap)stats.firstCliqueGap=row;
  if(lb===b){stats.paletteSharp++;if(clb<b)stats.extraSharpFromPalette++}else{stats.nonlinearGap++;if(!stats.firstRemainingGap)stats.firstRemainingGap=row}
}
for(let n=1;n<=5;n++)for(let mask=0;mask<(1<<(n*(n-1)/2));mask++)test(graph(n,mask));
let seed=268;for(let t=0;t<256;t++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;test(graph(6,(seed>>>8)&32767))}
// Explicit wheel: cycle length five plus hub adjacent to all cycle vertices.
let wheel={n:6,edges:[],adj:Array.from({length:6},()=>[])};
function add(g,i,j){g.edges.push([i,j]);g.adj[i].push(j);g.adj[j].push(i)}
for(let i=0;i<5;i++){add(wheel,i,(i+1)%5);add(wheel,i,5)}test(wheel);
let wc=color(wheel,1),wd=color(wheel,2);assert(wc.k===4&&wd.k===7&&clique(wheel)===3,"wheel");
// KG(6,2): vertices are two-element subsets of six; edges are disjoint pairs.
let pair=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pair.push((1<<i)|(1<<j));
let kg={n:15,edges:[],adj:Array.from({length:15},()=>[])};
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)if((pair[i]&pair[j])===0)add(kg,i,j);
let kgc=color(kg,1);assert(kgc.k===4&&clique(kg)===3,"KG ordinary");
assert(kg.edges.every(([i,j])=>(pair[i]&pair[j])===0),"KG palette");
let kgBound={vertices:15,edges:kg.edges.length,chi:4,chi2:6,omega:3,linearWidth:4,paletteLower:3,paletteWitness:pair};
console.log(JSON.stringify({...stats,wheel:{chi:wc.k,chi2:wd.k,omega:3,linearWidth:4,paletteLower:4},kgRemainingGap:kgBound},null,2));
