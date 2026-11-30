// Rubik's Cube solver entrypoint for make.fun (Node 22, CommonJS).
// Reads ten facelet strings under /input/<id>/cube.txt and writes one
// deterministic half-turn-metric solution per instance to /output/<id>/solution.txt.
// All search is bounded by a fixed node count, never by the wall clock, so two
// executions produce byte-identical outputs.
const { mkdirSync, readdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { Cube, moveName } = require('./vendor/cube.cjs');
const { initTables, solve } = require('./vendor/twophase.cjs');

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// Budget is applied per instance and sized so the whole run stays under the grader's 60-second limit.
const NODE_BUDGET = 80000000;
// 22 is safe: each cube is a 16-18 move scramble, so a valid solution is always shorter than this cap.
const MAX_LENGTH = 22;

initTables();
for (const id of readdirSync(INPUT_DIR).sort()) {
  const facelets = readFileSync(join(INPUT_DIR, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  const result = solve(cube, { maxLength: MAX_LENGTH, nodes: NODE_BUDGET });
  const moves = result && result.moves ? result.moves : [];
  mkdirSync(join(OUTPUT_DIR, id), { recursive: true });
  writeFileSync(join(OUTPUT_DIR, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
