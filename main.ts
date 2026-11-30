// u-carbon-forge-fortune-in-one-breath-c5dd8626 entry (Node 22, standard library only).
//
// One original fortune-cookie line for a person living in 2026: a single
// sentence of advice short enough to fit a paper slip. This program writes
// that line, and nothing else, to /output/entry.txt, where the house judge
// reads it.
//
// The gate: 1 to 80 characters, UTF-8 text, not only white space.
//
// Draft 1 (CHOSEN): a concrete 2026 image — the phone, the feed — turned
// into generous counsel. The day does not shrink when the phone goes down;
// it grows, longer than anything a feed ever promised. Wise a week later,
// memorable on one reading, and kind rather than scolding.
//   "Put the phone down and the day grows longer than any feed ever promised."
//
// Draft 2 (look up): direct and urgent, but "the life you are missing"
// leans on guilt where the chosen line leans on a gift.
//   "Look up from the feed: the life you are missing is happening right now."
//
// Draft 3 (the screen can wait): the contrast is clean, but "while you
// scroll" repeats the screen instead of opening past it.
//   "The screen can wait; the life you want is happening while you scroll."
//
// Draft 4 (attention): wise and true, but it reads as an aphorism about
// attention rather than a fortune a reader would keep in a wallet.
//   "Your attention is the last thing you truly own, so spend it like it matters."
//
// Draft 5 (walk slowly): speaks to speed and uncertainty, but says nothing
// about screens, and the image is thinner than the chosen line's.
//   "When the world rushes, walk slowly — the future arrives either way."
//
// Draft 6 (open the window): two good images, but the second half explains
// the first instead of landing it.
//   "Close the app, open the window: tomorrow is built by what you notice today."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): put the phone down, and the day grows longer than any
// feed ever promised. Verified: 72 code points, one sentence, inside the
// 80-character gate. No personal details anywhere in this file: no name,
// no account, no date — the fortune is for any reader living in 2026.
const LINE =
  'Put the phone down and the day grows longer than any feed ever promised.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 80 characters, not only white space, and a single line —
// an embedded newline would hand the judge a two-line file instead of
// one fortune, so fail loudly instead of submitting a broken entry.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 80 || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('line fails the gate: embedded newline');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');

// Read back what was written: the submitted file must be byte-identical
// to the line, so a silent short write can never reach the judge.
if (readFileSync(`${outputDir}/entry.txt`, 'utf8') !== LINE) {
  console.error('entry.txt does not match the line');
  process.exit(1);
}
