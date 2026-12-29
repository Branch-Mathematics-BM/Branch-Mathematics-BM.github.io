'use strict';
// Run 583: exact finite-field, deterministic deferred receiver.
const full=process.argv.includes('--full'), rows=[];let assertions=0;
const ck=(x,m)=>{assertions++;if(!x)throw Error(m)};
function field(q){const add=(a,b)=>q===4?a^b:(a+b)%q;
 const neg=a=>q===4?a:(q-a)%q;
 const mul=(a,b)=>{if(q!==4)return a*b%q;let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7}return c};
 const inv=a=>{for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw Error('zero inverse')};
 return {add,neg,mul,inv};}
function digits(n,q,r){return Array.from({length:r},()=>{const a=n%q;n=Math.floor(n/q);return a})}
function index(v,q){return v.reduceRight((a,b)=>a*q+b,0)}
function run(q,r){const {add,neg,mul,inv}=field(q);
 const plus=(u,v)=>u.map((a,i)=>add(a,v[i])), scale=(a,u)=>u.map(x=>mul(a,x));
 const norm=v=>{const a=v.find(x=>x!==0);if(a===undefined)throw Error('zero');return [a,scale(inv(a),v)]};
 const H=[],map=new Map(),Q=q**r;
 for(let n=1;n<Q;n++){const v=digits(n,q,r);if(v.find(x=>x!==0)===1){map.set(index(v,q),H.length);H.push(v)}}
 const d=H.length,den=(d+1)*(q-1),near=2*(q-1),E=(d-1)*(q-1)/2;
 ck(d===(Q-1)/(q-1),'projective count');ck(1+d*(q-1)===Q,'sphere count');
 for(let i=0;i<r;i++)ck(map.has(q**i),'rank axes');
 let totalEdges=0,syndromes=0,sourceRows=0;const graphs=[];
 for(let j=0;j<d;j++){const deg=Array(d).fill(0),pairs=[],seen=new Set();
 for(let i=0;i<d;i++)if(i!==j)for(let t=1;t<q;t++){
  const [b,w]=norm(plus(H[i],scale(t,H[j]))),k=map.get(index(w,q));
  ck(k!==undefined&&k!==i&&k!==j,'line partner');if(i>k)continue;
  const a=neg(inv(t)),c=mul(b,inv(t));
  ck(a!==0&&c!==0,'two nonzero');ck(index(plus(scale(a,H[i]),scale(c,H[k])),q)===index(H[j],q),'pair correction');
  const key=i*d+k;ck(!seen.has(key),'unique pair');seen.add(key);deg[i]++;deg[k]++;
  pairs.push([i,k,a,c]);
 }
 ck(pairs.length===E,'edge count');ck(near+2*E===den,'normalization');ck(deg[j]===0,'j excluded');
 for(let i=0;i<d;i++)if(i!==j)ck(deg[i]===q-1&&2*deg[i]===near,'taskwise exact loss');
 // Every nonzero scalar of every projective representative occurs once.
 for(let alpha=1;alpha<q;alpha++){
  const sig=scale(alpha,H[j]),[a,v]=norm(sig);ck(a===alpha&&index(v,q)===index(H[j],q),'syndrome normalization');
  // Scale correction coefficients by alpha; linearity ensures all remaining edges.
  const p=pairs[(alpha+j)%pairs.length],[i,k,b,c]=p;
  ck(index(plus(scale(mul(alpha,b),H[i]),scale(mul(alpha,c),H[k])),q)===index(sig,q),'scaled pair witness');syndromes++;
 }
 totalEdges+=pairs.length;
 graphs.push({j,edgeCount:pairs.length,degreeMin:Math.min(...deg.filter((_,i)=>i!==j)),degreeMax:Math.max(...deg),weightDenominator:den,nearestWeight:near,alternateWeight:2,firstPair:pairs[0],lastPair:pairs[pairs.length-1]});
 if(q**d<=5000)graphs[j].pairs=pairs;
 }
 ck(syndromes===Q-1,'all syndromes');ck(totalEdges===d*E,'all edges');
 const small=q**d<=5000,smallRows=[];
 if(small){const N=q**d;
 const syn=x=>x.reduce((s,a,i)=>plus(s,scale(a,H[i])),Array(r).fill(0));
 const all=Array.from({length:N},(_,i)=>digits(i,q,d)),code=all.filter(x=>index(syn(x),q)===0);
 ck(code.length===q**(d-r),'kernel cardinality');
 const cover=Array(N).fill(0);for(const c of code){cover[index(c,q)]++;for(let i=0;i<d;i++)for(let a=0;a<q;a++)if(a!==c[i]){const w=c.slice();w[i]=a;cover[index(w,q)]++}}
 for(const count of cover)ck(count===1,'partition by direct enumeration');
 for(const x of all){const sig=syn(x),sx=index(sig,q);
 if(!sx){smallRows.push({x:index(x,q),present:true});continue}
 const [alpha,v]=norm(sig),j=map.get(index(v,q)),weights=Array(d).fill(0),outcomes=[];
 const send=(mods,weight)=>{const c=x.slice();for(const [i,a] of mods)c[i]=add(c[i],neg(mul(alpha,a)));
 ck(index(syn(c),q)===0,'output is dictionary entry');for(let i=0;i<d;i++)if(c[i]!==x[i])weights[i]+=weight;
 outcomes.push([index(c,q),weight])};
 send([[j,1]],near);for(const [i,k,a,c] of graphs[j].pairs)send([[i,a],[k,c]],2);
 ck(outcomes.reduce((s,w)=>s+w[1],0)===den,'exact mass');for(const w of weights)ck(w===near,'sourcewise taskwise errors');
 // Independent lower-bound certificate for every possible dictionary output.
 let nearest=0,matchJ=0,minOther=d;
 for(const c of code){let D=0;for(let i=0;i<d;i++)D+=c[i]!==x[i]?1:0;if(D===1)nearest++;
  if(c[j]===x[j]){matchJ++;minOther=Math.min(minOther,D);ck(D>=2,'lower certificate');}}
 ck(nearest===1&&matchJ>0&&minOther===2,'nearest and alternate exact');
 smallRows.push({x:index(x,q),syndrome:sx,j,weights,outcomes,nearestCount:nearest,minOtherWhenJCorrect:minOther});
 sourceRows++;
 }
 rows.push({kind:'small-exhaustive',q,r,d,N,code:code.map(x=>index(x,q)),cover,rows:smallRows});
 }
 rows.push({kind:'projective',q,r,d,columns:H,k:(BigInt(q)**BigInt(d-r)).toString(),bits:(BigInt(q)**BigInt(d-r)-1n).toString(2).length,den,nearestWeight:near,E,syndromes,totalEdges,sourceRows,graphs,nearestOnlyMaxError:1});
 return {q,r,d,syndromes,totalEdges,sourceRows,epsNumerator:2,epsDenominator:d+1,intervalUpperDenominator:d,k:(BigInt(q)**BigInt(d-r)).toString(),bits:(BigInt(q)**BigInt(d-r)-1n).toString(2).length};
}
const cases=[];for(const q of [2,3,4,5,7])for(let r=2;r<=4;r++)cases.push(run(q,r));
const compact={run:583,contract:'fixed deterministic dictionary; private randomized sender; worst source and deferred coordinate',assertions,cases,fullGroups:rows.length};
console.log(JSON.stringify(full?{...compact,raw:rows}:compact));
