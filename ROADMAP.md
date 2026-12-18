# Petroleum engineering platform roadmap

The project scope is petroleum engineering, not drilling alone. OpenDrill is the existing project name; no repository or package rename is implied. This is an educational roadmap, not a claim of completed tools, accredited training or operational approval.

## Disciplines

| Discipline | Current state | Planned learning and tools |
|---|---|---|
| Petroleum geoscience | Foundations available | Petroleum systems, source rocks, reservoirs, traps, porosity, permeability and formation evaluation. Expand into petrophysics and interpretation. |
| Reservoir engineering | Initial Darcy-flow and oil-in-place visual labs available | Fluid properties, PVT, material balance, Darcy flow, drive mechanisms, recovery and reservoir simulation fundamentals. |
| Drilling engineering | Available · educational prototype | Rig systems, 22 calculators, BHA, hydraulics, directional surveys and two 3D explorers. |
| Well completions & intervention | Foundations available | Completion architecture, well testing, stimulation, sand control, slickline, wireline and coiled tubing concepts. |
| Production engineering | Initial water-cut visual lab available | Inflow and outflow performance, nodal analysis, artificial lift, multiphase flow and production optimization. |
| Surface facilities & processing | Planned | Separation, dehydration, gas treatment, compression, flow assurance and gathering systems. |
| Petroleum economics & field development | Foundations available | Well planning and economics, field development, uncertainty, cash flow, NPV and project evaluation. |
| HSE, integrity & sustainability | Foundations available | Safety fundamentals, well barriers, lifecycle integrity, environmental impacts, methane and decommissioning. |
| Digital petroleum engineering | Foundations available | Engineering data literacy, DDR, analytics, automation, reproducible computation and introductory modeling. |

## Development sequence (maintainer proposal)

1. Petroleum geoscience and petrophysics: build on existing geology chapter; add rock/fluid properties, porosity and saturation exercises, fictional logs and interpretation limitations.
2. Reservoir engineering: PVT terminology and simple, independently checkable single-phase Darcy flow and volumetric examples; later material balance and recovery methods.
3. Production engineering: conceptual inflow/outflow, artificial lift and production data exercises; use synthetic inputs only.
4. Completions and intervention: build on existing well lifecycle content and generic tool models.
5. Facilities, economics, integrity, sustainability and digital engineering: expand with transparent assumptions and appropriately scoped fictional case studies.
6. Continue improving the existing drilling curriculum, calculators and 3D explorers in parallel.

## Standard for a new module

- Beginner explanation, engineering theory, worked fictional case, glossary, self-check and learning references.
- Explicit units, assumptions, validity range and source or derivation for every formula.
- Independent reference cases and normal, boundary and invalid-input regression tests for new computations.
- Original 3D models where they improve understanding, clear conceptual/not-to-scale labels and accessible non-WebGL alternatives.
- No proprietary field data, copyrighted manuals or unlicensed media republished. No manufacturer or operational endorsement implied.
- Independent qualified review remains open; see [REVIEW.md](REVIEW.md). Contributions must address real technical or educational needs.

## Reference library

The reference library indexes 100 official-source manuals, handbooks, learning and standards resources across 15 topic groups, including a dedicated offshore collection and 41 public PDF links. Expand through provenance-checked links and licence review; do not rehost unauthorized or confidential PDFs.

## Career preparation

The interview centre now offers 96 original practice questions across 16 topic groups, spanning the full petroleum engineering lifecycle and professional scenarios. Future expansion will prioritize worked examples, role-specific practice and independent technical review rather than question count alone.

## Existing software

The current drilling calculators, BHA builder, DDR/NPT analysis, directional survey workspace, academy and 3D rig/wellbore remain available. New discipline cards are explicit about what is planned; they do not advertise nonexistent calculation or simulation capabilities.


## Immersive engineering workspace milestones

- **Phase 1 — foundation (implemented on homepage):** original dark navy/teal visual language, procedural WebGL coastal field, keyboard-operable view controls, fallback illustration, discipline navigator with suggested prerequisites and optional local review tracking.
- **Phase 2 — in progress:** a six-stage illustrative well-lifecycle slider is available. Five visual calculation labs are now available across reservoir, drilling and production engineering (Darcy flow, oil in place, hydrostatic pressure, annular geometry, water cut). Geological-time depiction, macro-to-pore exploration and more complete reservoir/production models remain planned.
- **Phase 3 — planned:** AI-assisted mock interviews, retrieval-based public-reference search with document/page citations and contextual tutoring. Requires a secure backend, rights/provenance review, answer evaluation and an explicit distinction between generated guidance and verified technical sources.
- **Phase 4 — initial synthetic telemetry demo available:** expanded scenario dashboards, simplified digital twins, optional sound and WebXR. Performance measurement on supported devices, accessibility audit, methodology/source documentation and verified contributor profiles are ongoing goals. No live feed or VR support is claimed.
