"use strict";
function score(x,k,t,mask,offset=0){
 let run=0,c=0,j=offset;
 for(const v of x){const b=v<0?((mask>>j++)&1):Number(v<=t);run=b?run+1:0;c+=Number(run===k);}
 return c;
}
function win(x,k,t){
 let l=Infinity,h=-Infinity;
 for(let b=0;b<2**x.filter(v=>v<0).length;b++){const c=score(x,k,t,b);l=Math.min(l,c);h=Math.max(h,c);}
 return [l,h];
}
function merged(rows){
 const out=[];
 for(const [l,h] of [...rows].sort((a,b)=>a[0]-b[0])){
  if(out.length&&l<=out.at(-1)[1]+1)out.at(-1)[1]=Math.max(out.at(-1)[1],h);
  else out.push([l,h]);
 }
 return out;
}
function combine(traces,L,U){
 let lo=0,hi=0;const events=new Map();
 for(const trace of traces){
  let [pl,ph]=trace[0][1];lo+=pl;hi+=ph;
  for(const [t,[l,h]] of trace.slice(1)){
   const row=events.get(t)??[0,0];row[0]+=l-pl;row[1]+=h-ph;events.set(t,row);pl=l;ph=h;
  }
 }
 const rows=[];let seeded=false;
 for(const [t,[dl,dh]] of [...events].sort(([a],[b])=>a-b)){
  if(t>U)break;
  if(t>L&&!seeded){rows.push([lo,hi]);seeded=true;}
  lo+=dl;hi+=dh;
  if(t>L)rows.push([lo,hi]);
 }
 if(!seeded)rows.push([lo,hi]);
 return merged(rows);
}
function expand(a){return a.flatMap(([l,h])=>Array.from({length:h-l+1},(_,i)=>l+i));}
function trace(x,k){return [[-Infinity,win(x,k,-1)],...[...new Set(x.filter(v=>v>=0))].sort((a,b)=>a-b).map(t=>[t,win(x,k,t)])];}
const words=[];
for(let n=1;n<=4;n++)for(let z=0;z<3**n;z++){
 let q=z;words.push(Array.from({length:n},()=>{const r=q%3;q=Math.floor(q/3);return r-1;}));
}
let queries=0, assignments=0, overwideIndependent=0;
for(let k=1;k<=3;k++){
 const traces=words.map(x=>trace(x,k));
 for(let i=0;i<words.length;i++)for(let j=0;j<words.length;j++){
  const a=words[i],b=words[j],na=a.filter(x=>x<0).length,nb=b.filter(x=>x<0).length;
  const joint=[-1,0,1].map(t=>{
   const set=new Set();
   for(let m=0;m<2**(na+nb);m++){set.add(score(a,k,t,m)+score(b,k,t,m,na));assignments++;}
   return [...set];
  });
  for(let L=-1;L<=1;L++)for(let U=L;U<=1;U++){
   const exact=[...new Set(joint.slice(L+1,U+2).flat())].sort((x,y)=>x-y);
   const got=expand(combine([traces[i],traces[j]],L,U));
   if(JSON.stringify(exact)!==JSON.stringify(got))throw Error("joint");
   const aa=expand(combine([traces[i]],L,U)),bb=expand(combine([traces[j]],L,U));
   const loose=new Set(aa.flatMap(x=>bb.map(y=>x+y)));
   if(exact.some(x=>!loose.has(x)))throw Error("independent");
   overwideIndependent+=Number(loose.size>exact.length);queries++;
  }
 }
}
const a=[0,2,0],b=[2],L=0,U=2,k=1;
console.log(JSON.stringify({queries,assignments,overwideIndependent,example:{a,b,L,U,k,individual:[combine([trace(a,k)],L,U),combine([trace(b,k)],L,U)],shared:combine([trace(a,k),trace(b,k)],L,U)}},null,2));
