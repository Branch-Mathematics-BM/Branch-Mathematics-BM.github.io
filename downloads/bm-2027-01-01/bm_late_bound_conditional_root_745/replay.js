"use strict";
const sourcePins=[{"id":"BM-REF-1199","name":"Late-bound composable Root","formula":"w≡root z ⇔ F_w=F_z on Q=R/~;  x~y ⇔ O(f_v(x))=O(f_v(y)) for every suffix v;  b_root=⌈log₂|{F_w}|⌉","domain":"Finite deterministic Branch menu with absorbing tagged rejection; reachable inputs R from a fixed initial state; arbitrary admitted prefix and suffix; self-contained fixed-width exact export with no source-word access or word-dependent side information.","meaning":"The running Seed preserves a continuation class. The independently reusable Root must preserve the transformation on all reachable continuation classes. Every exact composable code must distinguish the induced maps; their composition suffices.","example":"Identity [0,1,2] and delete-on-1 [0,⊥,2] both leave input 0 unchanged. After a cycle sends 0 to 1, the first accepts and the second rejects. One fixed-input Seed cannot encode both as interchangeable reusable blocks.","failure":"Known incoming state, narrower contexts, external history, error tolerance and variable-length codes change the lower bound. Classical minimal transition monoid attains the identical optimum; no exclusive BM expressivity or runtime claim.","source":"Frozen V1 §§2–6,8–9; Run 739 derivation and independent two-sided refinement; classical transition/syntactic monoid (Adámek et al., arXiv:1504.02694)."},{"id":"BM-REF-1205","name":"Typed finite Branch admission","formula":"K_a^o(p)_{ij}≥0; Σ_{o,j}K_a^o(p)_{ij}=1 for each i and p∈[0,1]; K_a^null=Σ_o K_a^o","domain":"Versioned finite carriers, ordered states, absorbing reject, matching policy and shared parameter identity. Weights q,qp,q(1−p), q≥0 rational.","meaning":"Validate every row as a probability law before symbolic execution; label selection retains joint mass. Partial deterministic maps enter the same engine as 0/1 matrices.","example":"Row yes: p, no: 1−p is normalized symbolically. Undefined deterministic image enters the explicit reject coordinate.","failure":"Arbitrary polynomial positivity, silent reject removal, policy changes, and external security cannot be inferred.","source":"Run 742 §§1–2; native instrument and weighted finite automata."},{"id":"BM-REF-1206","name":"Unified compiled Root and running Seed","formula":"R_w(p)=K_{a₁}^{o₁}(p)⋯K_{a_L}^{o_L}(p); x_w=x₀R_w; R_{uv}=R_u R_v","domain":"Typed rectangular kernels over Q[p], fixed declared parameter, selected observations or explicit wildcard.","meaning":"One compiled Root can be grafted onto every admitted input Seed. A running Seed stores unnormalized joint mass; order and trace remain explicit.","example":"Compile a deterministic swap twice, then apply to a later empirical Seed. The Root acts as identity including reject.","failure":"Do not normalize individual rows after selecting an outcome, equate Roots on one starting Seed, or assume minimality under narrower receivers.","source":"Run 742 §2, exact weighted path multiplication; relates to Run 739's finite Root separation."},{"id":"BM-REF-1207","name":"Exact specialization and reusable symbolic receipt","formula":"ev_r(R_u R_v)=ev_r(R_u)ev_r(R_v); ev_r(x₀R_wh)=ev_r(x₀)ev_r(R_w)ev_r(h)","domain":"Same parameter p on all stages; permitted rational r∈[0,1]; polynomial target and raw moments.","meaning":"Symbolic compilation can precede a concrete binding. Keep parameter identity, policy/version and ordered Branch definitions attached to the receipt.","example":"A pair of observed Bernoulli yes outcomes compiles p², later evaluates to 1/9 at p=1/3.","failure":"Averaging over a hidden parameter is not a ring homomorphism; new law, independent redraw or normalization requires a separate receiver contract.","source":"Run 742 §§2–3; polynomial evaluation and joint-path proof."}];
const packedSource="AFsAWwB7ACIAcwBjAGgAZQBtAGEAIgA6ACIAYgBtAC0AawBlAHIAbgBlAGwALQAwAC4AMQAiACwAIgBpAGQBCgAiAEEBGgAiAHAAbwBsAGkAYwB5AR8AcgBlAHMAZQBhAHIBBQAtAHYAMAEiAHYBEQBzAGkAbwBuAR8BGQEbAHABLwBhAG0AZQB0AREBHwBzAGgBLwBlAGQALQBwASIAcwB0AGEBRABzAQoAWwEDATQAXQB9ACwBAgEEAQYBCAEfAQ0BDwERARMBFQEXAT0BHAEeAQsBIQE+ASUBJwEpAQsBKwEtAS8BMQEzATUBNwE5ATsBCwFmAT8AcgFBAUMBRQELAUcBSQFLAU0BGwFPAVEBLAFUAVYBTgEZAVgBWgEDAQUBBwEJAQsBYAEQARIBFAEWARgBIgEdAR8AQwEiASQBJgEoASoBLAEuATAAaAEyATQBGwE2AHIBOAE6ATwBngFAAUIBRAByAUYBSAErAYMBTgFQAVIBiQBzAVcBWQFbAZABXgGTAQ4BlQFjAZgBZgGbAQsAVAGoASMBbAGhAW8BowFyAaYBdAGpAXYBrQF5Aa8BfAGxAX8BAwG1AUoBTAG4AYcBUwA6AVUBvAGLACIBjQG/AV0BkgEMAcMBYgGXAWUBmgFoACIAVAAzAZ4BzQFuACIBcAGkAXMBywGqAawBeAAiAXoBsAF+AbMBgAHdAbcBhQG5AYgB4wGKAegBjwHqAV8B7QGWAWQBmQEbAcgB8wHLAZ8BbQGiAXEBpQGnAXUBqwF3Aa4BPgIDAbIBtAGCAd8CCQHhAbsBywBzAWYAcwAyAecBvgIPAZECEQFhAhMBxgHxAR8BygH2AaAB+AH6AdECHwHUAiEB1gIBAdgBfQImAgYCKAGEAQMCCgHiAeQCLQIvAjEBhQH1Ag4BXAI1AcICNwHFAfACFgHyAfQCPQIbAc8CHQH8AiAB/wIjASMCJQHbAYEBtgIpAk0CKwIMAeUBhQJSAU4CVQIzAlcBwQHsAloB7wIVAWcCOwH1AWsCPgIcAfsB0gH9AdUCAAICAdkCBAInAmwCTAGGAboCcAJRAU4CMQJWAcAB6wGUAe4CFAHHAl4ANAJgAc4B+QHQAh4B0wAiAf4CIgHXAiQCiQJJAdwCSwHgAo8CUAHmApQCEAJZAcQCewKaAn4CnQI/AqACZAJDAmYCpgJoAqgCagIHAm0CjgILAq4CcgIyAY4CdwKWAhICWwJ8AhcAVAKcAoACYQKfAmMChAJlAqUCRgKnAkgCwAKrAioCrQGKAsYBhQKTAnYClQI2ArMCmQI6AckCUwHMAoECYgKDAkICowKGAmcBewLaAgUCqgKMAqwCxALfAQMCcwJUAscB6QJYAnkC5gI5Al0COwIZAfcCggJBAqICpAJFAogC9AKLAd4CjQJOAiwC/gI0AngClwI4AlwCfQHJAtAC6wLSAkACoQKFAkQChwJHAdoC9QJrAxAC+AJPAg0C4wKxAwECmAMDAxoB8wLqAhoCngMfAroC8AMiAvICaQMmAsEDEQJvAq4CsAMAAxcCzAK1AukCtwMIAyAC1gMMAyQCigJKAvcC3QL5AnEC+wKSAxQCyQLlAy8DGQLOAxwDNAK4AtQC7wMLAyMC2QMlAw8CCAJuAt4DUgIuA1QC/QNBAxYCywK0AugDMgNHAu0DCQMhArwC2AK+Aw4DTgMoA1ADKgNoAYwAfQBdACwBAAEAADADggAiAcsBywGMAF0DgQBbA4sDggOEA4YDiQHnA44BAAAxA4YDigOMA5QDjQOPA4UBVQOYA4IDmgBbA5YDngOTA5kDoAOMA5ADpAOLA6gDowJGA6sDjwOtA5gDqABbA50CAQAvAuoAMQO3A6UDnAOXAC8CVQOMA60AMgO+A7sDjQOoA6YDxQOPA6wDlwPEA8oDqgOvA4MDtQOIASIDigOCADMDkQPTASIALQOfA5sD3AOZA7MAMgPXARsD2wBbA+ADpAEbAcsD2gPYA88D5APhA3cD6APjA+UDrgOaA/EDsgPJA6AD9wPdA8YD+APeA/YDyAEAA6gDtQFmA+kD6wPRA9gBGwQDA8ADywQHA7gDxAO0A+0D1AOiBAoAIgQIA/wD/wOPA/QDzAQXA8sD6wQYA6sDswQFA+IDkwOCA7ED2QPjBAEEJQQiBBEBVQOSBAQEGwOaBCcD6wQkBB4D/QBbA9YEKwPqA5oENgOHBDgDxwQ1BC4DoQQYBAcD8AQ/A6cDjwPsA84DqAQdA+sDqAA0BEQD3ABbBE0ESAQfBBIECAOCA/EELAOaA60EWARWBFQEJgQPBCkEQQQTBEMEUgRGBDAEWQROBA4ESAOwBD8EUwQ3BCEDlAQ6BAIEXgRuA/ID1QRdBA0EUQPyBEwEaAR5A/UDgwR9BHgEfARsBEYEcQQNBFoEOAR2A+YEYgQNBIUEMwODBCQECwSIBEcEOwEbAuoEFARrBHQDkgSRBG8DjARhA+8BIgSWA+MEkAQTBAwEIQRCBGAD7QShBCgEnARJBGgESgOhBIcEnARcBIoElwOVBF8DlARhBLUEkwRjBHoEGgRkBI8EXwSnBLgEVAQMA5QEeQRYBHsEagS2BHQEEAS5A+MEgASOBMsElAN3BFUEPgS0AWYEogTBBIsEcAR3BKwDjwSNA+sE1gTUBBAExwQ8BN8EtwOMBIAEwgOaBNAEOQSCBL8DqQTjBCkEsQS9BNIEfgTxBFsEKgTyBC0EzATzBHcEMQRoBDIE4QT0BJoE2wOMBIUD5wSrBPUE4gT3BGkE0wQQBKMEugQgBHUE+gRyBIEEygRQBO8EegOzBOADqAUdBOcE8AT6A9IEsgS7BCgE3AT9BOsDzQTTBPkEzgQpBDoFBQS6BO0EyQULBTIEbQULBRMEzQT/BC8E6ASzBPsD8wSuBIMDgwRXASIFIwUUBS8FRAQGBQYDggTqBNMEugUEBUkE1QVHBQkFUwUUBUwEnwUABLQC6gSqBScFDwUKBOQE2gVOA+0FMAQQBVIFKwSSBVYFJgTsBUEBAASvA7wE/QTDBNcEDQVtBWwFawUiBVAFZATdBQsFHQU2AcsFWwQJBVkE5gTxBHME0wV+BCMExAWBBQ4E+QURBNkFIQUTBSwEqQPZApME6QWHBN4E+AVIBSQFQwSVBZEEKQVMAC0ExQU7BYAFmgOUBPQFFgVwBV0FKQOPBTUERgVPBKYFSgUlBVQD6QWVBXYFVAWPBIoFRQVhBJkFlwUUBJ4FugW4BacEpASSBS0FmgWoBXQFjQWQBJEFpgQCBVoEDQQnBJsFuwXHBQYEAAU8Ba8F0QS+BRsERgUyBakFdQWOBJIFZQWlBZMFcQPrBdkFlgWtBVEFlAVVBOgF0gUoBa4FCAXABSQE5QWyBaoEwAUYBQIF6gVdBaMFOgUqBQ0FHwEABfwFDASMBXUE9ASWAxwFkgVLBecDHAWeBIYEVAJ/ACIGDATVBfAGDQPZBgwFjAW/BgkFwwWuBZ0BZgSWBZ8F+gPZAxwANwPZADUFZwPtBggGIAEbBiIFxAUZBcYFbwSdBfkFbgYVBTkFcQWyBK8FNgXfBT0EyAXWBYMGNgSTBjgFxQULBjQEhAVABaEFRgXQBLoFewRlBWAFnwWGBjIAIgV+BfYFRQY7BKMEnwWyBdwF5QUQBBIGUwU3BWIFUAZKBRUFvQYaBWkGHQTRBbMGRAXhBGcGQwYxBjAFLgXpBJgE1AZdBZkFPgSJBfcGZwZuBKAEqAXrBeYGeAPjBkcF8wY/BgEFAQaABisGdQUkBgIGYQYvBWME/gZMBhQGiwOlA98FOgZyBj0FJQPrBnwE9gUXBdcD0AZJBcEGWwZWBZwFeQY6BhIBIgYOBmkFMAZdBhAGTgaHBboGOwZwBlAGawZoBp0EdAYbBpYFDQWLBq8GcwUzBQ0FzQXuBRQGhQYpBfUGbQUNBS0FXAaRBeMF1AZ5BrYF2gUhBsQGygUaBM8FdQX+BpQGkgU/BRgFcwbRBLAEaAZVBnEGXgWwBNgFzAabBtkGUgVeBgoF9AXbBgsGoQVpBksFhAYeBnYFpgUFBd8GTwZcBJIFrAZNBZsFyQUKBpEGuQYWBrsGRQYFBjwGqQVyBuQEygQVBeQE9QbvBZUDoQU4BucF/wXOBYME+QXtBLUDxwOhBhkGsgaGAQAF8gX9Bi4ETwbQBnAEAgYMBqIEGQPdBEUGfQY9BxAHIQTSBogG9QcLBx8HAgZkBycGdAasBcQHEQZsBxUHGAYqBwQGyAaXBYIFmwcGA7MGtAVYBT4HEAUcBecD2wcHBdMHPQWgBnMG6AbuA/sHJQTiBpEHDgdDBzwG3gYUBqwDzwdABkgGegcqA/sGjgW5BVQFeAdcBz8FIAVmB10GAAZ4BhwHWgXYBzIHNQdKA8UDqAEjAXYBTwBlAG4AdAAgAvMDYwAsA4UHeAOMACIAYwE6AGQAaQB0AXcAaQBuAGcAIAH+AHUAcwAgAGEBqgBhAGcHggBnARoDlgeRB3oAbwByAGQBEQAgAHMAdwBhAHAAIAB0AQYAbgAgAGcBhweQACwDlgAyB5MHlQeXB6IBRAedB58HmAeaAYQHkQAsADMHegB0AHkAcAFKB3QBLweAAGEAbAAgAQgHsQAsA+AANAd6AXwHgAE6B70HvwBpAHgAdAB1ASsHpAOWADUHtQe3B7kBBQBhB4IAIAGoA9YETQA2B9MHuABkACAH1gfYAT0ANQAsBE0ANwfeB9UBSAfYAlMANgAsADcALAA4B+kH4AfiB6ACfwPWB/AH3QOGB7YH3wfhB+sHoALQA9YAOAAsB/oBVQf8B+oH1wegBigH7gA5ACwAOQfzB/4ICQAgADYBGgfuADEDhQgXCBAH9QAgBiYH5QfwADEAMQgaB/8AIAA4ARoD1gggCAQIIggSADkIFQelA+AIGQf7B9QH9AgjCBcHkAgnBE0AMQenCDEH/QgbCCABGgflADEIQAghCDsICAfjAlMAMQgnB5EIOggGCDIIEQfjAn8IFggvADAIKgfjCAEHpQfuCAUAIggHCDMIEghBCC0AMQgfCFMIRAhcB+MIFAezB/EIKQhjCE4HoAhgCF8IGAhiCEwIPAg0CCUIBAfvB6UIcAhaCE0IPQgsCGcIYAhpCHEIRQegADIBqAhACAMIIAhUCIIBPQgCCH8IeQhyCBIAMghHCIsIOQiIACAAMghQB6UIQAe0CGoIGwAyAtAIQAgvCEMIgAhkCIIICwgOCHcIlAAyCGYIhQelCKEIjQiBCJUGJghIB6UIHwhLCK4IowiVCHQIFghhCKgIfAhACDgIrQhbCGsAIAAzCIQIrAisCJQAMwE9CLoIpwibCCMAMwJTCCcIAwhZCMEIGwAzCJcIFwelB8QIzQgSADMIVgjSCMgIpQhBCJgIyAhmCBYIOAh4CNQIzgYmCBYI7AjICHQIsgjYCJMI2wfYADMIfAfbCIwI6QgSADQIxQiGCMAIeggjADQBPQjwCBgItQj5B9gANAJTB+UIvwiUADQH9whXCLMJDALQCPAILwkFCP8I+gYoCPAIhgfyCPMIAAiqCHYIhwkcACAANAixCCcJFAkMCHQI9wjTCRYJBwi9CMYJIAiiCMIANQjFCDkHpQgPCSEANQkCCCcJBAiUADUH7QizCMwJMAgbADUJDgfcCTwJEgiSCRUIjgfYADUGKAhACBgI/glKCAoIZgiyCIYJSQivADUI6wfmCUAItgkxCHQH5QgNCS8JXAlCCS0AMQgDCIMIlAAwB4kAbAe+AG8AdQB0B3wBQgFTCGcETQjaCUEINAlqCWwJbglwAYgALAkKB8IJUAivADIJeAAgCW0JbwBvCXEILQfwCJAIyAmDCYUJewlyB/gHwgiaCXYI+gmNCXoJhwl8CIsInQk8CZYJhgmICHUIDQAyB9IJIQA2CZ0JjwhuB8IJKglRCBwJpgmYCXIIHgfCB+gJIQA4Ca0JnwhJB8IJGwmUB9gAOQm1CXwIUQfCCTYJughsCWkHvQl5CZ4JfAjwBE0IxAiUCCAJvQmvCJgHswmACLcIOQnOCDYIxgjPCcwAMwnVCHUJNAjWCcwANAnbCCcH7gjdCcwANQnbCMsAMwmjCcIAIAAxCaUJxQmECZcJtghoCeQJIQhgCecIdwezCaoIrwllCfcH8AAzCbIJ6wAxCbwJ7wmOCa4IJgk/CJYIqAnECWsJ8AnHCc8JZQezCbkJYggjADIAMQnhCfMJdQoTCI8JggoECfEJyAiLCPUIqAnaCh0KDghfCQoI6AkrCIIJ4AokCacJfQguB+YJ0gjCCaIJ9wgNCQgIqAnuCgwKBQmfCKsJDQioADcJ2wjwB/AANAoZCQYIggm0CiwKBgncCkIJ6goaB+wKAwo5Ch4KDwl0CfoItwjECdsIQgfmCgAKTQf2ChYKSAmfCMsANAoSCkUIwwocClAKJQh9CAMANAnBClsIwwojCmYKLQgWA4UJMgjICisKbwpJCIsJOAjgCfcI4ghBCOQKewRNCT0IyAo/Cl4JvgkPCUMI7gpACToJfQpECikIwwpPCcYKLQj3CUwJDAoLCpAKSQflCmkKWgpjCQEKiQn4CWUJDAplCpYKOwlaADUKVAjCCQ0KFwntCX0KmgqNCkMKnQk0ADUKYgqtCeYKhAlyCRkHpQqyCasANAo4CqIJfAmwADUKawqbCoMKdgmfCRMIBAooCroKRwrECZkJWgA2CjEIGwpqClcIxgkjCTwKlQoNCi0InwgECVYItwk4Cq8IGAq5CVcKoQrXCkkIywA2CZMKbAlDChcKgApMCmMANQp1Cr0KtgiLADYKjAmrCUwK0gjYADYK7AqNCqUKnQjSCvQJVwrDCvAILQfcCqYJQgrKCwIKLggNADYKrAr1Co8K4wqjChAJZwkhCWkAZwB1AR0HuQB3B5QBHglzCAQK4AnTB6ELFgeWB+ALGQeVCD8KzQrBCo0JggsVCxcLIwsaCYkH7wrICK8J2gsrCyIAIAskCxsJkQA3Cs8JAAsgCywLNgsuCGcIAwA3CtsJMQs9CzULNwgtCA0ANwrnCmMJpQs0CxgLQApxB+8K/wi3Cj8LTwstCyUKLgfwADcK+gmrCbQLVws/C1kJtwA3CwUIIwm8C2ALSAncA+AANwsMCfsLFAshC1ALWQnJB+8LHgjCCc0LaAtACEAIHgsoCasJ1At4C3IJtwA4CzEJ0wszC3ALWAsbCb8AOAs7CF0J4At/CzgJDwA4C0QIPQnmC44IXwfwADgLTAqNCe0LRgtxC48IAwn0CgELVguGC2ELiAn4ADgLVAt2C18LowtpB+4LlwtdCfsLZwurC0AIJwuXB90Diw==";
function unpack(s){let A="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",b=[];for(let i=0;i<s.length;i+=4){let a=A.indexOf(s[i]),c=A.indexOf(s[i+1]),d=A.indexOf(s[i+2]),e=A.indexOf(s[i+3]);b.push((a<<2)|(c>>4));if(d>=0)b.push(((c&15)<<4)|(d>>2));if(e>=0)b.push(((d&3)<<6)|e)}let d=Array.from({length:256},(_,i)=>String.fromCharCode(i)),codes=[];for(let i=0;i<b.length;i+=2)codes.push(b[i]*256+b[i+1]);let w=d[codes[0]],out=w;for(let x of codes.slice(1)){let v=d[x]??(x===d.length?w+w[0]:null);if(v===null)throw Error("invalid LZW");out+=v;d.push(w+v[0]);w=v}return out}
let [sourceTypes,sourceMatrices,sourceRows]=JSON.parse(unpack(packedSource));
let checks=0,divisions=0,gcdSteps=0,pairChecks=0,futureSteps=0,probes=0,zeroFuture=0,restores=0,endpointMaskNeeded=0;
function ck(x,m="assert"){checks++;if(!x)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("division by zero");if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const read=s=>Q(...s.split("/")),q0=Q(0),q1=Q(1),half=Q(1,2),qa=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qn=a=>Q(-a[0],a[1]),qs=(a,b)=>qa(a,qn(b)),qm=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qd=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),qe=(a,b)=>a[0]===b[0]&&a[1]===b[1],qt=a=>a[1]===1n?String(a[0]):a.join("/");
const rng=n=>Array.from({length:n},(_,i)=>i),P0=[q0],P1=[q1],P=[q0,q1],N=[q1,Q(-1)];
function trim(a){while(a.length>1&&a.at(-1)[0]===0n)a.pop();return a}
const pz=a=>a.length===1&&a[0][0]===0n,pa=(a,b)=>trim(rng(Math.max(a.length,b.length)).map(i=>qa(a[i]??q0,b[i]??q0))),pn=a=>a.map(qn),ps=(a,b)=>pa(a,pn(b)),scale=(a,c)=>trim(a.map(x=>qm(x,c))),pe=(a,b)=>a.length===b.length&&a.every((x,i)=>qe(x,b[i]));
function pm(a,b){if(pz(a)||pz(b))return P0;let c=rng(a.length+b.length-1).map(()=>q0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=qa(c[i+j],qm(x,y))));return trim(c)}
const power=(p,n)=>rng(n).reduce(x=>pm(x,p),P1),pt=p=>p.map(qt),vt=x=>x.map(pt),pv=x=>x.map(p=>trim(p.map(read))),sumP=x=>x.reduce(pa,P0),nonzero=x=>!x.every(pz),key=x=>JSON.stringify(x);
function evalP(a,p){let x=q0;for(let i=a.length-1;i>=0;i--)x=qa(qm(x,p),a[i]);return x}
function divmod(a,b){if(pz(b))throw Error("zero polynomial divisor");let q=P0,r=a;while(!pz(r)&&r.length>=b.length){let t=qd(r.at(-1),b.at(-1)),k=r.length-b.length,u=[...rng(k).map(()=>q0),t];q=pa(q,u);let z=ps(r,pm(u,b));ck(pz(z)||z.length<r.length,"division degree");r=z;divisions++}ck(pe(a,pa(pm(q,b),r)),"division identity");return [q,r]}
function monic(p){return pz(p)?P0:scale(p,qd(q1,p.at(-1)))}
function pgcd(a,b){while(!pz(b)){let r=divmod(a,b)[1];a=b;b=r;gcdSteps++}return monic(a)}
function vectorGcd(x){return x.reduce((g,p)=>pgcd(g,p),P0)}
function flags(x){let s=sumP(x);return [q0,q1].map(p=>evalP(s,p)[0]!==0n)}
function canonical(x){
 if(!nonzero(x))return {receipt:{u:null,ends:[false,false]},factor:P0};
 let g=vectorGcd(x),u=x.map(p=>{let [q,r]=divmod(p,g);ck(pz(r),"gcd divides");return q});
 let t=evalP(sumP(u),half);ck(t[0]!==0n,"source-valid interior evidence");
 u=u.map(p=>scale(p,qd(q1,t)));let factor=scale(g,t);
 ck(pe(vectorGcd(u),P1),"primitive");ck(qe(evalP(sumP(u),half),q1),"normalization");ck([q0,q1].every(p=>evalP(sumP(u),p)[0]>0n),"primitive endpoint positive");
 ck(x.every((p,i)=>pe(p,pm(factor,u[i]))),"restore full mass");restores++;
 let end=flags(x);ck(end.every((ok,i)=>ok===(evalP(factor,i?q1:q0)[0]!==0n)),"factor flags");
 return {receipt:{u,ends:end},factor}
}
function receiptText(r){return {u:r.u&&vt(r.u),ends:r.ends}}

function receiptKey(r){return key(receiptText(r))}
function integerPack(r){
 if(!r.u)return null;
 let flat=r.u.flat(),D=flat.reduce((d,a)=>d*a[1]/gcd(d,a[1]),1n),content=flat.reduce((g,a)=>gcd(g,a[0]*(D/a[1])),0n);
 let u=r.u.map(p=>p.map(a=>String(a[0]*(D/a[1])/content)));
 let mask=(r.ends[0]?1:0)+(r.ends[1]?2:0);
 return [mask,u]
}
function unpackReceipt(x){if(x===null)return {u:null,ends:[false,false]};let u=pv(x[1]),t=evalP(sumP(u),half);return {u:u.map(p=>scale(p,qd(q1,t))),ends:[!!(x[0]&1),!!(x[0]&2)]}}

function posterior(x,p){let y=x.map(a=>evalP(a,p)),z=y.reduce(qa,q0);if(z[0]===0n)return null;ck(y.every(a=>a[0]>=0n)&&z[0]>0n,"valid mass");return y.map(a=>qt(qd(a,z)))}
function postReceipt(r,p){if(!r.u||(qe(p,q0)&&!r.ends[0])||(qe(p,q1)&&!r.ends[1]))return null;return posterior(r.u,p)}
function cross(x,y){if(!nonzero(x)||!nonzero(y))return !nonzero(x)&&!nonzero(y);for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)if(!pe(pm(x[i],y[j]),pm(x[j],y[i])))return false;return true}
function compare(x,y,a,b){let old=cross(x,y)&&key(flags(x))===key(flags(y));ck(old===(receiptKey(a)===receiptKey(b)),"cross-product oracle");pairChecks++}
function matrix(branch){
 let out=branch.output.states.length+1;
 return branch.rows.map(row=>{let M=rng(out).map(()=>P0);for(let e of row)if(branch.label===null||branch.label===e.label){let w=scale(e.mode==="p"?P:e.mode==="notp"?N:P1,read(e.q));M[e.to]=pa(M[e.to],w)}return M})
}
function matvec(x,M){return M[0].map((_,j)=>x.reduce((r,p,i)=>pa(r,pm(p,M[i][j])),P0))}
function typeKey(t){return key(t)}
function graft(r,branch,current){
 ck(typeKey(current)===typeKey(branch.input),"typed input");
 let M=matrix(branch);if(!r.u)return {u:null,ends:[false,false]};
 let c=canonical(matvec(r.u,M)).receipt;
 if(c.u){let e=c.ends.map((v,i)=>v&&r.ends[i]);if(key(c.ends)!==key(e))endpointMaskNeeded++;c.ends=e}
 return c
}
function numericNext(x,branch,p){let y=rng(branch.output.states.length+1).map(()=>q0);
 for(let i=0;i<x.length;i++)for(let e of branch.rows[i])if(branch.label===null||e.label===branch.label){
  let w=qm(read(e.q),e.mode==="p"?p:e.mode==="notp"?qs(q1,p):q1);y[e.to]=qa(y[e.to],qm(x[i],w))
 }return y
}
function normalizeNum(x){let Z=x.reduce(qa,q0);return Z[0]===0n?null:x.map(a=>qt(qd(a,Z)))}
function moments(post,p){if(post===null)return null;let x=post.map(read),h=x.map((_,i)=>qa(Q(i-1),qm(Q(i%3-1),p))),M1=x.reduce((s,u,i)=>qa(s,qm(u,h[i])),q0),M2=x.reduce((s,u,i)=>qa(s,qm(u,qm(h[i],h[i]))),q0);return [qt(M1),qt(qs(M2,qm(M1,M1)))]}
let seed=7452027;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
let newType=(id,n)=>({schema:"bm-kernel-0.1",id,policy:"research-v0",version:"1",parameter:"shared-p",states:rng(n).map(i=>"s"+i)});
let entry=(to,label,mode="const",q="1")=>({to,label,mode,q});
function suffix(t,variant){
 let b=[],curr=t;
 for(let i=0;i<variant+1;i++){let out={...curr,id:"future-"+t.id+"-"+variant+"-"+i,states:rng(1+rand(4)).map(j=>"s"+j)},m=out.states.length,n=curr.states.length;
  let label=variant===0?null:variant===1?(i===0?"yes":null):[null,"no","@reject","yes"][rand(4)];
  let rows=rng(n).map(()=>{let j=rand(m+1),k=rand(m+1),l=j===m?"@reject":rand(2)?"yes":"no",r=k===m?"@reject":rand(2)?"yes":"no";
   return i===0&&variant===0?[entry(j,j===m?"@reject":"ok")]:[entry(j,l,"p"),entry(k,r,"notp")]});
  rows.push([entry(m,"@reject")]);b.push({input:curr,output:out,rows,label});curr=out
 }return b
}

const shape=(n,m)=>rng(n).map(()=>rng(m).map(()=>P0)),mt=M=>M.map(vt),mp=M=>M.map(pv);
const mask=x=>(nonzero(x)?2:0)+(flags(x)[0]?1:0)+(flags(x)[1]?4:0);
function rankClass(M){let a=M.find(nonzero);return !a?0:M.every(b=>!nonzero(b)||cross(a,b))?1:2}
function root(M){
 let k=rankClass(M);if(k===0)return [0];
 if(k===1){let u=canonical(M.find(nonzero)).receipt;return [1,integerPack({u:u.u,ends:[true,true]})[1],M.map(mask)]}
 let r=canonical(M.flat()).receipt;return [2,...integerPack(r)]
}
function representative(r,n,m){
 if(!r[0])return shape(n,m);
 if(r[0]===1){let u=pv(r[1]);return r[2].map(s=>u.map(x=>s&2?pm(x,pm(s&1?P1:P,s&4?P1:N)):P0))}
 let u=pv(r[2]),f=pm(r[1]&1?P1:P,r[1]&2?P1:N);
 return rng(n).map(i=>u.slice(i*m,(i+1)*m).map(x=>pm(x,f)))
}
function mixtures(M){let a=M.slice();for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)a.push(M[i].map((p,k)=>pa(p,M[j][k])));return a}
function exactOracle(M,N){let a=mixtures(M),b=mixtures(N);return a.every((x,i)=>cross(x,b[i])&&mask(x)===mask(b[i]))}
function numericOracle(M,N){
 let D=Math.max(...M.flat().map(p=>p.length-1),...N.flat().map(p=>p.length-1)),a=mixtures(M),b=mixtures(N);
 let ps=[q0,q1,...rng(2*D+1).map(i=>Q(i+1,2*D+2))];
 return a.every((x,i)=>ps.every(p=>key(posterior(x,p))===key(posterior(b[i],p))))
}
function rowKey(M){return key(M.map(x=>integerPack(canonical(x).receipt)))}
function compactFull(M){if(!rankClass(M))return null;return M.map(r=>r.flatMap((x,i)=>pz(x)?[]:[[i,pt(x)]]))}
function postM(M,N){return M.map(x=>matvec(x,N))}
function numericMat(x,M,p){return M[0].map((_,j)=>x.reduce((s,a,i)=>qa(s,qm(a,evalP(M[i][j],p))),q0))}
let items=[];
for(let [name,i,j,k] of sourceRows){let input=sourceTypes[i],output=sourceTypes[j],M=shape(input.states.length+1,output.states.length+1),raw=sourceMatrices[k];
 ck(M.length===raw.length,"source rows");for(let [i,row] of raw.entries())for(let [j,p] of row)M[i][j]=pv([p])[0];
 ck(key(compactFull(M)??M.map(()=>[]))===key(raw),"source sparse reconstruction");
 items.push({name,input,output,M,source:true})
}
ck(items.length===146,"source fixture count");
let T=newType("late-bound-control",3),add=(name,M)=>items.push({name,input:T,output:T,M,source:false});
let Z=shape(4,4),U=shape(4,4);U[0][0]=[half];U[1][1]=[half];
let V=U.map(r=>r.slice());V[1][1]=[Q(1,4)];
let W=shape(4,4);W[0]=[P,[half],P0,P0].map(x=>scale(x,half));W[1]=W[0].map(x=>scale(x,half));let W2=W.map(r=>r.slice());W2[1]=W[1].map(x=>scale(x,half));
let E=U.map(r=>r.map(x=>pm(x,P))),F=U.map(r=>r.map(x=>pm(x,N))),G=U.map(r=>r.map(x=>pm(x,pm(P,N))));
for(let [name,M] of [["zero",Z],["rank2 original",U],["rank2 different scale",V],["rank1 original",W],["rank1 different scale",W2],["rank2 endpoint p",E],["rank2 endpoint 1-p",F],["rank2 both endpoints",G],["rank2 p squared",E.map(r=>r.map(x=>pm(x,P)))]])add(name,M);
let H=shape(4,4);H[0]=[P,P0,P0,P0];H[1]=[P0,N,P0,P0];add("rank change at endpoints",H);
let I=shape(4,4);I[0]=[P0,P,P0,P0];I[1]=[P0,N,P0,P0];add("rank1 row-specific endpoint",I);add("rank1 both endpoint",I.map(r=>r.map(x=>pm(x,P))));
for(let j=0;j<36;j++){
 let rank=j%3===0?1:2,base=rng(3).map(()=>scale(pm(power(P,rand(3)),power(N,rand(3))),Q(1,8)));
 let M=shape(4,4);for(let i=0;i<3;i++){let f=scale(pm(power(P,rand(2)),power(N,rand(2))),Q(1,2+rand(3)));
 M[i]=[...base.map(x=>pm(x,f)),P0];if(rank===2&&i===1)M[i]=[P0,scale(f,half),P0,P0];if(i===2&&j%4===0)M[i]=rng(4).map(()=>P0)}
 for(let [nm,f] of [["base",P1],["p",P],["p2",pm(P,P)],["notp",N],["both",pm(P,N)],["half",[half]]])add("family "+j+" "+nm,M.map(row=>row.map(x=>pm(x,f))));
 add("family "+j+" relative scale",M.map((row,i)=>row.map(x=>i===1?scale(x,half):x)))
}
let groups=new Map(),records=[],stats={source:146,generated:items.length-146,rank:[0,0,0],sourceRank:[0,0,0],fullBytes:0,receiptBytes:0,sourceFullBytes:0,sourceReceiptBytes:0,wins:0,losses:0,ties:0,sourceWins:0,sourceLosses:0,sourceTies:0},probesP=[q0,Q(1,7),half,Q(5,6),q1];
let groupResults=[],future=[],numericPairs=0;
for(let o of items){let M=o.M,r=root(M),rep=representative(r,M.length,M[0].length);
 ck(key(root(rep))===key(r),"canonical roundtrip");ck(exactOracle(M,rep),"representative symbolic");ck(numericOracle(M,rep),"representative interpolation");
 let full=compactFull(M),bytes=key(full).length,rb=key(r).length,k=key([o.input,o.output]),a=groups.get(k)??[];groups.set(k,a);let rec={name:o.name,input:o.input,output:o.output,source:o.source,full,receipt:r,bytes:[bytes,rb]};
 records.push(rec);a.push({...o,r,rep,full,rowOnly:rowKey(M)});stats.rank[r[0]]++;stats.fullBytes+=bytes;stats.receiptBytes+=rb;stats.wins+=rb<bytes;stats.losses+=rb>bytes;stats.ties+=rb===bytes;
 if(o.source){stats.sourceRank[r[0]]++;stats.sourceFullBytes+=bytes;stats.sourceReceiptBytes+=rb;stats.sourceWins+=rb<bytes;stats.sourceLosses+=rb>bytes;stats.sourceTies+=rb===bytes}
 // Representative may not be a valid probability kernel, but all nonzero coordinates must be nonnegative.
 for(let p of probesP){for(let x of M){let z=x.map(a=>evalP(a,p));ck(z.every(v=>v[0]>=0n)&&z.reduce(qa,q0)[0]<=z.reduce(qa,q0)[1],"native selected mass bound")}}
}
let totals={groups:groups.size,full:0,conditional:0,rowOnly:0,rowFalseMerges:0,fullBits:0,receiptBits:0,sourceGroups:0,sourceFull:0,sourceConditional:0,sourceFullBits:0,sourceReceiptBits:0};
for(let [k,g] of groups){
 let uniq=[...new Map(g.map(a=>[key(a.full),a])).values()],C=new Set(g.map(a=>key(a.r))),B=new Map();
 for(let a of g){let b=B.get(a.rowOnly)??new Set();B.set(a.rowOnly,b);b.add(key(a.r))}
 for(let i=0;i<uniq.length;i++)for(let j=i;j<uniq.length;j++){
 let a=uniq[i],b=uniq[j],eq=key(a.r)===key(b.r),oracle=exactOracle(a.M,b.M);ck(eq===oracle,"pair mixture oracle");pairChecks++;
 // Degree-certified point oracle on all canonical collisions, all row-only collisions, and deterministic sample.
 if(eq||a.rowOnly===b.rowOnly||(i*37+j*19)%53===0){ck(eq===numericOracle(a.M,b.M),"point receiver oracle");numericPairs++}
 }
 let h=g.filter(o=>o.source),sf=new Set(h.map(a=>key(a.full))).size,sc=new Set(h.map(a=>key(a.r))).size,bits=n=>n?Math.ceil(Math.log2(n)):0,loss=[...B.values()].reduce((s,b)=>s+b.size-1,0);
 let S={input:g[0].input,output:g[0].output,items:g.length,full:uniq.length,conditional:C.size,rowOnly:B.size,rowFalseMerges:loss,fullBits:bits(uniq.length),receiptBits:bits(C.size),sourceFull:sf,sourceConditional:sc,sourceFullBits:bits(sf),sourceReceiptBits:bits(sc)};
 ck(S.receiptBits<=S.fullBits,"dictionary width");
 totals.full+=S.full;totals.conditional+=S.conditional;totals.rowOnly+=S.rowOnly;totals.rowFalseMerges+=loss;totals.fullBits+=S.fullBits;totals.receiptBits+=S.receiptBits;totals.sourceGroups+=!!h.length;totals.sourceFull+=sf;totals.sourceConditional+=sc;totals.sourceFullBits+=S.sourceFullBits;totals.sourceReceiptBits+=S.sourceReceiptBits;groupResults.push(S);
 // Each admitted suffix is generated once per type pair. Compare both live representations on arbitrary late-bound mixtures.
 let words=rng(3).map(i=>suffix(g[0].output,i));
 for(let o of g){let rs=[];for(let [wi,word] of words.entries()){let A=o.M,R=o.rep,stages=[];for(let b of word){
 let N=matrix(b),next=postM(A,N),Nr=postM(R,N),q=root(next),qr=root(Nr);ck(key(q)===key(qr),"right composition");ck(exactOracle(next,Nr),"suffix polynomial oracle");
 let x=rng(A.length).map(i=>Q(i+1,A.length*(A.length+1)/2)),values=[];
 for(let p of probesP){let a=numericMat(x,next,p),r=numericMat(x,Nr,p),prior=numericMat(x,A,p),literal=numericNext(prior,b,p);ck(key(a.map(qt))===key(literal.map(qt)),"literal path");ck(key(normalizeNum(a))===key(normalizeNum(r)),"arbitrary prior suffix");probes++;values.push([qt(p),normalizeNum(a)])}
 A=next;R=representative(qr,Nr.length,Nr[0].length);futureSteps++;zeroFuture+=!q[0];stages.push({receipt:q,full:compactFull(A),values})}
 rs.push({word:wi,stages})}future.push({name:o.name,input:o.input.id,output:o.output.id,words:rs})}
 S.suffixes=words;
}
ck(rowKey(U)===rowKey(V)&&key(root(U))!==key(root(V)),"basis posterior insufficient");
ck(key(root(W))===key(root(W2))&&key(compactFull(W))!==key(compactFull(W2)),"rank1 likelihood distinction");
ck(key(root(E))===key(root(E.map(r=>r.map(x=>pm(x,P))))),"p squared same support");
ck(new Set([U,E,F,G].map(M=>key(root(M)))).size===4,"global endpoint flags");
let mix=[half,half,q0,q0],p=half,post=M=>normalizeNum(numericMat(mix,M,p));ck(key(post(U))===key(["1/2","1/2","0","0"])&&key(post(V))===key(["2/3","1/3","0","0"]),"mixed prediction");
let result={run:745,sourceReplay:{run:742,fixtures:146,checks:34526},sourcePins:sourcePins.map(c=>c.id),checks,divisions,gcdSteps,restores,pairChecks,numericPairs,futureSteps,zeroFuture,probes,...stats,...totals,controls:{rank2BasisAlias:true,rank2Mixed:[post(U),post(V)],rank1ScaleErased:true,globalEndpointPatterns:4,rankChangeAtEndpoints:true}};
console.log(JSON.stringify(process.argv.includes("--full")?{...result,sourcePins,sourceTypes,sourceMatrices,sourceRows,records,groups:groupResults,future}:result));

