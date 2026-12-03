OPENQASM 3.0;

// [= · ≡] — defined field; aligned input.
input uint[32] w;
input uint[32] gate_in;
input uint[32] f;

output uint[32] amRp;
output uint[32] candidate;
output bool unchanged;

amRp = (w ^ gate_in) & f;
candidate = w ^ amRp;
unchanged = (amRp == 0);
