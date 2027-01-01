# OpenDrill stronger content pack (educational only)

> Educational self-study only. Not operational guidance, well-control certification, equipment selection, or a substitute for approved procedures, current standards, and qualified supervision. Use fictional data.

Built by **Raj Kumar Mandapalli**, petroleum engineer. Free and open source.

## Learning path: foundations → field engineering concepts
1. Foundations: units, pressure, geology, well anatomy, rig equipment.
2. Drilling core: mud, hydraulics, BHA, bits, casing, cementing concepts.
3. Directional + wellbore quality: survey, DLS, torque/drag concepts.
4. Problems: stuck pipe, losses, kicks (concepts), fishing.
5. Field engineer readiness: DDR/NPT, reports, tenders/mobilisation, interview practice, OpenDrill calculators with worked examples.

## 1) Hydraulics chain (worked)
Formulas: hydrostatic P=0.052·MW(ppg)·TVD(ft) psi. ECD=MW+ΔP_ann/(0.052·TVD). Annular velocity ft/min = 24.5·Q(gpm)/(Dh²−Dp²) (Dh,Dp in). HHP=Q·ΔP/1714.
Example: MW 10.0 ppg, TVD 10,000 ft → P=5,200 psi. ΔP_ann 260 psi → ECD=10.5 ppg. Q=400 gpm, Dh=8.5 in, Dp=5 in → AV≈207 ft/min. Limits: uniform density, supplied friction loss, no cuttings/temperature/transients.

## 2) BHA roles (schematic)
Bit cuts rock; stabilizers control inclination tendency/contact; drill collars add weight/stiffness; jar delivers impact for stuck pipe; MWD/LWD measures survey/formation (schematic only here); heavy-weight drill pipe transitions stiffness. Compatibility checks: connection type/size, OD vs hole/casing drift, ID/flow path, thread condition, inspection records. No suitability verdict.

## 3) Casing strings (schematic)
Conductor → surface → intermediate → production casing/liner, each cemented, shoe at bottom of string, wellhead/BOP on top. Purpose: isolate formations, protect freshwater, contain pressure, provide conduit. Concepts: burst/collapse/tension are design checks for qualified engineers with current standards; OpenDrill teaches vocabulary and geometry only. Worked geometry: annular volume bbl=(Dh²−Dc²)/1029.4·L(ft). Example Dh=12.25, Dc=9.625, L=1,000 → ≈56 bbl (theoretical, no washout/excess).

## 4) Fishing decision flow
Identify fish (what, where, top depth) → well condition/safety → free-point/stuck mechanism concept → choose tool family (overshot external catch, spear internal catch, jar impact, mill/junk basket) → compatibility (fish OD/ID, connection, hole size) → contingency. Educational flow only; real fishing needs specialist supervision.

## 5) Well control basics (concepts only)
Kick = formation influx when bottomhole pressure < pore pressure. Concepts: pore pressure, fracture gradient, MAASP vocabulary, shut-in recognition, kick tolerance idea. Formula concept: kill mud weight = MW + SIDPP/(0.052·TVD). Example MW 10, SIDPP 260 psi, TVD 10,000 → 10.5 ppg arithmetic only. This is NOT a kill procedure.

## 6) Directional / DLS (worked)
DLS (°/100 ft)=dogleg angle β°·100/ΔMD(ft). Minimum curvature RF=2·tan(β/2)/β. Example β=3° over 100 ft → DLS=3°/100 ft. Limits: no uncertainty, magnetic/grid correction, collision or steering checks.

## 7) Interview worked Q&A (additions)
Q: ECD vs static MW? A: ECD adds annular friction; example above 10.0→10.5 ppg; state assumptions.
Q: Why stabilizers? A: contact points influence BHA tendency; placement matters, no universal rule.
Q: Casing purpose? A: isolation, pressure containment, conduit; strings nested and cemented.
Q: Overshot vs spear? A: external vs internal catch; selection depends fish geometry/condition.
Q: TVD vs MD? A: pressure uses TVD, volume/length uses MD/section length.

## Glossary additions
BHA, ECD, DLS, fish, jar, overshot, spear, casing shoe, liner, MAASP, SIDPP, TVD, MD, NPT, DDR, drift, connection, stabilizer, drill collar, HWDP.

## References to cite
Introduction to Drilling Engineering (Shor, open text); Drilling Manual hydraulics pages; API/ISO standards by number/title only (no copyrighted tables); manufacturer tool pages for external reading. Verify current editions independently.
