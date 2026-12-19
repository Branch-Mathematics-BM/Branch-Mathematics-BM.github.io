'use strict';
let cases=0,minTight=0,maxTight=0,homogeneous=0;
for(const D of [4,6,8,10]){
 for(let m=0;m<=D;m++)for(let i=m;i<=D;i++)for(let j=i;j<=D;j++)for(let k=j;k<=D;k++)
 for(const w of [[1,0,0],[1,2,3],[4,1,2],[2,6,1],[1,1,1]])for(const absent of [0,1,4,9]) {
  const p=[i,j,k], W=w.reduce((x,y)=>x+y),N=W+absent;
  const X=p.reduce((z,x,h)=>z+x*w[h],0),Y=p.reduce((z,x,h)=>z+x*x*w[h],0);
  if(!X){if(m>0&&W)throw Error('zero moments');continue;}
  // Detection-law entries scaled by N*D^2: 00, 10, 01, 11.
  const t=[N*D*D-2*D*X+Y,D*X-Y,D*X-Y,Y];
  const direct=[absent*D*D,0,0,0];
  p.forEach((x,h)=>[ (D-x)*(D-x), x*(D-x), x*(D-x), x*x ].forEach((u,z)=>direct[z]+=w[h]*u));
  if(t.join()!==direct.join())throw Error('law');
  if(W*Y<X*X||m&&W*m*D>(D+m)*X-Y)throw Error('occupancy envelope');
  if(W*Y===X*X){minTight++;const u=p.filter((_,h)=>w[h]);if(!u.every(x=>x===u[0]))throw Error('Jensen equality');}
  if(W===N||m&&W*m*D===(D+m)*X-Y)maxTight++;
  if(p.filter((_,h)=>w[h]).every(x=>x===p[0]))homogeneous++;
  cases++;
 }
}
function records(absent,sites,D){
 const N=absent+sites.reduce((z,[w])=>z+w,0),Q=N*D*D;
 const law=[absent*D*D,0,0,0];
 for(const [w,x] of sites)[(D-x)**2,x*(D-x),x*(D-x),x*x].forEach((u,z)=>law[z]+=w*u);
 return {occupancy:(N-absent)/N,law:law.map(x=>x/Q)};
}
const example=[records(1,[[1,4]],8),records(0,[[4,1],[1,6]],8),records(3,[[8,1],[1,4]],4)];
if(example.some(r=>r.law.join()!==[.625,.125,.125,.125].join()))throw Error('matched example');
console.log(JSON.stringify({cases,minTight,maxTight,homogeneous,example,order:['00','10','01','11']},null,2));
