'use strict';
// Algebraic toy lens. Deflection samples in rational units, not a physical fit.
let identityChecks=0, staleSourceChanges=0, twoPlaneChecks=0;
const S=(x,y)=>3*x*x+2*x*y+5*y*y+7*x-11*y+13;
for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++) {
  const ax=2*x+y,ay=x-3*y;
  const bx=x-ax,by=y-ay;
  for(const [p,q] of [[1,4],[1,2],[3,4],[1,1],[5,4],[2,1]]) {
    // q times the transformed source-plane coordinate.
    const tx=q*x-(p*ax+(q-p)*x),ty=q*y-(p*ay+(q-p)*y);
    // S_lambda evaluated at (tx/q,ty/q) with common denominator p^2.
    const adjusted=3*tx*tx+2*tx*ty+5*ty*ty+p*(7*tx-11*ty)+13*p*p;
    if(tx!==p*bx||ty!==p*by||adjusted!==p*p*S(bx,by))throw Error('alias');
    const stale=3*tx*tx+2*tx*ty+5*ty*ty+q*(7*tx-11*ty)+13*q*q;
    if(p!==q&&stale!==q*q*S(bx,by))staleSourceChanges++;
    identityChecks++;
  }
}
for(let w1=1;w1<=12;w1++)for(let w2=1;w2<=12;w2++)
for(let off=-7;off<=7;off++) {
  if(w1===w2||off===0)continue;
  // Compare the two required sheet strengths off/w1 and off/w2 by cross multiplication.
  if(off*w1===off*w2)throw Error('two plane common affine sheet');
  twoPlaneChecks++;
}
console.log(JSON.stringify({identityChecks,staleSourceChanges,twoPlaneChecks},null,2));
