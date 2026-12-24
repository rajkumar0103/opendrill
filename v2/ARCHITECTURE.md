# OpenDrill 2.0 — Architecture proposal

An open-source project by Rajkumar Mandapalli.

## Scope
21 planned domains, 250 planned chapters, six curriculum levels. Counts are planning targets, not published inventory. Preserve existing GitHub Pages deployment on main.

## Implementation
Start with an isolated static prototype. Evaluate Astro and TypeScript before adopting new dependencies. Preserve existing JS and Python engineering engines and test fixtures. Generate individual chapter routes from Markdown and validated metadata. Use permanent chapter and calculator IDs; maintain legacy URL and localStorage mappings. Keep curriculum levels distinct from instructional depth layers. Use progressive disclosure, accessible navigation, responsive layouts and lazy-loaded optional simulations. No paid backend required.

## Data contract
Each chapter: ID, title, domain, level, prerequisites, objectives, duration, references, calculator IDs, assessment IDs, review status and evidence. Prerequisites guide learning without locking access. Source access and independent review are distinct fields. Never imply accreditation or operational suitability. Safety-critical unreviewed material must not be promoted as validated guidance.

## Migration gates
1. Capture existing test baseline and inventory.
2. Prototype homepage and individual reader; test mobile, keyboard, no-JS fallback.
3. Validate reconstructed curriculum data and migration mappings before importing content.
4. Preserve old URLs and progress; test migration and rollback.
5. Add stable calculator IDs and independent reference cases; parity alone is not validation.
6. Review sources, accessibility, performance and safety-critical content before release.
7. Open a draft PR; do not merge or deploy until review gates are met.

## Status
Initial source inspection identified a large generated lessons module, manually maintained learning sequence, separate progress stores and index-based core calculator lookup. Existing tests have not been executed in this audit. 3D rendering inspection is incomplete. Claude and Perplexity outputs are pending integration. This document is a proposal, not a completed implementation.
