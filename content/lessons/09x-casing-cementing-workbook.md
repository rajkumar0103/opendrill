# Lesson 9X — Casing and cementing calculations and scenarios

Perfect—here is **Lesson 9X: Casing and cementing calculations and scenarios workbook**.  
Work each problem first, then compare with the solution below it. All are designed to be realistic and interview-relevant.

***

## Constants and formulas (oilfield units)

Use these unless stated.

- Casing capacity (bbl/ft):  
  \[
  C_{\text{cap}} = \frac{D_{\text{ID}}^2}{1029.4}
  \]
- Annular capacity (bbl/ft):  
  \[
  C_{\text{ann}} = \frac{D_h^2 - D_{\text{OD}}^2}{1029.4}
  \]
- Volume (bbl) = capacity (bbl/ft) × length (ft)  
- Displacement strokes:  
  \[
  \text{Strokes} = \frac{\text{Volume to displace (bbl)}}{\text{Pump output (bbl/stk)}}
  \]
- Buoyancy factor (approx.):  
  \[
  BF = 1 - \frac{MW}{65.5}
  \]
- Buoyant weight:  
  \[
  W_{\text{mud}} = W_{\text{air}} \times BF
  \]
- Hydrostatic:  
  \[
  P_h = 0.052 \times MW \times TVD
  \]
- EMW:  
  \[
  EMW = \frac{P}{0.052 \times TVD}
  \]

***

## Section 1 — Casing capacity, annular volume, cement sacks

### Problem 1 — Casing capacity and internal volume
Casing: 9⅝ in, 40 lb/ft, ID = 8.835 in. Length = 3,200 ft.  
Find: (a) capacity in bbl/ft, (b) internal volume in bbl.

**Solution**  
(a) \(C_{\text{cap}} = \dfrac{8.835^2}{1029.4} = \dfrac{78.06}{1029.4} = 0.0758\ \text{bbl/ft}\)  
(b) Volume = \(0.0758 \times 3{,}200 = 242.6\ \text{bbl}\)

***

### Problem 2 — Annular volume (open hole)
Hole size = 12.25 in. Casing OD = 9.625 in. Interval = 2,400 ft.  
Find annular capacity (bbl/ft) and annular volume (bbl).

**Solution**  
\(C_{\text{ann}} = \dfrac{12.25^2 - 9.625^2}{1029.4} = \dfrac{150.06 - 92.64}{1029.4} = \dfrac{57.42}{1029.4} = 0.0558\ \text{bbl/ft}\)  
Volume = \(0.0558 \times 2{,}400 = 133.9\ \text{bbl}\)

***

### Problem 3 — Cement sacks (conceptual)
From Problem 2, annular volume = 133.9 bbl. Assume 10% excess for washouts. Yield = 1.15 ft³/sack. 1 bbl = 5.615 ft³.  
Estimate number of sacks required for this interval (annulus only).

**Solution**  
Annular volume with 10% excess: \(133.9 \times 1.10 = 147.3\ \text{bbl}\)  
Convert to ft³: \(147.3 \times 5.615 = 827.2\ \text{ft}^3\)  
Sacks = \(827.2 / 1.15 = 719\ \text{sacks (approx.)}\)

*(In real jobs you’d include shoe track, rathole, and lead/tail splits.)*

***

## Section 2 — Displacement strokes and plug landing

### Problem 4 — Displacement strokes to float collar
Casing: 7 in, ID = 6.184 in. Depth to float collar = 8,600 ft.  
Pump output = 0.136 bbl/stk.  
Find: (a) casing capacity bbl/ft, (b) strokes to displace to float collar (ignore surface lines).

**Solution**  
(a) \(C_{\text{cap}} = 6.184^2 / 1029.4 = 38.25 / 1029.4 = 0.03716\ \text{bbl/ft}\)  
(b) Volume = \(0.03716 \times 8{,}600 = 319.6\ \text{bbl}\)  
Strokes = \(319.6 / 0.136 = 2{,}350\ \text{strokes (approx.)}\)

***

### Problem 5 — Top plug landing and pressure bump
During cementing, the calculated strokes to land the top plug at the float collar is 2,350 strokes. The crew observes a pressure bump at 2,290 strokes.  
Give two possible reasons.

**Solution (model answer)**  
- Actual ID slightly smaller than nominal (wear, tolerance, drift issues) → less volume.  
- Some cement or spacer remained in surface lines or was not fully accounted for.  
- Partial restriction or early bridging causing higher pressure before theoretical landing.  
- Pump output slightly higher than assumed (if using theoretical instead of measured output).

***

## Section 3 — Buoyant weight and casing running

### Problem 6 — Buoyancy factor and buoyant weight
Casing string weight in air = 260,000 lbf. MW = 12.5 ppg.  
Find: (a) BF, (b) buoyant weight in mud (ignore drag).

**Solution**  
(a) \(BF = 1 - 12.5/65.5 = 1 - 0.1908 = 0.8092\)  
(b) \(W_{\text{mud}} = 260{,}000 \times 0.8092 = 210{,}400\ \text{lbf (approx.)}\)

***

### Problem 7 — Overpull limit while running casing
From Problem 6, buoyant weight = 210,400 lbf. Casing tensile limit = 550,000 lbf. Company policy: use 0.75 safety factor on available tension margin.  
Find maximum allowable overpull at surface (ignore drag and bending).

**Solution**  
Available margin = \(0.75 \times 550{,}000 - 210{,}400 = 412{,}500 - 210{,}400 = 202{,}100\ \text{lbf}\)  
So max allowable overpull ≈ 202k lbf (field practice would further reduce for drag, doglegs, and connection limits).

***

## Section 4 — Burst and collapse concepts (qualitative + simple EMW)

### Problem 8 — Burst scenario
During a gas-kick situation, surface casing pressure reaches 1,200 psi. Casing ID fluid is light (gas-cut), external annulus has heavier mud.  
Explain why this is a burst concern and what depth is often most critical.

**Solution (model answer)**  
High internal pressure with lower external pressure creates burst loading. The most critical depth for burst is often near surface, where external support from surrounding mud/formation is lowest and internal pressure is highest.

***

### Problem 9 — Collapse scenario
During cementing, the casing is full of light spacer, while the annulus has heavy mud.  
Explain why this can be a collapse concern and where it is often most severe.

**Solution (model answer)**  
Higher external pressure (heavy mud in annulus) and lower internal pressure (light fluid inside) create collapse loading. The most severe collapse is often at the deepest point, where external hydrostatic is greatest.

***

### Problem 10 — EMW check at shoe
Shoe TVD = 8,200 ft. LOT equivalent = 14.8 ppg. Planned MW for next section = 12.8 ppg. Estimated max ECD at shoe = +0.9 ppg.  
(a) Compute max ECD. (b) Is it below LOT? (c) What would you do if ECD were above LOT?

**Solution**  
(a) Max ECD = 12.8 + 0.9 = 13.7 ppg.  
(b) 13.7 ppg < 14.8 ppg → below LOT, acceptable from this check.  
(c) If above LOT: reduce MW, reduce flow/rheology to lower ECD, adjust operational plan (slower drilling, better hole cleaning with lower ECD), or consider additional casing/liner to strengthen the well.

***

## Section 5 — LOT interpretation and pressure-window use

### Problem 11 — LOT fracture pressure and EMW
LOT at shoe TVD = 6,500 ft. Surface leak-off pressure = 1,600 psi. MW during test = 11.2 ppg.  
Find: (a) hydrostatic at shoe during test, (b) fracture pressure, (c) fracture EMW.

**Solution**  
(a) \(P_h = 0.052 \times 11.2 \times 6{,}500 = 3{,}790.4\ \text{psi}\)  
(b) Fracture pressure = \(P_h + \text{surface pressure} = 3{,}790.4 + 1{,}600 = 5{,}390.4\ \text{psi}\)  
(c) EMW = \(5{,}390.4 / (0.052 \times 6{,}500) = 5{,}390.4 / 338 = 15.95\ \text{ppg}\)

***

### Problem 12 — Using LOT to set max MW
From Problem 11, fracture EMW = 15.95 ppg. Company policy: maintain at least 1.0 ppg margin below fracture EMW for ECD and operations.  
What is the maximum allowable MW for static conditions (ignoring other constraints)?

**Solution**  
Max allowable static EMW = 15.95 − 1.0 = 14.95 ppg.  
So maximum MW ≈ 14.9 ppg (rounded down for operational margin).

***

## Section 6 — Cementing scenarios and problem solving

### Problem 13 — Channeling risk in deviated well
Well is highly deviated across the reservoir. Casing is poorly centralized. Cement bond log shows poor bond and possible communication.  
Name two likely causes and two prevention measures for future wells.

**Solution (model answer)**  
Causes: poor centralization leading to mud channels; inadequate mud removal due to low pump rate or poor spacer design; high deviation allowing cement to channel on high side.  
Prevention: improve centralizer spacing and type; optimize spacer/preflush design and pump rates; consider reciprocation/rotation during cementing; verify slurry design for deviation and gas-migration risk.

***

### Problem 14 — Gas migration after cementing
After cementing a production liner, surface pressure builds up and gas is detected in the annulus before WOC is complete.  
Give two possible mechanisms and two design/operational improvements.

**Solution (model answer)**  
Mechanisms: gas migration through cement before it develops strength; poor mud removal and channels allowing gas flow; insufficient cement column or density overpressured zone.  
Improvements: use gas-migration–resistant slurry (additives, tighter fluid loss, appropriate density); improve mud removal (centralization, spacers, displacement efficiency); ensure adequate cement height and isolation; monitor and control annulus during WOC per procedure.

***

### Problem 15 — Lost circulation during cementing
While pumping cement, pits drop, returns decrease, and SPP falls.  
What is the likely problem, and what are two immediate actions?

**Solution (model answer)**  
Likely problem: lost circulation during cementing (cement/mud lost to formation).  
Immediate actions: follow losses procedure (reduce/stop pumps as directed, inform supervisor); consider LCM or stage-cementing strategy if planned; avoid continuing to pump full cement column into losses without authorization; monitor well status and pressure.

***

## Section 7 — Integrated casing/cementing/hydraulics scenario

### Problem 16 — Full cementing job sketch (conceptual)
You are planning cementing for a 7-in production casing at 9,200 ft MD, 8,400 ft TVD.  
Known data:  
- Hole size: 8.5 in.  
- Casing ID: 6.184 in.  
- Shoe track length: 60 ft.  
- Pump output: 0.136 bbl/stk.  
- Cement yield: 1.2 ft³/sack.  
- Design: 10% excess on open-hole annulus; ignore rathole.  

Tasks (conceptual + simple calcs):  
(a) Compute casing capacity (bbl/ft).  
(b) Compute annular capacity (bbl/ft) and annular volume for 8,400 ft (ignore deviation).  
(c) Add 10% excess and convert annular volume to ft³. Estimate sacks required (annulus only).  
(d) Compute strokes to displace from surface to float collar at 9,140 ft (casing capacity only, ignore lines).  
(e) Name two checks you would do before pumping cement.

**Solution**  
(a) \(C_{\text{cap}} = 6.184^2 / 1029.4 = 38.25 / 1029.4 = 0.03716\ \text{bbl/ft}\)  
(b) Annular capacity:  
\(C_{\text{ann}} = (8.5^2 - 7^2)/1029.4 = (72.25 - 49)/1029.4 = 23.25/1029.4 = 0.02259\ \text{bbl/ft}\)  
Annular volume = \(0.02259 \times 8{,}400 = 189.8\ \text{bbl}\)  
(c) With 10% excess: \(189.8 \times 1.10 = 208.8\ \text{bbl}\)  
Convert to ft³: \(208.8 \times 5.615 = 1{,}172.5\ \text{ft}^3\)  
Sacks = \(1{,}172.5 / 1.2 = 977\ \text{sacks (approx.)}\) (annulus only; real job would add shoe track)  
(d) Displacement volume to float collar:  
Volume = \(0.03716 \times 9{,}140 = 339.7\ \text{bbl}\)  
Strokes = \(339.7 / 0.136 = 2{,}498\ \text{strokes (approx.)}\)  
(e) Pre-job checks (examples):  
- Verify casing tally, grade, and connection torque; confirm float-equipment pressure test.  
- Confirm spacer/cement design, volumes, and compatibility with current mud.  
- Verify pump output calibration and line-up; confirm BOP/annulus isolation and monitoring plan.

***

## How to use this for interviews

- For calculations: state **formula → substitution → result → units**.  
- For scenario questions: use **mechanism → indicators → action → prevention**.  
- Be ready to sketch a simple cementing job: volumes, strokes, plugs, spacer, lead/tail, WOC, evaluation.
