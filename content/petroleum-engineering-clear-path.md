# Petroleum Engineering — The Clear Path

### 25 subjects in a proposed order: foundations → intermediate concepts → career preparation

> **Built by Raj Kumar Mandapalli** for **OpenDrill** — free, open-source petroleum engineering education.
>
> **Educational disclaimer:** This is self-study material with fictional/example data. It is not operational guidance, well-control certification, equipment selection, or a substitute for approved procedures, current API/ISO/company standards, site-specific engineering, and qualified supervision. Never use a learning example to run a real well, select real equipment, or replace a certified course.

---

## How to use this path (read this first)

Petroleum engineering feels huge because the subjects are usually taught as separate boxes. In reality it is **one chain**:

```text
Earth & fluids  →  Find & measure the reservoir  →  Drill the well safely
      →  Complete it  →  Produce it  →  Test, lift, separate, sell
      →  Economics + HSE + data at every step
```

**Rules that make learning stick**

1. **Order matters.** Do not start with well control or completions before pressure, units, geology and well anatomy. Each stage below unlocks the next.
2. **Every topic = 4 passes:** (a) plain-English idea, (b) formula with units, (c) one worked example by hand, (d) one OpenDrill calculator/lab check. If you cannot explain it without the formula, you do not know it yet.
3. **Units first, always.** Most field mistakes are unit/depth mistakes: TVD vs MD, ppg vs SG vs psi/ft, stb vs rb, psia vs psig.
4. **Draw it.** Well schematic, pressure-vs-depth plot, IPR/TPR curves, casing strings. Petroleum engineering is a drawing subject.
5. **State assumptions.** Every calculation in this pack lists limits. In interviews, assumptions earn more marks than the final number.
6. **Round honestly.** Give answers to sensible precision (usually 3 significant figures). False precision is a red flag, not accuracy.

### The 7 stages

| Stage | Name | You can then… | Subjects |
|---|---|---|---|
| 0 | Foundations | convert units, do pressure maths, read a well schematic | Maths, physics, chemistry, units |
| 1 | Earth & fluids | explain where oil/gas sits and how it behaves | Geology, PVT/fluid properties, petrophysics |
| 2 | Reservoir | estimate volumes, flow, recovery, decline | Reservoir engineering, well testing, formation evaluation/logging |
| 3 | Drilling core | explain rig, mud, hydraulics, BHA, bits, casing, cement | Drilling, mud/hydraulics, BHA/fishing, casing/cementing |
| 4 | Well engineering | plan trajectory, pressures, integrity, problems | Well engineering, directional, well control |
| 5 | Production | complete, lift, test, separate, troubleshoot a well | Completions/workover, production, artificial lift, surface facilities |
| 6 | Professional | judge value, risk, data, and your career | HSE, economics, data/digital, interview/career |

### Suggested study rhythm (adjust to your life)

- **Weeks 1–2:** Stage 0 + geology + well anatomy. Daily unit/pressure drills.
- **Weeks 3–4:** PVT, petrophysics, logging basics, reservoir volumes/flow.
- **Weeks 5–7:** Drilling core — rig, mud, hydraulics, BHA/bits, casing/cement.
- **Weeks 8–9:** Directional, well control concepts, drilling problems, fishing.
- **Weeks 10–11:** Completions, production, artificial lift, facilities, well testing.
- **Week 12:** Economics, HSE, data, interview mock using OpenDrill's 96 questions; revisit weak formulas.
- **Ongoing:** one worked example + one calculator check per day beats weekend cramming.

### OpenDrill mapping used in this pack

OpenDrill currently offers **89 calculators** (each showing formula, working, units and limits), a **BHA builder**, fishing/well-site tools, visual labs, academy lessons and **96 career-centre interview questions**. Where a subject says “OpenDrill: …”, use the matching calculator family/lab/lesson set; if a named tool is not yet live, treat it as a build backlog item, not a broken link promise.

---

# STAGE 0 — FOUNDATIONS

## 1. Mathematics for petroleum engineers

**Clear path**
- *Beginner:* arithmetic with units, percentages, ratios, algebra rearrangement, powers/roots, logarithms (log₁₀ and ln — know they differ), graph reading (linear, semi-log, log-log).
- *Intermediate:* trigonometry (sin/cos/tan for directional surveys), geometry of circles/annuli, exponential decline, basic statistics (mean, median, spread, percentiles P10/P50/P90 — note petroleum convention can invert P10/P90 meaning; always check the definition in use).
- *Field-ready:* error/sensitivity (“what if mud weight is 0.2 ppg higher?”), significant figures, spreadsheet discipline (inputs separated, units in headers, checks), mental maths for pressure.

**Detailed topics:** unit conversion (ft↔m, psi↔bar/kPa, ppg↔SG↔lb/ft³, bbl↔m³, stb↔rb); dimensional analysis; slope/intercept; area/volume of cylinders and annuli; rate = volume/time; cumulative vs rate plots.

**Key formulas**
- Annular capacity (bbl/ft) = (Dₕ² − Dₚ²) / 1029.4, diameters in inches.
- Pipe capacity (bbl/ft) = ID² / 1029.4.
- % change = (new − old)/old × 100.

**Worked-example idea:** 8½-in hole, 5-in drill pipe, 1,000 ft: annular volume = (72.25 − 25)/1029.4 × 1000 ≈ **45.9 bbl**. Check: does that “feel” right vs pipe volume? (ID ~4.276 in → ~17.8 bbl.)

**Common mistakes:** mixing diameter and radius; log base confusion; reporting 6 decimal places from 2-significant-figure inputs; spreadsheet hard-coded constants with no units.

**Interview Qs:** How do you check a calculation? Why semi-log plots in decline/well testing? P50 meaning?
**OpenDrill:** units/pressure calculators; every calculator's “working + limits” panel as a checking habit.

## 2. Physics — pressure, fluids, mechanics, heat

**Clear path**
- *Beginner:* force, pressure = force/area, density, specific gravity, buoyancy, torque, power, energy.
- *Intermediate:* hydrostatics, Pascal's principle, Bernoulli idea (energy along a streamline), laminar vs turbulent flow, friction losses, viscosity, heat transfer basics, stress/strain, tension/compression/torsion.
- *Field-ready:* pressure gradients, equivalent mud weight, surge/swab idea, torque & drag concept, fatigue/corrosion awareness.

**Key formulas**
- Hydrostatic pressure: **P (psi) = 0.052 × MW (ppg) × TVD (ft)**. Gradient (psi/ft) = 0.052 × MW. Fresh water ≈ 0.433 psi/ft; 10 ppg ≈ 0.52 psi/ft.
- Buoyancy factor (steel in mud) ≈ **1 − MW/65.5** (MW in ppg).
- Hydraulic horsepower: **HHP = Q (gpm) × ΔP (psi) / 1714**.

**Worked-example idea:** 10.0 ppg at 10,000 ft TVD → **5,200 psi**. Same well at 12,000 ft MD but 10,000 ft TVD → still 5,200 psi (pressure uses TVD).

**Common mistakes:** using MD for pressure; psig vs psia (add ~14.7 psi); forgetting temperature/pressure change fluid density downhole.
**Interview Qs:** Why TVD for pressure but MD for volume? What is buoyancy doing to hook load?
**OpenDrill:** pressure/density/hydrostatic calculators; visual labs for gradients.

## 3. Chemistry — fluids, corrosion, treatment

**Clear path**
- *Beginner:* atoms/molecules, pH, acids/bases, salts/brines, hydrocarbons (alkanes → aromatics), combustion.
- *Intermediate:* solubility, emulsions, surfactants, scale (carbonate/sulfate), corrosion (CO₂, H₂S, oxygen, MIC), inhibitors, biocides, oxygen scavengers, mud chemistry (clays, polymers, weighting agents), cement hydration idea.
- *Field-ready:* compatibility testing concept, H₂S awareness (toxicity, detection, PPE — awareness only, site rules govern), produced-water chemistry, chemical selection trade-offs.

**Key ideas/formulas:** API gravity = 141.5/SG − 131.5 (SG at 60 °F); salinity as mg/L or ppm; pH = −log₁₀[H⁺].
**Worked-example idea:** SG 0.85 → API ≈ 141.5/0.85 − 131.5 ≈ **34.9 °API** (light-medium oil).
**Common mistakes:** treating “chemicals” as magic; ignoring compatibility (mixing incompatible brines → scale); underestimating H₂S.
**Interview Qs:** Why does CO₂ corrode steel in presence of water? What causes scale on pressure drop?
**OpenDrill:** fluid-property calculators; glossary (scale, emulsion, inhibitor).

---

# STAGE 1 — EARTH & FLUIDS

## 4. Petroleum geology

**Clear path**
- *Beginner:* rock cycle, sedimentary rocks (sandstone, limestone, shale), porosity/permeability idea, source–reservoir–seal–trap–migration–timing (the petroleum system), anticline/fault/stratigraphic traps.
- *Intermediate:* depositional environments, sequence stratigraphy idea, faults/folds, unconformities, basin types, seismic basics (reflection, velocity, depth conversion uncertainty), maps: structure/contour, isopach, net-pay maps.
- *Field-ready:* pore-pressure prediction from geology, shallow hazards, well placement uncertainty, geosteering concept, reserves uncertainty language.

**Detailed topics:** kerogen/maturation (oil window concept), cap rock integrity, fault seal, compartmentalisation, heterogeneity (layering, permeability contrast), diagenesis.
**Worked-example idea:** Given a structure map, pick a crestal location; explain trap, seal risk, and what a dry hole would teach.
**Common mistakes:** “oil lake underground” thinking — oil sits in pore space; confusing gross vs net thickness; ignoring seal/timing.
**Interview Qs:** Five elements of a petroleum system? Why shale can be source, seal and drilling problem?
**OpenDrill:** geology visual labs, field atlas, glossary.

## 5. Fluid properties & PVT

**Clear path**
- *Beginner:* oil/gas/water phases, bubble point, solution GOR (Rₛ), formation volume factors (Bₒ, Bg, Bw), viscosity, compressibility, API gravity, gas specific gravity.
- *Intermediate:* black-oil model, PVT experiments (CCE, differential liberation, separator tests — concepts), z-factor (real gas), phase envelopes, retrograde condensate idea, hydrate formation concept.
- *Field-ready:* choosing PVT correlations vs lab data, separator optimisation idea, flow assurance (wax, asphaltene, hydrates, scale) awareness.

**Key formulas**
- Gas FVF: **Bg (ft³/scf) = 0.02827 × z × T (°R) / P (psia)**. (Convert carefully if Bg in rb/scf is needed: divide by 5.615.)
- Real gas: **PV = znRT**.
- Oil in place uses Bₒᵢ to shrink reservoir barrels to stock-tank barrels.

**Worked-example idea:** z=0.90, T=660 °R, P=3,000 psia → Bg ≈ 0.02827×0.90×660/3000 ≈ **0.00560 ft³/scf** (≈0.000997 rb/scf).
**Common mistakes:** stb vs rb; psia vs psig in gas law; °F instead of °R (add 459.67); applying black-oil correlations outside their range.
**Interview Qs:** What happens below bubble point in reservoir and in tubing? Why Bₒ > 1?
**OpenDrill:** PVT/thermodynamics calculators and lessons.

## 6. Petrophysics (rock properties)

**Clear path**
- *Beginner:* porosity (total/effective), permeability (Darcy, millidarcy), water saturation S_w, wettability idea, capillary pressure idea.
- *Intermediate:* relative permeability, irreducible water saturation, Archie parameters (a, m, n), shale volume, net pay cut-offs (porosity, S_w, Vsh), core analysis (routine/special core — concepts).
- *Field-ready:* saturation-height functions, upscaling core→log→model, uncertainty in φ/k/S_w and its effect on volumes.

**Key formulas**
- Porosity φ = pore volume / bulk volume.
- Archie: **S_wⁿ = a·R_w / (φᵐ · R_t)**.
- Darcy (field units, linear): **q (stb/d) = 0.001127 · k(md)·A(ft²)·Δp(psi) / (μ(cp)·B·L(ft))**.

**Worked-example idea:** a=1, m=n=2, φ=0.20, R_w=0.05 Ω·m, R_t=20 Ω·m → S_w² = 0.05/(0.04×20)=0.0625 → **S_w=0.25**.
**Common mistakes:** using total porosity for pay; Archie in shaly sands without correction; permeability from porosity alone.
**Interview Qs:** High porosity but no flow — why? What does S_w=0.25 imply for hydrocarbon pore volume?
**OpenDrill:** petrophysics calculators (porosity, Archie), lessons.

---

# STAGE 2 — RESERVOIR & MEASUREMENT

## 7. Reservoir engineering

**Clear path**
- *Beginner:* reservoir drive mechanisms (solution gas, gas cap, water drive, compaction), material balance idea, recovery factor, OOIP/OGIP, decline curves.
- *Intermediate:* radial flow, skin, productivity index, IPR (Vogel), material balance equations, Havlena–Odeh idea, water influx models (concept), fractional flow/Buckley–Leverett idea, sweep efficiency (areal/vertical/microscopic).
- *Field-ready:* history matching concept, forecasting with uncertainty, EOR screening (waterflood, gas injection, thermal, chemical — concepts), reservoir management/surveillance, reserves classification (proved/probable/possible — definitions vary by system; cite the system you use).

**Key formulas**
- **OOIP (stb) = 7758 · A(acres) · h(ft) · φ · (1−S_w) / Bₒᵢ**.
- **OGIP (scf) = 43,560 · A · h · φ · (1−S_w) / Bgᵢ** with Bgᵢ in ft³/scf.
- Radial oil flow: **q = 0.00708 · k·h·Δp / (μ·B·[ln(rₑ/r_w)+s])** (field units).
- Productivity index **J = q/(p̄ − p_wf)**; Vogel: **q/q_max = 1 − 0.2(p_wf/p̄) − 0.8(p_wf/p̄)²**.
- Arps decline: **q = qᵢ/(1+b·Dᵢ·t)^(1/b)** (b=0 exponential, b=1 harmonic).

**Worked-example idea:** A=1,000 ac, h=50 ft, φ=0.20, S_w=0.25, Bₒᵢ=1.25 → OOIP = 7758×1000×50×0.20×0.75/1.25 ≈ **46.5 MMstb**. At 30% recovery ≈ 14.0 MMstb recoverable (state RF assumption!).
**Common mistakes:** OOIP quoted as reserves; net vs gross h; Bₒ direction (divide, not multiply); decline b>1 forever without terminal decline.
**Interview Qs:** Drive mechanisms and expected recovery? Why pressure maintenance? Skin meaning?
**OpenDrill:** reservoir/volumes/decline calculators; forecast labs.

## 8. Formation evaluation & well logging

**Clear path**
- *Beginner:* why we log; open-hole vs cased-hole; GR (shale indicator), resistivity (hydrocarbon vs water), density/neutron porosity, sonic, caliper; depth matching; log header/QC.
- *Intermediate:* invasion/flushed zone, Rₒ/Rₜ/R_xo, crossplots (density–neutron), Vsh from GR, lithology identification, saturation from resistivity, MDT/wireline formation tester concept, LWD vs wireline trade-offs.
- *Field-ready:* petrophysical workflow (QC → Vsh → φ → S_w → cut-offs → net pay), uncertainty, cased-hole saturation/integrity logs concept, cement evaluation log concept (CBL/VDL idea).

**Key formulas**
- Density porosity: **φ_D = (ρ_ma − ρ_b)/(ρ_ma − ρ_f)**.
- GR index: **I_GR = (GR − GR_clean)/(GR_shale − GR_clean)** (then Vsh transform as appropriate).

**Worked-example idea:** ρ_ma=2.65, ρ_b=2.30, ρ_f=1.0 g/cc → φ_D = 0.35/1.65 ≈ **0.212**.
**Common mistakes:** reading GR as “oil detector”; ignoring borehole/environmental corrections; single-curve answers.
**Interview Qs:** Density–neutron crossover meaning? How identify pay on logs?
**OpenDrill:** logging/petrophysics calculators; visual labs.

## 9. Well testing

**Clear path**
- *Beginner:* drawdown/buildup idea, transient vs stabilised flow, Horner plot idea, skin and wellbore storage concepts.
- *Intermediate:* radial flow regime identification, derivative plot idea, permeability-thickness (kh), skin factor, boundaries (faults, closed system), DST concept, interference/pulse testing idea.
- *Field-ready:* test design (rates, duration, gauges), rate-normalised analysis, production logging (PLT) concept, allocating production, diagnosing damage vs depletion.

**Key formulas**
- Horner slope: **k = 162.6 · q·B·μ / (m·h)** (field units, m = psi/log-cycle slope).
- Skin adds Δp_skin ≈ 0.869·m·s (conceptual use with consistent definitions).

**Worked-example idea:** q=1,000 stb/d, B=1.2, μ=2 cp, m=50 psi/cycle, h=50 ft → k = 162.6×1000×1.2×2/(50×50) ≈ **156 md**.
**Common mistakes:** analysing wellbore-storage data as reservoir; wrong rate history; skin blamed for everything.
**Interview Qs:** What does a buildup test give that a rate gauge cannot? Negative skin meaning?
**OpenDrill:** well-test calculators/lessons; interview bank.

---

# STAGE 3 — DRILLING CORE

## 10. Drilling engineering (rig, bits, operations)

**Clear path**
- *Beginner:* well lifecycle (plan → spud → drill sections → case/cement → complete → produce → abandon), rig types (land, jack-up, semi-sub, drillship — where each works), rig systems (hoisting, rotating, circulating, power, well control), drill string components, bit types (PDC, roller cone, diamond), ROP/WOB/RPM.
- *Intermediate:* bit selection/dull grading idea, drilling parameters optimisation, MSE, vibration/stick-slip idea, tripping, reaming, hole cleaning, lost circulation/stuck pipe mechanisms, DDR (daily drilling report) and NPT (non-productive time).
- *Field-ready:* section planning, flat-time vs drilling time, contractor/service-company interfaces, tender/mobilisation logic, lessons-learned (AAR) culture.

**Key formulas**
- **MSE (psi) ≈ WOB/A_bit + 120π·N·T/(A_bit·ROP)** (N=rpm, T=ft·lbf, ROP=ft/hr, A=in²) — trend tool, not absolute truth.
- Rotary power/torque relations; hook load with buoyancy.

**Worked-example idea:** Compare two parameter sets by MSE trend; lower MSE at same rock = more efficient — then ask what could fake the signal (sensor, rock change).
**Common mistakes:** “more WOB always faster”; ignoring hole cleaning at high ROP; confusing drilling time with total well time.
**Interview Qs:** PDC vs roller cone? What is NPT and give examples? Rig selection by water depth?
**OpenDrill:** drilling calculators, rig visual labs, DDR tools, field atlas.

## 11. Drilling fluids (mud) & hydraulics

**Clear path**
- *Beginner:* mud functions (carry cuttings, cool/lubricate bit, support borehole, control pressure, transmit hydraulics), water-based vs oil/synthetic-based mud, density, viscosity, filtrate/cake idea, solids control (shale shaker → centrifuge chain).
- *Intermediate:* rheology models (Bingham plastic, power law, Herschel–Bulkley idea), PV/YP, gels, ECD, annular velocity, critical velocity idea, surge/swab, barite weighting, dilution, LCM for losses (concept), mud testing (density, funnel viscosity, retort — concepts).
- *Field-ready:* hydraulics optimisation (bit vs system pressure split), hole cleaning in deviated wells, barite sag idea, mud programme logic, waste/environmental handling.

**Key formulas**
- **PV (cp) = θ₆₀₀ − θ₃₀₀; YP (lbf/100ft²) = θ₃₀₀ − PV; AV = θ₆₀₀/2** (dial readings).
- **ECD (ppg) = MW + ΔP_annular/(0.052·TVD)**.
- **Annular velocity (ft/min) = 24.5·Q(gpm)/(Dₕ²−Dₚ²)**.
- Bit pressure drop/nozzle: TFA from nozzle sizes; jet velocity and bit HHP/HSI concepts.

**Worked-example idea:** MW 10.0 ppg, ΔP_ann 260 psi, TVD 10,000 ft → ECD **10.5 ppg**. Q=400 gpm, 8½-in hole, 5-in pipe → AV ≈ **207 ft/min**.
**Common mistakes:** ECD vs static MW confusion; viscosity = density confusion; ignoring cuttings loading and temperature.
**Interview Qs:** Why ECD matters for losses/kicks? PV vs YP meaning?
**OpenDrill:** mud/hydraulics calculators (ECD, AV, HHP, capacities), workbook lessons.

## 12. BHA, downhole tools & fishing

**Clear path**
- *Beginner:* BHA = bottomhole assembly: bit, stabilizers, drill collars, HWDP, jar, MWD/LWD (schematic roles), motors/RSS idea; connections (tool joints), OD/ID/drift, inspection idea.
- *Intermediate:* BHA tendency (build/hold/drop by stabilizer placement — concept, no universal rule), stiffness transition, jar placement/operation concept, shock tools, reamers, underreamers, casing-while-drilling idea.
- *Field-ready:* compatibility checks (connection type/size, OD vs hole/casing drift, ID/flow path, thread condition, inspection records), tool mobilisation/inspection documentation, fishing decision flow.

**Fishing detailed topics:** fish = anything lost/stuck downhole; identify fish (what, where, top depth) → well condition/safety → stuck mechanism (differential, mechanical, junk, keyseat) → free-point concept → tool family: **overshot** (external catch), **spear** (internal catch), **jar** (impact), **mill/junk basket/magnet** → compatibility (fish OD/ID, connection, hole size) → contingency/sidetrack decision. Educational flow only; real fishing needs specialist supervision.
**Worked-example idea:** Fish OD 5 in in 8½-in hole: list catch-tool family, checks before running, and what information you still need (top profile, connection, stuck mechanism).
**Common mistakes:** choosing tool by name not geometry; ignoring fish top condition; no contingency.
**Interview Qs:** Overshot vs spear? Why HWDP? Jar purpose and placement idea?
**OpenDrill:** **BHA builder**, fishing tools/reference, tool glossary, well-site tools.

## 13. Casing, cementing & wellhead

**Clear path**
- *Beginner:* why case a well (isolate formations, protect freshwater, contain pressure, provide conduit); strings: conductor → surface → intermediate → production casing/liner; shoe, float equipment idea, wellhead, BOP stack idea.
- *Intermediate:* casing design loads (burst, collapse, tension — concepts; real design by qualified engineers to current standards), grade/weight/connection, centralization, cement functions, slurry properties (density, thickening time, fluid loss — concepts), primary cementing sequence (spacer → slurry → displacement → bump plug — concept), remedial/squeeze idea.
- *Field-ready:* casing-seat selection logic (pore/fracture window), liner vs full string trade-offs, cement evaluation, annular pressure/barrier philosophy, well integrity lifecycle.

**Key formulas**
- Annular volume (bbl) = **(Dₕ² − D_c²)/1029.4 × L(ft)**. Example: 12¼-in hole, 9⅝-in casing, 1,000 ft → (150.06−92.64)/1029.4×1000 ≈ **56 bbl** theoretical (no washout/excess).
- Shoe test concepts: FIT/LOT vocabulary (what they prove, what they do not).

**Common mistakes:** schematic sizes treated as design; ignoring washout/excess cement; cement as “glue” only (it is a barrier + support).
**Interview Qs:** Liner vs casing? Why intermediate string? What is a casing shoe test for?
**OpenDrill:** casing/cementing calculators and workbook; construction/well schematic labs.

---

# STAGE 4 — WELL ENGINEERING

## 14. Well engineering & well planning

**Clear path**
- *Beginner:* well objectives, target/depth, pore pressure vs fracture gradient window, mud-weight window, well schematic reading, AFE (authorisation for expenditure) idea.
- *Intermediate:* casing-seat selection, trajectory types (vertical, deviated, horizontal, multilateral idea), torque/drag and hydraulics modelling concepts, risk register, offset-well analysis, time/cost estimation.
- *Field-ready:* basis of design, management of change, barrier envelopes, well integrity management, abandonment (P&A) concepts, decommissioning awareness.

**Detailed topics:** subsurface uncertainty, shallow hazards, anti-collision awareness, survey programme, contingency casing, long-lead equipment, regulatory permits (jurisdiction-specific).
**Worked-example idea:** Given pore gradient 0.60 psi/ft and fracture 0.75 psi/ft at 10,000 ft TVD, mud window in ppg = 0.60/0.052≈**11.5** to 0.75/0.052≈**14.4 ppg** before safety margins/ECD — then discuss why usable window is narrower.
**Common mistakes:** planning to a single “expected” pressure; no contingency; cost estimate without NPT allowance.
**Interview Qs:** What narrows a mud window? Offset well use?
**OpenDrill:** well-construction labs, scenarios, DDR/case tools.

## 15. Directional & horizontal drilling

**Clear path**
- *Beginner:* inclination/azimuth, MD vs TVD vs horizontal displacement, build/hold/drop sections, kickoff point, target window.
- *Intermediate:* survey methods (MWD, gyro — concepts), minimum-curvature calculation, dogleg severity (DLS), toolface, motor vs rotary-steerable, geosteering idea, wellbore tortuosity, torque/drag in deviated wells.
- *Field-ready:* anti-collision/ellipse of uncertainty concept, magnetic declination/grid correction, landing a horizontal, completion implications of trajectory.

**Key formulas**
- **DLS (°/100 ft) = dogleg angle β° × 100 / ΔMD(ft)**.
- Minimum curvature ratio factor **RF = 2·tan(β/2)/β** (β in radians).

**Worked-example idea:** β=3° over 100 ft MD → **DLS 3°/100 ft**. Ask: acceptable for casing/completion running? (Depends — state what else you need.)
**Common mistakes:** TVD/MD swaps; azimuth reference confusion (true/magnetic/grid); ignoring survey uncertainty.
**Interview Qs:** Why minimum curvature? Motor vs RSS trade-offs?
**OpenDrill:** directional/survey calculators, survey worked examples, 3D wellbore labs.

## 16. Well control (concepts — certification is separate)

**Clear path**
- *Beginner:* primary/secondary barrier idea, kick definition (formation influx when BHP < pore pressure), kick indicators vocabulary, pore/fracture gradients, MAASP vocabulary.
- *Intermediate:* shut-in pressures (SIDPP/SICP concepts), kill-mud-weight arithmetic, gas migration/expansion idea (Boyle's law), kick tolerance concept, shallow-gas hazard awareness.
- *Field-ready:* (only via certified training + site procedures) — this pack deliberately teaches **concepts and arithmetic only, never a kill procedure**.

**Key formulas (arithmetic only)**
- Kill MW concept: **KMW = MW + SIDPP/(0.052·TVD)**. Example: MW 10.0, SIDPP 260 psi, TVD 10,000 ft → **10.5 ppg**.
- MAASP concept: **(fracture gradient − MW gradient) × TVD_shoe** in consistent units.

**Common mistakes:** treating concept maths as operational competence; ignoring gas expansion; confusing kick with blowout (kick = influx; blowout = uncontrolled flow).
**Interview Qs:** Kick vs blowout? Why gas kick more dangerous than water kick? Barrier philosophy?
**OpenDrill:** well-control concept calculators/lessons with disclaimer; IWCF Level 1 is awareness-level — always state your actual certification level honestly.

## 17. Drilling problems & troubleshooting

**Clear path**
- *Beginner:* stuck pipe types, lost circulation, wellbore instability (shale), washout, bit balling, poor hole cleaning signs.
- *Intermediate:* differential sticking mechanism, keyseat, pack-off, losses vs gains diagnosis, torque/drag trends, ECD management.
- *Field-ready:* decision trees, when to stop and escalate, sidetrack economics concept, incident reporting/lessons.

**Worked-example idea:** Losses at ECD 10.5 ppg but static 10.0 ppg: list hypotheses (fracture at shoe, weak zone, surge) and data to check before acting.
**Common mistakes:** treating symptoms; one-cause thinking; hiding NPT.
**Interview Qs:** Differential vs mechanical sticking? First checks on losses?
**OpenDrill:** troubleshooting tools, scenarios, drilling-problems workbook.

---

# STAGE 5 — COMPLETIONS & PRODUCTION

## 18. Completions & workover

**Clear path**
- *Beginner:* completion = making the drilled well produce safely: tubing, packer, safety valve (SSSV idea), wellhead/tree, perforating idea, gravel pack/screens idea, Christmas tree functions.
- *Intermediate:* open-hole vs cased-hole completions, single/dual, intelligent completions idea, stimulation concepts (acidising, hydraulic fracturing — concepts, pressures, proppant idea), sand control selection logic, inflow-control devices idea.
- *Field-ready:* completion design workflow, tubing sizing/nodal link, workover types (rig/rigless, wireline, coiled tubing, snubbing — concepts), well intervention risk/barriers, P&A.

**Detailed topics:** perforation phasing/density concepts, skin from perforations, formation damage/remediation, scale/corrosion in tubing, hydrate management in subsea completions.
**Worked-example idea:** Choose completion concept for (a) strong sandstone, (b) unconsolidated sand, (c) fractured carbonate — justify sand control and stimulation choices qualitatively.
**Common mistakes:** completion as afterthought; tubing too big (liquid loading) or too small (friction); ignoring future intervention access.
**Interview Qs:** Packer purpose? Why SSSV? Gravel pack vs frac pack idea?
**OpenDrill:** completions/production lessons, tool glossary, interview bank.

## 19. Production engineering & nodal analysis

**Clear path**
- *Beginner:* production system chain (reservoir → tubing → choke → flowline → separator), rates, GOR/water cut, choke function, bean-up idea.
- *Intermediate:* IPR vs TPR/VLP nodal analysis, operating point, liquid loading, heading/slugging idea, well performance diagnostics, allocation/metering idea.
- *Field-ready:* production optimisation, debottlenecking, surveillance (rates, pressures, fluid levels), decline management, mature-field rejuvenation.

**Key formulas**
- Water cut = water rate / total liquid rate. GOR = gas rate / oil rate (state units/conditions).
- Nodal operating point: IPR pressure = TPR pressure at same rate (graphical solution).

**Worked-example idea:** Sketch IPR falling and TPR U-curve; show effect of (a) reservoir depletion, (b) smaller tubing, (c) artificial lift.
**Common mistakes:** maximising rate today vs recovery; ignoring water/gas handling limits; choke changes without surveillance.
**Interview Qs:** Nodal analysis in one minute? Liquid loading signs?
**OpenDrill:** production calculators, forecast/decline labs.

## 20. Artificial lift

**Clear path**
- *Beginner:* why lift (reservoir pressure insufficient / liquid column too heavy); methods map: gas lift, ESP, rod pump (SRP), PCP, hydraulic/jet pump, plunger lift.
- *Intermediate:* selection logic (rate, depth, GOR, solids, deviation, power, offshore vs land), gas-lift valve concept, ESP components (pump/motor/seal/cable) and head/rate idea, rod-pump displacement, pump intake pressure.
- *Field-ready:* lift surveillance/troubleshooting (gas locking, sand, scale, power), run-life/economics, hybrid lift, automation.

**Key formulas (concepts)**
- Rod-pump theoretical displacement ∝ plunger area × stroke × speed (apply volumetric efficiency).
- ESP head adds pressure: ΔP = gradient × head; match pump curve to system curve (nodal again).

**Worked-example idea:** High-rate offshore well vs low-rate deviated land well: pick lift method each, list 3 selection drivers and 2 failure modes.
**Common mistakes:** lift selection by habit; ignoring gas/solids; no power/cable plan for ESP.
**Interview Qs:** Gas lift vs ESP? Why ESP struggles with free gas?
**OpenDrill:** production/lift calculators where available; interview bank.

## 21. Surface facilities & flow assurance

**Clear path**
- *Beginner:* separation (2-phase/3-phase), test vs production separators, heaters, pumps/compressors idea, storage/export, produced-water treatment, flare/vent concept.
- *Intermediate:* separator sizing idea (residence time, droplet settling — Stokes' law concept), emulsion breaking, dehydration (TEG idea), gas compression stages, metering/allocation, pipeline pressure drop idea.
- *Field-ready:* facility bottlenecks, turndown, flow assurance management (hydrates/wax/asphaltene/scale/corrosion), integrity/inspection awareness, emissions/methane awareness.

**Key formula**
- Stokes settling velocity concept: **v ∝ d²(ρ_drop − ρ_continuous)/μ** — bigger droplets, bigger density contrast, lower viscosity = faster separation.

**Worked-example idea:** Why heating helps separation (viscosity down) but costs energy and may flash light ends — trade-off discussion.
**Common mistakes:** facilities sized for day-1 rates only; water/gas growth ignored; flare as routine disposal.
**Interview Qs:** 2 vs 3 phase separator? Emulsion breaking methods?
**OpenDrill:** facilities/flow calculators where available; industry/field labs.

---

# STAGE 6 — PROFESSIONAL ENGINEER

## 22. HSE & well integrity

**Clear path**
- *Beginner:* hazard vs risk, PPE, permits to work idea, stop-work authority, incident/near-miss reporting, H₂S/LEL awareness.
- *Intermediate:* risk matrix, bow-tie/barrier thinking, SIMOPS, lifting safety, dropped objects, process safety vs personal safety, management of change.
- *Field-ready:* safety case concept, well integrity barriers/testing, ALARP idea, human factors, contractor management, environmental protection (spills, waste, emissions).

**Detailed topics:** well barrier envelopes (primary/secondary), barrier verification, annulus pressure management vocabulary, emergency response roles (awareness).
**Worked-example idea:** Build a bow-tie for “loss of well control”: threats, barriers, consequences, recovery measures.
**Common mistakes:** PPE as first control (it is last); normalising deviance; production pressure overriding stop-work.
**Interview Qs:** Barrier philosophy? Example of stop-work? Personal vs process safety?
**OpenDrill:** HSE/well-integrity lessons and scenarios; always defer to site rules.

## 23. Petroleum economics & reserves

**Clear path**
- *Beginner:* capex/opex/abandonment cost, revenue = rate × price − royalties/tax (fiscal terms vary), cash flow, payout.
- *Intermediate:* discounting, NPV, IRR, unit technical cost, breakeven price, sensitivity/tornado charts, reserves vs resources, decline-based forecasting.
- *Field-ready:* portfolio ranking, farm-in/out idea, PSC vs concession fiscal concepts, carbon cost awareness, decommissioning liability.

**Key formulas**
- **NPV = Σ CF_t/(1+r)^t**. IRR = discount rate where NPV = 0 (interpret with care).
- Simple payout = initial investment / annual net cash flow (ignores time value — say so).

**Worked-example idea:** −$10 MM now, +$4 MM/yr for 4 years, r=10%: NPV = −10 + 4×(0.909+0.826+0.751+0.683) ≈ −10+12.68 = **+$2.68 MM**.
**Common mistakes:** undiscounted sums presented as value; price deck hidden; reserves booked without commerciality.
**Interview Qs:** NPV vs IRR conflict? What makes reserves “proved”?
**OpenDrill:** reserves/economics calculators and workbook.

## 24. Data, digital & software literacy

**Clear path**
- *Beginner:* spreadsheets done properly, data QC, units/metadata, plotting, file/version discipline.
- *Intermediate:* Python basics for engineers (tables, plots, simple models), databases idea, real-time drilling data (WITSML concept), dashboards, uncertainty/Monte Carlo idea.
- *Field-ready:* digital twins concept (and hype filter), ML use/limits in subsurface, automation, cyber/OT awareness, reproducible workflows (Git idea — OpenDrill itself is the example).

**Worked-example idea:** Reproduce one OpenDrill calculator in a spreadsheet/Python, test edge cases (zero, negative, unit swap), document limits.
**Common mistakes:** black-box trust; training data leakage; pretty dashboard, wrong units.
**Interview Qs:** How validate a model? Example of data QC catching an error?
**OpenDrill:** calculators as transparent models (formula + working + limits); open-source repo as portfolio evidence.

## 25. Interview & career path (field-engineer readiness)

**Clear path**
- *Beginner:* 60-second introduction (degree → experience → skills → target), honest experience framing (professional vs supervised vs observation vs academic — never upgrade support to lead), CV evidence bank.
- *Intermediate:* technical Q&A by subject (use sections above), worked-example fluency (hydrostatic, ECD, volumes, OOIP, Archie, DLS), company research, STAR stories.
- *Field-ready:* rig/field readiness (certificates, medical, travel/rotation realities — verify current requirements per employer/country), tender/mobilisation vocabulary, reporting (DDR), escalation and teamwork examples.

**High-yield interview set (answer aloud, with units + assumptions)**
1. Hydrostatic pressure and TVD vs MD. 2. ECD vs static mud weight. 3. Casing string purposes. 4. Overshot vs spear. 5. BHA components/roles. 6. Kick vs blowout, barrier philosophy. 7. OOIP vs reserves. 8. Archie saturation. 9. IPR/TPR nodal point. 10. Gas lift vs ESP. 11. DLS meaning. 12. NPT examples and reduction. 13. HSE stop-work example. 14. NPV in one minute. 15. Why this company/role, with evidence.

**Common mistakes:** invented rig experience (disqualification risk), memorised answers with no units, no questions for the interviewer, salary talk before value.
**OpenDrill:** **96 interview questions**, career centre, BHA builder and calculators as live demonstration material.

---

## Master formula sheet (field units — check units every time)

| Quantity | Formula | Notes |
|---|---|---|
| Hydrostatic P | 0.052·MW(ppg)·TVD(ft) psi | TVD only |
| Gradient | 0.052·MW psi/ft | water 0.433 |
| ECD | MW + ΔP_ann/(0.052·TVD) ppg | circulating |
| Annular velocity | 24.5·Q/(Dₕ²−Dₚ²) ft/min | Q gpm, D in |
| Capacity | D²/1029.4 bbl/ft; annulus (Dₕ²−Dₚ²)/1029.4 | |
| HHP | Q·ΔP/1714 | Q gpm, ΔP psi |
| Buoyancy factor | 1 − MW/65.5 | steel |
| PV / YP | θ₆₀₀−θ₃₀₀ / θ₃₀₀−PV | dial readings |
| Kill MW (concept) | MW + SIDPP/(0.052·TVD) | arithmetic only |
| DLS | β·100/ΔMD °/100 ft | |
| OOIP | 7758·A·h·φ·(1−S_w)/Bₒᵢ stb | A acres, h ft |
| Archie | S_wⁿ = aR_w/(φᵐR_t) | clean sands |
| Radial q | 0.00708khΔp/(μB[ln(rₑ/r_w)+s]) | field units |
| Vogel | q/q_max = 1−0.2x−0.8x², x=p_wf/p̄ | solution-gas |
| Bg | 0.02827·zT/P ft³/scf | T °R, P psia |
| API gravity | 141.5/SG − 131.5 | 60 °F |
| Well-test k | 162.6qBμ/(mh) md | m psi/cycle |
| NPV | Σ CF_t/(1+r)^t | state r, price deck |

## Glossary starter (expand in OpenDrill glossary)
AFE, ALARP, BHA, BOP, DDR, DLS, ECD, ESP, FIT/LOT, GOR, HWDP, IPR/TPR, MAASP, MD/TVD, MSE, MWD/LWD, NPT, OOIP/OGIP, P&A, PV/YP, ROP, RSS, SIDPP/SICP, SSSV, WOB, WOC.

## References to cite (verify current editions)
Standard textbooks by subject (drilling, reservoir, production, petrophysics, well testing, facilities); API/ISO standards by number/title only (no copyrighted tables); manufacturer tool pages for external reading; open university drilling texts. OpenDrill pages should link references, state edition/date checked, and keep the educational disclaimer visible.

## Build backlog for OpenDrill from this path
1. Stage/subject navigation matching sections 1–25; progress checklist per subject.
2. Each calculator tagged to subject + stage; each lesson ends with worked example + interview Qs.
3. “Clear path” homepage route: Stage 0→6 with time estimates and prerequisites.
4. Formula sheet page generated from calculator metadata (single source, no drift).
5. Counts/attribution single-source: 89 calculators, 96 questions, “Built by Raj Kumar Mandapalli”.

*End of pack — educational only. Pending Raj approval for branch/PR; do not merge to main without Raj.*
