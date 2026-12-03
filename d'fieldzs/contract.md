# Field contract — mbips & Interakt’

The field is the calm ground (`#0D121E`); mbips is the outside presentation. OpenQASM 3.0 is the minimum execution notation. No JavaScript runtime or module bridge is supplied.

## Registers

All word registers are unsigned 32-bit. The base is a conserved visual reference, independent of the lane. The input is already aligned.

- `[= · ≡]/field.qasm`: `amRp = (w ^ gate_in) & f`; `candidate = w ^ amRp`.
- `[Σ · ≡]/fold.qasm`: validate the existing net displacement and residual mask, then on explicit admission return `retval = w ^ amRp` and `next_delta = delta ^ amRp`.

The caller owns provenance, register synchronization, freshness and policy. A caller must not substitute a different residual or mask between proposal and commit. Denial returns the input word and displacement unchanged. Zero residual means logical hold, not zero physical switching. The net XOR displacement is not an event log. Biochain remains proposed, not implemented.

## Verification

Expected vector: origin = w = 0x1234, delta = 0, gate_in = 0x000F, f = 0x000F. The field produces amRp = 0x000B and candidate = 0x123F. Admitted fold returns retval = 0x123F, next_delta = 0x000B, accepted = true. Denied fold returns the original word and displacement. A second admitted proposal with gate_in = 0x1234 returns to origin and zero displacement.

Sources are written against the [OpenQASM 3.0 classical instructions](https://openqasm.com/versions/3.0/language/classical.html). No QASM parser, execution backend or hardware verification was available for this migration. Previous JavaScript test counts do not establish QASM runtime correctness. Backend support for classical input/output and control flow must be confirmed.
