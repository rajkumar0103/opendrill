# Lesson 8X — Drilling-fluids and hydraulics workbook

Excellent—here is **Lesson 8X: Drilling-fluids and hydraulics calculation workbook**.  
Work the problems first, then compare with the full solutions below each one.

***

## Constants and formulas (oilfield units)

Use these unless stated otherwise.

- Hydrostatic pressure:  
  \[
  P_h = 0.052 \times MW \times TVD
  \]
- Pressure gradient:  
  \[
  \text{Gradient} = 0.052 \times MW
  \]
- ECD:  
  \[
  ECD = MW + \frac{\Delta P_{\text{ann}}}{0.052 \times TVD}
  \]
- Annular velocity:  
  \[
  AV = \frac{24.5 \times Q}{D_h^2 - D_p^2}
  \]
- Bit area:  
  \[
  A_{\text{bit}} = \frac{\pi D^2}{4}
  \]
- Bit hydraulic horsepower:  
  \[
  HHP = \frac{\Delta P_{\text{bit}} \times Q}{1714}
  \]
- HSI:  
  \[
  HSI = \frac{HHP}{A_{\text{bit}}}
  \]
- Bingham plastic rheology (field):  
  \[
  PV = \theta_{600} - \theta_{300}
  \]
  \[
  YP = \theta_{300} - PV
  \]
  \[
  AV_{\text{app}} = \frac{\theta_{600}}{2}
  \]

***

## Section 1 — Mud weight, hydrostatic, and EMW

### Problem 1 — Hydrostatic and gradient
MW = 11.8 ppg, TVD = 10,200 ft.  
Find: (a) hydrostatic pressure, (b) pressure gradient.

**Solution**  
(a) \(P_h = 0.052 \times 11.8 \times 10{,}200 = 6{,}251.5\ \text{psi}\)  
(b) Gradient \(= 0.052 \times 11.8 = 0.6136\ \text{psi/ft}\)

***

### Problem 2 — Change in hydrostatic from MW change
TVD = 9,500 ft. MW changes from 11.0 to 12.2 ppg.  
Find change in hydrostatic pressure.

**Solution**  
\(\Delta P_h = 0.052 \times (12.2 - 11.0) \times 9{,}500\)  
\(\Delta P_h = 0.052 \times 1.2 \times 9{,}500 = 592.8\ \text{psi}\)

***

### Problem 3 — EMW from pressure
Pressure = 6,800 psi at TVD = 11,000 ft. Find EMW (ppg).

**Solution**  
\(EMW = \dfrac{6{,}800}{0.052 \times 11{,}000} = \dfrac{6{,}800}{572} = 11.89\ \text{ppg}\)

***

## Section 2 — Rheology (PV, YP, gels, interpretation)

### Problem 4 — Basic rheology calculation
Viscometer readings: \(\theta_{600} = 58\), \(\theta_{300} = 36\).  
Find: PV, YP, apparent viscosity.

**Solution**  
\(PV = 58 - 36 = 22\ \text{cP}\)  
\(YP = 36 - 22 = 14\ \text{lb/100 ft}^2\)  
\(AV = 58 / 2 = 29\ \text{cP}\)

***

### Problem 5 — Rheology trend interpretation
Yesterday: PV = 18 cP, YP = 10 lb/100 ft².  
Today: PV = 26 cP, YP = 16 lb/100 ft². Solids control unchanged.  
Give two possible causes and two actions.

**Solution (model answer)**  
Possible causes: increased drilled solids loading; flocculation from contamination (cement, salt, CO₂); temperature-related rheology change.  
Actions: improve solids control (shakers, desanders/desilters, centrifuge); check for contamination and treat chemically per mud program; review gel strengths and circulation practices.

***

### Problem 6 — Gel strengths and break-circulation pressure
10-second gel = 8 lb/100 ft², 10-minute gel = 22 lb/100 ft².  
Explain why very high 10-minute gels can be a problem when restarting pumps after a long static period.

**Solution (model answer)**  
High 10-minute gels mean strong gel structure when static. Restarting pumps may require high pressure to break circulation, which can:  
- Increase swab/surge-like effects.  
- Risk exceeding fracture pressure or inducing losses.  
- Create pressure spikes that destabilize the wellbore.

***

## Section 3 — ECD and pressure-window management

### Problem 7 — Basic ECD
MW = 12.0 ppg, \(\Delta P_{\text{ann}} = 480\) psi, TVD = 10,000 ft. Find ECD.

**Solution**  
\(ECD = 12.0 + \dfrac{480}{0.052 \times 10{,}000} = 12.0 + \dfrac{480}{520} = 12.0 + 0.923 = 12.92\ \text{ppg}\)

***

### Problem 8 — ECD in a narrow window
Pore EMW = 11.4 ppg, fracture EMW = 13.0 ppg.  
MW = 12.0 ppg, \(\Delta P_{\text{ann}} = 560\) psi, TVD = 10,400 ft.  
(a) Compute ECD. (b) Is it within the window? (c) If not, name two adjustments.

**Solution**  
(a) \(ECD = 12.0 + \dfrac{560}{0.052 \times 10{,}400} = 12.0 + \dfrac{560}{540.8} = 12.0 + 1.036 = 13.04\ \text{ppg}\)  
(b) 13.04 ppg > 13.0 ppg → slightly above fracture EMW (not safe).  
(c) Adjustments: reduce flow rate to lower annular friction; optimize rheology (lower YP/gels if compatible with hole cleaning); reduce ROP; consider staged circulation or lighter mud if allowed by well-control analysis.

***

### Problem 9 — Section-by-section ECD concept
Open-hole annular friction = 420 psi. Casing annular friction = 180 psi. TVD = 9,800 ft, MW = 11.7 ppg.  
Assume the bit is at TD in open hole and the entire return path to surface includes both sections. Approximate total \(\Delta P_{\text{ann}} = 420 + 180 = 600\) psi. Compute ECD.

**Solution**  
\(ECD = 11.7 + \dfrac{600}{0.052 \times 9{,}800} = 11.7 + \dfrac{600}{509.6} = 11.7 + 1.178 = 12.88\ \text{ppg}\)

*(In real hydraulics, you’d split by interval and use actual lengths; this practices the concept.)*

***

## Section 4 — Annular velocity and hole cleaning

### Problem 10 — AV in open hole
Flow = 580 gpm. Hole = 8.5 in. Pipe OD = 5.0 in. Find AV.

**Solution**  
\(AV = \dfrac{24.5 \times 580}{8.5^2 - 5.0^2} = \dfrac{14{,}210}{72.25 - 25} = \dfrac{14{,}210}{47.25} \approx 300.7\ \text{ft/min}\)

***

### Problem 11 — AV in casing vs open hole
Flow = 520 gpm.  
(a) Open hole: 8.5×5.0 in. (b) Casing: 9.85×5.0 in. Compute AV for both.

**Solution**  
(a) \(AV_{OH} = \dfrac{24.5 \times 520}{8.5^2 - 5.0^2} = \dfrac{12{,}740}{47.25} \approx 269.6\ \text{ft/min}\)  
(b) \(AV_{Csg} = \dfrac{24.5 \times 520}{9.85^2 - 5.0^2} = \dfrac{12{,}740}{96.52 - 25} = \dfrac{12{,}740}{71.52} \approx 178.1\ \text{ft/min}\)

*(Takeaway: same flow, much lower AV in larger annulus.)*

***

### Problem 12 — Flow-rate change and AV
Base: Q = 500 gpm, AV = 260 ft/min in a given annulus.  
If Q increases to 600 gpm, estimate new AV (assume geometry unchanged).

**Solution**  
AV is proportional to Q.  
\(AV_{new} = 260 \times \dfrac{600}{500} = 260 \times 1.2 = 312\ \text{ft/min}\)

***

## Section 5 — Bit hydraulics: nozzles, HHP, HSI

### Problem 13 — Nozzle area
Bit has three nozzles, each 13/32 in. Find total nozzle area.

**Solution**  
One nozzle diameter \(d = 13/32 = 0.40625\) in.  
Area of one nozzle \(= \pi d^2 /4 = \pi (0.40625)^2 /4 = 0.1295\ \text{in}^2\).  
Total \(A_t = 3 \times 0.1295 = 0.3885\ \text{in}^2\).

***

### Problem 14 — Bit pressure drop and HHP
Use: \(\Delta P_{\text{bit}} = \dfrac{\rho Q^2}{12031 \, A_t^2}\) with \(\rho\) in ppg, \(Q\) in gpm, \(A_t\) in in².  
MW = 12.0 ppg, Q = 620 gpm, \(A_t = 0.38\) in².  
Find: (a) \(\Delta P_{\text{bit}}\), (b) HHP.

**Solution**  
(a) \(\Delta P_{\text{bit}} = \dfrac{12.0 \times 620^2}{12031 \times (0.38)^2} = \dfrac{12 \times 384{,}400}{12031 \times 0.1444} = \dfrac{4{,}612{,}800}{1{,}738} \approx 2{,}654\ \text{psi}\)  
(b) \(HHP = \dfrac{2{,}654 \times 620}{1714} = \dfrac{1{,}645{,}480}{1714} \approx 960.3\ \text{hp}\)

***

### Problem 15 — HSI and cleaning intensity
Bit = 8.5 in. From Problem 14, HHP ≈ 960 hp. Compute HSI.

**Solution**  
Bit area \(A = \pi (8.5)^2 /4 = 56.75\ \text{in}^2\).  
\(HSI = 960 / 56.75 \approx 16.92\ \text{hp/in}^2\).

***

### Problem 16 — Nozzle change effect (concept + numbers)
From Problem 14, suppose total nozzle area is reduced by 10% at the same flow and MW.  
Qualitatively, what happens to \(\Delta P_{\text{bit}}\), HHP, and SPP?

**Solution (model answer)**  
Smaller area → higher \(\Delta P_{\text{bit}}\) (roughly inversely proportional to \(A_t^2\)). With constant Q, HHP increases. SPP increases because the bit takes a larger share of total pressure loss.

***

## Section 6 — Integrated scenarios (mud + hydraulics + operations)

### Problem 17 — ECD vs hole-cleaning trade-off
Current: MW = 11.6 ppg, \(\Delta P_{\text{ann}} = 440\) psi, TVD = 9,600 ft.  
ECD = 11.6 + 440/(0.052×9,600) = 11.6 + 0.88 = 12.48 ppg.  
Fracture EMW = 12.7 ppg.  
You want better hole cleaning. Name two ways to improve cleaning and one risk for each.

**Solution (model answer)**  
- Increase flow rate → higher AV and better cleaning; risk: higher \(\Delta P_{\text{ann}}\) and ECD, closer to fracture.  
- Increase YP/gels → better suspension and transport; risk: higher ECD and surge/swab, possible losses or wellbore stress.

***

### Problem 18 — Mud-weight change and influx/losses risk
MW increased from 11.0 to 12.0 ppg at TVD = 10,000 ft.  
(a) Change in hydrostatic? (b) If the formation fracture EMW is 12.3 ppg, is 12.0 ppg safe statically? (c) If circulating ECD adds 1.0 ppg, is it safe while drilling?

**Solution**  
(a) \(\Delta P_h = 0.052 \times (12.0 - 11.0) \times 10{,}000 = 520\ \text{psi}\).  
(b) Static EMW = 12.0 ppg < 12.3 ppg → statically safe.  
(c) ECD = 12.0 + 1.0 = 13.0 ppg > 12.3 ppg → not safe while circulating; would need to reduce ECD (flow, rheology, MW, or operational changes).

***

### Problem 19 — Rheology + ECD + tripping
YP and gels are high. ECD is near fracture limit. You must trip through a weak zone.  
Name two tripping-related risks and two mitigations.

**Solution (model answer)**  
Risks: high surge when running in; high break-circulation pressure after connections; swab when POOH due to high gels.  
Mitigations: controlled tripping speeds; staged circulation with careful pressure management; optimize rheology (thinners, solids control) to reduce gels/YP within hole-cleaning requirements; avoid long static periods.

***

### Problem 20 — Data interpretation: SPP, torque, returns
While drilling: SPP slowly increases, torque increases, ROP drops, returns become erratic. Mud weight and flow unchanged.  
Give two possible causes and two immediate checks/actions.

**Solution (model answer)**  
Possible causes: cuttings buildup/poor hole cleaning; developing pack-off; bit/ball ing or nozzle plugging.  
Checks/actions: verify flow-out and pit volume; inspect shakers/cuttings volume and shape; circulate and condition hole; consider reaming/backreaming per procedure; review rheology and solids control.

***

## How to use this for interview prep

- Practice saying the **model answers** out loud.  
- For calculations, always state: formula → substitution → result → units.  
- For scenario questions, use: **mechanism → indicators → action → prevention**.
