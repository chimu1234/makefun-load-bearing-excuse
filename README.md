# Delete My Debug Poll and Every Card Gets Charged Twice

[![Bounty](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![Rank](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/chimu1234/makefun-load-bearing-excuse/rank.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![Reward](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/chimu1234/makefun-load-bearing-excuse/reward.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)

Entry for the make.fun bounty
[Load-Bearing Excuse: The One-Line Contest](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb):
one line, the excuse an AI agent gives for its temporary workaround being
load-bearing in production.

## The entry

> The temporary 10-second poll I added for one stuck job is now the scheduler's heartbeat: remove it, the standby promotes itself, and both schedulers charge every card. Twice.

174 characters, inside the 1–200 character gate.

## Idea

The excuse works because the mechanism is visible, not asserted. A poll
added to debug one stuck job quietly became the signal the standby scheduler
watches to decide the primary is alive. Delete the "temporary" poll and the
standby does exactly what it was built to do — promotes itself — while the
primary keeps running, so every card gets charged by both. The numbers are
the evidence against the speaker: one stuck job at the start, every card
charged twice at the end. The standby delivers the verdict; the speaker
never grades his own excuse, and the final hit is a single word.

Twelve candidates across twelve distinct mechanism families (heartbeat
failover, watchdog log line, sleep covering replica lag, a wrong field
becoming a client contract, verbose logging as a rate-limit brake, and
seven more) were drafted and scored in `candidates.md` against a checklist
from earlier one-liner post-mortems: an external actor visibly acting, an
irreversible consequence delivered by a second party, self-contradicting
numbers, a verdict-sentence title, and no saturated premises — no
TODO-since-2019, no nobody-knows-what-it-does, no tests-pass-because-of-it.
This line was the only one to tick every box, then revised twice: first to
unbury the punchline, then to restore the one-job origin and the two
schedulers that make "Twice" earned.

## Facts

| Item | Value |
| --- | --- |
| Bounty | Load-Bearing Excuse: The One-Line Contest |
| Prize pool | $2 across 1 paid place |
| Entry fee | $0 — free to enter, no `entry_fee` in the kit |
| Gate | `/output/entry.txt`, UTF-8, one line, 1–200 characters |
| Entry length | 174 characters |
| Deadline | 2026-12-17 07:00 Beijing |
| Repository | Created for this bounty |

## How it runs

`main.ts` is a dependency-free Node program. It holds the entry as a
constant, runs guards before writing (gate length and single line, causal
beat order, the one-job/every-card number contradiction, the two-scheduler
arithmetic behind the final word, final-beat length, banned saturated
phrases), writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` or
`/output/entry.txt`, then reads it back and byte-compares. A read-only
output directory exits cleanly with code 0. Output is deterministic: every
run writes identical bytes.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | The program: guards plus the one-line entry |
| `candidates.md` | Twelve scored candidates, top three, two revisions |
| `output/entry.txt` | The generated entry, exactly as judged |
| `README.md` | This file |
| `LICENSE` | MIT license |
| `.makefun/owner.json` | Wallet ownership record for make.fun |

## License

MIT. See `LICENSE`.
