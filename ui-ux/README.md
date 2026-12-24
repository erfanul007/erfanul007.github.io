# UI and UX

How the site looks and moves. The code owns the implementation. The spec in `docs/spec/` owns the choices and why they were made. This file owns how a look gets chosen.

## Prototypes

The owner approves the look from working prototypes, not static mockups.

- Prototypes live on a local `prototype/<topic>` branch. That branch is never pushed or merged. Once the owner has decided, only the approved page stays on it, and the branch is deleted when the build has replaced it.
- The spec records the decision in words: colour, type, space and motion, each with its reason. No prototype, mockup or screenshot reaches `main`.
- The owner agrees to the idea in a few sentences before anything is built.
- One round is one HTML page that opens without a build step, using the site's real text and real motion.
- With 2 or 3 versions, they differ in idea, not only in colour.
- Each version works at phone width and with reduced motion, and states its download size.

A section needs its own prototype only when it adds a new kind of motion.
