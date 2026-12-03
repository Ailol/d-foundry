function word(x) { if (!Number.isInteger(x)||x<0||x>0xffffffff) throw new RangeError("expected uint32"); return x; }

function project(w,i,f) { word(w);word(i);word(f);return (w^((w^i)&f))>>>0; }

function field(origin,mask) { return Object.freeze({base:0x0d121e,origin:word(origin),mask:word(mask),state:origin,delta:0}); }

function inspect(r) { if(!r||r.base!==0x0d121e)throw new RangeError("base");for(const k of ["origin","mask","state","delta"])word(r[k]);if(r.delta!==((r.origin^r.state)>>>0)||((r.delta&~r.mask)>>>0)!==0)throw new RangeError("invariant"); }

function candidate(r,i) { inspect(r);const state=project(r.state,i,r.mask),residual=(r.state^state)>>>0;const next=Object.freeze({base:r.base,origin:r.origin,mask:r.mask,state,delta:(r.delta^residual)>>>0});inspect(next);return Object.freeze({next,residual,unchanged:residual===0}); }

function interakt(r,i,admit) { const c=candidate(r,i);if(typeof admit!=="function"||admit(c)!==true)return Object.freeze({accepted:false,state:r});return Object.freeze({accepted:true,state:c.unchanged?r:c.next,residual:c.residual}); }

export { project, field, candidate, interakt };
