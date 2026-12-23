---
name: build
description: Build an approved spec slice by slice, checked in the browser and reviewed before release.
disable-model-invocation: true
---

Outcome: every acceptance criterion met on `feature/<topic>`, one or more commits per slice, reviewed.

Entry: an owner-approved spec in `docs/spec/`, or a change the owner approved directly. Anything else goes to `/spec`.

Without a spec, restate the request as acceptance criteria and get the owner's yes. Those criteria stand in wherever this skill says spec.

## 1. Plan

Work on `feature/<topic>`, branched from `main`. Check the spec against the code as it is now. Bring what no longer holds to the owner before writing code. Order the slices by dependency and start with the thinnest path that runs end to end. Post the order in a few lines and continue.

## 2. Build

Per slice:

- A new abstraction needs a second real use.
- A changed decision needs the owner's approval and goes into the spec before the code.
- Put text and structure in the HTML first, then style, then motion. The slice must read well before anything moves.
- Load 3D and other heavy code separately from the first paint. Record the size it adds in the commit message.
- A bug fix starts from a reproduction.
- Run the checks in `CLAUDE.md`, then commit.

Stop and bring options when a slice turns out much larger than the spec assumed, or when it breaks a speed or accessibility limit.

Work inline by default. Use a subagent only for an independent slice whose brief costs less than doing it, and re-run its checks before accepting the work.

## 3. Review

Review `git diff main...HEAD` three ways. Start the first two together.

1. **Fresh reviewer**: a subagent that has not seen the build. Give it the diff command, the spec path and `CLAUDE.md`, not your conclusions. It reports each criterion missed, anything built outside the scope, and each added line of copy, docs, comments or commit messages that breaks a Writing rule, quoting the rule.
2. **Code**: `ponytail-review` when it is installed. Otherwise review the diff yourself for bugs, risk and code that can go.
3. **Facts**: check every personal fact in the diff against CareerOps yourself. Check that nothing private is in the diff or the commit messages.

Verify a finding before acting on it. Fix what holds and reject the rest with a reason.

## 4. Verify

Run every check in `CLAUDE.md` again on the final code. Give the owner each criterion with its evidence, the review findings, the Lighthouse scores when it ran, and every rewritten line of copy that still needs approval.

Next: `/release`.
