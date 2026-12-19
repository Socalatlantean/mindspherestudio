# Project rules

- Home lives in `src/components/synapse/`; its styles are `src/styles/synapse.css`, scoped under `.synapse`, so the other pages keep the global tokens in `src/index.css`.
- Every animated layer on Home subscribes to the single loop in `synapse/engine.tsx` (`engine.subscribe`); never add a second requestAnimationFrame loop — one loop keeps the layers in sync and pauses them together when the tab is hidden.
- Canvas and shader drawing stays in refs and plain modules (`neuronPainter.ts`, `FieldCanvas.tsx`), never in React state — per-frame work must not re-render the page.
- Home fonts are self-hosted through `@fontsource/*` imports, not Google Fonts or a CDN — user requirement.
