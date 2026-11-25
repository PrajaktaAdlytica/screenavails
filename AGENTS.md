# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

The user selected **The Edit Suite** for ScreenAvails. The source is the finalized `screenavails-edit-suite.png` in this chat’s outputs. Preserve its ivory and oxblood palette, typography, real film imagery and upright panels. A film playhead connects the original grant, the amendment and the reviewer outcome. The prototype uses fictional title records and browser-local decisions and forms.

Refinements favor clean white page surfaces, lighter editorial typography and upright panels. Use low-contrast plaster and film-stock textures as section backgrounds. Keep standalone decorative illustration panels out of the page layout. Maintain reversible scroll reveals with a reduced-motion fallback and a complete, clearly labeled sign-in preview.

The selected brand is **Chain of Title**, with the interlocking mark and Newsreader-derived wordmark. Use the shared SVG lockup in the site header and footer and the matching favicon set from `public/`.
