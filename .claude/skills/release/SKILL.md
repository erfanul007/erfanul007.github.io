---
name: release
description: Open the PR with visual proof, then verify the live site after the owner merges.
disable-model-invocation: true
---

Outcome: the change live and checked in production, through a PR that shows what changed.

Entry: `/build` is done on `feature/<topic>` and the owner has approved any rewritten copy.

Docs or harness only: no `/build` needed. Do step 1, ask for the go to merge and push `main`, then confirm the deploy passed. Skip the PR and the screenshots.

## 1. Before the push

- Re-run the checks if the branch changed since `/build`.
- Capture screenshots at desktop and phone width, and a short recording when motion changed.
- Search the docs and skills for anything the diff made wrong. Fix docs; propose harness lines to the owner.
- Look through the whole diff and the commit messages for private facts, secrets and tool attribution. A push cannot be fully undone.

Show the owner `git diff --stat main...HEAD`, the check results and open questions, and ask for the go to push and open the PR.

## 2. PR

Keep the body short: what changed and why, the proof, the check results, how to roll back, and the spec link if there is one. When the host builds a preview, run the acceptance criteria on that link and add it to the PR.

The owner decides on the merge.

## 3. After the merge

On the live site, check:

- the acceptance criteria, on desktop and phone
- a deep link opened directly, and a page that does not exist
- the served HTML holds the text, title, canonical URL and structured data
- no console errors and no failed requests

If it is broken, roll back or fix forward, whichever is faster and safer, and tell the owner.

Then, with the owner's go, delete the merged branch locally and on the remote.

Done: the owner has the PR link, the production result and a clean `git status`.
