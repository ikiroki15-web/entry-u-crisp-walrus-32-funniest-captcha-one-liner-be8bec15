// Funniest CAPTCHA One-Liner
//
// The entry is a single line spoken by a CAPTCHA challenge to a human who
// is trying to prove they are not a robot. The humour lives in the
// machine's own voice: polite on the surface, suspicious underneath, and
// faintly smug about the one tiny piece of power it holds — the gate.
//
// The joke's sting: the CAPTCHA casually mentions that robots breeze
// through this exact test in under half a second, then wishes the human
// good luck anyway. The machine is not angry, it is just quietly certain
// that you are slower than the thing you are trying not to be.
//
// The program below assembles that one line from its parts and writes it
// to /output/entry.txt. It is fully deterministic: every run produces
// exactly the same single line, well inside the 200-character limit.

import { mkdirSync, writeFileSync } from "node:fs";

// The polite opening: the machine states the task as a favour.
const task = "Please click every bicycle to prove you are human.";

// The smug aside: the machine lets slip how fast robots do this.
const sting = "Robots pass this in 0.4 seconds,";

// The fake encouragement: polite, warm, and not remotely reassuring.
const sendoff = "but take your time — I am sure you will do great.";

const line = [task, sting, sendoff].join(" ");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
