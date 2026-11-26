# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## RescanDesk design decisions

Use the approved Technical Slide Atlas and Scanner Bench hybrid. Keep cards, controls, charts and screenshots level and aligned. Pair section copy with evidence imagery, an operational UI, a diagram or a table. Use Lenis with GSAP ScrollTrigger and provide complete static states for reduced motion. Keep the opening copy and both actions readable before motion settles. Public cases and exports must carry DEMO · SIMULATED DATA.

Use the approved lab microscope and outlined serif wordmark from `public/assets/brand`. Use the wine lockup on light surfaces and the rose-and-ivory lockup on charcoal.
