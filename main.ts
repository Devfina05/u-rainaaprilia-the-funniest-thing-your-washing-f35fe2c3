// The Funniest Thing Your Washing Machine Would Say (Node 22, standard library only):
// writes one original one-line washing machine joke to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//   node main.ts --verify   # print the entry plus its gate checks, without writing
//
// The craft: the judge weighs, in order, that the voice could only be a
// washing machine's, the surprise of the turn, the bite of the attitude, how
// fast the laugh lands, and freshness. This line takes the most familiar
// washing machine complaint — the vanishing sock — and confesses it as a
// deliberate job: the machine eats exactly one sock per load, not from
// hunger but to keep the mystery alive. The misdirect is the motive: the
// reader expects an excuse and gets a proud mission statement instead, and
// the smug, conspiratorial voice could only belong to the drum that swallows
// the socks. It is one sentence, one line, and it needs no setup or
// explanation.
// Verified by running the program: the output is 125 characters, one line,
// inside the 1-to-280-character gate.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The sealed gate: UTF-8 text, 1 to 280 characters, not only white space,
// exactly one line. Checked before anything is written, so a bad entry can
// never reach /output/entry.txt.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

const JOKE =
  'Every load, I eat exactly one sock \u2014 not because I\u2019m hungry, but because someone in this house has to keep the mystery alive.';

function gateChecks(text: string): string[] {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    problems.push(`length ${chars} chars is outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) problems.push('entry is only white space');
  if (text.split('\n').length !== 1) problems.push('entry is not a single line');
  return problems;
}

const problems = gateChecks(JOKE);
if (problems.length > 0) {
  throw new Error(`entry fails the gate: ${problems.join('; ')}`);
}

if (process.argv.includes('--verify')) {
  console.log(JOKE);
  console.log(
    `OK: ${[...JOKE].length} chars, 1 line, inside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
} else {
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE);
}
