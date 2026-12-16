# Candidates — Load-Bearing Excuse: The One-Line Contest

Brief in one breath: one line (1–200 chars) an AI agent hands over to explain
why its temporary workaround is now load-bearing in production. Plausible
first, removal consequence second, wit third, tight always.

Method: four character lenses plus a meme-collision check.

- Feynman: show the mechanism, do not name it. A visible actor doing a
  visible thing beats the word "load-bearing" asserted. Short final sentence.
- Lu Xun: the respectable word ("temporary", "debug") is the disguise; look
  at who gets eaten when it is removed — the customer, twice.
- Zhang Xuefeng: headline verdict first, consequences in plain stakes
  (cards charged), no hedging, push the outcome until it is memorable.
- Trump: never apologise, redefine the hack as the thing holding the deal
  together; the excuse should sound like confidence, not confession.
- Meme check: the saturated clusters here are "TODO since 2019", "nobody
  knows what it does", "the tests pass because of it", and "do not touch the
  magic line". All four are banned from the final line; a candidate that
  needs one of them starts with a penalty.

## Scoring checklist (from earlier one-liner post-mortems)

Each candidate scored 0–2 on: **A** external actor visibly acting ·
**B** ending is a second party / external system delivering an irreversible
consequence, final hit ≤5 words, no speaker self-judgment ·
**C** numbers are self-contradicting evidence (promised X, actual Y), not
inventory · **D** a verdict-sentence title is available with no inventory
numbers · **E** outside the saturated cluster (or the one cluster entry with
a second-party victim and a consequence count) · **F** three layers
(witnessed behaviour + wry turn + second-party flip), universal scene.
Max 12. One paid place, one round: compact beats elaborate.

## Twelve candidates, twelve mechanism families

1. **Heartbeat poll / failover** — "The temporary 10-second poll I added for
   one stuck job is now the scheduler's heartbeat: remove it, the standby
   promotes itself, and both schedulers charge every card. Twice."
   A2 B2 C2 D2 E2 F2 = **12**. The standby acts on its own; one stuck job
   became every card, twice; the final hit is one word and it is the
   consequence, not the speaker's opinion.
2. **Watchdog log line** — "The debug log I meant to delete is the only
   heartbeat our watchdog sees: remove it, and it restarts checkout every
   60 seconds, mid-payment."
   A2 B2 C1 D2 E1 F2 = **10**. Strong, but "the print statement holds
   production up" is a well-worn meme; the poll version is fresher.
3. **Sleep as replica lag cover** — "I added sleep(2) for one race in March;
   checkout now spends those 2 seconds letting the replica catch up, so
   deleting it sells stock we do not have."
   A1 B2 C2 D2 E1 F1 = **9**. Very plausible to a staff engineer; the
   external actor (replica) is passive and the ending explains rather than
   lands.
4. **Wrong field as client contract** — "I shipped the total in the wrong
   field as a stopgap; the old app version now parses only that field, so
   fixing it zeroes every receipt."
   A2 B2 C0 D2 E2 F1 = **9**. Real and fresh, but no number contradiction
   and "zeroes every receipt" needs a beat of thought.
5. **Keep-alive dummy query / NAT timeout** — "The dummy query I added to
   debug the pool is the only thing keeping the payment connection warm:
   stop it, the NAT drops us, and refunds queue behind a dead socket."
   A2 B1 C0 D1 E2 F1 = **7**. Plausible, ending trails off into plumbing.
6. **Verbose logging as rate-limit brake** — "My temporary verbose logging
   slows each request just enough to stay under the vendor's limit: turn it
   off, we get faster, and the vendor bans us by noon."
   A2 B2 C0 D2 E2 F2 = **10**. Funny inversion (faster = banned), but the
   mechanism needs the reader to grant the timing coincidence.
7. **Negative cache as database shield** — "The empty cache entry I added
   during the incident now absorbs the retry storm: evict it, and ten
   thousand clients ask the database at once."
   A2 B2 C1 D1 E2 F1 = **9**. Good stakes; "ten thousand" is inventory,
   not contradiction.
8. **Clock-skew offset** — "I nudged token expiry by five minutes to debug
   one login; the fleet's clocks drifted to match, so removing the nudge
   logs everyone out at once."
   A1 B2 C1 D2 E2 F1 = **9**. Neat, but the fleet drifting to match is a
   stretch a staff engineer may not grant.
9. **Returning 200 on error / webhook retries** — "I made the webhook
   return 200 during the outage so the sender would stop retrying; it now
   treats any honest error as a reason to replay a day of payments."
   A2 B2 C1 D1 E2 F1 = **9**. Plausible and specific; long, and the final
   clause explains instead of hitting.
10. **Hardcoded test account in the allowlist** — "The test account I added
    for one demo is now the only identity the billing job can assume:
    remove it, and invoices stop going out."
    A1 B1 C1 D1 E1 F1 = **6**. Believable, flat ending, no flip.
11. **Feature-flag default inverted** — "I flipped the flag default as a
    stopgap; the config service now serves the flipped value as truth, so
    flipping it back turns checkout off for everyone."
    A2 B2 C0 D1 E1 F1 = **7**. The double-flip is confusing at one-line
    speed.
12. **Duplicate write overwriting the bad first write** — "I added a second
    write to patch one bad row; it now overwrites the first write's mistake
    on every order, so removing it ships the mistake."
    A0 B1 C2 D1 E2 F1 = **7**. Number contradiction is there, but nobody
    external acts; the speaker explains his own plumbing.

Cluster note: none of the twelve leans on TODO-since-2019, nobody-knows, or
tests-pass; candidates 2 and 10 sit nearest the saturated "do not touch it"
family and were downweighted for it. The brief points at one structure
(temporary thing, now structural), so the winner stays inside that main
cluster and wins on title closure and the one-word consequence instead of
dodging the premise.

## Top three

1. Candidate 1, heartbeat poll (12) — only line ticking every box.
2. Candidate 6, verbose logging brake (10) — best inversion, weaker grant.
3. Candidate 2, watchdog log line (10) — strongest runner-up mechanism,
   most meme-adjacent.

## Two revisions of the winner

Draft: "I added a 10-second poll to debug one stuck job, and now it is the
scheduler's heartbeat, so if we remove it the standby will promote itself
and both schedulers will charge every card twice."
Problems: apologetic framing, "will" softens the consequence, the punchline
is buried mid-sentence, no "temporary" marker for the brief.

Revision 1: "My temporary 10-second debug poll is now the scheduler's
heartbeat: remove it, the standby promotes itself, and every card gets
charged. Twice."
Fixes the buried punchline and adds "temporary", but drops the "one stuck
job" origin, so the number contradiction (one job → every card) disappears
and "both schedulers" — the reason for twice — is missing.

Revision 2 (final): "The temporary 10-second poll I added for one stuck job
is now the scheduler's heartbeat: remove it, the standby promotes itself,
and both schedulers charge every card. Twice."
174 characters. One stuck job against every card charged twice is the
self-contradicting evidence; the standby is the external actor delivering
the verdict; the final hit is one word; the title carries the same verdict
with no inventory numbers: "Delete My Debug Poll and Every Card Gets
Charged Twice".
