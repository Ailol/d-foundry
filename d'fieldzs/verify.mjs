import { project } from "./core.mjs";
import { field, candidate, interakt } from "../[= · ≡]/field.mjs";
import { fold } from "../[Σ · ≡]/fold.mjs";
function verify() {
 let count=0;function check(ok){if(!ok)throw Error("verification failed at "+count);count++;}
 function oracle(w,i,f){let v=w>>>0;for(let b=0;b<32;b++){const m=2**b;if((f&m)!==0)v=((i&m)!==0?v|m:v&~m)>>>0;}return v;}
 for(let w=0;w<16;w++)for(let i=0;i<16;i++)for(let f=0;f<16;f++)check(project(w,i,f)===oracle(w,i,f));
 let seed=0x63912345;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
 for(let n=0;n<100000;n++){let w=rand(),i=rand(),f=rand(),v=project(w,i,f);check(v===oracle(w,i,f));check(((v^w)&~f)===0);check(project(v,i,f)===v);}
 const init=field(0xcafe1234,0x00ff00ff);let r=init;for(let n=0;n<10000;n++){const i=rand(),a=interakt(r,i,()=>true),b=fold(r,i,()=>true);check(a.state.state===b.state.state);check(a.state.delta===((init.origin^a.state.state)>>>0));check(a.state.base===init.base&&a.state.mask===init.mask);r=a.state;}
 const closed=fold(r,init.origin,()=>true);check(closed.state.delta===0&&closed.state.state===init.origin);const hold=interakt(init,init.origin,()=>true);check(hold.state===init&&hold.residual===0);const denied=interakt(init,0,()=>false);check(!denied.accepted&&denied.state===init);check(!interakt(init,0).accepted);
 for(const x of [-1,2**32,NaN,1.5,"1"]){let rejected=false;try{project(x,0,0);}catch(e){rejected=e instanceof RangeError;}check(rejected);}
 let rejected=false;try{candidate({...init,state:init.state^0x100,delta:0x100},0);}catch(e){rejected=e instanceof RangeError;}check(rejected);
 return {assertions:count,exhaustive4:4096,random32:100000,foldEvents:10000};
}
console.log(JSON.stringify(verify(),null,2));
