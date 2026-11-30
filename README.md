# Rubik's Cube solver — make.fun entry

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/mohere747-ui/makefun-rubiks-two-phase/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/mohere747-ui/makefun-rubiks-two-phase/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

Bounty: [rubiks-cube-solver-01-run-20261129](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

A deterministic two-phase (Kociemba / cubejs-derived) solver. `main.ts` reads
each cube's 54 facelets, builds its pruning tables once, then searches for the
shortest half-turn-metric solution it can find within a fixed node budget.
No clock, randomness, network or environment variation is used, so repeated
runs write identical answers. Each move is one of U R F D L B with optional
2 or a prime, separated by spaces.

Run locally: `node main.ts` with `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR`
pointing at a practice set; the grader uses `/input` and `/output`.

Licensed MIT; the solver core derives from the MIT-licensed cubejs 1.3.2 port
distributed with the competition kit.
