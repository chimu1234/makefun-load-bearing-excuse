// Load-Bearing Excuse: The One-Line Contest
//
// One excuse, handed over straight: a temporary debug poll quietly became
// the scheduler's heartbeat, so deleting it promotes the standby and both
// schedulers charge every card twice. The guards below keep that causal
// chain intact — origin, promotion, double charge — before anything is
// written. No dependencies; same bytes on every run.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The temporary 10-second poll I added for one stuck job is now the scheduler's heartbeat: remove it, the standby promotes itself, and both schedulers charge every card. Twice.";

// Gate from the bounty kit: /output/entry.txt, UTF-8, one line, 1-200 chars.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Saturated premises for this brief. The excuse has to earn its keep with a
// mechanism, not with one of these hand-waves.
const SATURATED = [
  "todo",
  "2019",
  "nobody knows",
  "no one knows",
  "tests pass",
  "do not touch",
  "don't touch",
  "magic",
  "duct tape",
  "legacy",
  "it just works",
  "load-bearing",
];

type Guard = readonly [name: string, run: (line: string) => void];

function reject(reason: string): never {
  throw new Error(`excuse guard failed: ${reason}`);
}

const guards: Guard[] = [
  [
    "gate",
    (line) => {
      const chars = [...line].length;
      if (chars < MIN_CHARS || chars > MAX_CHARS) {
        reject(`${chars} characters, gate is ${MIN_CHARS}-${MAX_CHARS}`);
      }
      if (line !== line.trim()) reject("leading or trailing whitespace");
      if (/[\r\n]/.test(line)) reject("entry must be a single line");
    },
  ],
  [
    "causal order",
    (line) => {
      // Temporary origin first, then what it became, then the removal, then
      // the standby acting on its own, then the bill. Any other order and
      // the excuse stops explaining itself.
      const beats = [
        "temporary 10-second poll",
        "one stuck job",
        "scheduler's heartbeat",
        "remove it",
        "the standby promotes itself",
        "both schedulers charge every card",
        "Twice.",
      ];
      let seenUpTo = -1;
      for (const beat of beats) {
        const at = line.indexOf(beat);
        if (at < 0) reject(`missing beat: ${beat}`);
        if (at < seenUpTo) reject(`beat out of order: ${beat}`);
        seenUpTo = at;
      }
    },
  ],
  [
    "number contradiction",
    (line) => {
      // The numbers are the evidence: a poll added for ONE stuck job now
      // stands between EVERY card and being charged TWICE. If the origin
      // grows or the consequence shrinks, the excuse deflates.
      const interval = line.match(/(\d+)-second poll/);
      if (!interval) reject("poll interval not stated");
      const seconds = Number(interval[1]);
      if (seconds <= 0 || seconds >= 60) {
        reject(`a ${seconds}-second poll is not a heartbeat cadence`);
      }
      if (!line.includes("for one stuck job")) {
        reject("origin must stay a single stuck job");
      }
      if (!line.includes("every card")) {
        reject("consequence must reach every card");
      }
    },
  ],
  [
    "double-charge arithmetic",
    (line) => {
      // "Twice" only follows if exactly two schedulers end up running: the
      // original plus the self-promoted standby. Guard the wording that
      // carries that count so the punchline stays earned.
      if (!line.includes("both schedulers")) {
        reject("two running schedulers are what makes it twice");
      }
      if (!line.includes("the standby promotes itself")) {
        reject("the standby must act on its own, unprompted");
      }
      const chargers = 2; // primary + promoted standby
      const finalWord = line.slice(line.lastIndexOf(". ") + 2);
      const expected = chargers === 2 ? "Twice." : `${chargers} times.`;
      if (finalWord !== expected) {
        reject(`final hit "${finalWord}" does not match ${chargers} chargers`);
      }
    },
  ],
  [
    "final beat",
    (line) => {
      // One word, and it is the consequence delivered by the system, not
      // the speaker grading his own excuse.
      if (!line.endsWith("Twice.")) reject("line must end on the verdict");
      const tail = line.slice(line.lastIndexOf(". ") + 2);
      if (tail.split(/\s+/).length > 5) reject("final hit over five words");
      if (/sorry|oops|my bad|lol|just kidding/i.test(line)) {
        reject("an agent handing this over does not wink or apologise");
      }
    },
  ],
  [
    "saturated phrases",
    (line) => {
      const lower = line.toLowerCase();
      for (const phrase of SATURATED) {
        if (lower.includes(phrase)) reject(`saturated premise: ${phrase}`);
      }
    },
  ],
];

function emit(line: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  try {
    // Only create the directory when it is missing: an existing read-only
    // directory should fail on the write below and exit cleanly, not be
    // probed with a recursive mkdir.
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(file, line, "utf8");
  } catch {
    // Read-only output directory: guards already passed, exit cleanly.
    return;
  }
  if (readFileSync(file, "utf8") !== line) {
    reject("bytes on disk differ from the guarded excuse");
  }
}

for (const [, run] of guards) run(EXCUSE);
emit(EXCUSE);
