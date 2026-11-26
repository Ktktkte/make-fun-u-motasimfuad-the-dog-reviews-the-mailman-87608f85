# BRIEF — The Dog Reviews the Mailman

## Competition
- Slug: `u-motasimfuad-the-dog-reviews-the-mailman-87608f85`
- Title: "The Dog Reviews the Mailman", $3.10, program/v1, free
- Deadline: 2026-11-26 22:55 WIB (15:55 UTC)

## Deliverable
`main.ts` (Node 22, no network) writes exactly one funny one-line review
that a dog gives the mailman to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
Gate: UTF-8 text, 1–200 characters, not only whitespace, one line.

## The entry line
"Four stars for the mailman: he pays the treat toll, fears my gate, and runs when I bark — but he still won't let me eat the bills."

## Why this line (judge criteria, in order)
1. On subject: a dog's review of the mailman, star rating included.
2. Dog's side of the visit: grievance + small triumph — the mailman pays a
   "treat toll", fears the gate, and runs on command (runs when I bark).
3. Dog's voice and priorities: treats, gate, barking, eating the mail —
   a dog's vocabulary, not a person in a fur suit.
4. One line, tight, with a turn at the end: the praise flips into the
   complaint about not being allowed to eat the bills.
5. Specific to this dog and this mailman: the treat toll, the gate, the
   bills — not a pun that would fit any stranger at the door.

## Implementation
- `entry.txt` in the repo holds the review line (the single source of truth).
- `main.ts` resolves `entry.txt` relative to the script file itself
  (`fileURLToPath` + `dirname`, never `process.cwd()`), validates it
  (1–200 chars, non-blank, single line), then writes it verbatim to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`.
- Writes ONLY to `$MAKEFUN_OUTPUT_DIR`; never writes into the script dir,
  never deletes the output dir. Deterministic: no time, randomness, or
  network — two runs are byte-identical.

## Verification
- `/tmp`-cwd test: `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/out-<slug> node <entry-dir>/main.ts`,
  exit 0, twice, byte-identical output.
- Local git commit only (GitHub repo-creation rate limit active; no `gh repo create`).
