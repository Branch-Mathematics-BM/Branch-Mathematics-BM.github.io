
const ck=(v,m)=>{if(!v)throw Error(m)};
const states=m=>Array.from({length:6},(_,i)=>i).filter(i=>m&(1<<i));
const GOAL=1<<4, BAD=1<<5;
// Four live worlds X0,X1,Y0,Y1; world 4 original/goal; world 5 failed.
function branches(rows,obs,B,a){
 let out=new Map();
 for(const s of states(B)){
  const m=rows[s][a];if(!m)return []; // action is not valid in every possible world
  for(const t of states(m))out.set(obs[t],(out.get(obs[t])??0)|(1<<t));
 }
 return [...out.values()];
}
function rank(rows,obs){
 const d=Array(64).fill(Infinity);d[GOAL]=0;
 for(let k=1;k<64;k++){
 let changed=false;
 for(let b=1;b<64;b++)if(!Number.isFinite(d[b])&&!(b&BAD)&&
  rows[0].some((_,a)=>{const v=branches(rows,obs,b,a);return v.length&&v.every(q=>d[q]<k);})){
   d[b]=k;changed=true;
 }
 if(!changed)break;
 }
 return d;
}
// Independent bounded tree oracle: use explicit hidden-world histories.
function tree(rows,obs,initial,h){
 function go(hist,h){
  if(hist.every(p=>p.at(-1)===4))return true;
  if(h===0||hist.some(p=>p.at(-1)===5))return false;
  for(let a=0;a<rows[0].length;a++){
   if(hist.some(p=>!rows[p.at(-1)][a]))continue;
   const leaves={};
   for(const p of hist)for(const t of states(rows[p.at(-1)][a]))(leaves[obs[t]]??=[]).push([...p,t]);
   if(Object.values(leaves).every(q=>go(q,h-1)))return true;
  }
  return false;
 }
 return go(states(initial).map(s=>[s]),h);
}
const visible=[0,1,2,3,4,5],hidden=[0,0,1,1,2,3];
const term=[[16,16,16],[32,32,32]];
const lock=[[12,3,0],[16,3,0],[16,12,0],[3,12,0],...term];
ck(rank(lock,visible)[1]===Infinity,"changing grant trap");
const freeze=[[4,1,0],[16,2,0],[16,4,0],[2,8,0],...term];
ck(rank(freeze,visible)[1]===2&&rank(freeze,visible)[8]===2,"each fixed mode has a path");
const probe=[[16,32,4],[32,16,8],[16,32,4],[32,16,8],...term];
ck(rank(probe,visible)[1]===1&&rank(probe,visible)[2]===1,"visible");
ck(rank(probe,hidden)[3]===Infinity,"probe hidden");
ck(rank(probe,[0,0,1,2,3,4])[3]===2,"authorized distinguishing probe");
let cases=0,strict=0;
for(let i=0;i<256;i++){
 const rows=Array.from({length:4},(_,s)=>{
  const flip=i>>s&1, alternate=i>>(s+4)&1,group=s<2?3:12,other=15^group;
  return [flip?GOAL:other,alternate?(1<<(s^1)):group];
 }).concat([[16,16],[32,32]]);
 const rv=rank(rows,visible),rh=rank(rows,hidden);
 for(const [ob,r,bs] of [[visible,rv,[1,2,4,8]],[hidden,rh,[1,2,3,4,8,12]]]){
 for(const b of bs)for(let h=0;h<=4;h++){ck((r[b]<=h)===tree(rows,ob,b,h),"bounded oracle");cases++;}
 }
 if((Number.isFinite(rv[1])&&Number.isFinite(rv[2]))&&!Number.isFinite(rh[3]))strict++;
}
const result={games:256,cases,visibleButNotHidden:strict};

console.log(result);
