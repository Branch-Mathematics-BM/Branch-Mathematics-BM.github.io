"use strict";
let seed=0x57ac901b;
function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function test(k,H){
 const S=[[H,0]];for(let a=0;a<H;a++)for(let r=0;r<=k;r++)if(a||r<k)S.push([a,r]);
 const ids=new Map(S.map((s,i)=>[s.join(),i]));
 function step([a,r],x){
   if(a===H)return S[0];if(x==="0")return [a,0];
   if(r<k&&++r===k)a++;return a===H?S[0]:[a,r];
 }
 function scan(s,w){for(const x of w)s=step(s,x);return s;}
 function tag(w){
   const [c,q]=scan([0,0],w);if(c===H)return ["H"];
   const len=w.match(/^1*/)[0].length,p=Math.min(k,len);
   if(len===w.length&&(H>1||p<k-1))return ["S",p];
   return ["Z",p,q,c];
 }
 function effect(t,[a,r]){
   if(a===H||t[0]==="H")return S[0];
   if(t[0]==="S"){const R=Math.min(k,r+t[1]),C=a+Number(r<k&&R===k);return C>=H?S[0]:[C,R];}
   const [,p,q,c]=t, C=a+c+(p===k?-Number(r===k):Number(r<k&&r+p>=k));
   return C>=H?S[0]:[C,q];
 }
 const G=["0","1"].map(x=>S.map(s=>ids.get(step(s,x).join())));
 const Q=[[S.map((_,i)=>i),""]],seen=new Set([Q[0][0].join()]),tags=new Set();
 for(let i=0;i<Q.length;i++){
   const [F,w]=Q[i],t=tag(w);tags.add(t.join());
   for(let r=0;r<S.length;r++)if(ids.get(effect(t,S[r]).join())!==F[r])throw Error("effect");
   for(let x=0;x<2;x++){
     const V=F.map(v=>G[x][v]),key=V.join();
     if(!seen.has(key)){seen.add(key);Q.push([V,w+x]);}
   }
 }
 const expected=H===1?k*k+k:k*k+(H-1)*(k+1)**2+k+1;
 if(Q.length!==expected||tags.size!==expected)throw Error("formula "+[k,H,Q.length,tags.size,expected]);
 for(let i=0;i<1000;i++){
   let w="";for(let j=0,n=rng(8*k+2);j<n;j++)w+=rng(5)?"1":"0";
   const s=S[rng(S.length)];if(scan(s,w).join()!==effect(tag(w),s).join())throw Error("raw context");
 }
 return {k,H,scan:S.length,tags:Q.length};
}
let maps=0,letters=0;const example=[];
for(let k=1;k<=11;k++)for(let H=1;H<=8;H++){
 const x=test(k,H);maps+=x.tags;letters+=2*x.tags;if(k===8&&H<=4)example.push(x);
}
console.log(JSON.stringify({parameter_pairs:88,maps,letters,random_context_checks:88000,example},null,2));
