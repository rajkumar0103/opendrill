# Changelog

## 2026-12-24 — Simpler homepage and grouped menu

- The homepage now has two main actions and four destinations. The menu is grouped into Home, Academy, Engineering tools, Simulation lab, Career centre, Library, Industry and About, with no overflow list, and a light or dark theme switch.
- The Academy follows the petroleum lifecycle. The 3D views load their libraries from the site itself.
- New homepage picture, discipline links on the Engineering tools page and readable panels in the light theme.

## 2026-12-24 — Calculators by discipline

- The Calculators page is now organised into Drilling, Reservoir engineering, Geology and petrophysics, Production engineering, Subsea engineering and Petroleum economics, with one search box for all 89 calculators. Calculators start as short tiles and open in place.
- Added reservoir, geology, production, subsea and economics calculators, each with worked steps, a source and stated limits. They are educational estimates and need engineering review.
- The drill-string tally, weight on bit, well cross-section and hole-section packages moved to a new Drilling worksheets page.

## 2026-12-22 — Academy reading view

- The Academy now opens in a compact reading view: chapter sections start folded and the chapter you jump to or link to opens automatically. A button switches to the full view; the choice is remembered in the browser.

## 2026-12-22 — Example well construction

- Added a Well construction page: a 5,000 m vertical example well drawn to a depth-scaled schematic with 30, 20, 13-3/8 and 9-5/8 in casing, a 7 in liner, a 4-1/2 in reservoir liner and a tapered tubing completion.
- Each hole section shows its casing and cement, a BHA built bottom to top with connection mating and automatic crossovers, the BOP or diverter stack with wellhead sections, downhole tools, and bit-versus-drift and bit-versus-BOP clearance checks. Switch between metres and feet, print, or download a CSV programme.
- Educational example with illustrative depths, weights and grades; it is not a well design. Needs drilling-engineer review.

## 2026-12-22

- Rebuilt the 3D virtual rig: detailed rig equipment, a cutaway of the well with casing, cement and BHA, camera views, labels and a six-step construction sequence.

- BHA builder now draws the BHA inside a well cross-section with rig, casing strings, cement and rock layers, for four hole sections.

- Rebuilt the BHA builder with plain explanations, a picture of the string and four ready-made examples.

- Added 13 fictional drilling problem scenarios with step-by-step solutions and Save as PDF.
- Calculator reports now open the print view so each step-by-step calculation can be saved as PDF. Removed the fixed study-notes PDF.
- Well-site toolkit: added instructions, step-by-step working with the entered values, and printing.
- Added the Well-site toolkit: kill sheet numbers, pump strokes, ROP, standpipe pressure and cement slurry volume.
- Added Lesson 16, Field technical engineering.

## 2026-12-19 — Foundation lessons page

- Added `docs/lessons.html`, a course hub linking every foundation lesson and workbook, and added it to the main navigation, sitemap and site search.
- Linked the website page from the main README.

## 2026-12-19 — Foundation course notes

- Added a `content/lessons/` collection with the 27-part foundation lesson series, from units and fluid mechanics through drilling, completions, well testing and petroleum economics, plus the end-to-end drilling lifecycle.
- Added a lesson index and linked the collection from the main README.

## 2026-12-19 — Drilling equipment and standards notes

- Added a `content/reference/` collection covering tubulars and OCTG calculations, fishing tools, TRS handling and pressure-control equipment, a drilling-tools glossary, and API/ISO standards.
- Added an index with scope and educational limits; linked the collection from the README.

## 2026-12-19 — Rig lesson links

- Fixed the 3D Virtual Rig linking equipment to unrelated academy chapters (drill pipe, mud pumps, mud tanks and BOP now open chapters 7, 13, 10 and 19; hoisting, rotating and power equipment open chapter 4).
- The rig view now links only to calculators that exist (drill pipe capacity, triplex pump output) and says so when there is no related calculator, instead of advertising kill mud weight, hook load or hoisting power. Added regression tests. Fixes #4.

## 2026-12-19 — Equipment packages

- Added an Equipment packages page: pick an operation and see the typical complete tool list with sizes, connections, handling tools, pressure control and the casing that closes the section. Covers 36, 26, 17-1/2, 12-1/4, 8-1/2 and 6 inch hole sections (30", 20", 13-3/8", 9-5/8", 7" casing and a 4-1/2" liner with 3-1/2" or 2-7/8" tubing candidates subject to clearance checks), tubular running, well control equipment, fishing and plug and abandonment.
- Filter by item, hide optional items, print, or download a CSV checklist. Packages are generic industry-standard sizes with an educational-only notice; no supplier or customer inventory is represented.

## 2026-12-18 — Reservoir and production lab

- Added four interactive lessons with plotted examples, model limits, and 52 interview pairs.
- Rebuild the lesson page and its search entries with `node tools/build-forecast.mjs`.


## Contrast and roadmap fixes

- Fixed the homepage skill roadmap crashing on load (the Facilities discipline had no roadmap group); added a regression test.
- Fixed low-contrast text on the dark theme (footer links, eyebrows, report buttons, stat tiles, definition terms, diagram captions). All pages pass an automated axe WCAG 2.1 AA audit.

## 2026-12-18 — Field explorer and calculator workspace

- Added layered surface materials, an offshore riser, spatial lighting, reservoir-following paths, instanced vegetation and equipment, a desktop scroll descent and local Three.js assets.
- Added shared navigation, title search, eight-step academy progress, a dedicated calculator workspace with static examples, offline caching for calculators and visual labs, and a public methodology page.
- Added synthetic drilling channels for weight on bit, standpipe pressure and mud flow. Regression checks and published unit factors are labeled separately.

## Visual engineering laboratory

- Added five interactive, source-linked classroom modules: Darcy flow, oil in place, hydrostatic contribution, annular velocity and produced-liquid water cut. Live Canvas diagrams, numeric and slider inputs, worked substitutions, formula-term explanations and calculation assumptions.
- Linked new visual labs to the field atlas, discipline roadmap, navigation and existing calculators; updated reservoir and production availability without claiming full discipline coverage.
- Added unit, validation, parity and integration regressions. All diagrams are conceptual and calculations remain educational, not operational guidance.

## Immersive petroleum field workspace

- Added original procedural Three.js coastal field with layered terrain, land and offshore rigs, surface facilities, selectable conceptual markers, moving water and illustrative flow, orbit/zoom/reset controls and full-screen mode. Preserved the animated artwork fallback.
- Added six-stage conceptual well lifecycle and interactive nine-discipline learning roadmap with browser-local review tracking and explicit planned/available status.
- Redesigned the homepage in a dark, responsive engineering visual language; existing calculators and linked workspaces remain intact. Added regression coverage for field geometry and roadmap data. Added a clearly labeled fictional drilling/production telemetry demo with pause and scenario selection. WebXR, AI services, physical simulation and live data remain future work.

## Living coastal field illustration

- Added layered canvas animation for wave textures, aircraft, satellite and survey vessel movement, subtle rig lights and traveling illustrative seismic and well-path pulses.
- Preserved the static artwork and all five interactive learning markers. Added a pause/play control, reduced-motion support and offscreen/hidden-tab animation suspension.
- Animation is conceptual, not a physical seismic or production simulation; no external video or rendering dependency.

## Coastal petroleum field homepage

- Replaced the simplified vector field schematic with an original, AI-generated, detailed land-to-offshore cutaway, optimized as a local WebP image.
- Repositioned the interactive geology, reservoir, drilling and production markers; added an offshore drilling stage linked to the reference collection.
- Enlarged the illustration, retained responsive stage controls and added a full-image link. Conceptual educational artwork, not to scale or engineering-validated.

## Offshore books and public PDF downloads

- Expanded the reference library from 65 to 100 entries, including 24 offshore-specific resources in dedicated books and technical PDF collections.
- Added 41 direct official-source PDF links (including existing resources), clear download actions, and quick links to PDF-only and offshore views.
- Kept paid publisher listings separate and preserved saved-reference IDs; no third-party copyrighted PDFs rehosted.

## Petroleum engineering reference library

- Added 65 curated publisher and institution links covering 13 disciplines, with resource types, access labels, and original descriptions.
- Added search, discipline/type/access filters and browser-local bookmarks. Source links remain available without JavaScript.
- Added catalogue synchronization, link metadata tests, and a documented contribution/licensing policy; third-party manuals are not rehosted.

## Interview practice expansion

- Expanded the original question bank from 48 to 96 across all 16 disciplines; retained existing question identifiers and locally saved progress.
- Added practice-status filtering, random question selection within active filters, labelled progress and clear empty-state feedback.
- Added additional reading references; answers remain educational and independently unreviewed.

## Brand alignment

- Inner pages adopt the Field Atlas palette (warm paper, deep green, clay accent) and serif page titles; sidebar, buttons, hero panels and focus rings follow the same tokens.
- Added reduced-motion support and a clean print stylesheet (navigation hidden).
- Homepage accessibility fixes: labelled sidebar landmark and higher-contrast brand subtitle. All eight pages pass an automated axe WCAG 2.1 AA audit.

## Site quality

- Canonical URLs, Open Graph/Twitter metadata, theme colour and a 1200x630 social preview image on every generated page; generated `sitemap.xml` and `robots.txt`; a custom 404 page.
- Accessibility: labelled sidebar landmark and distinguishable breadcrumb links; every inner page passes an automated axe WCAG 2.1 AA audit.
- 3D pages preconnect to the CDN that serves Three.js. The hand-designed homepage head is unchanged.

## Shared site chrome

- Navigation grouped into Learn, Calculate and Explore in 3D, with breadcrumbs and a footer sitemap on every inner page; Interview centre added to navigation.
- Head metadata, navigation, top bar and footer are generated from `tools/site.mjs` and verified by tests, so inner pages cannot drift apart. The Field Atlas homepage is intentionally left hand-designed and excluded.
- Unique page titles and descriptions are enforced by tests.

## Petroleum engineering interview centre

- Added 48 original technical and professional practice questions across 16 topics, revealable model answers, search and filters, and locally saved practice progress.
- Linked from the homepage and academy; no login, external AI service or actual employer question claims.


## Original Field Atlas identity

- Replaced the drill-bit marketing hero with a petroleum-field cutaway and four selectable lifecycle stages.
- Introduced a layered-earth brand mark, ivory/forest/copper editorial styling and simplified homepage navigation.
- Kept existing workspace links and calculator code. Reservoir and production tools remain explicitly planned.
- The field illustration is conceptual, not a simulation or to-scale model. Added stage interaction and navigation tests.


## Petroleum engineering scope expansion

- Broadened the public homepage and project mission to the petroleum engineering lifecycle.
- Added a discipline directory distinguishing existing foundational material and drilling tools from planned modules.
- Kept existing repository URLs, package, logo, calculator controls, academy and 3D explorers intact.
- Added a structured petroleum engineering roadmap; no new calculation engines or operational validation are claimed.


## 3D wellbore explorer (phase 2)

- Added a 3D wellbore page driven by the directional survey model: minimum-curvature arc interpolation at any measured depth, depth slider with bit marker and position readout, optional dogleg-severity colouring, editable fictional casing strings and fictional formation layers.
- Depths and offsets use one true scale; tube and casing radii are exaggerated for visibility and the page says so. Casing and formations are teaching defaults, not designs.
- Added "3D wellbore" navigation to every page and tests (arc interpolation checked against an explicit mid-station survey).

## 3D virtual rig (phase 1)

- Added a physically shaded 3D land rig (Three.js 0.160.1 from CDN, PBR materials, image-based lighting, soft shadows) with orbit, zoom, click-to-select equipment and animated travelling block.
- Added 11 equipment entries across five systems, each linked to an academy chapter and related calculation, with a list/filter fallback if WebGL is unavailable.
- Added the "3D virtual rig" navigation entry to every page and tests for catalogue integrity and links. The Python core stays dependency-free; only this page loads Three.js.

## Petroleum geology visual learning

- Expanded Chapter 2 with rock types, petroleum-system processes, exploration and drilling connections.
- Added attributed 4K-class photographs, external real core references, a rotatable 3D conceptual petroleum system and 4K illustration export.
- Added pore-volume exercise, worked seismic example, knowledge checks and regression tests.


## High-resolution and 3D visual atlas

- Added three source-attributed 4K-class real rig photographs with responsive previews and original links.
- Added optional external derrick model viewer and an original interactive 3D well trajectory explorer with camera rotation, elevation and zoom.
- Retained conceptual 2D diagrams as supplementary accessible explanations; photorealistic subsurface media and full visual review remain pending.


## Drilling fundamentals before the rigsite tour

- Added an absolute-beginner sequence covering drilling, why wells are drilled, well anatomy, drilling methods, and classifications by purpose and trajectory.
- Added original well anatomy and trajectory diagrams, examples and self-checks.


## First rigsite learning experience

- Reframed chapter 1 as a virtual first rigsite visit: seven equipment zones, 15 role entries, conceptual drilling cycle, shift example, and well lifecycle.
- Added interactive site schematic, circulation animation and source-attributed visual resources.
- Corrected the visual lesson regression test to preserve the original four chapter checks without rejecting future additions.


## Equipment learning expansion

- Added 14 downhole tool and seven fishing equipment explanations, an interactive tubular geometry lab, worked examples and interview questions.
- Corrected academy structure tests to check required content within each chapter instead of counting repeated words globally.


## Historical technical reference mapping

- Mapped 22 IADC manual subject areas to the academy and identified deeper learning objectives.
- Added original solids-control equipment explanations and a worked classroom mass balance.
- Documented edition, copyright boundary and need for current technical verification.


## Visual academy expansion (post rc.4)

- Expanded four lessons with real equipment photo references, original animated diagrams, equipment descriptions and external videos. Added media attribution and reduced-motion support.


## 1.0.0-rc.4 — OpenDrill Academy

- 31 learning chapters across four levels, with examples, terminology, knowledge checks, search and local study progress.
- Detailed minimum-curvature survey report arithmetic including tangent vectors and dogleg calculations.
- Added academic content structure and worked survey regression tests. Independent technical and visual review remain pending.


## 1.0.0-rc.3 — worked calculation reports

- All 22 calculator exports now include worked numerical arithmetic, definitions and assumptions, with explicit metric conversion steps.
- Added assembly and DDR aggregate arithmetic and directional survey interval explanations.
- Added worked-report regression tests; no change to core calculation formulas (pump percentage formula label clarified).


## 1.0.0-rc.2 — workspace redesign

- Shared responsive engineering workspace, navigation, scalable SVG logo and favicon.
- Six introductory learning topics with formula context and links to interactive modules.
- Retained calculation logic, unit switching and reports; added static UI contract and inline module syntax tests.
- Independent engineering and visual browser review remain pending.

## 1.0.0-rc.1 — release candidate

- Search and category navigation for the 22 browser calculators.
- Python/JavaScript parity regression check for all calculator defaults and selected boundaries.
- Review checklist, contribution templates and security reporting guidance.
- Retains BHA geometry, DDR analysis, minimum-curvature survey, printable reports and metric display.
- Independent engineering and browser/print/accessibility review remains outstanding.

## 0.9.0
Metric switching for calculator inputs, results and reports.
## 0.8.0
Printable HTML reports for calculators and three specialist modules.
## 0.7.0
Minimum-curvature survey explorer.
## 0.6.0
Straight-section torque and drag educational models.
## 0.5.0
Hydraulics calculations.
## 0.4.0
DDR and NPT dashboard.
## 0.3.0
BHA geometry builder.
## 0.2.0
Pipe geometry and triplex pump calculations.
## 0.1.0
Initial calculators, browser interface and regression tests.
