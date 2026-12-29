// Run 572: deferred stochastic receiver contracts, exact rational integer fixtures.
const full=process.argv.includes("--full"),rows=[],counts={};
function ck(v,k){if(!v)throw Error(k);counts[k]=(counts[k]||0)+1}
const sum=x=>x.reduce((a,b)=>a+b,0),prod=x=>x.reduce((a,b)=>a*b,1);
function tuples(m){let a=[[]];for(const k of m)a=a.flatMap(t=>Array.from({length:k},(_,j)=>[...t,j]));return a}
function widths(k){return Math.ceil(Math.log2(k))}
const mod=1009,mp=x=>((x%mod)+mod)%mod;
function pow(a,n){let p=1;for(;n;n>>=1,a=mp(a*a))if(n&1)p=mp(p*a);return p}
function rank(M){M=M.map(r=>r.map(mp));let k=0;for(let j=0;j<M[0].length&&k<M.length;j++){let p=M.findIndex((r,i)=>i>=k&&r[j]!==0);if(p<0)continue;[M[k],M[p]]=[M[p],M[k]];let inv=pow(M[k][j],mod-2);for(let i=k+1;i<M.length;i++){let c=mp(M[i][j]*inv);if(c)for(let l=j;l<M[i].length;l++)M[i][l]=mp(M[i][l]-c*M[k][l])}k++}return k}
let shapes=[];for(let d=1;d<=5;d++)for(let m of tuples(Array(d).fill(3)).map(r=>r.map(x=>x+2)))if(prod(m)<=256)shapes.push(m);shapes.push(...[6,7,8,9,10].map(d=>Array(d).fill(2)),[2,3,4,5],[3,3,3,3,3]);
shapes=[...new Map(shapes.map(m=>[m.join(','),m])).values()];
for(let m of shapes){let d=m.length,n=prod(m),q=sum(m),X=tuples(m),cols=m.flatMap((s,r)=>Array.from({length:s},(_,j)=>[r,j]));
 let W=X.map(x=>cols.map(([r,j])=>+(x[r]===j)));
 ck(W.every(r=>sum(r)===d),"support row"); ck(cols.every(([r,j],c)=>sum(W.map(x=>x[c]))*m[r]===n),"support column");
 let total=0;for(let c=0;c<q;c++)total+=sum(W.map(x=>x[c]))*m[cols[c][0]];ck(total===n*q,"weighted total");
 let max=0,rects=0,bySize=Array(d+1).fill(0),tight=0;
 // Every nonempty rectangle can enlarge its row set to all tuples matching its selected literals.
 // Enumerate every maximal row set for every nonempty selection, excluding conflicting same-block literals.
 for(let a of tuples(m.map(x=>x+1))){let s=a.map((x,r)=>x===m[r]?-1:x),sel=s.flatMap((x,r)=>x<0?[]:[r]);if(!sel.length)continue;let den=prod(sel.map(r=>m[r])),num=sum(sel.map(r=>m[r]));let weight=num/den;ck(num<=den,"rectangle weight");if(num===den)tight++;max=Math.max(max,weight);rects++;bySize[sel.length]++;
 if(n<=64){let count=X.filter(x=>sel.every(r=>x[r]===s[r])).length;ck(count*den===n,"row intersection");ck(count*num<=n,"integer rectangle check")}}
 ck(max===1,"tight cover");let rk=rank(W);ck(rk===1+q-d,"rank");ck(new Set(X.map(x=>x.join(","))).size===n,"distinct corners");
 // Explicit alternative factor emits a randomly chosen task alongside its deterministic output;
 // its decoder has only one nonzero block, unlike an externally selectable task decoder.
 let weights=m.map((_,r)=>r+1),den=sum(weights),bad=cols.map(([r,j])=>m.map((_,s)=>s===r?den:0));
 ck(d===1||bad.every(r=>r.some((v,s)=>v!==weights[s])),"block mass rejection");
 ck(W.every(row=>sum(row.map((x,c)=>x*weights[cols[c][0]]))===den),"concatenated factor row");
 rows.push({kind:"corners",m,n,q,rank:rk,shared:n,unrestricted:q,sharedBits:widths(n),freeBits:widths(q),rects,bySize,tight,max,weightNumerators:weights,weightDenominator:den,unrestrictedBlockMassNumerators:bad});}
let state=572;function rnd(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
for(let f=0;f<160;f++){let m=Array.from({length:2+rnd()%4},()=>2+rnd()%4),X=tuples(m),n=2+rnd()%6;
 let P=Array.from({length:n},()=>m.map(s=>Array.from({length:s},()=>1+rnd()%7)));
 let Y=[];
 for(let i=0;i<n;i++){let R=P[i].map(sum),den=prod(R),a=X.map(x=>prod(x.map((j,r)=>P[i][r][j])));ck(sum(a)===den,"product normalization");
  for(let r=0;r<m.length;r++)for(let j=0;j<m[r];j++){let z=sum(a.filter((_,k)=>X[k][r]===j));ck(z*R[r]===P[i][r][j]*den,"product marginal")}
  // Rational shared concatenation, with weights r+1 normalized.
  let w=m.map((_,r)=>r+1),wden=sum(w),block=X.map(x=>m.flatMap((s,r)=>Array.from({length:s},(_,j)=>x[r]===j?w[r]:0)));
  for(let b of block){let start=0;for(let r=0;r<m.length;r++){ck(sum(b.slice(start,start+m[r]))===w[r],"exact block mass");start+=m[r]}}
  let out=block[0].map((_,j)=>sum(a.map((v,z)=>v*block[z][j])));let start=0;for(let r=0;r<m.length;r++){for(let j=0;j<m[r];j++)ck(out[start+j]*R[r]===P[i][r][j]*den*w[r],"concat replay");start+=m[r]}
  Y.push({rowSums:R,den,a,concatenatedNumerators:out,concatDen:den*wden})}
 rows.push({kind:"product",m,P,Y});}
// Exhaustive small binary modal-ball covering bounds and tight total-error threshold.
function choose(n,j){let z=1;for(let l=1;l<=j;l++)z=z*(n-l+1)/l;return z}
for(let d=1;d<=8;d++){let X=tuples(Array(d).fill(2)),n=X.length;for(let R=0;R<=d;R++){let size=sum(Array.from({length:R+1},(_,j)=>choose(d,j)));for(let c of X){let q=X.filter(x=>sum(x.map((v,j)=>+(v!==c[j])))<=R).length;ck(q===size,"Hamming ball count")}rows.push({kind:"ball",d,R,n,size,lower:Math.ceil(n/size)})}
 // All corners except the pair differing only in coordinate 0 remain deterministic; merge that pair.
 let codes=X.slice(2).map(x=>x.map(j=>j*2)); // lex order: first pair differs in last coordinate
 let pair=X[0].map((x,r)=>x+X[1][r]);codes.push(pair);
 let errs=X.map(x=>Math.min(...codes.map(b=>sum(x.map((j,r)=>j?2-b[r]:b[r])))));
 ck(codes.length===n-1,"threshold construction");ck(Math.max(...errs)===1,"half total error");rows.push({kind:"threshold",d,n,k:codes.length,merged:[X[0],X[1]],decoderNumerators:pair,denominator:2,errors:errs});}
// Independent marginal-only vs forced joint parity witness.
const even=[1,0,0,1],odd=[0,1,1,0];for(let P of [even,odd]){ck(P[0]+P[1]===1&&P[2]+P[3]===1,"parity first marginal");ck(P[0]+P[2]===1&&P[1]+P[3]===1,"parity second marginal")}ck(rank([even,odd])===2,"joint rank");rows.push({kind:"parity",even,odd,den:2,marginalK:1,jointK:2});
let summary={run:572,groups:rows.length,assertions:counts,total:sum(Object.values(counts)),byKind:Object.fromEntries([...new Set(rows.map(r=>r.kind))].map(k=>[k,rows.filter(r=>r.kind===k).length])),witnesses:rows.filter(r=>r.kind==="corners"&&["2,2,2","2,3,4","2,2,2,2,2,2,2,2","3,3,3,3,3"].includes(r.m.join(","))).map(({m,n,q,rank,sharedBits,freeBits,rects})=>({m,n,q,rank,sharedBits,freeBits,rects}))};
console.log(JSON.stringify(full?{...summary,rows}:summary));
