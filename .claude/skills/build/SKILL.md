---
name: build
description: Build an approved spec slice by slice, checked in the browser and reviewed before release.
disable-model-invocation: true
---

Outcome: every acceptance criterion met on `feature/<topic>`, one or more commits per slice, reviewed.

Entry: an owner-approved spec in `docs/spec/`, or a fix the owner approved directly. Anything else goes to `/spec`.

## 1. Plan

Check the spec against the code as it is now. Bring what no longer holds to the owner before writing code. Order the slices by dependency and start with the thinnest path that runs end to end. Post the order in a few lines and continue.

## 2. Build

Per slice:

- Make the smallest complete change. A new abstraction needs a second real use.
- Out of scope is binding. A changed decision needs the owner's approval and goes into the spec before the code.
- Put text and structure in the HTML first, then style, then motion. The slice must read well before anything moves.
- Load 3D and other heavy code separately from the first paint. Record the size it adds.
- Logic with real branches gets one test per behaviour that can break. A bug fix starts from a reproduction.
- Run the checks in `CLAUDE.md`, then commit.

Stop and bring options when a slice turns out much larger than the spec assumed, or when it breaks a speed or accessibility limit.

Work inline by default. Use a subagent only for an independent slice whose brief costs less than doing it, and re-run its checks before accepting the work.

## 3. Review

Read `git diff main...HEAD` in four passes:

1. **Spec**: each criterion met, nothing out of scope added.
2. **Code**: `ponytail-review` for correctness, risk and code that can go.
3. **Writing**: every added line of copy, docs, comments and commit messages against the writing rules. Rewrite or delete what fails.
4. **Facts**: every personal fact against CareerOps, and nothing private in the diff or the commit messages.

Verify a finding before acting on it. Fix what holds and reject the rest with a reason.

## 4. Verify

Run every check in `CLAUDE.md` again on the final code. Give the owner each criterion with its evidence, the review findings, the Lighthouse scores when it ran, and every rewritten line of copy that still needs approval.

Next: `/release`.
