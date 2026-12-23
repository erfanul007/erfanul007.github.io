---
name: spec
description: Turn a request into a short, owner-approved spec with scope, decisions and acceptance criteria.
disable-model-invocation: true
---

Outcome: `docs/spec/YYYY-MM-DD-<topic>.md` committed on `feature/<topic>` (branched from `main`) and approved by the owner. It is public, so it follows the writing rules in `CLAUDE.md`.

If the code or an existing spec already settles the request, say so and propose `/build`.

## 1. Ground

Read the code, specs and `ui-ux/README.md` the request touches. For content, read the owner's CareerOps profile. Then look for what can be reused, cheapest first: this repo, the browser platform, an installed dependency, a maintained library, our own code.

Done when you can say how the touched parts work today and what the change reuses.

## 2. Ask

Ask one question at a time in the format from `CLAUDE.md`, with `grilling` when it is installed. If evidence can settle a question, settle it and say so. Ask the owner only what is theirs to decide.

Know these before writing:

- who the change is for and what it should make them do or believe
- what shows the problem today, or that it is the owner's bet
- how we will see that it worked
- what is out of scope

Settle a factual unknown that changes the build with a throwaway test in the scratchpad, one hour at most. Settle a question of look or motion with a prototype round (`ui-ux/README.md`).

## 3. Write

- **Pitch**: reader, problem, solution, success signal, biggest risk. One paragraph.
- **Scope**: the smallest set of slices, numbered S1, S2…, each usable by itself and naming what it depends on.
- **Out of scope**: each with one line of why. Binding on the build.
- **Decisions**: the options, the pick, its evidence, confidence and trade-off.
- **Risks**: each with its precaution and the slice that carries it.
- **Acceptance criteria**: per slice, each checkable in the browser, in the built HTML or by a named tool.

Leave out a section with nothing to say. Keep private facts out: a spec says "copy approved by the owner", not what was left out of the copy.

## 4. Review

Read it once as the builder: could any criterion be read two ways? Read it once as the skeptic: what can be cut, and which decision has the weakest evidence? Fix what holds, then give the owner the decisions below 90% and every trade-off taken.

Done when no question is open, every criterion can be checked, and the owner has approved it. Next: `/build`.
