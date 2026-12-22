function allWords(m,d){if(d===0)return [[]];const a=[];for(let i=0;i<m;i++)for(const w of allWords(m,d-1))a.push([i,...w]);return a}
function trie(W){const root={children:new Map()};for(const w of W){let v=root;for(const a of w){if(!v.children.has(a))v.children.set(a,{children:new Map()});v=v.children.get(a);}}return root}
let subChecks=0;
function calc(v,q){
 if(!v.children.size)return {D:1,Cnum:1n,Cden:1n,V:[0,1],leaves:1};
 const child=[...v.children.values()].map(c=>calc(c,q)),n=child.reduce((s,c)=>s+c.leaves,0);
 const D=Math.ceil(child.reduce((s,c)=>s+c.D,0)/q);
 const den=child[0].Cden*BigInt(q);
 if(child.some(c=>c.Cden!==child[0].Cden))throw Error("depth");
 const numerator=child.reduce((s,c)=>s+c.Cnum,0n),Cnum=numerator>den?numerator:den;
 const inc=[];
 for(const c of child)for(let h=1;h<c.V.length;h++)inc.push(c.V[h]-c.V[h-1]);
 inc.sort((a,b)=>b-a);const P=[0];for(const x of inc)P.push(P[P.length-1]+x);
 const V=Array.from({length:n+1},(_,h)=>P[Math.min(n,q*h)]);
 if(V.findIndex(x=>x===n)!==D)throw Error("demand inverse");
 if(BigInt(D)*den<Cnum)throw Error("relaxed bound");
 subChecks++;return {D,Cnum,Cden:den,V,leaves:n};
}
function brute(m,q,depth,W,h){
 const allowed=new Set(W.map(x=>x.join(","))),N=q**depth,words=allWords(m,depth);
 // Enumerate deterministic observation-to-action maps for one seed and retain realizable route sets.
 const options=new Set(),sizes=Array.from({length:depth},(_,i)=>q**(i+1)),off=[0];for(const s of sizes)off.push(off[off.length-1]+s);
 const acts=Array(off[depth]).fill(0);
 function add(){const seen=new Set();for(let leaf=0;leaf<N;leaf++){let prefix=0,w=[];for(let i=0;i<depth;i++){prefix=prefix*q+Math.floor(leaf/q**(depth-i-1))%q;w.push(acts[off[i]+prefix]);}const k=w.join(",");if(!allowed.has(k))return;seen.add(k);}let mask=0;for(const k of seen)mask|=1<<W.findIndex(w=>w.join(",")===k);options.add(mask);}
 function rec(i){if(i===acts.length){policyChecks++;add();return;}for(let a=0;a<m;a++){acts[i]=a;rec(i+1);}}
 rec(0);let S=new Set([0]);for(let j=1;j<=h;j++){const N=new Set();for(const a of S)for(const b of options)N.add(a|b);S=N;if(S.has((1<<W.length)-1))return j;}
 return Infinity;
}
let cases=0,policyChecks=0,bruteCases=0,cutStrict=0,levelStrict=0,maxCutGap=0,example=null,family=[];
function run(m,q,d,W,check=false){
 const v=trie(W),r=calc(v,q),cut=Number((r.Cnum+r.Cden-1n)/r.Cden);
 let layers=[v],level=1,den=1;while(layers.length){level=Math.max(level,Math.ceil(layers.length/den));layers=layers.flatMap(x=>[...x.children.values()]);den*=q;}
 if(r.D<cut||cut<level)throw Error("lower bounds");
 if(check){const b=brute(m,q,d,W,r.D);if(b!==r.D)throw Error("brute seeds");bruteCases++;}
 cases++;if(r.D>cut){cutStrict++;maxCutGap=Math.max(maxCutGap,r.D-cut);if(!example)example={m,q,d,W,demand:r.D,cut,level};}if(r.D>level)levelStrict++;
 return {D:r.D,realCutNumerator:r.Cnum.toString(),realCutDenominator:r.Cden.toString(),cut,level};
}
let seed=255;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
for(const [m,q,d] of [[3,2,2],[4,2,2],[2,3,2]])for(let j=0;j<60;j++){let W=allWords(m,d).filter(()=>random()<.55);if(!W.length)W=[[0,0]];run(m,q,d,W,true);}
for(let j=0;j<400;j++){const m=3+Math.floor(random()*4),q=2+Math.floor(random()*3),d=2+Math.floor(random()*3),A=allWords(m,d);let W=A.filter(()=>random()<.12);if(!W.length)W=[A[0]];run(m,q,d,W);}
const hard=[...Array.from({length:3},(_,i)=>[0,i]),...Array.from({length:5},(_,i)=>[1,i])];
const small={W:hard,...run(5,2,2,hard)};
for(const N of [1,2,4,8,16,64]){const W=[];for(let i=0;i<2*N;i++)for(const w of hard)W.push([i,...w]);const r=run(Math.max(5,2*N),2,3,W);if(r.D!==3*N||r.cut!==2*N)throw Error("family");family.push({copies:2*N,...r});}
console.log(JSON.stringify({cases,bruteCases,policyChecks,subChecks,cutStrict,levelStrict,maxCutGap,example,small,family},null,2));
