# Notes on the two-phase solver

Kociemba's two-phase algorithm splits the search for a solution into two stages so that
a problem that is far too large to enumerate at once becomes tractable. In the first
phase the solver only cares about orientation and slice placement: it searches for a
sequence of ordinary face turns that brings the cube into a smaller, well-defined
subgroup known as G1. Entering G1 means the corner and edge orientations are solved and
the middle-slice edges are back in their slice, so the remaining state can be expressed
with far fewer coordinates. That reduction is what makes the second phase cheap.

Once a phase-one path reaches G1, the second phase takes over. It is allowed only a
restricted set of moves, the ones that keep the cube inside G1, so the search never
leaves the subgroup it just worked to reach. For each boundary state found in phase
one, phase two searches this restricted space for a short completion back to the solved
cube. The driver keeps going after the first solution it finds and records shorter ones
it encounters, up to a fixed maximum length, so the answer it returns is the shortest
one it discovered rather than merely the first.

The search is deliberately bounded by a count of search nodes instead of by elapsed
time. A time limit would make the result depend on machine speed, background load and
scheduling jitter, so two runs on the same cube could return different solutions or
even different lengths. Counting nodes makes the amount of work identical for a given
input: the same traversal is explored in the same order on every machine, and the output
is byte-for-byte reproducible. This determinism is what lets the grader compare runs
reliably, while the fixed budget still puts a predictable ceiling on the work done for
each cube.

Scoring rewards solutions that are close to par, where par is the reference length for
an instance, typically the best or optimal solution length. A submission is measured by
how many moves its answer uses relative to that par: a solution that matches par scores
well, and each additional move beyond par reduces the score, while a solution that beats
par scores even higher. Because the solver keeps searching for shorter solutions within
its budget, spending the budget on more exploration directly improves the expected score
by pushing the reported length closer to par.
