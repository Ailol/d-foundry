OPENQASM 3.0;

// [Σ · ≡] — one explicitly admitted interaction.
input uint[32] origin;
input uint[32] w;
input uint[32] delta;
input uint[32] f;
input uint[32] amRp;
input bool admit;

output uint[32] retval;
output uint[32] next_delta;
output bool accepted;

retval = w;
next_delta = delta;
accepted = false;

if (admit && (delta == (origin ^ w)) &&
    ((delta & f) == delta) && ((amRp & f) == amRp)) {
    retval = w ^ amRp;
    next_delta = delta ^ amRp;
    accepted = true;
}
